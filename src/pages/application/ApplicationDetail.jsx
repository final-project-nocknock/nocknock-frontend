import { useEffect, useRef, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import styled from "styled-components";

import { admitKnock, returnKnock } from "../../api/knockApi";
import BottomActionBar from "../../components/bar/BottomActionBar";
import CommonButton from "../../components/button/CommonButton";
import Header from "../../components/header/Header";
import ChecklistRow from "../../components/list/ChecklistRow";
import ModalBase from "../../components/modal/ModalBase";
import Toast from "../../components/toast/Toast";
import useSwipe from "../../hooks/useSwipe";
import useToast from "../../hooks/useToast";
import formatBudget from "../../utils/formatBudget";
import formatNumber from "../../utils/formatNumber";
import withParticle from "../../utils/withParticle";
import PageDots from "./PageDots";
import ProductSummary from "./ProductSummary";
import ReturnReasonSheet from "./ReturnReasonSheet";

// 광고 지원서 한 건: 상품 요약과 의뢰 조건 확인. 같은 의뢰의 다른 지원서로 좌우로 넘긴다
// summaries: 결정을 기다리는 지원서 목록 (지금 보는 것 포함)
// onReturn(id): 돌려보낸 뒤 목록에서 빼도록 알린다
export default function ApplicationDetail({
  application,
  summaries,
  onReturn,
}) {
  const navigate = useNavigate();
  const { showToast } = useToast();

  // 결정을 보내는 중이거나 이미 결정해서 버튼을 꺼 둔다
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isReasonOpen, setIsReasonOpen] = useState(false);
  // 돌려보낸 결과. 예산을 낮출지 묻는 동안만 있다
  const [returned, setReturned] = useState(null);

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
  const siblings = summaries.filter((v) => v.requestId === requestId);
  const currentIndex = siblings.findIndex((v) => v.id === id);
  const previous = siblings[currentIndex - 1];
  const next = siblings[currentIndex + 1];

  // 지원서끼리 넘길 때는 기록을 쌓지 않는다. 뒤로가기를 누르면 홈으로 간다
  // 결정을 보내는 중에는 넘기지 않는다
  const openApplication = (target) => {
    if (!target || isSubmitting) return;
    navigate(`/applications/${target.id}`, { replace: true });
  };

  const swipeHandlers = useSwipe({
    onSwipeLeft: () => openApplication(next),
    onSwipeRight: () => openApplication(previous),
  });

  // 이미 결정한 지원서는 다시 열지 않는다
  if (!isUndecided) {
    return <Navigate to="/home" replace />;
  }

  const handleDecisionError = (error) => {
    // 로그인이 풀렸으면(COMMON401) 시작 화면으로 가므로 안내하지 않는다
    if (!isMountedRef.current || error.code === "COMMON401") return;

    setIsSubmitting(false);
    showToast(error.message);
    // 이미 결정했거나 사라진 지원서면 홈으로 보낸다. 그 밖의 실패는 다시 누르게 한다
    if (error.code === "KNOCK409" || error.code === "KNOCK404") {
      navigate("/home", { replace: true });
    }
  };

  // 들여보내기. 기록을 바꿔서 상품 상세에서 뒤로가기를 누르면 홈으로 간다
  const handleAdmit = async () => {
    setIsSubmitting(true);

    try {
      await admitKnock(id);
      // 기다리는 동안 뒤로가기 등으로 화면을 벗어났으면 이동하지 않는다
      if (!isMountedRef.current) return;

      showToast(`${brand}의 광고를 들였습니다.`);
      navigate(`/applications/${id}/product`, { replace: true });
    } catch (error) {
      handleDecisionError(error);
    }
  };

  // 안내를 띄우고 이 의뢰의 다음 지원서로 간다. 남은 지원서가 없으면 홈으로 간다
  const leave = ({ nextKnockId }, message) => {
    showToast(message);
    navigate(nextKnockId ? `/applications/${nextKnockId}` : "/home", {
      replace: true,
    });
  };

  const leaveReturned = (result) =>
    leave(
      result,
      `${withParticle(name, "을")} 돌려보냈습니다.\n같은 상품은 다시 올리지 않겠습니다.`,
    );

  const closeReasonSheet = () => {
    if (!isSubmitting) setIsReasonOpen(false);
  };

  // 돌려보내기. 가격이 이유면 서버가 예산을 제안한다
  const handleReturn = async (feedback) => {
    setIsSubmitting(true);

    try {
      const result = await returnKnock(id, feedback);
      onReturn(id);
      if (!isMountedRef.current) return;

      setIsReasonOpen(false);
      if (result.budgetSuggestion) {
        setReturned(result);
      } else {
        leaveReturned(result);
      }
    } catch (error) {
      // 창을 닫아서 안내가 보이게 한다
      setIsReasonOpen(false);
      handleDecisionError(error);
    }
  };

  // TODO(API): 기준 저장 API 연동
  const handleLowerBudget = () => {
    const { categoryName, suggestedBudget } = returned.budgetSuggestion;
    leave(
      returned,
      `${categoryName} 예산을 ${formatBudget(suggestedBudget)}으로 낮춰 두었습니다.`,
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
          disabled={isSubmitting}
          onClick={() => setIsReasonOpen(true)}
        >
          돌려보내기
        </CommonButton>
        <CommonButton disabled={isSubmitting} onClick={handleAdmit}>
          들여보내기
        </CommonButton>
      </BottomActionBar>

      {isReasonOpen && (
        <ReturnReasonSheet
          isSubmitting={isSubmitting}
          onClose={closeReasonSheet}
          onSubmit={handleReturn}
        />
      )}

      {returned && (
        <ModalBase
          title={`다음 ${withParticle(returned.budgetSuggestion.categoryName, "은")} ${formatBudget(returned.budgetSuggestion.suggestedBudget)}\n안에서 찾아볼까요?`}
          description={`이번 ${withParticle(name, "은")} ${formatNumber(returned.budgetSuggestion.productPrice)}원입니다.`}
          onClose={() => leaveReturned(returned)}
        >
          <CommonButton
            variant="secondary"
            onClick={() => leaveReturned(returned)}
          >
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
