import { useState } from "react";
import styled from "styled-components";

import checkIcon from "../../assets/images/icon/check.svg";
import CommonButton from "../../components/button/CommonButton";
import BottomSheet from "../../components/modal/BottomSheet";

const RETURN_REASONS = [
  { id: "price", label: "가격이 부담스러워요" },
  { id: "brand", label: "이 브랜드는 원하지 않아요" },
  { id: "design", label: "디자인이 취향과 달라요" },
  { id: "similar", label: "비슷한 패딩이 있어요" },
  { id: "condition", label: "부탁한 조건과 달라요" },
  { id: "other", label: "다른 이유가 있어요" },
];

const MAX_MEMO_LENGTH = 50;

// 돌려보내기 이유 선택 바텀시트. 여러 개 고를 수 있다
// onSubmit({ reasons, memo }): reasons는 고른 이유의 id 목록. 건너뛰면 빈 목록
export default function ReturnReasonSheet({ onClose, onSubmit }) {
  const [reasons, setReasons] = useState([]);
  const [memo, setMemo] = useState("");

  const hasOther = reasons.includes("other");

  const toggleReason = (id) =>
    setReasons((prev) =>
      prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id],
    );

  return (
    <BottomSheet
      title="어떤 점이 마음에 걸리셨나요?"
      onClose={onClose}
      actions={
        <>
          <CommonButton
            variant="secondary"
            onClick={() => onSubmit({ reasons: [], memo: "" })}
          >
            건너뛰기
          </CommonButton>
          <CommonButton
            disabled={reasons.length === 0}
            onClick={() =>
              onSubmit({ reasons, memo: hasOther ? memo.trim() : "" })
            }
          >
            보내기
          </CommonButton>
        </>
      }
    >
      <Content>
        {RETURN_REASONS.map(({ id, label }) => (
          <Reason key={id}>
            <input
              type="checkbox"
              checked={reasons.includes(id)}
              onChange={() => toggleReason(id)}
            />
            {label}
          </Reason>
        ))}

        {/* "다른 이유가 있어요"를 골랐을 때만 적을 수 있다 */}
        <MemoInput
          type="text"
          aria-label="다른 이유"
          placeholder="다른 이유를 들려주세요"
          maxLength={MAX_MEMO_LENGTH}
          disabled={!hasOther}
          value={memo}
          onChange={(e) => setMemo(e.target.value)}
        />
      </Content>
    </BottomSheet>
  );
}

const Content = styled.div`
  padding: 12px ${({ theme }) => theme.layout.sidePadding} 22px;
`;

const Reason = styled.label`
  display: flex;
  align-items: center;
  gap: 12px;
  height: 42px;
  color: ${({ theme }) => theme.colors.body};
  font-size: 15px;
  letter-spacing: -0.15px;
  cursor: pointer;

  &:has(input:checked) {
    color: ${({ theme }) => theme.colors.ink};
    font-weight: 500;
  }

  & > input {
    flex-shrink: 0;
    width: 22px;
    height: 22px;
    margin: 0;
    border: 1.5px solid ${({ theme }) => theme.colors.ash};
    border-radius: 4px;
    background: ${({ theme }) => theme.colors.white};
    appearance: none;
    cursor: pointer;
  }

  & > input:checked {
    border: none;
    background: url("${checkIcon}") center / 22px 22px no-repeat;
  }
`;

const MemoInput = styled.input`
  ${({ theme }) => theme.typography.body13}
  display: block;
  width: 100%;
  height: 54px;
  margin-top: 6px;
  padding: 0 11px;
  border: 1px solid ${({ theme }) => theme.colors.rule};
  border-radius: 4px;
  outline: none;
  background: ${({ theme }) => theme.colors.white};
  color: ${({ theme }) => theme.colors.ink};

  /* iOS는 글자가 16px보다 작으면 입력할 때 화면을 확대한다 */
  @supports (-webkit-touch-callout: none) {
    font-size: 16px;
  }

  &:focus {
    border-color: ${({ theme }) => theme.colors.ink};
  }

  &::placeholder {
    color: ${({ theme }) => theme.colors.muted};
    opacity: 1;
  }
`;
