import { APPLICATIONS } from "../data/applicationDummyData";
import { OPEN_REQUESTS } from "../data/homeDummyData";
import ApplicationContext from "./ApplicationContext";

// 아직 API와 연동하지 않은 의뢰 화면에서 쓰는 더미 값
// applications: 심사, 도착 지원서 화면의 지원서. requests: 조건 수정하기로 여는 의뢰
// TODO(API): 의뢰 조회, 심사 결과 조회 API 연동 시 삭제
const DUMMY_VALUE = {
  applications: APPLICATIONS.map((application) => ({
    ...application,
    status: "waiting",
  })),
  requests: OPEN_REQUESTS,
};

export default function ApplicationProvider({ children }) {
  return (
    <ApplicationContext.Provider value={DUMMY_VALUE}>
      {children}
    </ApplicationContext.Provider>
  );
}
