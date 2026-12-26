import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";

import { logout } from "../../api/authApi";
import { getCriteriaList } from "../../api/criteriaApi";
import { getKnocks } from "../../api/knockApi";
import { closeNeed, getOpenNeeds } from "../../api/needApi";
import BottomActionBar from "../../components/bar/BottomActionBar";
import CommonButton from "../../components/button/CommonButton";
import ApplicationCard from "../../components/card/ApplicationCard";
import Header from "../../components/header/Header";
import ModalBase from "../../components/modal/ModalBase";
import Toast from "../../components/toast/Toast";
import useApplications from "../../hooks/useApplications";
import useToast from "../../hooks/useToast";
import { toApplicationSummary } from "../../utils/knockMapper";
import { toOpenRequest } from "../../utils/needMapper";
import RequestMenuSheet from "./RequestMenuSheet";
import RequestRow from "./RequestRow";

// 광고 "한 건", "두 건"처럼 읽는다. 열 건이 넘으면 숫자로 쓴다
const COUNT_WORDS = [
  "한",
  "두",
  "세",
  "네",
  "다섯",
  "여섯",
  "일곱",
  "여덟",
  "아홉",
  "열",
];

const getCountText = (count) =>
  count <= COUNT_WORDS.length ? `${COUNT_WORDS[count - 1]} 건` : `${count}건`;

// 지원서, 열린 의뢰, 출입 조건을 함께 불러온다. 일부만 실패하면 불러온 것은 보여주고 error에 이유를 담는다
const loadHome = async () => {
  const results = await Promise.allSettled([
    getKnocks(),
    getOpenNeeds(),
    getCriteriaList(),
  ]);
  const [knocks, needs, criteria] = results.map(({ value }) => value);
  const criteriaList = criteria?.criteria ?? [];

  return {
    applications: knocks?.knocks.map(toApplicationSummary) ?? [],
    requests:
      needs?.needs.map((need) => toOpenRequest(need, criteriaList)) ?? [],
    error: results.find(({ status }) => status === "rejected")?.reason,
  };
};

