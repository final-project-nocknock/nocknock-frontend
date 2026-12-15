import { createGlobalStyle } from "styled-components";

const GlobalStyle = createGlobalStyle`
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  html {
    -webkit-text-size-adjust: 100%;
    text-size-adjust: 100%;
  }

  /* 화면 전체는 고정하고, 스크롤은 AppLayout의 본문 영역이 담당한다 */
  html,
  body,
  #root {
    height: 100%;
    overflow: hidden;
    overscroll-behavior: none;
  }

  body {
    margin: 0;
    background: ${({ theme }) => theme.colors.paper};
    color: ${({ theme }) => theme.colors.ink};
    font-family: ${({ theme }) => theme.fonts.sans};
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    -webkit-tap-highlight-color: transparent;
  }

  h1,
  h2,
  h3,
  h4,
  h5,
  h6,
  p,
  ul,
  ol {
    margin: 0;
    padding: 0;
  }

  ul,
  ol {
    list-style: none;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  button {
    padding: 0;
    border: none;
    background: none;
    color: inherit;
    font: inherit;
    cursor: pointer;
  }

  input,
  textarea {
    font: inherit;
  }

  img,
  svg {
    display: block;
    max-width: 100%;
  }

  /* 길게 눌렀을 때 메뉴와 선택 방지 (본문 글은 선택할 수 있다) */
  button,
  img {
    -webkit-touch-callout: none;
    -webkit-user-select: none;
    user-select: none;
  }
`;

export default GlobalStyle;
