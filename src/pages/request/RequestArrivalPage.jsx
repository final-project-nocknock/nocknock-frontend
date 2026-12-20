import { Navigate, useNavigate } from "react-router-dom";
import styled from "styled-components";

import arrivalTrayImage from "../../assets/images/photo/arrival-tray.webp";
import BottomActionBar from "../../components/bar/BottomActionBar";
import CommonButton from "../../components/button/CommonButton";
import ApplicationCard from "../../components/card/ApplicationCard";
import Header from "../../components/header/Header";
import { PASSED_APPLICATION_IDS } from "../../data/requestDummyData";
import useApplications from "../../hooks/useApplications";
import useRequestDraft from "../../hooks/useRequestDraft";

// 도착 지원서: 심사를 통과한 광고 지원서를 보여준다
export default function RequestArrivalPage() {
  const navigate = useNavigate();
  const { item } = useRequestDraft();
  const { applications: allApplications } = useApplications();

  // 의뢰서를 보내기 전이면 (새로고침 등으로 값이 없을 때) 의뢰 접수로 보낸다
  // TODO(API): 의뢰 id로 심사 결과를 조회하면 새로고침해도 이 화면을 보여줄 수 있다
  if (!item) return <Navigate to="/request/new" replace />;

  // TODO(API): 심사 결과 조회 API 연동 시 더미 데이터 교체
  const applications = allApplications.filter(
    ({ id, status }) =>
      PASSED_APPLICATION_IDS.includes(id) && status === "waiting",
  );
  if (applications.length === 0) {
    return <Navigate to="/request/empty" replace />;
  }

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
          {applications.map((application) => (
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
        <CommonButton onClick={() => openApplication(applications[0].id)}>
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
