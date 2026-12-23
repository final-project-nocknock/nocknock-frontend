import { useEffect, useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";

import { getMe } from "../api/userApi";
import { hasValidToken } from "../utils/authToken";

// 로그인 전에만 보이는 화면들(시작·로그인·가입)을 감싼다
// 이미 로그인했으면 온보딩 여부를 확인해 온보딩이나 홈으로 보낸다
// 처음 들어올 때 한 번만 확인한다. 가입 직후 완료 모달이 떠 있는 동안 다른 화면으로 튀지 않게 하기 위해서다
export default function GuestOnlyLayout() {
  const navigate = useNavigate();
  const [isChecking, setIsChecking] = useState(hasValidToken);

  useEffect(() => {
    if (!isChecking) return undefined;

    let ignore = false;

    getMe()
      .then((user) => {
        if (ignore) return;
        navigate(user.onboardingCompleted ? "/home" : "/onboarding", {
          replace: true,
        });
      })
      .catch((error) => {
        if (ignore) return;
        // 폐기된 토큰: client가 토큰을 지웠으니 이 화면을 그대로 보여준다
        if (error.code === "COMMON401") {
          setIsChecking(false);
          return;
        }
        // 네트워크 오류 등: 토큰은 유효하므로 홈으로 보낸다
        navigate("/home", { replace: true });
      });

    return () => {
      ignore = true;
    };
  }, [isChecking, navigate]);

  // 확인하는 동안은 빈 화면 (시작 화면이 잠깐 보였다가 바뀌지 않게)
  // TODO: 기획 확정되면 수정 (로딩 디자인 없음)
  if (isChecking) return null;

  return <Outlet />;
}
