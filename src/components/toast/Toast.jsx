import styled from "styled-components";

import useToast from "../../hooks/useToast";

// 화면 아래 안내. 문구는 useToast의 showToast로 띄운다
// 본문(<main>) 바로 뒤에 넣는다
// hasActionBar: BottomActionBar가 있는 화면에서 넣으면 버튼 위에 뜬다
export default function Toast({ hasActionBar = false }) {
  const { message } = useToast();

  // 화면 읽기 프로그램이 문구를 읽도록 감싸는 태그는 항상 남겨 둔다
  return (
    <Anchor role="status" $hasActionBar={hasActionBar}>
      {message && <Message>{message}</Message>}
    </Anchor>
  );
}

// 높이가 없어서 본문을 밀지 않고 화면 아래에 떠 있다
// 79px: 하단 버튼 영역(구분선 + 위 여백 + 버튼, 64px) + 간격 15px. 나머지는 그 아래 여백
const Anchor = styled.div`
  position: sticky;
  bottom: ${({ $hasActionBar }) =>
    $hasActionBar
      ? "calc(79px + max(12px, env(safe-area-inset-bottom)))"
      : "calc(16px + env(safe-area-inset-bottom))"};
  z-index: 5;
  height: 0;
  pointer-events: none;
`;

const Message = styled.p`
  ${({ theme }) => theme.typography.body13}
  position: absolute;
  right: ${({ theme }) => theme.layout.sidePadding};
  bottom: 0;
  left: ${({ theme }) => theme.layout.sidePadding};
  padding: 12px 16px;
  border-radius: 6px;
  background: ${({ theme }) => theme.colors.ink};
  color: ${({ theme }) => theme.colors.white};
  font-weight: 500;
  opacity: 0.8;
  overflow-wrap: anywhere;
  white-space: pre-line;
`;
