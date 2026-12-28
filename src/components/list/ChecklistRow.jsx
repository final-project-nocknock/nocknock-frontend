import styled from "styled-components";

// 조건과 결과를 한 줄로 보여주는 목록 항목. <ul> 안에 넣는다
// isUnverified: 광고주가 정보를 주지 않은 조건. value 대신 회색 "미확인"이 나온다
// hideDivider: 아래 구분선 숨김
export default function ChecklistRow({
  label,
  value,
  isUnverified = false,
  hideDivider = false,
}) {
  return (
    <Row $hideDivider={hideDivider}>
      <Label>{label}</Label>
      <Result $isUnverified={isUnverified}>
        {isUnverified ? "미확인" : value}
      </Result>
    </Row>
  );
}

const Row = styled.li`
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding: 11px 0;
  border-bottom: 1px solid
    ${({ $hideDivider, theme }) =>
      $hideDivider ? "transparent" : theme.colors.rule};
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  letter-spacing: -0.4px;
  overflow-wrap: anywhere;
  word-break: keep-all;
`;

const Label = styled.span`
  color: ${({ theme }) => theme.colors.ink};
`;

const Result = styled.span`
  flex-shrink: 0;
  max-width: 50%;
  color: ${({ $isUnverified, theme }) =>
    $isUnverified ? theme.colors.muted : theme.colors.ink};
  text-align: right;
`;
