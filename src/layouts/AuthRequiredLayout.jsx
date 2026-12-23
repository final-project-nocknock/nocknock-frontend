import { Navigate, Outlet } from "react-router-dom";

import { hasValidToken } from "../utils/authToken";

// 로그인해야 들어갈 수 있는 화면들을 감싼다. 로그인 전이면 시작 화면으로 보낸다
// 화면에 그리는 것은 없다 (앱 프레임은 AppLayout)
export default function AuthRequiredLayout() {
  if (!hasValidToken()) return <Navigate to="/" replace />;

  return <Outlet />;
}
