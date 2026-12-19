import styled from "styled-components";

const STEPS = [
  {
    id: "request",
    name: "의뢰",
    description: "찾으시는 물건과 기준을 말씀해 주세요.",
  },
  {
    id: "review",
    name: "심사",
    description: "기준에 맞지 않는 광고는 문 앞에서 돌려보내겠습니다.",
  },
  {
    id: "decision",
    name: "결정",
    description: "남은 광고를 들일지는 직접 정해 주세요.",
  },
];

// 온보딩에서 의뢰 → 심사 → 결정 순서를 보여주는 목록
export default function OnboardingSteps() {
  return (
    <List>
      {STEPS.map(({ id, name, description }) => (
        <Step key={id}>
          <Name>{name}</Name>
          <Description>{description}</Description>
        </Step>
      ))}
    </List>
  );
}

const List = styled.ul`
  border-top: 2px solid ${({ theme }) => theme.colors.ink};
`;

const Step = styled.li`
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 16px 0;
  border-bottom: 1px solid ${({ theme }) => theme.colors.ink};
  word-break: keep-all;
`;

const Name = styled.p`
  color: ${({ theme }) => theme.colors.ink};
  font-size: 13px;
  font-weight: 700;
  line-height: 19px;
  letter-spacing: -0.4px;
`;

const Description = styled.p`
  ${({ theme }) => theme.typography.body14}
  line-height: 23px;
  color: ${({ theme }) => theme.colors.body};
`;
