import { useLayoutEffect, useRef } from "react";
import { createPortal } from "react-dom";
import styled from "styled-components";

// 모달 뒤 어두운 배경. 앱 화면 너비 안에서만 어두워진다
// 바텀시트처럼 모양이 다른 창을 만들 때 이 컴포넌트로 감싼다
// align: center(가운데) / bottom(화면 아래)
// onClose: 넘기면 Esc와 배경 누르기로 닫을 수 있다. 없으면 안쪽 버튼으로만 닫힌다
// closeOnOverlayClick: false면 배경을 눌러도 닫히지 않는다
// onDismiss: 브라우저가 창을 강제로 닫았을 때 부른다 (안드로이드 뒤로가기를 여러 번 누르면 크롬이 막지 못하게 닫는다)
//   이때 창은 이미 사라졌으므로 부모는 열림 상태를 끄거나 다른 화면으로 보낸다
export default function ModalOverlay({
  align = "center",
  onClose,
  closeOnOverlayClick = true,
  onDismiss,
  children,
  ...props
}) {
  const dialogRef = useRef(null);
  // 부모가 창을 없애서 닫힌 것인지 구분한다
  const isUnmountingRef = useRef(false);

  // showModal로 열면 뒤쪽 화면을 누르거나 포커스할 수 없고, 닫으면 원래 포커스로 돌아간다
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    isUnmountingRef.current = false;
    dialog.showModal();

    return () => {
      isUnmountingRef.current = true;
      dialog.close();
    };
  }, []);

  // close 이벤트는 닫힌 뒤 늦게 온다. 그사이 다시 열렸으면(개발 모드에서 두 번 실행될 때) 무시한다
  const handleDialogClose = () => {
    if (isUnmountingRef.current || dialogRef.current?.open) return;
    onDismiss?.();
  };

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
      onClose={handleDialogClose}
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
