import { Navigate, useNavigate } from "react-router-dom";
import styled from "styled-components";

import BottomActionBar from "../../components/bar/BottomActionBar";
import CommonButton from "../../components/button/CommonButton";
import Header from "../../components/header/Header";
import Toast from "../../components/toast/Toast";
import useRequestDraft from "../../hooks/useRequestDraft";
import withParticle from "../../utils/withParticle";
import RequestSheet from "./RequestSheet";

// 의뢰 확인: 집사가 정리한 의뢰서를 보고 접수할지 정한다
export default function RequestConfirmPage() {
  const navigate = useNavigate();
  const { text, item } = useRequestDraft();

  // 의뢰서를 보내기 전이면 (저장한 값도 없이 주소로 바로 들어온 경우) 의뢰 접수로 보낸다
  if (!item) return <Navigate to="/request/new" replace />;

  return (
    <>
      <Header variant="back" title="의뢰 확인" />

      <Main>
        <Title>{`${withParticle(item)}\n접수할까요?`}</Title>
        <Description>{item} 광고만 받아 살펴보겠습니다.</Description>
        <RequestSheet text={text.trim()} item={item} />
      </Main>

      {/* 출입 조건을 불러오지 못해 돌아왔을 때 안내 */}
      <Toast hasActionBar />

      <BottomActionBar>
        {/* 의뢰 접수로 돌아가 문장을 고친다 (뒤로가기와 같음) */}
        <CommonButton variant="secondary" onClick={() => navigate(-1)}>
          수정하기
        </CommonButton>
        <CommonButton onClick={() => navigate("/request/conditions")}>
          의뢰하기
        </CommonButton>
      </BottomActionBar>
    </>
  );
}

// 아래 여백은 물결 테두리(8px)가 들어갈 자리를 포함한다
const Main = styled.main`
  padding: 30px ${({ theme }) => theme.layout.sidePadding} 48px;
`;

const Title = styled.h1`
  ${({ theme }) => theme.typography.title}
  color: ${({ theme }) => theme.colors.ink};
  white-space: pre-line;
`;

const Description = styled.p`
  ${({ theme }) => theme.typography.body14}
  margin: 12px 0 24px;
  line-height: 20px;
  color: ${({ theme }) => theme.colors.body};
`;
