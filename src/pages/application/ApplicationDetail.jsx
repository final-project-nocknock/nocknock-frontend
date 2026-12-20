import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import styled from "styled-components";

import BottomActionBar from "../../components/bar/BottomActionBar";
import CommonButton from "../../components/button/CommonButton";
import Header from "../../components/header/Header";
import ChecklistRow from "../../components/list/ChecklistRow";
import Toast from "../../components/toast/Toast";
import useApplications from "../../hooks/useApplications";
import useSwipe from "../../hooks/useSwipe";
import useToast from "../../hooks/useToast";
import withParticle from "../../utils/withParticle";
import PageDots from "./PageDots";
import ProductSummary from "./ProductSummary";
import ReturnReasonSheet from "./ReturnReasonSheet";

// 광고 지원서 한 건: 상품 요약과 의뢰 조건 확인. 같은 의뢰의 다른 지원서로 좌우로 넘긴다
export default function ApplicationDetail({ application }) {
  const navigate = useNavigate();
  const { applications, decideApplication } = useApplications();
  const { showToast } = useToast();

  // 결정한 뒤 다음 화면으로 넘어가기 전까지 이 화면을 그대로 둔다
  const [isDecided, setIsDecided] = useState(false);
  const [isReasonOpen, setIsReasonOpen] = useState(false);

  const { id, requestId, brand, name, color, price, image, checks, status } =
    application;

  // 같은 의뢰로 도착해 결정을 기다리는 지원서 (지금 보는 것 포함)
  const siblings = applications.filter(
    (v) => v.requestId === requestId && (v.status === "waiting" || v.id === id),
  );
  const currentIndex = siblings.findIndex((v) => v.id === id);
  const previous = siblings[currentIndex - 1];
  const next = siblings[currentIndex + 1];

  // 지원서끼리 넘길 때는 기록을 쌓지 않는다. 뒤로가기를 누르면 홈으로 간다
  const openApplication = (target) => {
    if (target) navigate(`/applications/${target.id}`, { replace: true });
  };

  const swipeHandlers = useSwipe({
    onSwipeLeft: () => openApplication(next),
    onSwipeRight: () => openApplication(previous),
  });

  // 이미 결정한 지원서는 다시 열지 않는다
  if (status !== "waiting" && !isDecided) {
    return <Navigate to="/home" replace />;
  }

  // 들여보내기. 기록을 바꿔서 상품 상세에서 뒤로가기를 누르면 홈으로 간다
  // TODO(API): 들여보내기 API 연동
  const handleAdmit = () => {
    setIsDecided(true);
    decideApplication(id, "admitted");
    showToast(`${brand}의 광고를 들였습니다.`);
    navigate(`/applications/${id}/product`, { replace: true });
  };

  // 안내를 띄우고 이 의뢰의 다음 지원서로 간다. 남은 지원서가 없으면 홈으로 간다
  const leave = (message) => {
    const target = next ?? previous;
    showToast(message);
    navigate(target ? `/applications/${target.id}` : "/home", {
      replace: true,
    });
  };

  const leaveReturned = () =>
    leave(
      `${withParticle(name, "을")} 돌려보냈습니다.\n같은 상품은 다시 올리지 않겠습니다.`,
    );

  // TODO(API): 돌려보내기 API 연동 (고른 이유와 메모 보내기)
  const handleReturn = () => {
    setIsDecided(true);
    setIsReasonOpen(false);
    decideApplication(id, "returned");
    leaveReturned();
  };

  return (
    <>
      <Header variant="back" title="광고 지원서" />

      <Main {...swipeHandlers}>
        <ProductSummary
          to={`/applications/${id}/product`}
          brand={brand}
          name={name}
          color={color}
          price={price}
          image={image}
        />

        <SectionTitle>의뢰 조건 확인</SectionTitle>
        <ul>
          {checks.map(({ label, value, isUnverified }, index) => (
            <ChecklistRow
              key={label}
              label={label}
              value={value}
              isUnverified={isUnverified}
              hideDivider={index === checks.length - 1}
            />
          ))}
        </ul>

        {siblings.length > 1 && (
          <PageDots
            count={siblings.length}
            currentIndex={currentIndex}
            onSelect={(index) => openApplication(siblings[index])}
          />
        )}
      </Main>

      <Toast hasActionBar />

      <BottomActionBar>
        <CommonButton variant="secondary" onClick={() => setIsReasonOpen(true)}>
          돌려보내기
        </CommonButton>
        <CommonButton onClick={handleAdmit}>들여보내기</CommonButton>
      </BottomActionBar>

      {isReasonOpen && (
        <ReturnReasonSheet
          onClose={() => setIsReasonOpen(false)}
          onSubmit={handleReturn}
        />
      )}
    </>
  );
}

// 세로 스크롤만 브라우저에 맡기고 좌우로 넘기기는 useSwipe가 처리한다
const Main = styled.main`
  padding: 37px ${({ theme }) => theme.layout.sidePadding} 40px;
  touch-action: pan-y;
`;

const SectionTitle = styled.h2`
  ${({ theme }) => theme.typography.sectionTitle}
  margin: 18px 0 6px;
  color: ${({ theme }) => theme.colors.ink};
`;
