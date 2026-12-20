import { useEffect, useLayoutEffect, useRef } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import styled from "styled-components";

import BottomActionBar from "../../components/bar/BottomActionBar";
import Chip from "../../components/button/Chip";
import CommonButton from "../../components/button/CommonButton";
import Header from "../../components/header/Header";
import CommonInput from "../../components/input/CommonInput";
import useRequestDraft from "../../hooks/useRequestDraft";
import formatNumber from "../../utils/formatNumber";
import ConditionSection from "./ConditionSection";

const MAX_BUDGET_DIGITS = 9; // 999,999,999원까지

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
  const {
    item,
    conditions,
    loadRequest,
    setBudget,
    toggleCondition,
    addCondition,
  } = useRequestDraft();

  const budgetRef = useRef(null);
  const nextCaretRef = useRef(null);

  // 기존 의뢰 수정이면 의뢰를 불러온다. 없는 의뢰면 홈으로 보낸다
  useEffect(() => {
    if (!requestId || item) return;
    if (!loadRequest(requestId)) navigate("/home", { replace: true });
  }, [requestId, item, loadRequest, navigate]);

  // 쉼표를 다시 붙이면 커서가 맨 뒤로 가므로, 고치던 자리로 되돌린다
  useLayoutEffect(() => {
    if (nextCaretRef.current === null) return;
    budgetRef.current.setSelectionRange(
      nextCaretRef.current,
      nextCaretRef.current,
    );
    nextCaretRef.current = null;
  });

  if (!item) {
    // 의뢰서를 보내기 전이면 (저장한 값도 없이 주소로 바로 들어온 경우) 의뢰 접수로 보낸다
    return requestId ? null : <Navigate to="/request/new" replace />;
  }

  const { budget, required, excluded } = conditions;
  const isBudgetFilled = Number(budget) > 0;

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

  // TODO(API): 의뢰 생성 / 조건 수정 API 연동
  // 기존 의뢰 수정이면 조건을 바꾸지 않았어도 다시 심사한다
  const handleSubmit = () => navigate("/request/review");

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
            onToggle={(id) => toggleCondition("required", id)}
            onAdd={(label) => addCondition("required", label)}
          />

          <ConditionSection
            title="제외 조건"
            conditions={excluded}
            onToggle={(id) => toggleCondition("excluded", id)}
            onAdd={(label) => addCondition("excluded", label)}
          />
        </Sections>
      </Main>

      <BottomActionBar>
        <CommonButton disabled={!isBudgetFilled} onClick={handleSubmit}>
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
