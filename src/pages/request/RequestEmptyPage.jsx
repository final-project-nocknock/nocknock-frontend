import { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import styled from "styled-components";

import { getNeed } from "../../api/needApi";
import BottomActionBar from "../../components/bar/BottomActionBar";
import CommonButton from "../../components/button/CommonButton";
import Header from "../../components/header/Header";
import ChecklistRow from "../../components/list/ChecklistRow";
import useRequestDraft from "../../hooks/useRequestDraft";
import useToast from "../../hooks/useToast";

// 서버의 돌려보낸 이유 → 화면 목록 { id, label, count }
// label은 서버 문구 그대로 쓴다 ("21만 원 초과", "물세탁 가능 불충족", "큰 로고 해당")
// 예산 초과는 criterionId가 null이라 reason으로 id를 만든다
const toRejectedReasons = (rejectionCounts) =>
  rejectionCounts.map(({ reason, criterionId, label, count }) => ({
    id: `${reason}-${criterionId ?? ""}`,
    label,
    count,
  }));

// 심사 결과 · 통과 0건: 조건에 맞는 광고가 없을 때 돌려보낸 이유를 보여준다
// 의뢰의 최신 심사로 이유를 불러와서, 새로고침해도 같은 결과가 나온다
export default function RequestEmptyPage() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { item, needId } = useRequestDraft();
  // null이면 아직 불러오는 중이다
  const [reasons, setReasons] = useState(null);

  useEffect(() => {
    if (!item || !needId) return undefined;

    let ignore = false;
    getNeed(needId)
      .then(({ latestReview }) => {
        if (ignore) return;
        // 아직 심사 중이거나 실패했으면(주소로 바로 들어온 경우) 심사 로딩에서 처리한다
        if (latestReview.status !== "COMPLETED") {
          navigate("/request/review", { replace: true });
          return;
        }
        // 통과한 지원서가 있으면 도착 지원서로 보낸다
        if (latestReview.knockCount > 0) {
          navigate("/request/arrival", { replace: true });
          return;
        }
        setReasons(toRejectedReasons(latestReview.rejectionCounts));
      })
      .catch((error) => {
        if (ignore) return;
        // 로그인이 풀렸으면(COMMON401) 시작 화면으로 가므로 안내하지 않는다
        if (error.code === "COMMON401") return;

        showToast(error.message);
        navigate("/home", { replace: true });
      });

    return () => {
      ignore = true;
    };
  }, [item, needId, navigate, showToast]);

  // 의뢰서를 보내기 전이면 (저장한 값도 없이 주소로 바로 들어온 경우) 의뢰 접수로 보낸다
  if (!item) return <Navigate to="/request/new" replace />;
  // 아직 심사를 맡기지 않았으면 출입 조건으로 보낸다
  if (!needId) return <Navigate to="/request/conditions" replace />;

  // 바로 앞 기록이 출입 조건이라 돌아간다 (입력값은 그대로 남아 있다)
  // 주소로 바로 들어와 앞 기록이 없으면 출입 조건으로 바꿔서 이동한다
  const handleEditConditions = () => {
    if (window.history.state?.idx > 0) {
      navigate(-1);
    } else {
      navigate("/request/conditions", { replace: true });
    }
  };

  return (
    <>
      <Header
        variant="back"
        title="심사 결과"
        onBack={() => navigate("/home", { replace: true })}
      />

      <Main>
        <Title>{"정해 주신 기준에 맞는\n광고가 없었습니다."}</Title>

        {/* 불러오는 동안과 이유가 하나도 없을 때(심사할 상품이 없었음)는 숨긴다 */}
        {reasons?.length > 0 && (
          <section>
            <SectionTitle>지원서를 돌려보낸 이유</SectionTitle>
            <ul>
              {reasons.map((reason) => (
                <ChecklistRow
                  key={reason.id}
                  label={reason.label}
                  value={`${reason.count}건`}
                />
              ))}
            </ul>
          </section>
        )}
      </Main>

      <BottomActionBar>
        <CommonButton onClick={handleEditConditions}>
          조건 수정하기
        </CommonButton>
      </BottomActionBar>
    </>
  );
}

const Main = styled.main`
  padding: 30px ${({ theme }) => theme.layout.sidePadding} 40px;
`;

const Title = styled.h1`
  ${({ theme }) => theme.typography.title}
  margin-bottom: 40px;
  color: ${({ theme }) => theme.colors.ink};
  white-space: pre-line;
`;

const SectionTitle = styled.h2`
  ${({ theme }) => theme.typography.sectionTitle}
  margin-bottom: 6px;
  color: ${({ theme }) => theme.colors.ink};
`;
