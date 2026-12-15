import styled, { css } from "styled-components";

// 기본 버튼. 너비는 부모에 맞춰 늘어난다
// variant: primary(검은 배경) / secondary(테두리)
// disabled, onClick 등 버튼 기본 속성을 그대로 넘길 수 있다
export default function CommonButton({
  variant = "primary",
  type = "button",
  children,
  ...props
}) {
  return (
    <Button type={type} $variant={variant} {...props}>
      {children}
    </Button>
  );
}

const VARIANTS = {
  primary: css`
    background: ${({ theme }) => theme.colors.ink};
    color: ${({ theme }) => theme.colors.white};
  `,
  secondary: css`
    border: 1px solid ${({ theme }) => theme.colors.rule};
    background: ${({ theme }) => theme.colors.paper};
    color: ${({ theme }) => theme.colors.ink};
  `,
};

const Button = styled.button`
  ${({ theme }) => theme.typography.button}
  width: 100%;
  height: 52px;
  border-radius: 6px;
  ${({ $variant }) => VARIANTS[$variant]}

  &:disabled {
    border: none;
    background: ${({ theme }) => theme.colors.dim};
    color: ${({ theme }) => theme.colors.muted};
    cursor: default;
  }
`;
