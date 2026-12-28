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
2. `src/router.jsx`의 `children`에 경로를 추가합니다. 앱 화면 틀(최대 너비, 스크롤, 노치 여백)은 자동으로 적용됩니다. 로그인이 필요한 화면은 `AuthRequiredLayout` 안에 넣습니다 (아래 "API 사용법" 참고).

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

## 🧩 공통 컴포넌트

실제 모양은 `/style-guide` 맨 아래에서 볼 수 있습니다. 헤더와 하단 고정 버튼은 위의 "새 페이지 만드는 방법"을 참고합니다.

| 컴포넌트 | 용도 | 주요 props |
| --- | --- | --- |
| `modal/ModalBase` | 가운데 모달 (제목, 설명, 버튼) | `title`, `description`, `onClose`, `closeOnOverlayClick` |
| `modal/BottomSheet` | 화면 아래에서 뜨는 창 (제목, 설명, 내용, 버튼) | `title`, `description`, `actions`, `onClose` |
| `modal/ModalOverlay` | 모달 뒤 어두운 배경. 모양이 다른 창을 만들 때 사용 | `align`, `onClose`, `closeOnOverlayClick` |
| `toast/Toast` | 화면 아래에 잠깐 뜨는 안내. `useToast`의 `showToast("문구")`로 띄움 | `hasActionBar` |
| `card/ApplicationCard` | 광고 지원서 카드 | `to`, `brand`, `name`, `price`, `image` |
| `list/ChecklistRow` | 조건 + 결과 한 줄 | `label`, `value`, `isUnverified`, `hideDivider` |
| `input/CommonInput` | 라벨이 있는 입력창 | `label`, `variant`, `unit`, `error` |
| `button/Chip` | 선택하는 칩 | `size`, `isSelected` |

### 모달

열고 닫는 상태는 페이지에서 관리합니다.

```jsx
const [isOpen, setIsOpen] = useState(false);

{isOpen && (
  <ModalBase
    title={"숏패딩 의뢰를\n마칠까요?"}
    description="앞으로 이 품목의 광고는 받지 않겠습니다."
    onClose={() => setIsOpen(false)}
  >
    <CommonButton variant="secondary" onClick={() => setIsOpen(false)}>
      계속하기
    </CommonButton>
    <CommonButton onClick={handleFinish}>마치기</CommonButton>
  </ModalBase>
)}
```

- `onClose`를 넘기면 Esc와 배경 누르기로도 닫힙니다. 넘기지 않으면 안쪽 버튼으로만 닫힙니다.
- 배경을 눌러도 닫히지 않게 하려면 `closeOnOverlayClick={false}`를 넣습니다.
- 안드로이드 뒤로가기를 여러 번 누르면 브라우저가 모달을 강제로 닫습니다. 이때 할 일(열림 상태 끄기, 다른 화면으로 이동)은 `onDismiss`로 넘깁니다.
- 바텀시트는 `ModalOverlay`로 감싸면 배경, 최대 너비, 스크롤 막기가 똑같이 적용됩니다. 홈 인디케이터 여백(`env(safe-area-inset-bottom)`)은 시트 안쪽에 넣어야 합니다.

```jsx
<ModalOverlay align="bottom" onClose={handleClose} aria-label="품목 메뉴">
  <Sheet>...</Sheet>
</ModalOverlay>
```

### 지원서 카드, 점검 항목

```jsx
<ApplicationCard
  to="/applications/1"
  brand="오브넬"
  name="하프문 후드 다운"
  price={198000}
  image={paddingCharcoal}
/>

<ul>
  <ChecklistRow label="거위털 충전재" value="거위 솜털 80%" />
  <ChecklistRow label="발수" isUnverified />
</ul>
```

- `price`는 숫자로 넘기면 `198,000원`으로 나옵니다. 다른 곳에서 쉼표가 필요하면 `utils/formatNumber`를 씁니다.
- `isUnverified`를 넣으면 오른쪽에 회색으로 "미확인"이 나옵니다.

