import { Navigate, useParams } from "react-router-dom";

import useApplications from "../../hooks/useApplications";
import ApplicationDetail from "./ApplicationDetail";

// 광고 지원서: /applications/:applicationId
export default function ApplicationPage() {
  const { applicationId } = useParams();
  const { applications } = useApplications();

  const application = applications.find(
    ({ id }) => String(id) === applicationId,
  );
  if (!application) return <Navigate to="/home" replace />;

  // 다른 지원서로 넘어가면 열어 둔 창 같은 상태를 처음으로 되돌린다
  return <ApplicationDetail key={application.id} application={application} />;
}
