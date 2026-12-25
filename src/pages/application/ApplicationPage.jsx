import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import styled from "styled-components";

import { getKnocks } from "../../api/knockApi";
import BottomActionBar from "../../components/bar/BottomActionBar";
import CommonButton from "../../components/button/CommonButton";
import Header from "../../components/header/Header";
import Toast from "../../components/toast/Toast";
import useApplicationDetail from "../../hooks/useApplicationDetail";
import { toApplicationSummary } from "../../utils/knockMapper";
import ApplicationDetail from "./ApplicationDetail";
import ProductSummary from "./ProductSummary";

// 광고 지원서: /applications/:applicationId
export default function ApplicationPage() {
  const { applicationId } = useParams();
  const application = useApplicationDetail(applicationId);

  // 결정을 기다리는 지원서 목록. 좌우로 넘길 때 쓴다. null이면 아직 불러오지 않은 것이다
  const [summaries, setSummaries] = useState(null);

  useEffect(() => {
    let ignore = false;

    getKnocks()
      .then(({ knocks }) => {
        if (!ignore) setSummaries(knocks.map(toApplicationSummary));
      })
      .catch(() => {
        // 목록만 불러오지 못했으면 좌우로 넘기지 않고 지금 지원서만 보여준다
        if (!ignore) setSummaries([]);
      });

    return () => {
      ignore = true;
    };
  }, []);

  // 불러오는 동안 버튼은 꺼 두고, 목록에서 이미 아는 상품 정보는 먼저 보여준다
  if (!application || !summaries) {
    const summary = summaries?.find(({ id }) => String(id) === applicationId);

    return (
      <>
        <Header variant="back" title="광고 지원서" />
        <Main aria-busy>
          {summary && (
            <ProductSummary
              to={`/applications/${applicationId}/product`}
              {...summary}
            />
          )}
        </Main>
        <Toast hasActionBar />
        <BottomActionBar>
          <CommonButton variant="secondary" disabled>
            돌려보내기
          </CommonButton>
          <CommonButton disabled>들여보내기</CommonButton>
        </BottomActionBar>
      </>
    );
  }

  // 다른 지원서로 넘어가면 열어 둔 창 같은 상태를 처음으로 되돌린다
  return (
    <ApplicationDetail
      key={application.id}
      application={application}
      summaries={summaries}
    />
  );
}

const Main = styled.main`
  padding: 37px ${({ theme }) => theme.layout.sidePadding} 40px;
`;
