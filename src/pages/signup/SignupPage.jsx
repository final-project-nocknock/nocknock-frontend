import { useState } from "react";
import { useNavigate } from "react-router-dom";

import CommonButton from "../../components/button/CommonButton";
import AuthForm from "../../components/form/AuthForm";
import Header from "../../components/header/Header";
import ModalBase from "../../components/modal/ModalBase";

// 가입. 가입하면 완료 모달이 뜨고 "시작하기"로 온보딩에 간다
export default function SignupPage() {
  const navigate = useNavigate();
  const [isCompleteOpen, setIsCompleteOpen] = useState(false);

  // TODO(API): 가입 API 연동
  const handleSubmit = () => setIsCompleteOpen(true);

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
      />

      {/* onClose를 넘기지 않아 "시작하기"로만 닫힌다 (이미 가입한 폼으로 돌아가지 않게) */}
      {isCompleteOpen && (
        <ModalBase
          title="가입을 마쳤습니다."
          description="광고를 살피는 방식부터 안내해 드리겠습니다."
        >
          <CommonButton onClick={handleStart}>시작하기</CommonButton>
        </ModalBase>
      )}
    </>
  );
}
