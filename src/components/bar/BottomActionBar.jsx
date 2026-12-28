import styled from "styled-components";

// 화면 아래에 고정되는 버튼 영역. 버튼은 children으로 넣는다
// direction: row(가로, 같은 너비) / column(세로, 시작 화면에서만 사용)
export default function BottomActionBar({ direction = "row", children }) {
  return <Container $direction={direction}>{children}</Container>;
}

const Container = styled.div`
  position: sticky;
  bottom: 0;
  z-index: 10;
  /* flex는 테두리가 있는 버튼이 조금 더 넓어져서 grid로 똑같이 나눈다 */
  display: grid;
  grid-auto-flow: ${({ $direction }) =>
    $direction === "row" ? "column" : "row"};
  grid-auto-columns: minmax(0, 1fr);
  gap: 8px;
  /* AppLayout이 넣는 하단 안전 영역 여백을 덮는다 */
  margin-bottom: calc(-1 * env(safe-area-inset-bottom));
  padding: 11px ${({ theme }) => theme.layout.sidePadding}
    max(12px, env(safe-area-inset-bottom));
  border-top: 1px solid ${({ theme }) => theme.colors.rule};
  background: ${({ theme }) => theme.colors.paper};
`;
