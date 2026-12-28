import { css } from "styled-components";

const fonts = {
  sans: `"Noto Sans KR", -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", sans-serif`,
  serif: `"Noto Serif KR", "Nanum Myeongjo", serif`,
  // 워드마크 "Nock Nock."(italic), 예산 금액 숫자
  display: `"Instrument Serif", "Noto Serif KR", serif`,
  // 글자 수 표시 (0 / 100)
  mono: `"IBM Plex Mono", monospace`,
};

const theme = {
  // 피그마 변수 이름 기준
  // 사용: ${({ theme }) => theme.colors.ink}
  colors: {
    ink: "#181a19", // 기본 글자, 주요 버튼, 헤더 구분선
    body: "#363b39", // 본문 글자
    muted: "#616864", // 보조 글자, placeholder, 비활성 버튼 글자
    rule: "#cccfcc", // 연한 구분선, 입력창·보조 버튼 테두리
    dim: "#dadcd9", // 비활성 버튼 배경
    fog: "#eff0ee", // 회색 영역 배경
    paper: "#fbfbfa", // 앱 배경, 헤더·하단 바·모달 배경
    white: "#ffffff", // 입력창·카드 배경
    overlay: "#0b0d0d8f", // 모달 뒤 어두운 배경
    ash: "#979a99", // 의뢰서 아래 물결 테두리 (변수 아님, 141:1575에서 확인)
  },

  // 사용: ${({ theme }) => theme.layout.sidePadding}
  layout: {
    maxWidth: "430px", // 앱 프레임 최대 너비
    sidePadding: "24px", // 화면 좌우 여백
  },

  fonts,

  // 글자색은 포함하지 않으므로 colors와 함께 쓴다
  // 사용: ${({ theme }) => theme.typography.title}
  typography: {
    // 똑똑!
    display: css`
      font-family: ${fonts.serif};
      font-size: 45px;
      font-weight: 900;
      line-height: 63px;
      letter-spacing: -3px;
    `,
    // 화면 제목
    title: css`
      font-family: ${fonts.serif};
      font-size: 24px;
      font-weight: 600;
      line-height: 1.45;
      letter-spacing: -1.5px;
    `,
    // 모달·바텀시트 제목
    modalTitle: css`
      font-family: ${fonts.serif};
      font-size: 20px;
      font-weight: 600;
      line-height: 1.45;
      letter-spacing: -1.5px;
    `,
    // 지원서 카드 브랜드명
    cardTitle: css`
      font-family: ${fonts.sans};
      font-size: 20px;
      font-weight: 700;
      line-height: 29px;
      letter-spacing: 0;
    `,
    // 본문 안의 소제목
    sectionTitle: css`
      font-family: ${fonts.sans};
      font-size: 17px;
      font-weight: 700;
      line-height: 26px;
      letter-spacing: -0.4px;
    `,
    // 입력창 라벨, 조건 제목
    label: css`
      font-family: ${fonts.sans};
      font-size: 15px;
      font-weight: 700;
      line-height: 25px;
      letter-spacing: -0.4px;
    `,
    button: css`
      font-family: ${fonts.sans};
      font-size: 15px;
      font-weight: 700;
      line-height: 22px;
      letter-spacing: -0.4px;
    `,
    headerTitle: css`
      font-family: ${fonts.sans};
      font-size: 14px;
      font-weight: 700;
      line-height: 22px;
      letter-spacing: -0.4px;
    `,
    // 입력한 글자
    input: css`
      font-family: ${fonts.sans};
      font-size: 15px;
      font-weight: 400;
      line-height: 22px;
      letter-spacing: -0.4px;
    `,
    // 안내 문구
    body14: css`
      font-family: ${fonts.sans};
      font-size: 14px;
      font-weight: 400;
      line-height: 22px;
      letter-spacing: -0.4px;
    `,
    // 모달·토스트 설명
    body13: css`
      font-family: ${fonts.sans};
      font-size: 13px;
      font-weight: 400;
      line-height: 21px;
      letter-spacing: -0.4px;
    `,
    // 보조 안내
    caption: css`
      font-family: ${fonts.sans};
      font-size: 12px;
      font-weight: 400;
      line-height: 20px;
      letter-spacing: -0.4px;
    `,
  },
};

export default theme;
