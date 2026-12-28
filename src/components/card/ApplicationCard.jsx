import { Link } from "react-router-dom";
import styled from "styled-components";

import formatNumber from "../../utils/formatNumber";

// 도착한 광고 지원서 한 건. 누르면 to로 이동한다
// price: 숫자로 넘긴다 (198000 → 198,000원)
// 카드 사이 간격은 쓰는 화면에서 정한다 (디자인 기준 10px)
export default function ApplicationCard({ to, brand, name, price, image }) {
  return (
    <Card to={to}>
      <Info>
        <Brand>{brand}</Brand>
        <Name>{name}</Name>
        <Price>{formatNumber(price)}원</Price>
      </Info>
      <Photo>{image && <img src={image} alt="" />}</Photo>
    </Card>
  );
}

const Card = styled(Link)`
  position: relative;
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 14px;
  background: ${({ theme }) => theme.colors.white};

  &::before {
    content: "";
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    height: 2px;
    background: ${({ theme }) => theme.colors.ink};
  }
`;

const Info = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 9px;
  /* 긴 이름이 카드와 화면 너비를 늘리지 않게 한다 (실제 너비는 flex가 정한다) */
  width: 0;
  min-width: 0;

  /* 긴 이름은 한 줄로 줄인다 */
  & > p {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`;

const Brand = styled.p`
  ${({ theme }) => theme.typography.cardTitle}
  color: ${({ theme }) => theme.colors.ink};
`;

const Name = styled.p`
  color: ${({ theme }) => theme.colors.body};
  font-size: 13px;
  line-height: 20px;
`;

const Price = styled.p`
  color: ${({ theme }) => theme.colors.muted};
  font-size: 12px;
  line-height: 19px;
`;

const Photo = styled.div`
  flex-shrink: 0;
  width: 84px;
  height: 84px;
  background: ${({ theme }) => theme.colors.fog};

  & > img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;