// 홈: 결정을 기다리는 광고 지원서와 광고 받을 품목(열린 의뢰)을 보여준다
export default function HomePage() {
  const navigate = useNavigate();
  const { returnedIds } = useApplications();
  const { showToast } = useToast();

  // { applications: 결정을 기다리는 지원서, requests: 열린 의뢰 }. null이면 아직 불러오지 않은 것이다
  const [home, setHome] = useState(null);

  // 품목 메뉴와 의뢰 마치기 확인은 하나씩만 열린다. 값은 누른 의뢰
  const [menuRequest, setMenuRequest] = useState(null);
  const [finishingRequest, setFinishingRequest] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    let ignore = false;

    loadHome().then(({ applications, requests, error }) => {
      // 로그인이 풀렸으면(COMMON401) 시작 화면으로 가므로 안내하지 않는다
      if (ignore || error?.code === "COMMON401") return;

      // TODO: 기획 확정되면 수정 (불러오지 못했을 때 디자인 없음). 지금은 안내하고 그 부분을 빈 상태로 보여준다
      if (error) showToast(error.message);
      setHome({ applications, requests });
    });

    return () => {
      ignore = true;
    };
  }, [showToast]);

  const isLoading = home === null;
  const requests = home?.requests ?? [];
  const applications = (home?.applications ?? []).filter(
    ({ id }) => !returnedIds.includes(id),
  );
  const hasApplications = applications.length > 0;

  // 마치는 중에는 창을 닫지 않는다
  const closeFinishModal = () => {
    if (!isSubmitting) setFinishingRequest(null);
  };

  const openFinishModal = () => {
    setFinishingRequest(menuRequest);
    setMenuRequest(null);
  };

  // 의뢰를 마치면 품목과 함께 그 의뢰로 도착해 있던 지원서도 사라진다
  const handleFinish = async () => {
    const { id } = finishingRequest;
    setIsSubmitting(true);

    try {
      await closeNeed(id);
      setHome((prev) => ({
        applications: prev.applications.filter((v) => v.requestId !== id),
        requests: prev.requests.filter((v) => v.id !== id),
      }));
    } catch (error) {
      // 로그인이 풀렸으면(COMMON401) 시작 화면으로 가므로 안내하지 않는다
      if (error.code !== "COMMON401") showToast(error.message);
    }

    // 실패해도 창을 닫아서 안내가 보이게 한다
    setIsSubmitting(false);
    setFinishingRequest(null);
  };

  return (
    <>
      <Header variant="logo" onLogout={logout} />

      {/* 불러오는 동안은 본문을 비워 둔다 (지원서가 있는지에 따라 제목이 바뀐다) */}
      <Main aria-busy={isLoading}>
        {!isLoading && (
          <>
            <Title>
              {hasApplications
                ? `광고 ${getCountText(applications.length)}을\n문 앞에 두었습니다.`
                : "무엇을\n찾아드릴까요?"}
            </Title>

            {hasApplications ? (
              <Cards>
                {applications.map(({ id, brand, name, price, image }) => (
                  <li key={id}>
                    <ApplicationCard
                      to={`/applications/${id}`}
                      brand={brand}
                      name={name}
                      price={price}
                      image={image}
                    />
                  </li>
                ))}
              </Cards>
            ) : (
              <Description>
                정해 주신 기준에 맞는 광고만 문 앞에 두겠습니다.
              </Description>
            )}

            <RequestSection $hasCards={hasApplications}>
              <SectionTitle>광고 받을 품목</SectionTitle>
              {requests.length > 0 ? (
                <Requests>
                  {requests.map((request) => (
                    <RequestRow
                      key={request.id}
                      item={request.item}
                      summary={request.summary}
                      onClick={() => setMenuRequest(request)}
                    />
                  ))}
                </Requests>
              ) : (
                <EmptyText>아직 의뢰하신 품목이 없습니다.</EmptyText>
              )}
            </RequestSection>
          </>
        )}
      </Main>

      <Toast hasActionBar />

      <BottomActionBar>
        <CommonButton onClick={() => navigate("/request/new")}>
          집사에게 의뢰하기
        </CommonButton>
      </BottomActionBar>

      {menuRequest && (
        <RequestMenuSheet
          item={menuRequest.item}
          onClose={() => setMenuRequest(null)}
          onFinish={openFinishModal}
          onEditConditions={() =>
            navigate(`/request/${menuRequest.id}/conditions`)
          }
        />
      )}

      {finishingRequest && (
        <ModalBase
          title={`${finishingRequest.item} 의뢰를\n마칠까요?`}
          description="앞으로 이 품목의 광고는 받지 않겠습니다."
          onClose={closeFinishModal}
        >
          <CommonButton
            variant="secondary"
            disabled={isSubmitting}
            onClick={closeFinishModal}
          >
            계속하기
          </CommonButton>
          <CommonButton disabled={isSubmitting} onClick={handleFinish}>
            마치기
          </CommonButton>
        </ModalBase>
      )}
    </>
  );
}

const Main = styled.main`
  padding: 45px ${({ theme }) => theme.layout.sidePadding} 40px;
`;

const Title = styled.h1`
  ${({ theme }) => theme.typography.title}
  color: ${({ theme }) => theme.colors.ink};
  white-space: pre-line;
`;

const Description = styled.p`
  ${({ theme }) => theme.typography.body14}
  margin-top: 12px;
  color: ${({ theme }) => theme.colors.body};
  line-height: 23px;
`;

const Cards = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 38px;
`;

const RequestSection = styled.section`
  margin-top: ${({ $hasCards }) => ($hasCards ? "28px" : "38px")};
`;

const SectionTitle = styled.h2`
  padding-bottom: 12px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.ink};
  color: ${({ theme }) => theme.colors.ink};
  font-size: 13px;
  font-weight: 700;
  line-height: 19px;
  letter-spacing: -0.4px;
`;

// 줄마다 위아래 여백이 5px 있어 구분선과의 간격은 12px이 된다
const Requests = styled.ul`
  padding-top: 7px;
`;

const EmptyText = styled.p`
  ${({ theme }) => theme.typography.body14}
  margin-top: 12px;
  color: ${({ theme }) => theme.colors.body};
  line-height: 23px;
`;
