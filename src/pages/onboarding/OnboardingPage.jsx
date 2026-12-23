import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";

import { completeOnboarding } from "../../api/userApi";
import BottomActionBar from "../../components/bar/BottomActionBar";
import CommonButton from "../../components/button/CommonButton";
import Header from "../../components/header/Header";
import Toast from "../../components/toast/Toast";
import useToast from "../../hooks/useToast";
import OnboardingSteps from "./OnboardingSteps";

// 온보딩: 광고를 살피는 순서 안내
export default function OnboardingPage() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  // 온보딩을 마친 것으로 기록해야 다음 로그인부터 온보딩을 건너뛴다
  const handleEnter = async () => {
    setIsSubmitting(true);

    try {
      await completeOnboarding();
      // 뒤로가기로 온보딩에 돌아오지 않게 기록을 바꾼다
      navigate("/home", { replace: true });
    } catch (error) {
      // 로그인이 풀렸으면(COMMON401) 시작 화면으로 가므로 안내하지 않는다
      // 그 밖의 실패는 이 화면에 머물고 다시 누르게 한다
      if (error.code !== "COMMON401") showToast(error.message);
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Header variant="logo" />

      <Main>
        <Title>{"광고는 이렇게\n살피겠습니다."}</Title>
        <OnboardingSteps />
      </Main>

      <Toast hasActionBar />

      {/* TODO: 기획 확정되면 수정 (요청 중 로딩 디자인 없음. 지금은 버튼 비활성만) */}
      <BottomActionBar>
        <CommonButton onClick={handleEnter} disabled={isSubmitting}>
          들어가기
        </CommonButton>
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
