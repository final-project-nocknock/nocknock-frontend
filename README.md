# 똑똑 (nocknock) Frontend

내가 허용한 기준을 통과한 광고만 받아 보는 맞춤형 광고 제안 모바일 웹앱

## 🛠️ Tech Stack

- React 19, Vite 8, JavaScript
- styled-components 6
- react-router-dom 7

## 🚀 실행 방법

```bash
git clone https://github.com/final-project-nocknock/nocknock-frontend.git
cd nocknock-frontend
npm install
npm run dev
```

- API 연동 작업을 할 때는 `.env.example`을 복사해서 `.env`를 만들고 값을 채웁니다. `.env`는 깃에 올리지 않습니다.
- PR을 올리기 전에 `npm run lint`와 `npm run build`가 에러 없이 끝나는지 확인합니다.

## 📁 폴더 구조

```
src/
├─ api/            API 호출
├─ assets/images/  icon/, photo/, product/
├─ components/     공통 컴포넌트 (button/, modal/ 등 종류별 하위 폴더)
├─ context/        전역 상태 (Context API)
├─ data/           도메인별 더미 데이터 (<도메인>DummyData.js)
├─ hooks/          공통 훅
├─ layouts/        앱 레이아웃
├─ pages/          도메인별 페이지
│  └─ test/        개발용 페이지 (배포 전 삭제)
├─ styles/         GlobalStyle, theme
├─ utils/          공통 함수
└─ router.jsx      라우트 정의
```

- 여러 화면에서 쓰는 컴포넌트는 `components/<종류>/`, 한 화면에서만 쓰는 컴포넌트는 `pages/<도메인>/`에 둡니다.
- 컴포넌트 파일 이름은 `PascalCase.jsx`로 씁니다.

## 🎨 스타일 사용법

색상과 글자 스타일은 직접 적지 않고 `src/styles/theme.js`에 있는 값을 씁니다.

```jsx
import styled from "styled-components";

const Title = styled.h1`
  ${({ theme }) => theme.typography.title}
  color: ${({ theme }) => theme.colors.ink};
`;
```

개발 서버를 켜고 아래 주소로 들어가면 됩니다.

| 주소           | 용도                                                                                                           |
| -------------- | -------------------------------------------------------------------------------------------------------------- |
| `/style-guide` | 색상, 글자 스타일, 글꼴, 이미지, 공통 컴포넌트를 찾아보는 페이지. 공통 컴포넌트를 만들면 맨 아래에 추가합니다. |
| `/test`        | 자유롭게 테스트하는 페이지.                                                                                    |

## 📱 새 페이지 만드는 방법

1. `src/pages/<도메인>/`에 페이지 파일을 만듭니다. 이미 있는 빈 페이지는 내용만 바꾸면 됩니다.
2. `src/router.jsx`의 `children`에 경로를 추가합니다. 앱 화면 틀(최대 너비, 스크롤, 노치 여백)은 자동으로 적용됩니다.

페이지는 `<Header />`, `<main>`, `<BottomActionBar />`를 감싸는 태그 없이 순서대로 반환합니다. 필요 없는 것은 빼도 됩니다.

```jsx
// src/pages/example/ExamplePage.jsx
import { useNavigate } from "react-router-dom";
import styled from "styled-components";

import BottomActionBar from "../../components/bar/BottomActionBar";
import CommonButton from "../../components/button/CommonButton";
import Header from "../../components/header/Header";

export default function ExamplePage() {
  const navigate = useNavigate();

  return (
    <>
      <Header variant="back" title="화면 제목" />
      <Main>본문</Main>
      <BottomActionBar>
        <CommonButton variant="secondary" onClick={() => navigate("/home")}>
          홈으로
        </CommonButton>
        <CommonButton onClick={() => navigate("/request/new")}>
          의뢰하기
        </CommonButton>
      </BottomActionBar>
    </>
  );
}

// 본문은 main 태그로 만들어야 남은 높이가 채워지고 버튼이 화면 맨 아래에 붙습니다
const Main = styled.main`
  padding: 32px ${({ theme }) => theme.layout.sidePadding};
