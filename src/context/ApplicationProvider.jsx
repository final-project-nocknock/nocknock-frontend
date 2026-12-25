import { useCallback, useMemo, useState } from "react";

import { APPLICATIONS } from "../data/applicationDummyData";
import { OPEN_REQUESTS } from "../data/homeDummyData";
import ApplicationContext from "./ApplicationContext";

// 아직 API와 연동하지 않은 값을 홈, 광고 지원서, 의뢰 화면에서 함께 쓴다. 새로고침하면 처음 상태로 돌아간다
// applications: 심사, 도착 지원서 화면에서 쓰는 더미 지원서. status: waiting(대기) / expired(의뢰를 마쳐서 만료)
// requests: 열린 의뢰
// returnedIds: 돌려보낸 지원서 id. 서버에는 아직 남아 있어서 화면에서만 숨긴다
// TODO(API): 의뢰·심사 결과 조회와 의뢰 마치기, 돌려보내기 API 연동 시 삭제
export default function ApplicationProvider({ children }) {
  const [applications, setApplications] = useState(() =>
    APPLICATIONS.map((application) => ({ ...application, status: "waiting" })),
  );
  const [requests, setRequests] = useState(OPEN_REQUESTS);
  const [returnedIds, setReturnedIds] = useState([]);

  const returnApplication = useCallback((applicationId) => {
    setReturnedIds((prev) => [...prev, applicationId]);
  }, []);

  // 의뢰를 마치면 그 의뢰로 도착해 결정을 기다리던 지원서도 만료된다
  const finishRequest = useCallback((requestId) => {
    setRequests((prev) => prev.filter(({ id }) => id !== requestId));
    setApplications((prev) =>
      prev.map((application) =>
        application.requestId === requestId && application.status === "waiting"
          ? { ...application, status: "expired" }
          : application,
      ),
    );
  }, []);

  const changeBudget = useCallback((requestId, budget) => {
    setRequests((prev) =>
      prev.map((request) =>
        request.id === requestId
          ? { ...request, conditions: { ...request.conditions, budget } }
          : request,
      ),
    );
  }, []);

  const value = useMemo(
    () => ({
      applications,
      requests,
      returnedIds,
      returnApplication,
      finishRequest,
      changeBudget,
    }),
    [
      applications,
      requests,
      returnedIds,
      returnApplication,
      finishRequest,
      changeBudget,
    ],
  );

  return (
    <ApplicationContext.Provider value={value}>
      {children}
    </ApplicationContext.Provider>
  );
}
