import styled, { keyframes } from "styled-components";

import theme from "../../styles/theme";

const DOT_COUNT = 4;

// 심사 중에 보여주는 점 4개. 점이 차례로 진해지며 하나씩 살짝 올라간다
// 화면 읽기 프로그램에는 "심사 중"으로 알린다
export default function LoadingDots() {
  return (
    <Container role="status">
      {Array.from({ length: DOT_COUNT }, (_, index) => (
        <Dot key={index} $index={index} aria-hidden="true" />
      ))}
      <HiddenText>심사 중</HiddenText>
    </Container>
  );
}

// 피그마(141:1659)는 #ededed ~ #9d9d9d 회색이라 가까운 theme 색(fog, ash)을 쓴다
const bounce = keyframes`
  0%, 50%, 100% {
    background: ${theme.colors.fog};
    transform: translateY(0);
  }

  25% {
    background: ${theme.colors.ash};
    transform: translateY(-4px);
  }
`;

const Container = styled.div`
  display: flex;
  align-items: flex-end;
  gap: 6px;
  height: 11px;
`;

const Dot = styled.span`
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.fog};
  animation: ${bounce} 1.2s ease-in-out infinite;
  animation-delay: ${({ $index }) => $index * 0.15}s;

  /* 움직임 줄이기 설정이면 멈추고 같은 색으로 보여준다 */
  @media (prefers-reduced-motion: reduce) {
    animation: none;
    background: ${({ theme }) => theme.colors.rule};
  }
`;

// 화면에는 안 보이고 화면 읽기 프로그램만 읽는다
const HiddenText = styled.span`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
`;
