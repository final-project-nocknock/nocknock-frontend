import { useCallback, useMemo, useState } from "react";

import { APPLICATIONS } from "../data/applicationDummyData";
import { OPEN_REQUESTS } from "../data/homeDummyData";
import ApplicationContext from "./ApplicationContext";

// 도착한 지원서와 열린 의뢰를 홈, 광고 지원서, 의뢰 화면에서 함께 쓴다
// 지원서 status: waiting(대기) / admitted(들여보냄) / returned(돌려보냄) / expired(의뢰를 마쳐서 만료)
// TODO(API): 지원서·의뢰 조회와 결정 API 연동 시 교체. 지금은 새로고침하면 처음 상태로 돌아간다
export default function ApplicationProvider({ children }) {
  const [applications, setApplications] = useState(() =>
    APPLICATIONS.map((application) => ({ ...application, status: "waiting" })),
  );
  const [requests, setRequests] = useState(OPEN_REQUESTS);

  // 들여보내기("admitted") / 돌려보내기("returned")
  const decideApplication = useCallback((applicationId, status) => {
    setApplications((prev) =>
      prev.map((application) =>
        application.id === applicationId
          ? { ...application, status }
          : application,
      ),
    );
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
      decideApplication,
      finishRequest,
      changeBudget,
    }),
    [applications, requests, decideApplication, finishRequest, changeBudget],
  );

  return (
    <ApplicationContext.Provider value={value}>
      {children}
    </ApplicationContext.Provider>
  );
}
