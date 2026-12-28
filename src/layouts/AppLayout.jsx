import { useEffect, useLayoutEffect, useRef } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import styled from "styled-components";

import { AUTH_LOGOUT_EVENT } from "../api/client";

// 로그인 전 화면. 로그아웃되어도 이 화면들에서는 이동하지 않는다
const GUEST_PATHS = ["/", "/login", "/signup"];

// 모든 페이지를 감싸는 앱 프레임
// 페이지는 <Header />, <main>, <BottomActionBar />를 감싸는 태그 없이 순서대로 반환한다
export default function AppLayout() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const scrollAreaRef = useRef(null);

  // 화면을 이동하면 뒤로가기를 포함해 항상 맨 위부터 보여준다
  useLayoutEffect(() => {
    scrollAreaRef.current.scrollTop = 0;
  }, [pathname]);

  // 로그아웃·토큰 만료(api/client의 이벤트)가 되면 시작 화면으로 보낸다
  useEffect(() => {
    const handleLogout = () => {
      if (!GUEST_PATHS.includes(pathname)) navigate("/", { replace: true });
    };

    window.addEventListener(AUTH_LOGOUT_EVENT, handleLogout);
    return () => window.removeEventListener(AUTH_LOGOUT_EVENT, handleLogout);
  }, [pathname, navigate]);

  return (
    <Background>
      <Frame>
        <ScrollArea ref={scrollAreaRef}>
          <Outlet />
        </ScrollArea>
      </Frame>
    </Background>
  );
}

// 데스크톱에서 폰 화면 바깥 영역
const Background = styled.div`
  height: 100dvh;
  background: ${({ theme }) => theme.colors.fog};
`;

const Frame = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: ${({ theme }) => theme.layout.maxWidth};
  height: 100%;
  margin: 0 auto;
  padding-top: env(safe-area-inset-top);
  background: ${({ theme }) => theme.colors.paper};
`;

// 이 영역만 스크롤된다. 헤더와 하단 바는 이 안에서 sticky로 고정된다
const ScrollArea = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  min-height: 0;
  overflow-x: hidden;
  overflow-y: auto;
  overscroll-behavior: contain;

  /* 데스크톱에서 스크롤바 폭만큼 화면이 밀리지 않도록 숨긴다 (스크롤은 그대로 동작) */
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }

  & > * {
    flex-shrink: 0;
  }

  /* 본문이 짧아도 남은 높이를 채운다 */
  & > main {
    flex-grow: 1;
  }

  /* 하단 안전 영역 여백. 하단 바가 있는 화면에서는 BottomActionBar가 이 자리를 덮는다 */
  &::after {
    content: "";
    flex-shrink: 0;
    height: env(safe-area-inset-bottom);
  }
`;
