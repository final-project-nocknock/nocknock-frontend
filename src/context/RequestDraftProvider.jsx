import { useCallback, useEffect, useMemo, useState } from "react";

import { getCategories } from "../api/categoryApi";
import { getCriteria, saveCriteria } from "../api/criteriaApi";
import {
  classifyNeed,
  createNeed,
  getNeed,
  requestReview,
} from "../api/needApi";
import { toConditions, toCriteriaBody } from "../utils/criteriaMapper";
import RequestDraftContext from "./RequestDraftContext";

// 품목 목록에 판별한 품목이 없을 때 (client.js의 실패 모양에 맞춘다)
const CATEGORY_NOT_FOUND_ERROR = {
  status: 0,
  code: null,
  message: "잠시 후 다시 시도해 주세요.",
  data: null,
};

// 마친 의뢰의 조건을 고치려 할 때. 없는 의뢰(NEED404)와 같이 처리한다
const NEED_CLOSED_ERROR = {
  status: 0,
  code: "NEED404",
  message: "해당 의뢰를 찾을 수 없습니다.",
  data: null,
};

// 출입 조건은 종류별로 5개까지 저장할 수 있다
const MAX_SELECTED = 5;
const TYPE_NAMES = { required: "필수", excluded: "제외" };
const OTHER_TYPE = { required: "excluded", excluded: "required" };
const DUPLICATE_MESSAGE = "같은 조건은 중복해서 저장할 수 없습니다.";

const getLimitMessage = (type) =>
  `${TYPE_NAMES[type]} 조건은 ${MAX_SELECTED}개까지 고를 수 있습니다.`;

// 조건을 새로 선택할 수 있는지 본다. 안 되면 안내 문구를 돌려준다
// 다른 종류에 같은 문구가 선택되어 있으면 서버가 저장을 거절한다
const getSelectError = (conditions, type, label) => {
  const isSelectedInOther = conditions[OTHER_TYPE[type]].some(
    (condition) => condition.isSelected && condition.label === label,
  );
  if (isSelectedInOther) return DUPLICATE_MESSAGE;

  const selectedCount = conditions[type].filter(
    ({ isSelected }) => isSelected,
  ).length;
  if (selectedCount >= MAX_SELECTED) return getLimitMessage(type);

  return null;
};

