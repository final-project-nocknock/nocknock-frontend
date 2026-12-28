import { useState } from "react";
import styled from "styled-components";

const MAX_LENGTH = 20;

// 조건 직접 입력 칸. 완료(Enter)를 누르거나 칸을 벗어나면 onAdd(조건 이름)를 부른다
// onAdd가 false를 돌려주면(추가하지 못함) 입력한 글자를 지우지 않는다
// label: 화면 읽기 프로그램용 이름 (예: "필수 조건 직접 입력")
export default function CustomConditionInput({ label, onAdd }) {
  const [value, setValue] = useState("");

  const add = () => {
    const trimmed = value.trim();
    if (trimmed && onAdd(trimmed) === false) return;
    setValue("");
  };

  const handleKeyDown = (e) => {
    // 한글 입력 중 Enter는 글자 조합을 끝내는 것이라 무시한다
    if (e.key !== "Enter" || e.nativeEvent.isComposing) return;
    e.preventDefault();
    add();
  };

  return (
    <Input
      type="text"
      aria-label={label}
      placeholder={"+  직접 입력 (20자 이내)"}
      maxLength={MAX_LENGTH}
      enterKeyHint="done"
      value={value}
      onChange={(e) => setValue(e.target.value)}
      onKeyDown={handleKeyDown}
      onBlur={add}
    />
  );
}

// TODO: 입력 중 모양 디자인 나오면 수정 (지금은 입력창처럼 검은 테두리)
const Input = styled.input`
  ${({ theme }) => theme.typography.caption}
  display: block;
  width: 100%;
  height: 36px;
  padding: 0 12px;
  border: none;
  border-radius: 4px;
  outline: none;
  background: ${({ theme }) => theme.colors.white};
  color: ${({ theme }) => theme.colors.ink};

  /* iOS는 글자가 16px보다 작으면 입력할 때 화면을 확대한다 */
  @supports (-webkit-touch-callout: none) {
    font-size: 16px;
  }

  &::placeholder {
    color: ${({ theme }) => theme.colors.muted};
    opacity: 1;
  }

  &:focus {
    box-shadow: inset 0 0 0 1px ${({ theme }) => theme.colors.ink};
  }
`;
