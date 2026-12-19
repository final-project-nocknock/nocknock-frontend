import { useNavigate } from "react-router-dom";
import styled from "styled-components";

import butlerKnockImage from "../../assets/images/photo/butler-knock.webp";
import BottomActionBar from "../../components/bar/BottomActionBar";
import CommonButton from "../../components/button/CommonButton";
import Wordmark from "../../components/logo/Wordmark";

// 시작 화면 (헤더 없음)
export default function StartPage() {
  const navigate = useNavigate();

  return (
    <>
      <Main>
        <Intro>
          <Wordmark size="large" />
          <Description>
            {"기준을 통과한 광고만 들여보내는\n맞춤형 광고 제안 집사입니다."}
          </Description>
        </Intro>
        <Photo src={butlerKnockImage} alt="" />
      </Main>

      <BottomActionBar direction="column">
        {/* TODO: 기획 확정되면 수정 (프로토타입은 온보딩으로 바로 이동) */}
        <CommonButton onClick={() => navigate("/signup")}>가입하기</CommonButton>
        {/* TODO: 기획 확정되면 수정 (프로토타입에 연결 없음) */}
        <CommonButton variant="secondary" onClick={() => navigate("/login")}>
          로그인하기
        </CommonButton>
      </BottomActionBar>
    </>
  );
}

const Main = styled.main`
  display: flex;
  flex-direction: column;
`;

const Intro = styled.div`
  /* 피그마(812px 화면) 기준 115px. 낮은 화면에서는 사진 자리를 남기도록 줄인다 */
  padding: min(115px, 15dvh) ${({ theme }) => theme.layout.sidePadding} 36px;
`;

const Description = styled.p`
  ${({ theme }) => theme.typography.body14}
  margin-top: 15px;
  line-height: 23px;
  color: ${({ theme }) => theme.colors.body};
  white-space: pre-line;
`;

// 남은 높이를 채운다. 낮은 화면에서도 200px보다 납작해지지 않고, 넘치면 본문이 스크롤된다
const Photo = styled.img`
  flex: 1 0 0;
  display: block;
  width: 100%;
  min-height: 200px;
  object-fit: cover;
`;
