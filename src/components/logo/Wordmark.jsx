import styled, { css } from "styled-components";

// 워드마크 "Nock Nock."
// size: small(헤더) / large(시작 화면)
export default function Wordmark({ size = "small" }) {
  return <Text $size={size}>Nock Nock.</Text>;
}

const SIZES = {
  small: css`
    font-size: 29px;
    line-height: 34px;
    letter-spacing: -1px;
  `,
  large: css`
    font-size: 58px;
    line-height: 68px;
    letter-spacing: -2px;
  `,
};

const Text = styled.p`
  ${({ $size }) => SIZES[$size]}
  color: ${({ theme }) => theme.colors.ink};
  font-family: ${({ theme }) => theme.fonts.display};
  font-style: italic;
  font-weight: 400;
  white-space: nowrap;
`;
