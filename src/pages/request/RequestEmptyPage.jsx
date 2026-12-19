import { Navigate, useNavigate } from "react-router-dom";
import styled from "styled-components";

import BottomActionBar from "../../components/bar/BottomActionBar";
import CommonButton from "../../components/button/CommonButton";
import Header from "../../components/header/Header";
import ChecklistRow from "../../components/list/ChecklistRow";
import { REJECTED_REASONS } from "../../data/requestDummyData";
import useRequestDraft from "../../hooks/useRequestDraft";

// 심사 결과 · 통과 0건: 조건에 맞는 광고가 없을 때 돌려보낸 이유를 보여준다
export default function RequestEmptyPage() {
  const navigate = useNavigate();
  const { item } = useRequestDraft();

  // 의뢰서를 보내기 전이면 (새로고침 등으로 값이 없을 때) 의뢰 접수로 보낸다
  // TODO(API): 의뢰 id로 심사 결과를 조회하면 새로고침해도 이 화면을 보여줄 수 있다
  if (!item) return <Navigate to="/request/new" replace />;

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

        <section>
          <SectionTitle>지원서를 돌려보낸 이유</SectionTitle>
          {/* TODO(API): 심사 결과 조회 API 연동 시 더미 데이터 교체 */}
          <ul>
            {REJECTED_REASONS.map((reason) => (
              <ChecklistRow
                key={reason.id}
                label={reason.label}
                value={`${reason.count}건`}
              />
            ))}
          </ul>
        </section>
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