### 입력창, 칩

```jsx
<CommonInput
  label="이메일"
  type="email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  error={emailError}
/>

<Chip isSelected={isSelected} onClick={handleToggle}>
  물세탁 가능
</Chip>
```

- `type`, `placeholder`, `maxLength` 등 input 기본 속성을 그대로 넘길 수 있습니다.
- 금액 입력은 `variant="amount"`와 `unit="원"`을 같이 씁니다.

### 이미지

사진은 WebP로 변환하고, 너비는 1290px(최대 화면 너비의 3배)을 넘지 않게 줄여서 넣습니다.

## 🔌 API 사용법

`.env`에 `VITE_API_BASE_URL=https://nock-nock.duckdns.org`를 넣고 개발 서버를 다시 켭니다. 서버는 `http://localhost:5173`에서 오는 요청만 받으므로 포트를 바꾸지 않습니다.

### 도메인별 API 파일

`src/api/<도메인>Api.js`에 함수를 만들고 `client`로 요청합니다. 주소는 `/api/v1` 뒤부터 적습니다.

```js
// src/api/needApi.js
import client from "./client";

export const getNeed = (needId) => client.get(`/needs/${needId}`);

export const createNeed = (body) => client.post("/needs", body);
```

- 토큰이 있으면 `Authorization: Bearer {토큰}` 헤더가 자동으로 붙습니다.
- 응답은 서버 공통 형식 `{ success, code, message, data }` 중 `data`만 돌려줍니다.
- 제한 시간은 15초입니다.

### 화면에서 부르기

```jsx
try {
  const need = await getNeed(needId);
  setNeed(need);
} catch (error) {
  // error: { status, code, message, data }
  if (error.code === "NEED409") {
    navigate(`/request/${error.data.existingNeedId}/conditions`);
    return;
  }
  showToast(error.message);
}
```

- 실패하면 항상 `{ status, code, message, data }` 모양으로 옵니다. 화면 분기는 `code`(예: `NEED409`, `AUTH401`)로 합니다.
- 서버 응답이 없으면(네트워크 오류, 시간 초과) `status`는 `0`, `code`는 `null`입니다.

### 로그인 토큰

- 토큰은 `utils/authToken`의 `saveToken`, `getToken`, `clearToken`으로 다룹니다. 직접 `localStorage`를 쓰지 않습니다.
- 가입·로그인은 `api/authApi`의 `signup`, `login`을 쓰면 토큰이 자동으로 저장됩니다.
- 토큰이 만료됐거나 서버가 `COMMON401`을 주면, 토큰이 지워지고 `window`에 `auth:logout` 이벤트(`AUTH_LOGOUT_EVENT`)가 발생합니다. 로그인 실패(`AUTH401`)는 해당하지 않습니다.
- 이 이벤트가 오면 `AppLayout`이 시작 화면(`/`)으로 보냅니다. 화면에서 따로 처리하지 않아도 됩니다.

### 로그아웃

```jsx
import { logout } from "../../api/authApi";

<Header variant="logo" onLogout={logout} />
```

- 서버 토큰을 폐기하고, 실패해도 저장한 토큰을 지운 뒤 시작 화면으로 보냅니다. 화면 이동을 따로 넣지 않습니다.

### 로그인이 필요한 화면

`src/router.jsx`에서 경로를 넣는 위치로 정합니다.

| 위치 | 동작 | 지금 들어 있는 화면 |
| --- | --- | --- |
| `GuestOnlyLayout`의 `children` | 이미 로그인했으면 온보딩(온보딩 전) 또는 홈으로 보냄 | 시작, 로그인, 가입 |
| `AuthRequiredLayout`의 `children` | 로그인 전이면 시작 화면으로 보냄 | 온보딩, 의뢰 만들기, 홈, 광고 지원서, 상품 상세 |
| 둘 다 아님 | 누구나 들어감 | 스타일 가이드, 테스트, 없는 주소 |

새 화면은 대부분 `AuthRequiredLayout`의 `children`에 넣습니다.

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
