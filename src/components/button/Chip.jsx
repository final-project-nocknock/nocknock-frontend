import styled, { css } from "styled-components";

// 누르면 선택되는 칩. 선택 상태는 부모가 관리한다
// size: small(조건) / medium(품목)
// children: 글자만 넣는다
// 칩 사이 간격은 쓰는 화면에서 정한다
export default function Chip({
  size = "small",
  isSelected = false,
  children,
  ...props
}) {
  return (
    <Button
      type="button"
      aria-pressed={isSelected}
      $size={size}
      $isSelected={isSelected}
      {...props}
    >
      <Text data-text={children}>{children}</Text>
    </Button>
  );
}

const SIZES = {
  small: css`
    min-height: 34px;
    padding: 6px 12px;
    font-size: 13px;
    line-height: 20px;
    letter-spacing: -0.13px;
  `,
  medium: css`
    min-height: 37px;
    padding: 7px 12px;
    font-size: 14px;
    line-height: 21px;
    letter-spacing: -0.14px;
  `,
};

const Button = styled.button`
  ${({ $size }) => SIZES[$size]}
  max-width: 100%;
  border: 1px solid
    ${({ $isSelected, theme }) =>
      $isSelected ? theme.colors.ink : theme.colors.rule};
  border-radius: 6px;
  background: ${({ $isSelected, theme }) =>
    $isSelected ? theme.colors.ink : theme.colors.white};
  color: ${({ $isSelected, theme }) =>
    $isSelected ? theme.colors.white : theme.colors.body};
  font-weight: ${({ $isSelected }) => ($isSelected ? 700 : 400)};
`;

// 선택하면 글자가 굵어지면서 옆 칩이 밀리지 않도록, 굵은 글자 너비만큼 자리를 잡아 둔다
const Text = styled.span`
  display: grid;
  justify-items: center;
  overflow-wrap: anywhere;

  &::after {
    content: attr(data-text);
    height: 0;
    overflow: hidden;
    font-weight: 700;
    visibility: hidden;
  }
`;
