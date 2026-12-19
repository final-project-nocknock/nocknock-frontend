import { useContext } from "react";

import RequestDraftContext from "../context/RequestDraftContext";

// 만들고 있는 의뢰의 입력값과 바꾸는 함수 (RequestDraftProvider 참고)
// 의뢰 화면(router.jsx에서 RequestLayout 아래)에서만 쓸 수 있다
export default function useRequestDraft() {
  const context = useContext(RequestDraftContext);

  if (!context) {
    throw new Error(
      "useRequestDraft는 RequestLayout 안의 화면에서만 쓸 수 있습니다.",
    );
  }

  return context;
}
