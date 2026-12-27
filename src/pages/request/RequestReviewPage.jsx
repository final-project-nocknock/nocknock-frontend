import { useEffect } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import styled from "styled-components";

import { getNeed } from "../../api/needApi";
import reviewLettersImage from "../../assets/images/photo/review-letters.webp";
import Header from "../../components/header/Header";
import useRequestDraft from "../../hooks/useRequestDraft";
import useToast from "../../hooks/useToast";
import LoadingDots from "./LoadingDots";

const MIN_LOADING = 2200; // 로딩 화면을 보여주는 최소 시간. 피그마 프로토타입 기준 (141:1791)
const POLL_INTERVAL = 2000; // 심사 상태를 다시 확인하는 간격
const MAX_WAIT = 90000; // 이보다 오래 걸리면 심사 실패로 본다
const MAX_ERRORS = 3; // 상태 확인이 연달아 이만큼 실패하면 심사 실패로 본다

const FAILED_MESSAGE =
  "심사를 마치지 못했습니다.\n잠시 후 다시 맡겨 주시겠습니까?";

// 심사 로딩: 출입 조건에 맞는 광고를 고르는 동안 보여준다
// 심사가 끝났는지 2초마다 확인하고, 끝나면 결과 화면으로 바꿔서 이동한다 (폰의 뒤로가기로 이 화면에 돌아오지 않게)
export default function RequestReviewPage() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { item, needId } = useRequestDraft();

  useEffect(() => {
    if (!item || !needId) return undefined;

    const startedAt = Date.now();
    let timer = null;
    let errorCount = 0;
    let ignore = false;

    // 결과가 빨리 나와도 로딩 화면은 최소 시간만큼 보여준다
    const showResult = (path) => {
      const wait = Math.max(0, startedAt + MIN_LOADING - Date.now());
      timer = setTimeout(() => navigate(path, { replace: true }), wait);
    };

    // 심사 실패: 통과 0건으로 보여주지 않고 출입 조건으로 돌아가 다시 맡기게 한다
    // 바로 앞 기록이 출입 조건이라 돌아간다. 앞 기록이 없으면 출입 조건으로 바꿔서 이동한다
    const showFailure = () => {
      showToast(FAILED_MESSAGE);
      if (window.history.state?.idx > 0) {
        navigate(-1);
      } else {
        navigate("/request/conditions", { replace: true });
      }
    };

    const check = async () => {
      try {
        const { latestReview } = await getNeed(needId);
        if (ignore) return;
        errorCount = 0;

        if (latestReview.status === "COMPLETED") {
          showResult(
            latestReview.knockCount > 0 ? "/request/arrival" : "/request/empty",
          );
          return;
        }
        if (latestReview.status === "FAILED") {
          showFailure();
          return;
        }
      } catch (error) {
        if (ignore) return;
        // 로그인이 풀렸으면(COMMON401) 시작 화면으로 가므로 안내하지 않는다
        if (error.code === "COMMON401") return;
        // 의뢰가 없어졌으면 홈으로 보낸다
        if (error.code === "NEED404") {
          showToast(error.message);
          navigate("/home", { replace: true });
          return;
        }
        // 네트워크 오류 등은 몇 번까지 넘기고 다음 확인을 기다린다
        errorCount += 1;
        if (errorCount >= MAX_ERRORS) {
          showFailure();
          return;
        }
      }

      if (Date.now() - startedAt >= MAX_WAIT) {
        showFailure();
        return;
      }
      timer = setTimeout(check, POLL_INTERVAL);
    };

    check();

    // 기다리는 중에 화면을 벗어나면 확인을 멈춘다. 의뢰는 이미 등록되어 홈에 남는다
    return () => {
      ignore = true;
      clearTimeout(timer);
    };
  }, [item, needId, navigate, showToast]);

  // 의뢰서를 보내기 전이면 (저장한 값도 없이 주소로 바로 들어온 경우) 의뢰 접수로 보낸다
  if (!item) return <Navigate to="/request/new" replace />;
  // 아직 심사를 맡기지 않았으면 출입 조건으로 보낸다
  if (!needId) return <Navigate to="/request/conditions" replace />;

  return (
    <>
      <Header variant="title" title="지원서 심사" />

      <Main>
        <Title>{"지원서를 한 장씩\n살피고 있습니다."}</Title>
        <Photo src={reviewLettersImage} alt="" />
        <Dots>
          <LoadingDots />
        </Dots>
      </Main>
    </>
  );
}

const Main = styled.main`
  padding-bottom: 40px;
`;

const Title = styled.h1`
  ${({ theme }) => theme.typography.title}
  padding: 30px ${({ theme }) => theme.layout.sidePadding} 52px;
  color: ${({ theme }) => theme.colors.ink};
  white-space: pre-line;
`;

const Photo = styled.img`
  display: block;
  width: 100%;
  height: 230px;
  background: ${({ theme }) => theme.colors.fog};
  object-fit: cover;
`;

const Dots = styled.div`
  display: flex;
  justify-content: center;
  margin-top: 32px;
`;
