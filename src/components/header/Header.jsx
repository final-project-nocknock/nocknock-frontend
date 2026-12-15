import { useNavigate } from "react-router-dom";
import styled from "styled-components";

import backIcon from "../../assets/images/icon/back.svg";
import Wordmark from "../logo/Wordmark";

// 화면 위에 고정되는 헤더
// variant: back(뒤로가기 + 제목) / title(제목만) / logo(워드마크)
// onBack: 뒤로가기 동작을 바꿀 때 사용
// fallbackPath: 이전 기록이 없을 때 뒤로가기로 이동할 주소
// onLogout: 넘기면 오른쪽에 로그아웃이 보인다 (logo에서만)
// hideDivider: 아래 구분선 숨김
export default function Header({
  variant = "back",
  title,
  onBack,
  fallbackPath = "/home",
  onLogout,
  hideDivider = false,
}) {
  const navigate = useNavigate();

  const handleBack = () => {
    if (onBack) {
      onBack();
      return;
    }

    // idx: 라우터가 기록하는 앱 안에서의 이동 순서. 0이면 주소로 바로 들어온 화면이다
    if (window.history.state?.idx > 0) {
      navigate(-1);
    } else {
      navigate(fallbackPath, { replace: true });
    }
  };

  return (
    <Container $hideDivider={hideDivider}>
      {variant === "back" && (
        <BackButton type="button" aria-label="뒤로가기" onClick={handleBack}>
          <img src={backIcon} alt="" />
        </BackButton>
      )}

      {variant === "logo" ? (
        <LogoArea>
          <Wordmark />
        </LogoArea>
      ) : (
        <Title $hasBack={variant === "back"}>{title}</Title>
      )}

      {variant === "logo" && onLogout && (
        <LogoutButton type="button" onClick={onLogout}>
          로그아웃
        </LogoutButton>
      )}
    </Container>
  );
}

const Container = styled.header`
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  align-items: flex-start;
  height: 54px;
  background: ${({ theme }) => theme.colors.paper};

  /* 구분선: 좌우 여백 안쪽에만 있다 */
  &::after {
    content: "";
    display: ${({ $hideDivider }) => ($hideDivider ? "none" : "block")};
    position: absolute;
    top: 51px;
    right: ${({ theme }) => theme.layout.sidePadding};
    left: ${({ theme }) => theme.layout.sidePadding};
    height: 1px;
    background: ${({ theme }) => theme.colors.ink};
  }
`;

const BackButton = styled.button`
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  margin: 2px 3px 0 12px;
`;

const Title = styled.p`
  ${({ theme }) => theme.typography.headerTitle}
  flex: 1;
  min-width: 0;
  margin-top: 12px;
  margin-right: ${({ theme }) => theme.layout.sidePadding};
  margin-left: ${({ $hasBack, theme }) =>
    $hasBack ? 0 : theme.layout.sidePadding};
  overflow: hidden;
  color: ${({ theme }) => theme.colors.ink};
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const LogoArea = styled.div`
  margin-top: 4px;
  margin-left: ${({ theme }) => theme.layout.sidePadding};
`;

const LogoutButton = styled.button`
  height: 40px;
  margin: 2px 12px 0 auto;
  padding: 0 12px;
  color: ${({ theme }) => theme.colors.muted};
  font-size: 13px;
  line-height: 19px;
`;
