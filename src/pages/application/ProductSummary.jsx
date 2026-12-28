import { Link } from "react-router-dom";
import styled from "styled-components";

import detailIcon from "../../assets/images/icon/detail.svg";
import formatNumber from "../../utils/formatNumber";

// 광고 지원서 위쪽 상품 요약. 누르면 to(상품 상세)로 이동한다
// color: 없으면 상품명만 보인다
export default function ProductSummary({
  to,
  brand,
  name,
  color,
  price,
  image,
}) {
  return (
    <Container to={to}>
      <Photo src={image} alt="" />
      <Info>
        <Brand>{brand}</Brand>
        <Name>{color ? `${name}\n${color}` : name}</Name>
        <PriceRow>
          <Price>{formatNumber(price)}원</Price>
          <img src={detailIcon} alt="" />
        </PriceRow>
      </Info>
    </Container>
  );
}

const Container = styled(Link)`
  display: flex;
  gap: 13px;
`;

const Photo = styled.img`
  flex-shrink: 0;
  width: 130px;
  height: 152px;
  background: ${({ theme }) => theme.colors.fog};
  object-fit: cover;
`;

const Info = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: 9px 0 10px;
`;

const Brand = styled.p`
  color: ${({ theme }) => theme.colors.muted};
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  letter-spacing: -0.3px;
`;

const Name = styled.h1`
  margin: 6px 0;
  color: ${({ theme }) => theme.colors.ink};
  font-family: ${({ theme }) => theme.fonts.serif};
  font-size: 18px;
  font-weight: 600;
  line-height: 26px;
  letter-spacing: -0.8px;
  overflow-wrap: anywhere;
  white-space: pre-line;
  word-break: keep-all;
`;

const PriceRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: auto;
`;

const Price = styled.p`
  color: ${({ theme }) => theme.colors.ink};
  font-size: 15px;
  font-weight: 700;
  line-height: 22px;
  letter-spacing: -0.4px;
`;
