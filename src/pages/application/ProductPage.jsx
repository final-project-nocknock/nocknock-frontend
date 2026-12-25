import { useParams } from "react-router-dom";
import styled from "styled-components";

import Header from "../../components/header/Header";
import Toast from "../../components/toast/Toast";
import useApplicationDetail from "../../hooks/useApplicationDetail";
import formatNumber from "../../utils/formatNumber";

// 상품 상세: 광고 지원서의 상품 요약을 누르거나 들여보낸 직후에 본다
export default function ProductPage() {
  const { applicationId } = useParams();
  const application = useApplicationDetail(applicationId);

  // 불러오는 동안은 제목만 보인다
  if (!application) {
    return (
      <>
        <Header variant="back" title="상품 상세" hideDivider />
        <main aria-busy />
        <Toast />
      </>
    );
  }

  const { id, brand, name, price, image, detailImage, features, isUndecided } =
    application;
  const photos = [image, detailImage].filter(Boolean);

  return (
    <>
      <Header
        variant="back"
        title="상품 상세"
        hideDivider
        fallbackPath={isUndecided ? `/applications/${id}` : "/home"}
      />

      <main>
        <Photos>
          {photos.map((photo) => (
            <img key={photo} src={photo} alt="" />
          ))}
        </Photos>

        <Content>
          <Brand>{brand}</Brand>
          <Name>{name}</Name>
          <Price>{formatNumber(price)}원</Price>

          <dl>
            {features.map(({ label, value }) => (
              <Feature key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </Feature>
            ))}
          </dl>
        </Content>
      </main>

      <Toast />
    </>
  );
}

// 사진이 2장이면 같은 너비로 나란히 놓는다. 없으면 빈 칸으로 보인다
const Photos = styled.div`
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(0, 1fr);
  gap: 3px;
  min-height: 237px;

  &:empty {
    background: ${({ theme }) => theme.colors.fog};
  }

  & > img {
    width: 100%;
    height: 237px;
    background: ${({ theme }) => theme.colors.fog};
    object-fit: cover;
  }
`;

const Content = styled.div`
  padding: 23px ${({ theme }) => theme.layout.sidePadding} 40px;

  & > dl {
    margin: 19px 0 0;
  }
`;

const Brand = styled.p`
  color: ${({ theme }) => theme.colors.muted};
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
  letter-spacing: -0.3px;
`;

const Name = styled.h1`
  margin: 11px 0 14px;
  color: ${({ theme }) => theme.colors.ink};
  font-family: ${({ theme }) => theme.fonts.serif};
  font-size: 25px;
  font-weight: 600;
  line-height: 38px;
  letter-spacing: -1.5px;
  overflow-wrap: anywhere;
  word-break: keep-all;
`;

const Price = styled.p`
  color: ${({ theme }) => theme.colors.ink};
  font-size: 19px;
  font-weight: 700;
  line-height: 29px;
  letter-spacing: -0.4px;
`;

const Feature = styled.div`
  display: flex;
  padding: 4px 0 9px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.rule};
  line-height: 22px;
  letter-spacing: -0.4px;

  &:last-child {
    border-bottom: none;
  }

  & > dt {
    flex-shrink: 0;
    width: 113px;
    color: ${({ theme }) => theme.colors.muted};
    font-size: 13px;
  }

  & > dd {
    flex: 1;
    min-width: 0;
    margin: 0;
    color: ${({ theme }) => theme.colors.ink};
    font-size: 14px;
    overflow-wrap: anywhere;
  }
`;
