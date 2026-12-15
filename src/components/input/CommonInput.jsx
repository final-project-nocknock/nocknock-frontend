import { useId } from "react";
import styled, { css } from "styled-components";

// 라벨이 있는 한 줄 입력창. 값은 부모가 관리한다
// variant: text(기본) / amount(금액, 큰 숫자 글꼴)
// unit: 오른쪽에 붙는 단위 (예: "원")
// error: 문구를 넘기면 에러 상태가 된다
// type, value, onChange, placeholder 등 input 기본 속성을 그대로 넘길 수 있다
export default function CommonInput({
  label,
  variant = "text",
  unit,
  error,
  ...props
}) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <Container>
      <Label htmlFor={id}>{label}</Label>
      <Field $hasError={Boolean(error)}>
        <Input
          inputMode={variant === "amount" ? "numeric" : undefined}
          {...props}
          id={id}
          $variant={variant}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
        />
        {unit && <Unit>{unit}</Unit>}
      </Field>
      {error && (
        <ErrorMessage id={errorId} role="alert">
          {error}
        </ErrorMessage>
      )}
    </Container>
  );
}

const VARIANTS = {
  text: css`
    ${({ theme }) => theme.typography.input}

    /* iOS는 글자가 16px보다 작으면 입력할 때 화면을 확대한다 */
    @supports (-webkit-touch-callout: none) {
      font-size: 16px;
    }
  `,
  amount: css`
    font-family: ${({ theme }) => theme.fonts.display};
    font-size: 25px;
    line-height: 34px;
    letter-spacing: -0.55px;
  `,
};

const Container = styled.div`
  width: 100%;
`;

const Label = styled.label`
  ${({ theme }) => theme.typography.label}
  display: block;
  margin-bottom: 10px;
  color: ${({ theme }) => theme.colors.ink};
`;

// TODO: 포커스, 에러 상태 디자인 나오면 수정
const Field = styled.div`
  display: flex;
  align-items: center;
  height: 45px;
  border: 1px solid
    ${({ $hasError, theme }) =>
      $hasError ? theme.colors.ink : theme.colors.rule};
  border-radius: 4px;
  background: ${({ theme }) => theme.colors.white};
  overflow: hidden;

  &:focus-within {
    border-color: ${({ theme }) => theme.colors.ink};
  }
`;

const Input = styled.input`
  ${({ $variant }) => VARIANTS[$variant]}
  flex: 1;
  min-width: 0;
  height: 100%;
  padding: 0 11px;
  border: none;
  outline: none;
  background: transparent;
  color: ${({ theme }) => theme.colors.ink};

  &::placeholder {
    color: ${({ theme }) => theme.colors.muted};
    opacity: 1;
  }

  /* 자동 완성했을 때 브라우저가 칠하는 배경색을 덮는다 */
  &:-webkit-autofill {
    box-shadow: inset 0 0 0 45px ${({ theme }) => theme.colors.white};
    -webkit-text-fill-color: ${({ theme }) => theme.colors.ink};
  }
`;

const Unit = styled.span`
  flex-shrink: 0;
  padding-right: 14px;
  color: ${({ theme }) => theme.colors.ink};
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.4px;
`;

const ErrorMessage = styled.p`
  ${({ theme }) => theme.typography.caption}
  margin-top: 6px;
  color: ${({ theme }) => theme.colors.ink};
`;
