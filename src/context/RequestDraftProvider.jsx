import { useCallback, useMemo, useState } from "react";

import { DUMMY_ITEM, SUGGESTED_CONDITIONS } from "../data/requestDummyData";
import RequestDraftContext from "./RequestDraftContext";

// 추천 조건을 새로 복사해서 출입 조건 처음 값을 만든다 (예산은 입력창에 맞춰 숫자 문자열)
const createConditions = () => ({
  budget: String(SUGGESTED_CONDITIONS.budget),
  required: SUGGESTED_CONDITIONS.required.map((condition) => ({
    ...condition,
  })),
  excluded: SUGGESTED_CONDITIONS.excluded.map((condition) => ({
    ...condition,
  })),
});

// 의뢰 접수 → 의뢰 확인 → 출입 조건 → 심사에서 함께 쓰는 입력값
// 의뢰 화면(RequestLayout)을 벗어나면 사라진다
// text: 의뢰 문장, item: 문장에서 뽑은 품목 (비어 있으면 아직 의뢰서를 보내지 않은 것)
// conditions: { budget, required, excluded } 출입 조건. type은 "required" / "excluded"
export default function RequestDraftProvider({ children }) {
  const [text, setText] = useState("");
  const [item, setItem] = useState("");
  const [conditions, setConditions] = useState(null);

  // 의뢰서 보내기: 문장에서 품목을 뽑는다. 품목이 바뀌면 출입 조건을 새 추천값으로 채운다
  const submitText = useCallback(() => {
    // TODO(API): 의뢰 문장 분석 API 연동 (품목·조건 추천)
    const nextItem = DUMMY_ITEM;
    if (nextItem === item) return;

    setItem(nextItem);
    setConditions(createConditions());
  }, [item]);

  // 홈에서 기존 의뢰의 조건을 고칠 때 불러온다
  const loadRequest = useCallback(() => {
    // TODO(API): 의뢰 조회 API 연동 (requestId로 문장·품목·조건 불러오기)
    setItem(DUMMY_ITEM);
    setConditions(createConditions());
  }, []);

  const setBudget = useCallback((budget) => {
    setConditions((prev) => ({ ...prev, budget }));
  }, []);

  const toggleCondition = useCallback((type, id) => {
    setConditions((prev) => ({
      ...prev,
      [type]: prev[type].map((condition) =>
        condition.id === id
          ? { ...condition, isSelected: !condition.isSelected }
          : condition,
      ),
    }));
  }, []);

  // 직접 입력한 조건을 목록 끝에 선택된 상태로 추가한다. 같은 이름이 있으면 그 조건을 선택한다
  const addCondition = useCallback((type, label) => {
    setConditions((prev) => {
      const list = prev[type];
      const hasSame = list.some((condition) => condition.label === label);

      return {
        ...prev,
        [type]: hasSame
          ? list.map((condition) =>
              condition.label === label
                ? { ...condition, isSelected: true }
                : condition,
            )
          : [...list, { id: `custom-${label}`, label, isSelected: true }],
      };
    });
  }, []);

  const value = useMemo(
    () => ({
      text,
      item,
      conditions,
      setText,
      submitText,
      loadRequest,
      setBudget,
      toggleCondition,
      addCondition,
    }),
    [
      text,
      item,
      conditions,
      submitText,
      loadRequest,
      setBudget,
      toggleCondition,
      addCondition,
    ],
  );

  return (
    <RequestDraftContext.Provider value={value}>
      {children}
    </RequestDraftContext.Provider>
  );
}
