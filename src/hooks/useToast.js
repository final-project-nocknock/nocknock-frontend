import { useContext } from "react";

import ToastContext from "../context/ToastContext";

// 화면 아래 안내: showToast("문구"). 줄을 바꿀 때는 "\n"을 넣는다
export default function useToast() {
  return useContext(ToastContext);
}
