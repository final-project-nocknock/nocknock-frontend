import { useLayoutEffect, useRef } from "react";
import styled from "styled-components";

// 의뢰 내용 입력 카드: 여러 줄 입력 + 글자 수. 글이 길어지면 칸이 늘어난다
// value, onChange, placeholder 등 textarea 기본 속성을 그대로 넘길 수 있다
export default function RequestTextField({ value, maxLength = 100, ...props }) {
  const textareaRef = useRef(null);

  // 줄 수에 맞춰 높이를 다시 잰다 (scrollHeight에는 밑줄 두께가 빠져 있어 더한다)
  useLayoutEffect(() => {
    const textarea = textareaRef.current;
    textarea.style.height = "auto";
    const borderHeight = textarea.offsetHeight - textarea.clientHeight;
    textarea.style.height = `${textarea.scrollHeight + borderHeight}px`;
  }, [value]);

  return (
    <Card>
      <Textarea
        ref={textareaRef}
        rows={1}
        value={value}
        maxLength={maxLength}
        {...props}
      />
      <Count aria-hidden="true">
        {value.length} / {maxLength}
      </Count>
    </Card>
  );
}

const Card = styled.div`
  padding: 25px 16px 23px;
  border-radius: 5px;
  background: ${({ theme }) => theme.colors.white};
`;

// 밑줄은 입력 글자 22px 아래에 있다
const Textarea = styled.textarea`
  display: block;
  width: 100%;
  min-height: 51px;
  padding: 0 0 22px;
  overflow: hidden;
  border: none;
  border-bottom: 1px solid ${({ theme }) => theme.colors.rule};
  border-radius: 0;
  outline: none;
  background: transparent;
  color: ${({ theme }) => theme.colors.ink};
  font-size: 18px;
  line-height: 28px;
  letter-spacing: -0.4px;
  resize: none;
  word-break: keep-all;
  overflow-wrap: anywhere;

  &::placeholder {
    color: ${({ theme }) => theme.colors.muted};
    opacity: 1;
  }
`;

const Count = styled.p`
  margin-top: 26px;
  color: ${({ theme }) => theme.colors.muted};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 11px;
  line-height: 15px;
  letter-spacing: 0.2px;
  text-align: right;
`;
