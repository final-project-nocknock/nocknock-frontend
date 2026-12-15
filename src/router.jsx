import { createBrowserRouter } from "react-router-dom";

import AppLayout from "./layouts/AppLayout";
import StyleGuidePage from "./pages/test/StyleGuidePage";
import TestPage from "./pages/test/TestPage";

const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      {
        path: "/",
        // TODO: 시작 화면 구현 시 교체
        element: <p>시작 화면 준비 중</p>,
      },

      // 개발용 (배포 전 삭제)
      {
        path: "/style-guide",
        element: <StyleGuidePage />,
      },
      {
        path: "/test",
        element: <TestPage />,
      },
    ],
  },
]);

export default router;
