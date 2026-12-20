import { createContext } from "react";

// 화면 아래 안내 문구. ToastProvider가 값을 넣고, useToast로 읽는다
const ToastContext = createContext(null);

export default ToastContext;
