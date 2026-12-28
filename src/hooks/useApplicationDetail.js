import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { getKnock } from "../api/knockApi";
import { toApplication } from "../utils/knockMapper";
import useToast from "./useToast";

// 광고 지원서 한 건을 불러온다 (광고 지원서, 상품 상세에서 함께 쓴다)
// 불러오는 동안은 null을 돌려준다. 없는 지원서거나 불러오지 못하면 안내하고 홈으로 보낸다
export default function useApplicationDetail(applicationId) {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [loaded, setLoaded] = useState(null);

  useEffect(() => {
    let ignore = false;

    getKnock(applicationId)
      .then((knock) => {
        if (!ignore) {
          setLoaded({ applicationId, application: toApplication(knock) });
        }
      })
      .catch((error) => {
        // 로그인이 풀렸으면(COMMON401) 시작 화면으로 가므로 안내하지 않는다
        if (ignore || error.code === "COMMON401") return;

        // TODO: 기획 확정되면 수정 (불러오지 못했을 때 디자인 없음)
        showToast(error.message);
        navigate("/home", { replace: true });
      });

    return () => {
      ignore = true;
    };
  }, [applicationId, showToast, navigate]);

  // 다른 지원서로 넘긴 직후에는 이전 지원서를 돌려주지 않는다
  return loaded?.applicationId === applicationId ? loaded.application : null;
}
