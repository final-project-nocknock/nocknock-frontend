import styled from "styled-components";

// 없는 주소로 들어왔을 때 보여주는 화면
// TODO: 디자인 확정되면 수정
export default function NotFoundPage() {
  return <Page>페이지를 찾을 수 없습니다.</Page>;
}

const Page = styled.main`
  ${({ theme }) => theme.typography.body14}
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${({ theme }) => theme.layout.sidePadding};
  color: ${({ theme }) => theme.colors.muted};
`;
