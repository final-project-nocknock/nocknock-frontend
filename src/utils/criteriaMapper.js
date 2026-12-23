// 서버 출입 조건 ↔ 화면 출입 조건 변환
// 화면: { budget, required, excluded }, 조건 하나는 { id, label, isSelected, source }
// 서버: conditionType "MUST_HAVE" / "AVOID", source "CHIP"(추천 칩) / "CUSTOM"(직접 입력)

const TYPES = [
  { key: "required", serverType: "MUST_HAVE" },
  { key: "excluded", serverType: "AVOID" },
];

const byOrder = (key) => (a, b) => a[key] - b[key];

// 품목의 추천 칩과 저장한 기준(없으면 null)으로 화면 조건을 만든다
// 저장한 기준이 없으면 아무것도 선택하지 않고 예산도 비운다
// 저장한 추천 칩 중 지금 추천 칩에 없는 것은 버린다 (그대로 저장하면 서버가 거절한다)
export function toConditions(recommendedChips, criteria) {
  const savedItems = criteria?.items ?? [];

  const conditions = { budget: criteria ? String(criteria.budgetMax) : "" };

  TYPES.forEach(({ key, serverType }) => {
    const saved = savedItems
      .filter(({ conditionType }) => conditionType === serverType)
      .sort(byOrder("sortOrder"));
    const savedLabels = saved.map(({ content }) => content);

    const chips = recommendedChips
      .filter(({ type }) => type === serverType)
      .sort(byOrder("order"))
      .map(({ order, content }) => ({
        id: `chip-${serverType}-${order}`,
        label: content,
        isSelected: savedLabels.includes(content),
        source: "CHIP",
      }));

    // 추천 칩과 같은 문구는 추천 칩으로 보여준다 (같은 칩이 두 번 나오지 않게)
    const chipLabels = chips.map(({ label }) => label);
    const customs = saved
      .filter(
        ({ source, content }) =>
          source === "CUSTOM" && !chipLabels.includes(content),
      )
      .map(({ content }) => ({
        id: `custom-${content}`,
        label: content,
        isSelected: true,
        source: "CUSTOM",
      }));

    conditions[key] = [...chips, ...customs];
  });

  return conditions;
}

// 화면 조건을 저장 요청 본문으로 만든다. 선택한 조건만 화면 순서대로 1부터 번호를 붙인다
export function toCriteriaBody(conditions) {
  const items = TYPES.flatMap(({ key, serverType }) =>
    conditions[key]
      .filter(({ isSelected }) => isSelected)
      .map(({ label, source }, index) => ({
        conditionType: serverType,
        content: label,
        source,
        sortOrder: index + 1,
      })),
  );

  return { budgetMax: Number(conditions.budget), items };
}
