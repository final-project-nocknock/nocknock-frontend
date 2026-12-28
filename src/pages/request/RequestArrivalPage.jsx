import { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import styled from "styled-components";

import { getKnocks } from "../../api/knockApi";
import { getNeed } from "../../api/needApi";
import arrivalTrayImage from "../../assets/images/photo/arrival-tray.webp";
import BottomActionBar from "../../components/bar/BottomActionBar";
import CommonButton from "../../components/button/CommonButton";
import ApplicationCard from "../../components/card/ApplicationCard";
import Header from "../../components/header/Header";
import useRequestDraft from "../../hooks/useRequestDraft";
import useToast from "../../hooks/useToast";
import { toApplicationSummary } from "../../utils/knockMapper";

// 도착 지원서: 이번 심사를 통과해 결정을 기다리는 광고 지원서를 보여준다
// 의뢰의 최신 심사로 지원서를 불러와서, 새로고침해도 같은 지원서가 나온다
export default function RequestArrivalPage() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { item, needId } = useRequestDraft();
  // null이면 아직 불러오는 중이다
  const [applications, setApplications] = useState(null);

  useEffect(() => {
    if (!item || !needId) return undefined;

    let ignore = false;
    const load = async () => {
      try {
        const { latestReview } = await getNeed(needId);
        if (ignore) return;
        // 아직 심사 중이거나 실패했으면(주소로 바로 들어온 경우) 심사 로딩에서 처리한다
        if (latestReview.status !== "COMPLETED") {
          navigate("/request/review", { replace: true });
          return;
        }

        const { knocks } = await getKnocks(latestReview.reviewId);
        if (!ignore) setApplications(knocks.map(toApplicationSummary));
      } catch (error) {
        if (ignore) return;
        // 로그인이 풀렸으면(COMMON401) 시작 화면으로 가므로 안내하지 않는다
        if (error.code === "COMMON401") return;

        // 의뢰는 등록되어 있어서 홈에서 지원서를 다시 볼 수 있다
        showToast(error.message);
        navigate("/home", { replace: true });
      }
    };
    load();

    return () => {
      ignore = true;
    };
  }, [item, needId, navigate, showToast]);

  // 의뢰서를 보내기 전이면 (저장한 값도 없이 주소로 바로 들어온 경우) 의뢰 접수로 보낸다
  if (!item) return <Navigate to="/request/new" replace />;
  // 아직 심사를 맡기지 않았으면 출입 조건으로 보낸다
  if (!needId) return <Navigate to="/request/conditions" replace />;

  // 지원서를 모두 결정한 뒤 다시 들어오면 남은 지원서가 없어서 홈으로 보낸다
  if (applications?.length === 0) return <Navigate to="/home" replace />;

  const goHome = () => navigate("/home", { replace: true });

  // 이 화면 기록을 홈으로 바꾼 뒤 지원서로 간다
  // 광고 지원서에서 뒤로가기를 누르면 홈으로 가고, 결정하지 않은 광고는 홈에 남는다
  // TODO: 기획 확정되면 수정 (피그마 프로토타입은 뒤로가기로 도착 지원서에 돌아온다)
  const openApplication = async (applicationId) => {
    // 홈으로 바꾸는 이동이 끝난 뒤에 이동해야 기록이 [홈 → 지원서]로 남는다
    await navigate("/home", { replace: true });
    navigate(`/applications/${applicationId}`);
  };

  // 카드(링크)의 기본 이동을 막고 위와 같은 순서로 이동한다
  // ApplicationCard는 onClick을 받지 않아서 감싼 li에서 먼저 받는다
  const handleCardClick = (e, applicationId) => {
    e.preventDefault();
    openApplication(applicationId);
  };

  return (
    <>
      <Header variant="back" title="도착 지원서" onBack={goHome} />

      <Main>
        <Knock>똑똑!</Knock>
        <Title>실례지만, 광고입니다.</Title>
        <Photo src={arrivalTrayImage} alt="" />

        <Cards>
          {applications?.map((application) => (
            <li
              key={application.id}
              onClickCapture={(e) => handleCardClick(e, application.id)}
            >
              <ApplicationCard
                to={`/applications/${application.id}`}
                brand={application.brand}
                name={application.name}
                price={application.price}
                image={application.image}
              />
            </li>
          ))}
        </Cards>
      </Main>

      <BottomActionBar>
        <CommonButton variant="secondary" onClick={goHome}>
          문 앞에 두기
        </CommonButton>
        {/* 불러오는 동안은 꺼 둔다 */}
        <CommonButton
          disabled={!applications}
          onClick={() => openApplication(applications[0].id)}
        >
          지원서 열어보기
        </CommonButton>
      </BottomActionBar>
    </>
  );
}

const Main = styled.main`
  padding: 19px 0 40px;
`;

const Knock = styled.p`
  ${({ theme }) => theme.typography.display}
  padding: 0 ${({ theme }) => theme.layout.sidePadding};
  color: ${({ theme }) => theme.colors.ink};
`;

// title 스타일에서 줄높이만 36px (141:1671)
const Title = styled.h1`
  ${({ theme }) => theme.typography.title}
  margin-top: 9px;
  padding: 0 ${({ theme }) => theme.layout.sidePadding};
  color: ${({ theme }) => theme.colors.ink};
  line-height: 36px;
`;

const Photo = styled.img`
  display: block;
  width: 100%;
  height: 204px;
  margin-top: 26px;
  background: ${({ theme }) => theme.colors.fog};
  object-fit: cover;
`;

const Cards = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 20px;
  padding: 0 ${({ theme }) => theme.layout.sidePadding};
`;
