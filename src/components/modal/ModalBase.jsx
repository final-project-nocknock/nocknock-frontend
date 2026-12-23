import { useId } from "react";
import styled from "styled-components";

import ModalOverlay from "./ModalOverlay";

// 화면 가운데에 뜨는 모달. 버튼은 children으로 넣는다 (2개면 같은 너비로 나란히)
// 열고 닫는 상태는 부모가 관리한다: {isOpen && <ModalBase ... />}
// title: 줄을 바꿀 때는 "\n"을 넣는다
// onClose, closeOnOverlayClick, onDismiss: ModalOverlay 참고
export default function ModalBase({
  title,
  description,
  onClose,
  closeOnOverlayClick,
  onDismiss,
  children,
}) {
  const titleId = useId();
  const descriptionId = useId();

  return (
    <ModalOverlay
      onClose={onClose}
      closeOnOverlayClick={closeOnOverlayClick}
      onDismiss={onDismiss}
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
    >
      <Box>
        <Title id={titleId}>{title}</Title>
        {description && (
          <Description id={descriptionId}>{description}</Description>
        )}
        <Buttons>{children}</Buttons>
      </Box>
    </ModalOverlay>
  );
}

const Box = styled.div`
  max-height: calc(100% - 40px);
  margin: 0 20px;
  padding: 20px 16px;
  overflow-y: auto;
  border-radius: 7px;
  background: ${({ theme }) => theme.colors.paper};
`;

const Title = styled.h2`
  ${({ theme }) => theme.typography.modalTitle}
  padding: 0 2px;
  color: ${({ theme }) => theme.colors.ink};
  overflow-wrap: anywhere;
  white-space: pre-line;
`;

const Description = styled.p`
  ${({ theme }) => theme.typography.body13}
  margin-top: 12px;
  padding: 0 2px;
  color: ${({ theme }) => theme.colors.body};
  overflow-wrap: anywhere;
  white-space: pre-line;
`;

const Buttons = styled.div`
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(0, 1fr);
  gap: 8px;
  margin-top: 30px;
`;
