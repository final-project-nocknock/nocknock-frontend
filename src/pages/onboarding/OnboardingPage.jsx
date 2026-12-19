import { useNavigate } from "react-router-dom";
import styled from "styled-components";

import BottomActionBar from "../../components/bar/BottomActionBar";
import CommonButton from "../../components/button/CommonButton";
import Header from "../../components/header/Header";
import OnboardingSteps from "./OnboardingSteps";

// 온보딩: 광고를 살피는 순서 안내
export default function OnboardingPage() {
  const navigate = useNavigate();

  // 뒤로가기로 온보딩에 돌아오지 않게 기록을 바꾼다
  const handleEnter = () => navigate("/home", { replace: true });

  return (
    <>
      <Header variant="logo" />

      <Main>
        <Title>{"광고는 이렇게\n살피겠습니다."}</Title>
        <OnboardingSteps />
      </Main>

      <BottomActionBar>
        <CommonButton onClick={handleEnter}>들어가기</CommonButton>
      </BottomActionBar>
    </>
  );
}

// 헤더 아래 간격이 로그인·가입(30px)과 다르다
const Main = styled.main`
  padding: 45px ${({ theme }) => theme.layout.sidePadding} 40px;
`;

const Title = styled.h1`
  ${({ theme }) => theme.typography.title}
  margin-bottom: 31px;
  color: ${({ theme }) => theme.colors.ink};
  white-space: pre-line;
`;
