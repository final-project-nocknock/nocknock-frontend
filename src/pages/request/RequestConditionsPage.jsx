import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import styled from "styled-components";

import BottomActionBar from "../../components/bar/BottomActionBar";
import Chip from "../../components/button/Chip";
import CommonButton from "../../components/button/CommonButton";
import Header from "../../components/header/Header";
import CommonInput from "../../components/input/CommonInput";
import Toast from "../../components/toast/Toast";
import useRequestDraft from "../../hooks/useRequestDraft";
import useToast from "../../hooks/useToast";
import formatNumber from "../../utils/formatNumber";
import ConditionSection from "./ConditionSection";

const MAX_BUDGET_DIGITS = 9; // 999,999,999원까지
const MIN_BUDGET = 1000; // 서버가 1,000원보다 작은 예산은 저장하지 않는다

// 쉼표가 붙은 글자에서 앞에서부터 digitCount번째 숫자 바로 뒤의 위치
const getCaretAfterDigits = (formatted, digitCount) => {
  if (digitCount === 0) return 0;

  let count = 0;
  for (let i = 0; i < formatted.length; i += 1) {
    if (/\d/.test(formatted[i])) count += 1;
    if (count === digitCount) return i + 1;
  }
  return formatted.length;
};

// 출입 조건: 예산 상한, 필수 조건, 제외 조건을 정한다
// /request/:requestId/conditions 는 홈에서 기존 의뢰의 조건을 고칠 때 쓴다
export default function RequestConditionsPage() {
  const navigate = useNavigate();
  const { requestId } = useParams();
  const { showToast } = useToast();
  const {
    item,
    needId,
    conditions,
    loadConditions,
    submitConditions,
    clearItem,
    loadRequest,
    setBudget,
    toggleCondition,
    addCondition,
  } = useRequestDraft();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const budgetRef = useRef(null);
  const nextCaretRef = useRef(null);

  // 기존 의뢰 수정: 입력값이 아직 이 의뢰가 아니면 의뢰와 조건을 불러온다
  // 이미 불러왔으면(결과 화면에서 돌아오거나 새로고침) 남은 입력값을 쓴다
  const isRequestLoaded = !requestId || String(needId) === requestId;

  useEffect(() => {
    if (isRequestLoaded) return undefined;

    let ignore = false;
    loadRequest(requestId).catch((error) => {
      if (ignore) return;
      // 로그인이 풀렸으면(COMMON401) 시작 화면으로 가므로 안내하지 않는다
      if (error.code === "COMMON401") return;

      // 없거나 마친 의뢰, 네트워크 오류: 홈으로 돌아가 다시 고르게 한다
      showToast(error.message);
      navigate("/home", { replace: true });
    });

    return () => {
      ignore = true;
    };
  }, [isRequestLoaded, requestId, loadRequest, showToast, navigate]);

  // 새 의뢰면 처음 들어올 때 추천 칩과 저장한 조건을 불러온다
  // 이미 불러왔으면(의뢰 확인에서 다시 들어오거나 새로고침) 남은 입력값을 쓴다
  useEffect(() => {
    if (requestId || !item || conditions) return undefined;

    let ignore = false;
    loadConditions().catch((error) => {
      if (ignore) return;
      // 로그인이 풀렸으면(COMMON401) 시작 화면으로 가므로 안내하지 않는다
      if (error.code === "COMMON401") return;

      // 의뢰 확인으로 돌아가서 "의뢰하기"를 다시 누르게 한다
      showToast(error.message);
      if (window.history.state?.idx > 0) {
        navigate(-1);
      } else {
        navigate("/request/confirm", { replace: true });
      }
    });

    return () => {
      ignore = true;
    };
  }, [requestId, item, conditions, loadConditions, showToast, navigate]);

  // 쉼표를 다시 붙이면 커서가 맨 뒤로 가므로, 고치던 자리로 되돌린다
  useLayoutEffect(() => {
    if (nextCaretRef.current === null) return;
    budgetRef.current.setSelectionRange(
      nextCaretRef.current,
      nextCaretRef.current,
    );
    nextCaretRef.current = null;
  });

  // 의뢰서를 보내기 전이면 (저장한 값도 없이 주소로 바로 들어온 경우) 의뢰 접수로 보낸다
  if (!requestId && !item) return <Navigate to="/request/new" replace />;

  // 불러오는 동안은 제목만 보이고 버튼은 꺼 둔다
  if (!isRequestLoaded || !conditions) {
    return (
      <>
        <Header variant="back" title="출입 조건" />
        <Main>
          <Title>어떤 광고를 들일까요?</Title>
        </Main>
        <BottomActionBar>
          <CommonButton disabled>심사 맡기기</CommonButton>
        </BottomActionBar>
      </>
    );
  }

  const { budget, required, excluded } = conditions;
  const isBudgetValid = Number(budget) >= MIN_BUDGET;

  const handleBudgetChange = (e) => {
    const { value, selectionStart } = e.target;
    const digits = value
      .replace(/\D/g, "")
      .replace(/^0+(?=\d)/, "")
      .slice(0, MAX_BUDGET_DIGITS);
    const digitsBeforeCaret = Math.min(
      value.slice(0, selectionStart).replace(/\D/g, "").length,
      digits.length,
    );

    nextCaretRef.current = getCaretAfterDigits(
      formatNumber(digits),
      digitsBeforeCaret,
    );
    setBudget(digits);
  };

  // 5개가 넘거나 중복이면 안내만 하고 바꾸지 않는다
  const handleToggle = (type, id) => {
    const error = toggleCondition(type, id);
    if (error) showToast(error);
  };

  // 추가하지 못하면 false를 돌려줘서 입력한 글자를 남긴다
  const handleAdd = (type, label) => {
    const error = addCondition(type, label);
    if (!error) return true;

    showToast(error);
    return false;
  };

  // 출입 조건을 저장하고 심사를 맡긴 뒤 심사 로딩으로 간다
  // 새 의뢰면 의뢰를 등록하고, 이미 등록한 의뢰면 조건을 바꾸지 않았어도 다시 심사한다
  const handleSubmit = async () => {
    setIsSubmitting(true);

    try {
      await submitConditions();
      navigate("/request/review");
    } catch (error) {
      setIsSubmitting(false);
      // 로그인이 풀렸으면(COMMON401) 시작 화면으로 가므로 안내하지 않는다
      if (error.code === "COMMON401") return;

      showToast(error.message);
      // 품목이 사라졌으면 품목을 비워서 의뢰 접수로 보낸다 (위의 Navigate)
      if (error.code === "CATEGORY404") {
        clearItem();
        return;
      }
      // 의뢰를 마쳤거나(NEED409) 없으면(NEED404) 더 맡길 수 없으니 홈으로 보낸다
      // 같은 품목의 열린 의뢰가 생긴 경우(NEED409)도 홈에서 그 의뢰를 고치게 한다
      if (error.code === "NEED404" || error.code === "NEED409") {
        navigate("/home", { replace: true });
      }
      // 그 밖의 실패(조건 확인, 중복, 네트워크)는 입력값을 그대로 두고 다시 누르게 한다
    }
  };

  return (
    <>
      <Header variant="back" title="출입 조건" />

      <Main>
        <Title>어떤 광고를 들일까요?</Title>

        <Sections>
          <section>
            <SectionTitle>품목</SectionTitle>
            {/* 의뢰 문장에서 뽑은 품목. 보여주기만 한다 */}
            <ItemChip size="medium" isSelected disabled>
              {item}
            </ItemChip>
          </section>

          <CommonInput
            ref={budgetRef}
            label="예산 상한"
            variant="amount"
            unit="원"
            value={formatNumber(budget)}
            onChange={handleBudgetChange}
          />

          <ConditionSection
            title="필수 조건"
            conditions={required}
            onToggle={(id) => handleToggle("required", id)}
            onAdd={(label) => handleAdd("required", label)}
          />

          <ConditionSection
            title="제외 조건"
            conditions={excluded}
            onToggle={(id) => handleToggle("excluded", id)}
            onAdd={(label) => handleAdd("excluded", label)}
          />
        </Sections>
      </Main>

      <Toast hasActionBar />

      <BottomActionBar>
        <CommonButton
          disabled={!isBudgetValid || isSubmitting}
          onClick={handleSubmit}
        >
          심사 맡기기
        </CommonButton>
      </BottomActionBar>
    </>
  );
}

const Main = styled.main`
  padding: 24px ${({ theme }) => theme.layout.sidePadding} 40px;
`;

const Title = styled.h1`
  ${({ theme }) => theme.typography.title}
  margin-bottom: 21px;
  color: ${({ theme }) => theme.colors.ink};
`;

// 섹션 사이 간격은 36px로 통일한다
const Sections = styled.div`
  display: flex;
  flex-direction: column;
  gap: 36px;
`;

const SectionTitle = styled.h2`
  ${({ theme }) => theme.typography.label}
  margin-bottom: 10px;
  color: ${({ theme }) => theme.colors.ink};
`;

const ItemChip = styled(Chip)`
  cursor: default;
`;
