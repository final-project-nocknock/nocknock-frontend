import { useEffect, useRef, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import styled from "styled-components";

import { admitKnock } from "../../api/knockApi";
import BottomActionBar from "../../components/bar/BottomActionBar";
import CommonButton from "../../components/button/CommonButton";
import Header from "../../components/header/Header";
import ChecklistRow from "../../components/list/ChecklistRow";
import ModalBase from "../../components/modal/ModalBase";
import Toast from "../../components/toast/Toast";
import useApplications from "../../hooks/useApplications";
import useSwipe from "../../hooks/useSwipe";
import useToast from "../../hooks/useToast";
import formatBudget from "../../utils/formatBudget";
import formatNumber from "../../utils/formatNumber";
import withParticle from "../../utils/withParticle";
import PageDots from "./PageDots";
import ProductSummary from "./ProductSummary";
import ReturnReasonSheet from "./ReturnReasonSheet";

const BUDGET_UNIT = 10000;

// 상품 가격 바로 아래 만 원 단위: 198000 → 190000, 190000 → 180000
const getLowerBudget = (price) =>
  (Math.ceil(price / BUDGET_UNIT) - 1) * BUDGET_UNIT;

// 광고 지원서 한 건: 상품 요약과 의뢰 조건 확인. 같은 의뢰의 다른 지원서로 좌우로 넘긴다
// summaries: 결정을 기다리는 지원서 목록
export default function ApplicationDetail({ application, summaries }) {
  const navigate = useNavigate();
  const { requests, returnedIds, returnApplication, changeBudget } =
    useApplications();
  const { showToast } = useToast();

  // 결정한 뒤 다음 화면으로 넘어가기 전까지 이 화면을 그대로 둔다
  const [isDecided, setIsDecided] = useState(false);
  const [isAdmitting, setIsAdmitting] = useState(false);
  const [isReasonOpen, setIsReasonOpen] = useState(false);
  const [isBudgetOpen, setIsBudgetOpen] = useState(false);

  const isMountedRef = useRef(false);
  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  const {
    id,
    requestId,
    brand,
    name,
    color,
    price,
    image,
    checks,
    isUndecided,
  } = application;

  // 같은 의뢰로 도착해 결정을 기다리는 지원서 (지금 보는 것 포함)
  const siblings = summaries.filter(
    (v) =>
      v.requestId === requestId && (!returnedIds.includes(v.id) || v.id === id),
  );
  const currentIndex = siblings.findIndex((v) => v.id === id);
  const previous = siblings[currentIndex - 1];
  const next = siblings[currentIndex + 1];

  // 지원서끼리 넘길 때는 기록을 쌓지 않는다. 뒤로가기를 누르면 홈으로 간다
  // 들여보내는 중에는 넘기지 않는다
  const openApplication = (target) => {
    if (!target || isAdmitting) return;
    navigate(`/applications/${target.id}`, { replace: true });
  };

  const swipeHandlers = useSwipe({
    onSwipeLeft: () => openApplication(next),
    onSwipeRight: () => openApplication(previous),
  });

  // 이미 결정한 지원서는 다시 열지 않는다
  if ((!isUndecided || returnedIds.includes(id)) && !isDecided) {
    return <Navigate to="/home" replace />;
  }

  // 들여보내기. 기록을 바꿔서 상품 상세에서 뒤로가기를 누르면 홈으로 간다
  const handleAdmit = async () => {
    setIsAdmitting(true);

    try {
      await admitKnock(id);
      // 기다리는 동안 뒤로가기 등으로 화면을 벗어났으면 이동하지 않는다
      if (!isMountedRef.current) return;

      showToast(`${brand}의 광고를 들였습니다.`);
      navigate(`/applications/${id}/product`, { replace: true });
    } catch (error) {
      // 로그인이 풀렸으면(COMMON401) 시작 화면으로 가므로 안내하지 않는다
      if (!isMountedRef.current || error.code === "COMMON401") return;

      setIsAdmitting(false);
      showToast(error.message);
      // 이미 결정했거나 사라진 지원서면 홈으로 보낸다. 그 밖의 실패는 다시 누르게 한다
      if (error.code === "KNOCK409" || error.code === "KNOCK404") {
        navigate("/home", { replace: true });
      }
    }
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

  // 가격이 이유일 때 제안할 예산. 지금 예산보다 낮아질 때만 묻는다
  const request = requests.find((v) => v.id === requestId);
  const lowerBudget = getLowerBudget(price);
  const canLowerBudget =
    lowerBudget > 0 && lowerBudget < request?.conditions.budget;

  // TODO(API): 돌려보내기 API 연동 (고른 이유와 메모 보내기)
  const handleReturn = ({ reasons }) => {
    setIsDecided(true);
    setIsReasonOpen(false);
    returnApplication(id);

    if (reasons.includes("price") && canLowerBudget) {
      setIsBudgetOpen(true);
    } else {
      leaveReturned();
    }
  };

  // TODO(API): 기준 저장 API 연동
  const handleLowerBudget = () => {
    changeBudget(requestId, lowerBudget);
    leave(
      `${request.item} 예산을 ${formatBudget(lowerBudget)}으로 낮춰 두었습니다.`,
    );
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
        <CommonButton
          variant="secondary"
          disabled={isAdmitting}
          onClick={() => setIsReasonOpen(true)}
        >
          돌려보내기
        </CommonButton>
        <CommonButton disabled={isAdmitting} onClick={handleAdmit}>
          들여보내기
        </CommonButton>
      </BottomActionBar>

      {isReasonOpen && (
        <ReturnReasonSheet
          onClose={() => setIsReasonOpen(false)}
          onSubmit={handleReturn}
        />
      )}

      {isBudgetOpen && (
        <ModalBase
          title={`다음 ${withParticle(request.item, "은")} ${formatBudget(lowerBudget)}\n안에서 찾아볼까요?`}
          description={`이번 ${withParticle(name, "은")} ${formatNumber(price)}원입니다.`}
          onClose={leaveReturned}
        >
          <CommonButton variant="secondary" onClick={leaveReturned}>
            유지하기
          </CommonButton>
          <CommonButton onClick={handleLowerBudget}>낮추기</CommonButton>
        </ModalBase>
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
