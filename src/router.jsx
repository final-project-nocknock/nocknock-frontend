import { createBrowserRouter } from "react-router-dom";

import AppLayout from "./layouts/AppLayout";
import AuthRequiredLayout from "./layouts/AuthRequiredLayout";
import GuestOnlyLayout from "./layouts/GuestOnlyLayout";
import RequestLayout from "./layouts/RequestLayout";
import ApplicationPage from "./pages/application/ApplicationPage";
import ProductPage from "./pages/application/ProductPage";
import NotFoundPage from "./pages/error/NotFoundPage";
import HomePage from "./pages/home/HomePage";
import LoginPage from "./pages/login/LoginPage";
import OnboardingPage from "./pages/onboarding/OnboardingPage";
import RequestArrivalPage from "./pages/request/RequestArrivalPage";
import RequestConditionsPage from "./pages/request/RequestConditionsPage";
import RequestConfirmPage from "./pages/request/RequestConfirmPage";
import RequestEmptyPage from "./pages/request/RequestEmptyPage";
import RequestNewPage from "./pages/request/RequestNewPage";
import RequestReviewPage from "./pages/request/RequestReviewPage";
import SignupPage from "./pages/signup/SignupPage";
import StartPage from "./pages/start/StartPage";
import StyleGuidePage from "./pages/test/StyleGuidePage";
import TestPage from "./pages/test/TestPage";

const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      // 로그인 전에만: 이미 로그인했으면 온보딩이나 홈으로 보낸다
      {
        element: <GuestOnlyLayout />,
        children: [
          { path: "/", element: <StartPage /> },
          { path: "/login", element: <LoginPage /> },
          { path: "/signup", element: <SignupPage /> },
        ],
      },

      // 로그인해야 들어갈 수 있다: 로그인 전이면 시작 화면으로 보낸다
      {
        element: <AuthRequiredLayout />,
        children: [
          { path: "/onboarding", element: <OnboardingPage /> },

          // 의뢰 만들기: 화면 사이에서 의뢰 입력값을 함께 쓴다 (주소에는 영향 없음)
          {
            element: <RequestLayout />,
            children: [
              { path: "/request/new", element: <RequestNewPage /> },
              { path: "/request/confirm", element: <RequestConfirmPage /> },
              // 출입 조건: 새 의뢰 / 기존 의뢰 수정
              {
                path: "/request/conditions",
                element: <RequestConditionsPage />,
              },
              {
                path: "/request/:requestId/conditions",
                element: <RequestConditionsPage />,
              },
              { path: "/request/review", element: <RequestReviewPage /> },
              { path: "/request/empty", element: <RequestEmptyPage /> },
              { path: "/request/arrival", element: <RequestArrivalPage /> },
            ],
          },

          // 홈, 결정하기 (임시 경로, 작업하면서 수정)
          { path: "/home", element: <HomePage /> },
          {
            path: "/applications/:applicationId",
            element: <ApplicationPage />,
          },
          {
            path: "/applications/:applicationId/product",
            element: <ProductPage />,
          },
        ],
      },

      // 개발용 (배포 전 삭제)
      { path: "/style-guide", element: <StyleGuidePage /> },
      { path: "/test", element: <TestPage /> },

      // 없는 주소
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);

export default router;
