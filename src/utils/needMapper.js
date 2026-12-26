import formatBudget from "./formatBudget";
import getConditionLabel from "./getConditionLabel";

// 품목 옆에 보이는 예산과 조건 요약: "21만 원 이하, 물세탁 가능"
// TODO: 기획 확정되면 수정 (어떤 조건을 보여줄지). 지금은 첫 번째 조건을 보여준다 (서버가 필수, 제외 순으로 준다)
const getSummary = ({ budgetMax, items }) =>
  [
    `${formatBudget(budgetMax)} 이하`,
    ...items.slice(0, 1).map(getConditionLabel),
  ].join(", ");

// 서버 의뢰(need) → 홈의 광고 받을 품목(request) 변환
// criteriaList: 저장한 출입 조건 전체. 의뢰에는 예산과 조건이 없어서 품목 id로 찾는다
export const toOpenRequest = (
  { needId, categoryId, categoryName },
  criteriaList,
) => {
  const criteria = criteriaList.find((v) => v.categoryId === categoryId);

  return {
    id: needId,
    item: categoryName,
    summary: criteria ? getSummary(criteria) : "",
  };
};
