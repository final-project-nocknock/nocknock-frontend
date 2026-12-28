import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { login } from "../../api/authApi";
import AuthForm from "../../components/form/AuthForm";
import Header from "../../components/header/Header";
import useToast from "../../hooks/useToast";

// 비밀번호가 8자보다 짧으면 서버가 COMMON400을 준다. 비밀번호 규칙을 드러내지 않게 불일치와 같은 문구를 쓴다
const LOGIN_FAILED_MESSAGE = "이메일이나 비밀번호가 맞지 않습니다.";

// 로그인
export default function LoginPage() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [passwordError, setPasswordError] = useState("");

  const handleSubmit = async (values) => {
    setIsSubmitting(true);

    try {
      const user = await login(values);
      // TODO: 기획 확정되면 수정 (로그인 후 이동할 화면. 프로토타입에 연결 없음)
      // 뒤로가기로 로그인 화면에 돌아오지 않게 기록을 바꾼다
      navigate(user.onboardingCompleted ? "/home" : "/onboarding", {
        replace: true,
      });
    } catch (error) {
      // 입력값은 그대로 두고 안내만 보여준다
      if (error.code === "AUTH401") {
        setPasswordError(error.message);
      } else if (error.code === "COMMON400") {
        setPasswordError(LOGIN_FAILED_MESSAGE);
      } else {
        // 시도 제한(AUTH429), 네트워크 오류, 서버 오류
        showToast(error.message);
      }
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Header variant="back" title="로그인" fallbackPath="/" />
      <AuthForm
        title={"어느 분이신지\n확인하겠습니다."}
        submitLabel="로그인하기"
        passwordAutoComplete="current-password"
        onSubmit={handleSubmit}
        passwordError={passwordError}
        isSubmitting={isSubmitting}
        onInputChange={() => setPasswordError("")}
      />
    </>
  );
}