`;
```

```jsx
// src/router.jsx의 children 안
{ path: "/example", element: <ExamplePage /> },
```

### 헤더

| 형태              | 사용법                                              |
| ----------------- | --------------------------------------------------- |
| 뒤로가기 + 제목   | `<Header variant="back" title="로그인" />`          |
| 제목만            | `<Header variant="title" title="지원서 심사" />`    |
| 워드마크          | `<Header variant="logo" />`                         |
| 워드마크 + 로그아웃 | `<Header variant="logo" onLogout={handleLogout} />` |

- 뒤로가기는 이전 화면으로 가고, 주소로 바로 들어와 이전 화면이 없으면 `/home`으로 갑니다. 이 주소는 `fallbackPath`로 바꿉니다.
- 항상 정해진 화면으로 보내야 하면 `onBack={() => navigate("/home")}`처럼 넘깁니다.
- 아래 구분선을 숨기려면 `hideDivider`를 넣습니다.

### 하단 고정 버튼

- `BottomActionBar` 안에 `CommonButton`을 넣습니다. 2개를 넣으면 같은 너비로 나란히 놓입니다. 세로로 쌓을 때는 `direction="column"`을 씁니다.
- `CommonButton`은 `variant="primary"`(기본)와 `"secondary"`가 있고, `disabled`와 `onClick`은 일반 버튼처럼 씁니다.
- 폼 제출 버튼은 `type="submit"`을 넣어야 합니다. 기본값은 `type="button"`입니다.

## 🎯 Git Convention

- 🎉 **Start:** Start New Project [:tada:]
- ✨ **Feat:** 새로운 기능을 추가 [:sparkles:]
- 🐛 **Fix:** 버그 수정 [:bug:]
- 🎨 **Design:** CSS 등 사용자 UI 디자인 변경 [:art:]
- ♻️ **Refactor:** 코드 리팩토링 [:recycle:]
- 🔧 **Settings:** Changing configuration files [:wrench:]
- 🗃️ **Comment:** 필요한 주석 추가 및 변경 [:card_file_box:]
- ➕ **Dependency/Plugin:** Add a dependency/plugin [:heavy_plus_sign:]
- 📝 **Docs:** 문서 수정 [:memo:]
- 🔀 **Merge:** Merge branches [:twisted_rightwards_arrows:]
- 🚀 **Deploy:** Deploying stuff [:rocket:]
- 🚚 **Rename:** 파일 혹은 폴더명을 수정하거나 옮기는 작업만인 경우 [:truck:]
- 🔥 **Remove:** 파일을 삭제하는 작업만 수행한 경우 [:fire:]
- ⏪️ **Revert:** 전 버전으로 롤백 [:rewind:]

## 🌲 Branch Convention

- **`main`**: 배포 가능한 브랜치
- **`develop`**: 개발 브랜치
- **`setting/#이슈번호/명칭`**: 프로젝트 설정 작업을 할 때 사용
  - _예: `setting/#3/vercel-config`_
- **`ui/#이슈번호/명칭`**: 화면 UI 구현이나 스타일링 작업을 할 때 사용
  - _예: `ui/#12/login-form`_
- **`api/#이슈번호/명칭`**: 데이터 통신, API 연동, 비즈니스 로직 구현 시 사용
  - _예: `api/#45/fetch-user-profile`_
- **`fix/#이슈번호/명칭`**: `develop`에 합쳐진 기능의 버그를 수정할 때 사용
  - _예: `fix/#20/login-error`_

## 🌊 Flow

1. Issue 생성
2. 최신 상태의 `develop`에서 새 브랜치 생성
3. 작업 완료 후 `develop`으로 Pull Request
4. 팀원들에게 리뷰 요청
5. 리뷰한 팀원이 `develop`으로 병합
6. 병합 후 작업자가 해당 브랜치 삭제
