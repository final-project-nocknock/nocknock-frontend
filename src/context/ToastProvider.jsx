import { useCallback, useEffect, useMemo, useState } from "react";

import ToastContext from "./ToastContext";

const TOAST_DURATION = 3000;

// 안내 문구를 띄우고 시간이 지나면 지운다. 화면을 이동해도 남은 시간 동안 이어서 보인다
// 보여줄 화면에는 Toast 컴포넌트를 넣어야 한다
export default function ToastProvider({ children }) {
  // 같은 문구를 다시 띄워도 시간을 새로 재도록 객체로 저장한다
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (!toast) return undefined;

    const timer = setTimeout(() => setToast(null), TOAST_DURATION);
    return () => clearTimeout(timer);
  }, [toast]);

  const showToast = useCallback((message) => setToast({ message }), []);

  const value = useMemo(
    () => ({ message: toast?.message ?? "", showToast }),
    [toast, showToast],
  );

  return (
    <ToastContext.Provider value={value}>{children}</ToastContext.Provider>
  );
}
