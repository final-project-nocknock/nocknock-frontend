import { useEffect } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import styled from "styled-components";

import reviewLettersImage from "../../assets/images/photo/review-letters.webp";
import Header from "../../components/header/Header";
import { PASSED_APPLICATION_IDS } from "../../data/requestDummyData";
import useApplications from "../../hooks/useApplications";
import useRequestDraft from "../../hooks/useRequestDraft";
import LoadingDots from "./LoadingDots";

const REVIEW_DELAY = 2200; // 피그마 프로토타입 기준 (141:1791)

// 심사 로딩: 출입 조건에 맞는 광고를 고르는 동안 보여준다
// 끝나면 결과 화면으로 바꿔서 이동한다 (폰의 뒤로가기로 이 화면에 돌아오지 않게)
export default function RequestReviewPage() {
  const navigate = useNavigate();
  const { item } = useRequestDraft();
  const { applications } = useApplications();

  // 이미 결정한 지원서는 다시 올리지 않는다
  const hasPassed = applications.some(
    ({ id, status }) =>
      PASSED_APPLICATION_IDS.includes(id) && status === "waiting",
  );

  // TODO(API): 심사 요청 API 연동 (끝났는지 확인하는 방식은 백엔드와 정함)
  useEffect(() => {
    if (!item) return undefined;

    const timer = setTimeout(() => {
      const resultPath = hasPassed ? "/request/arrival" : "/request/empty";
      navigate(resultPath, { replace: true });
    }, REVIEW_DELAY);

    // 기다리는 중에 화면을 벗어나면 결과 화면으로 넘어가지 않는다
    return () => clearTimeout(timer);
  }, [item, hasPassed, navigate]);

  // 의뢰서를 보내기 전이면 (저장한 값도 없이 주소로 바로 들어온 경우) 의뢰 접수로 보낸다
  if (!item) return <Navigate to="/request/new" replace />;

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
