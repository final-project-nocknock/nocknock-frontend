import styled from "styled-components";

// 집사가 정리한 의뢰서: 남기신 말씀 + 의뢰 품목. 아래쪽은 물결 테두리
export default function RequestSheet({ text, item }) {
  return (
    <Sheet>
      <Label>남기신 말씀</Label>
      <Quote>“{text}”</Quote>
      <ItemRow>
        <ItemLabel>의뢰 품목</ItemLabel>
        <ItemName>{item}</ItemName>
      </ItemRow>
    </Sheet>
  );
}

const Sheet = styled.div`
  position: relative;
  padding: 21px 16px 43px;
  border-top: 2px solid ${({ theme }) => theme.colors.ink};
  border-bottom: 1px solid ${({ theme }) => theme.colors.ink};
  background: ${({ theme }) => theme.colors.white};

  /* 물결 테두리: 아래 구분선에 걸친 반원. 화면 너비에 맞춰 반원 개수가 정해진다 */
  &::after {
    content: "";
    position: absolute;
    top: calc(100% + 1px);
    right: 0;
    left: 0;
    height: 8px;
    background: radial-gradient(
        circle at 50% 0,
        transparent 6.5px,
        ${({ theme }) => theme.colors.ash} 7px,
        ${({ theme }) => theme.colors.ash} 7.5px,
        transparent 8px
      )
      0 0 / 16px 8px round no-repeat;
  }
`;

const Label = styled.p`
  color: ${({ theme }) => theme.colors.muted};
  font-size: 12px;
  line-height: 17px;
  letter-spacing: -0.4px;
`;

const Quote = styled.p`
  margin: 7px 0 24px;
  color: ${({ theme }) => theme.colors.ink};
  font-family: ${({ theme }) => theme.fonts.serif};
  font-size: 22px;
  font-weight: 600;
  line-height: 33px;
  letter-spacing: -1.5px;
  word-break: keep-all;
  overflow-wrap: anywhere;
`;

const ItemRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding-top: 22px;
  border-top: 1px solid ${({ theme }) => theme.colors.rule};
`;

const ItemLabel = styled.p`
  flex-shrink: 0;
  color: ${({ theme }) => theme.colors.muted};
  font-size: 13px;
  line-height: 19px;
  letter-spacing: -0.4px;
`;

const ItemName = styled.p`
  color: ${({ theme }) => theme.colors.ink};
  font-size: 17px;
  font-weight: 700;
  line-height: 24px;
  letter-spacing: -0.4px;
  text-align: right;
  overflow-wrap: anywhere;
`;
