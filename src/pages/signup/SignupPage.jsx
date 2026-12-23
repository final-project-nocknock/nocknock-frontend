import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { signup } from "../../api/authApi";
import CommonButton from "../../components/button/CommonButton";
import AuthForm from "../../components/form/AuthForm";
import Header from "../../components/header/Header";
import ModalBase from "../../components/modal/ModalBase";
import useToast from "../../hooks/useToast";

// 서버 검증 기준 8~64자. 64자는 입력창에서 막는다
const PASSWORD_MIN_LENGTH = 8;
// TODO: 기획 확정되면 수정 (피그마에 없는 임시 문구)
const PASSWORD_LENGTH_ERROR = "비밀번호는 8자 이상으로 입력해 주세요.";

const validatePassword = (password) =>
  password.length < PASSWORD_MIN_LENGTH ? PASSWORD_LENGTH_ERROR : "";

// 가입. 가입하면 바로 로그인 상태가 되고, 완료 모달의 "시작하기"로 온보딩에 간다
export default function SignupPage() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [isCompleteOpen, setIsCompleteOpen] = useState(false);

  const handleSubmit = async (values) => {
    setIsSubmitting(true);

    try {
      await signup(values);
      setIsCompleteOpen(true);
    } catch (error) {
      // 입력값은 그대로 두고 안내만 보여준다
      if (error.code === "AUTH409") {
        setEmailError(error.message);
      } else {
        showToast(error.message);
      }
      setIsSubmitting(false);
    }
  };

  // TODO: 기획 확정되면 수정 (프로토타입은 홈으로 이동)
  // 뒤로가기로 가입 화면에 돌아오지 않게 기록을 바꾼다
  const handleStart = () => navigate("/onboarding", { replace: true });

  return (
    <>
      <Header variant="back" title="가입" fallbackPath="/" />
      <AuthForm
        title={"처음 오셨군요.\n계정을 만들어 드리겠습니다."}
        submitLabel="가입하기"
        passwordAutoComplete="new-password"
        onSubmit={handleSubmit}
        emailError={emailError}
        validatePassword={validatePassword}
        isSubmitting={isSubmitting}
        onInputChange={(field) => field === "email" && setEmailError("")}
      />

      {/* onClose를 넘기지 않아 "시작하기"로만 닫힌다 (이미 가입한 폼으로 돌아가지 않게) */}
      {/* 안드로이드 뒤로가기로 강제로 닫혀도 계정은 이미 만들어졌으므로 온보딩으로 보낸다 */}
      {isCompleteOpen && (
        <ModalBase
          title="가입을 마쳤습니다."
          description="광고를 살피는 방식부터 안내해 드리겠습니다."
          onDismiss={handleStart}
        >
          <CommonButton onClick={handleStart}>시작하기</CommonButton>
        </ModalBase>
      )}
    </>
  );
}
