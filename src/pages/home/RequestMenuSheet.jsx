import { useId } from "react";
import styled from "styled-components";

import BottomActionBar from "../../components/bar/BottomActionBar";
import CommonButton from "../../components/button/CommonButton";
import ModalOverlay from "../../components/modal/ModalOverlay";

// 품목 메뉴 바텀시트: 품목 줄을 누르면 의뢰를 마칠지 조건을 고칠지 고른다
export default function RequestMenuSheet({
  item,
  onClose,
  onFinish,
  onEditConditions,
}) {
  const titleId = useId();
  const descriptionId = useId();

  return (
    <ModalOverlay
      align="bottom"
      onClose={onClose}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
    >
      <Sheet>
        <Title id={titleId}>{item} 의뢰를 어떻게 할까요?</Title>
        <Description id={descriptionId}>
          조건을 고치시면 새 기준으로 다시 심사하겠습니다.
        </Description>
        <BottomActionBar>
          <CommonButton variant="secondary" onClick={onFinish}>
            의뢰 마치기
          </CommonButton>
          <CommonButton onClick={onEditConditions}>조건 수정하기</CommonButton>
        </BottomActionBar>
      </Sheet>
    </ModalOverlay>
  );
}

const Sheet = styled.div`
  position: relative;
  /* BottomActionBar가 이 여백을 덮는다 (AppLayout과 같은 방식) */
  padding: 43px 0 env(safe-area-inset-bottom);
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
