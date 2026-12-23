import { useCallback, useEffect, useMemo, useState } from "react";

import { getCategories } from "../api/categoryApi";
import { getCriteria } from "../api/criteriaApi";
import { DUMMY_ITEM } from "../data/requestDummyData";
import useApplications from "../hooks/useApplications";
import { toConditions } from "../utils/criteriaMapper";
import RequestDraftContext from "./RequestDraftContext";

// 품목 목록에 의뢰한 품목이 없을 때 (client.js의 실패 모양에 맞춘다)
const CATEGORY_NOT_FOUND_ERROR = {
  status: 0,
  code: null,
  message: "잠시 후 다시 시도해 주세요.",
  data: null,
};

// 조건을 새로 복사해서 출입 조건 처음 값을 만든다 (예산은 입력창에 맞춰 숫자 문자열)
const createConditions = (source) => ({
  budget: String(source.budget),
  required: source.required.map((condition) => ({
    ...condition,
  })),
  excluded: source.excluded.map((condition) => ({
    ...condition,
  })),
});

// 새로고침해도 입력값이 남도록 탭 안에만 저장한다 (탭을 닫으면 지워진다)
const STORAGE_KEY = "nocknock-request-draft";

const readSavedDraft = () => {
  try {
    // 품목은 있는데 조건이 없으면 불러오는 중에 새로고침한 것이라, 출입 조건 화면에서 다시 불러온다
    return JSON.parse(sessionStorage.getItem(STORAGE_KEY));
  } catch {
    return null;
  }
};

// 의뢰 접수 → 의뢰 확인 → 출입 조건 → 심사에서 함께 쓰는 입력값
// 의뢰 화면(RequestLayout)을 벗어나면 저장한 값까지 사라진다
// text: 의뢰 문장, item: 문장에서 뽑은 품목 (비어 있으면 아직 의뢰서를 보내지 않은 것)
// categoryId: 서버의 품목 id (출입 조건을 불러온 뒤에 생긴다)
// conditions: { budget, required, excluded } 출입 조건. type은 "required" / "excluded"
//   null이면 아직 불러오지 않은 것이다
export default function RequestDraftProvider({ children }) {
  const { requests } = useApplications();
  const [savedDraft] = useState(readSavedDraft);
  const [text, setText] = useState(savedDraft?.text ?? "");
  const [item, setItem] = useState(savedDraft?.item ?? "");
  const [categoryId, setCategoryId] = useState(savedDraft?.categoryId ?? null);
  const [conditions, setConditions] = useState(savedDraft?.conditions ?? null);

  useEffect(() => {
    sessionStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ text, item, categoryId, conditions }),
    );
  }, [text, item, categoryId, conditions]);

  // 의뢰 화면을 벗어나면 저장한 값을 지운다. 다음 의뢰는 처음부터 시작한다
  useEffect(() => () => sessionStorage.removeItem(STORAGE_KEY), []);

  // 의뢰서 보내기: 문장에서 품목을 뽑는다. 품목이 바뀌면 출입 조건을 비워서 다시 불러오게 한다
  const submitText = useCallback(() => {
    // TODO(API): 품목 판별 API 연동 시 교체
    const nextItem = DUMMY_ITEM;
    if (nextItem === item) return;

    setItem(nextItem);
    setCategoryId(null);
    setConditions(null);
  }, [item]);

  // 품목의 추천 칩과 저장한 출입 조건을 불러온다. 저장한 조건이 없으면 추천 칩만 보여준다
  // 실패하면 client.js의 실패 모양 { status, code, message, data }로 reject한다
  const loadConditions = useCallback(async () => {
    const { categories } = await getCategories();
    // TODO(API): 품목 판별 API 연동 시 교체 (판별 결과의 품목 id를 쓴다)
    const category = categories.find(({ name }) => name === item);
    if (!category) throw CATEGORY_NOT_FOUND_ERROR;

    let criteria = null;
    try {
      criteria = await getCriteria(category.categoryId);
    } catch (error) {
      if (error.code !== "CRITERIA404") throw error;
    }

    setCategoryId(category.categoryId);
    setConditions(toConditions(category.recommendedChips, criteria));
  }, [item]);

  // 홈에서 기존 의뢰의 조건을 고칠 때 불러온다. 없는 의뢰면 false를 돌려준다
  const loadRequest = useCallback((requestId) => {
    // TODO(API): 의뢰 조회 API 연동 (requestId로 문장·품목·조건 불러오기)
    const request = requests.find(({ id }) => String(id) === requestId);
    if (!request) return false;

    setItem(request.item);
    setConditions(createConditions(request.conditions));
    return true;
  }, [requests]);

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
      categoryId,
      conditions,
      setText,
      submitText,
      loadConditions,
      loadRequest,
      setBudget,
      toggleCondition,
      addCondition,
    }),
    [
      text,
      item,
      categoryId,
      conditions,
      submitText,
      loadConditions,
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
