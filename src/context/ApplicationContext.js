import { createContext } from "react";

// 도착한 지원서와 열린 의뢰. ApplicationProvider가 값을 넣고, useApplications로 읽는다
const ApplicationContext = createContext(null);

export default ApplicationContext;
