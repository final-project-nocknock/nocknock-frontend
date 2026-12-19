import { useNavigate } from "react-router-dom";

import AuthForm from "../../components/form/AuthForm";
import Header from "../../components/header/Header";

// 로그인
export default function LoginPage() {
  const navigate = useNavigate();

  // TODO(API): 로그인 API 연동
  // TODO: 기획 확정되면 수정 (로그인 후 이동할 화면. 프로토타입에 연결 없음)
  // 뒤로가기로 로그인 화면에 돌아오지 않게 기록을 바꾼다
  const handleSubmit = () => navigate("/home", { replace: true });

  return (
    <>
      <Header variant="back" title="로그인" fallbackPath="/" />
      <AuthForm
        title={"어느 분이신지\n확인하겠습니다."}
        submitLabel="로그인하기"
        passwordAutoComplete="current-password"
        onSubmit={handleSubmit}
      />
    </>
  );
}
