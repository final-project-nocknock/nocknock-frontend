import { useId } from "react";
import styled from "styled-components";

import BottomActionBar from "../bar/BottomActionBar";
import ModalOverlay from "./ModalOverlay";

// 화면 아래에서 뜨는 창. 열고 닫는 상태는 부모가 관리한다: {isOpen && <BottomSheet ... />}
// actions: 아래 버튼 (CommonButton), children: 제목과 버튼 사이 내용
// onClose: ModalOverlay 참고
export default function BottomSheet({
  title,
  description,
  onClose,
  actions,
  children,
}) {
  const titleId = useId();
  const descriptionId = useId();

  return (
    <ModalOverlay
      align="bottom"
      onClose={onClose}
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
    >
      <Sheet>
        <Title id={titleId}>{title}</Title>
        {description && (
          <Description id={descriptionId}>{description}</Description>
        )}
        {children}
        <BottomActionBar>{actions}</BottomActionBar>
      </Sheet>
    </ModalOverlay>
  );
}

const Sheet = styled.div`
  position: relative;
  max-height: calc(100% - 40px);
  /* BottomActionBar가 아래 여백을 덮는다 (AppLayout과 같은 방식) */
  padding: 43px 0 env(safe-area-inset-bottom);
  overflow-y: auto;
  border-radius: 15px 15px 0 0;
  background: ${({ theme }) => theme.colors.paper};

  /* 시트 손잡이 */
  &::before {
    content: "";
    position: absolute;
    top: 6px;
    left: 50%;
    width: 43px;
    height: 4px;
    border-radius: 2px;
    background: ${({ theme }) => theme.colors.rule};
    transform: translateX(-50%);
  }
`;

const Title = styled.h2`
  ${({ theme }) => theme.typography.modalTitle}
  padding: 0 ${({ theme }) => theme.layout.sidePadding};
  color: ${({ theme }) => theme.colors.ink};
  overflow-wrap: anywhere;
`;

const Description = styled.p`
  ${({ theme }) => theme.typography.body13}
  margin: 10px 0 26px;
  padding: 0 ${({ theme }) => theme.layout.sidePadding};
  color: ${({ theme }) => theme.colors.body};
`;
