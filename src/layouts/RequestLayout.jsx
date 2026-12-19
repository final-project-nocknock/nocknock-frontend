import { Outlet } from "react-router-dom";

import RequestDraftProvider from "../context/RequestDraftProvider";

// 의뢰 화면들을 감싸서 화면 사이에서 의뢰 입력값을 함께 쓰게 한다
// 화면에 그리는 것은 없다 (앱 프레임은 AppLayout)
export default function RequestLayout() {
  return (
    <RequestDraftProvider>
      <Outlet />
    </RequestDraftProvider>
  );
}
