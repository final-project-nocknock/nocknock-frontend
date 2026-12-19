import { createContext } from "react";

// 만들고 있는 의뢰의 입력값. RequestDraftProvider가 값을 넣고, useRequestDraft로 읽는다
const RequestDraftContext = createContext(null);

export default RequestDraftContext;
