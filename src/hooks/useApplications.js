import { useContext } from "react";

import ApplicationContext from "../context/ApplicationContext";

// 도착한 지원서, 열린 의뢰와 바꾸는 함수 (ApplicationProvider 참고)
export default function useApplications() {
  return useContext(ApplicationContext);
}