// 품목의 추천 칩과 저장한 출입 조건을 불러와 화면 조건을 만든다. 저장한 조건이 없으면 추천 칩만 보여준다
// 실패하면 client.js의 실패 모양 { status, code, message, data }로 reject한다
const fetchConditions = async (categoryId) => {
  const [{ categories }, criteria] = await Promise.all([
    getCategories(),
    getCriteria(categoryId).catch((error) => {
      if (error.code === "CRITERIA404") return null;
      throw error;
    }),
  ]);

  const category = categories.find((value) => value.categoryId === categoryId);
  if (!category) throw CATEGORY_NOT_FOUND_ERROR;

  return toConditions(category.recommendedChips, criteria);
};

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
// text: 의뢰 문장, item: 문장에서 판별한 품목 이름 (비어 있으면 아직 의뢰서를 보내지 않은 것)
// classifiedText: 품목을 판별한 문장. 문장이 그대로면 다시 판별하지 않는다
// categoryId: 판별한 품목의 서버 id
// needId: 등록한 의뢰 id. 있으면 심사 맡기기가 새 의뢰 대신 다시 심사한다
// conditions: { budget, required, excluded } 출입 조건. type은 "required" / "excluded"
//   null이면 아직 불러오지 않은 것이다
export default function RequestDraftProvider({ children }) {
  const [savedDraft] = useState(readSavedDraft);
  const [text, setText] = useState(savedDraft?.text ?? "");
  const [item, setItem] = useState(savedDraft?.item ?? "");
  const [classifiedText, setClassifiedText] = useState(
    savedDraft?.classifiedText ?? "",
  );
  const [categoryId, setCategoryId] = useState(savedDraft?.categoryId ?? null);
  const [needId, setNeedId] = useState(savedDraft?.needId ?? null);
  const [conditions, setConditions] = useState(savedDraft?.conditions ?? null);

  useEffect(() => {
    sessionStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        text,
        item,
        classifiedText,
        categoryId,
        needId,
        conditions,
      }),
    );
  }, [text, item, classifiedText, categoryId, needId, conditions]);

  // 의뢰 화면을 벗어나면 저장한 값을 지운다. 다음 의뢰는 처음부터 시작한다
  useEffect(() => () => sessionStorage.removeItem(STORAGE_KEY), []);

  // 의뢰서 보내기: 문장으로 품목을 판별한다. 품목이 바뀌면 출입 조건을 비워서 다시 불러오게 한다
  // 결과: { result: "ok" } / { result: "unsupported" } 지원하지 않는 품목
  //   / { result: "existing", needId } 같은 품목의 열린 의뢰가 이미 있음
  // 실패하면 client.js의 실패 모양으로 reject한다
  const submitText = useCallback(async () => {
    const content = text.trim();
    if (item && content === classifiedText) return { result: "ok" };

    const { supported, category, existingOpenNeedId } =
      await classifyNeed(content);
    if (!supported) return { result: "unsupported" };
    if (existingOpenNeedId) {
      return { result: "existing", needId: existingOpenNeedId };
    }

    // 문장이 바뀌었으니 새 의뢰로 본다
    setClassifiedText(content);
    setNeedId(null);
    if (category.categoryId === categoryId) return { result: "ok" };

    setItem(category.name);
    setCategoryId(category.categoryId);
    setConditions(null);
    return { result: "ok" };
  }, [text, item, classifiedText, categoryId]);

  // 새 의뢰: 판별한 품목의 출입 조건을 불러온다 (fetchConditions 참고)
  const loadConditions = useCallback(async () => {
    setConditions(await fetchConditions(categoryId));
  }, [categoryId]);

  // 심사 맡기기: 출입 조건을 저장한 뒤 심사를 맡긴다 (서버는 저장한 조건을 복사해서 심사한다)
  // 등록한 의뢰가 없으면 새로 등록하고, 있으면(결과에서 조건을 고쳐 돌아옴, 홈의 조건 수정) 다시 심사한다
  // 실패하면 client.js의 실패 모양으로 reject한다 (입력값은 그대로 남는다)
  const submitConditions = useCallback(async () => {
    await saveCriteria(categoryId, toCriteriaBody(conditions));

    if (needId) {
      try {
        await requestReview(needId);
      } catch (error) {
        // 진행 중인 심사가 있으면 그 심사를 기다리면 된다
        if (error.code !== "REVIEW409") throw error;
      }
      return;
    }

    const need = await createNeed({ categoryId, content: classifiedText });
    setNeedId(need.needId);
  }, [categoryId, conditions, needId, classifiedText]);

  // 품목을 비워서 의뢰 접수부터 다시 하게 한다 (서버에서 품목이 사라졌을 때). 의뢰 문장은 남긴다
  const clearItem = useCallback(() => {
    setItem("");
    setClassifiedText("");
    setCategoryId(null);
    setNeedId(null);
    setConditions(null);
  }, []);

  // 기존 의뢰의 조건을 고칠 때 의뢰와 출입 조건을 불러와 입력값을 그 의뢰로 바꾼다
  // 없거나 마친 의뢰면 NEED404로 reject한다 (그 밖의 실패는 client.js의 실패 모양)
  const loadRequest = useCallback(async (requestId) => {
    const need = await getNeed(requestId);
    if (need.status !== "OPEN") throw NEED_CLOSED_ERROR;

    const nextConditions = await fetchConditions(need.categoryId);

    setText(need.content);
    setClassifiedText(need.content);
    setItem(need.categoryName);
    setCategoryId(need.categoryId);
    setNeedId(need.needId);
    setConditions(nextConditions);
  }, []);

  const setBudget = useCallback((budget) => {
    setConditions((prev) => ({ ...prev, budget }));
  }, []);

  // 조건 선택을 켜고 끈다. 5개가 넘거나 중복이면 바꾸지 않고 안내 문구를 돌려준다 (성공은 null)
  const toggleCondition = useCallback(
    (type, id) => {
      const target = conditions[type].find((condition) => condition.id === id);
      if (!target) return null;

      if (!target.isSelected) {
        const error = getSelectError(conditions, type, target.label);
        if (error) return error;
      }

      setConditions((prev) => ({
        ...prev,
        [type]: prev[type].map((condition) =>
          condition.id === id
            ? { ...condition, isSelected: !condition.isSelected }
            : condition,
        ),
      }));
      return null;
    },
    [conditions],
  );

  // 직접 입력한 조건을 목록 끝에 선택된 상태로 추가한다. 같은 이름이 있으면 그 조건을 선택한다
  // 5개가 넘거나 중복이면 추가하지 않고 안내 문구를 돌려준다 (성공은 null)
  const addCondition = useCallback(
    (type, label) => {
      const same = conditions[type].find(
        (condition) => condition.label === label,
      );
      if (same?.isSelected) return null;

      const error = getSelectError(conditions, type, label);
      if (error) return error;

      setConditions((prev) => ({
        ...prev,
        [type]: same
          ? prev[type].map((condition) =>
              condition.label === label
                ? { ...condition, isSelected: true }
                : condition,
            )
          : [
              ...prev[type],
              {
                id: `custom-${label}`,
                label,
                isSelected: true,
                source: "CUSTOM",
              },
            ],
      }));
      return null;
    },
    [conditions],
  );

  const value = useMemo(
    () => ({
      text,
      item,
      categoryId,
      needId,
      conditions,
      setText,
      submitText,
      loadConditions,
      submitConditions,
      clearItem,
      loadRequest,
      setBudget,
      toggleCondition,
      addCondition,
    }),
    [
      text,
      item,
      categoryId,
      needId,
      conditions,
      submitText,
      loadConditions,
      submitConditions,
      clearItem,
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
