import { useLayoutEffect, useRef } from "react";
import { createPortal } from "react-dom";
import styled from "styled-components";

// 모달 뒤 어두운 배경. 앱 화면 너비 안에서만 어두워진다
// 바텀시트처럼 모양이 다른 창을 만들 때 이 컴포넌트로 감싼다
// align: center(가운데) / bottom(화면 아래)
// onClose: 넘기면 Esc와 배경 누르기로 닫을 수 있다. 없으면 안쪽 버튼으로만 닫힌다
// closeOnOverlayClick: false면 배경을 눌러도 닫히지 않는다
export default function ModalOverlay({
  align = "center",
  onClose,
  closeOnOverlayClick = true,
  children,
  ...props
}) {
  const dialogRef = useRef(null);

  // showModal로 열면 뒤쪽 화면을 누르거나 포커스할 수 없고, 닫으면 원래 포커스로 돌아간다
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();

    return () => dialog.close();
  }, []);

  // 브라우저가 직접 닫지 않게 막고, 닫을지는 부모가 정한다
  const handleKeyDown = (e) => {
    if (e.key !== "Escape") return;
    e.preventDefault();
    onClose?.();
  };

  // 안드로이드 뒤로가기
  const handleCancel = (e) => {
    e.preventDefault();
    onClose?.();
  };

  const handleClick = (e) => {
    if (closeOnOverlayClick && e.target === e.currentTarget) onClose?.();
  };

  return createPortal(
    <Dialog
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      $align={align}
      onKeyDown={handleKeyDown}
      onCancel={handleCancel}
      onClick={handleClick}
      {...props}
    >
      {children}
    </Dialog>,
    document.body,
  );
}

const Dialog = styled.dialog`
  position: fixed;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: ${({ $align }) =>
    $align === "bottom" ? "flex-end" : "center"};
  width: 100%;
  max-width: ${({ theme }) => theme.layout.maxWidth};
  height: 100dvh;
  max-height: none;
  margin: 0 auto;
  padding: 0;
  overflow: hidden;
  border: none;
  background: ${({ theme }) => theme.colors.overlay};
  color: ${({ theme }) => theme.colors.ink};

  /* 브라우저 기본 배경은 데스크톱에서 화면 전체를 덮으므로 쓰지 않는다 */
  &::backdrop {
    background: transparent;
  }
`;
