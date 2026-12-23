import { useId, useRef, useState } from "react";
import styled from "styled-components";

import BottomActionBar from "../bar/BottomActionBar";
import CommonButton from "../button/CommonButton";
import CommonInput from "../input/CommonInput";
import Toast from "../toast/Toast";

const EMAIL_FORMAT_ERROR = "이메일 형식을 다시 확인해 주세요.";

// 서버 검증 기준 (API 명세)
const EMAIL_MAX_LENGTH = 255;
const PASSWORD_MAX_LENGTH = 64;

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

// 로그인·가입 공통 폼: 제목 + 이메일·비밀번호 입력 + 하단 제출 버튼
// 페이지에서 <Header /> 다음에 넣는다 (<main>과 <BottomActionBar />를 함께 그린다)
// title: 줄을 바꿀 때는 "\n"을 넣는다
// submitLabel: 버튼 글자. 두 칸이 모두 채워지기 전에는 비활성
// passwordAutoComplete: 로그인 current-password / 가입 new-password
// onSubmit: 이메일 형식이 맞으면 { email, password }로 호출한다 (email은 앞뒤 공백 제거)
// emailError, passwordError: 서버 에러 문구
// validatePassword: 제출 전에 비밀번호를 확인한다. 문제가 있으면 안내 문구를, 없으면 ""를 돌려준다
// isSubmitting: 요청 중이면 버튼을 비활성으로 하고 다시 제출하지 않는다
// onInputChange: 입력값이 바뀌면 "email" / "password"로 알린다 (서버 에러 문구를 지울 때 사용)
// 화면 아래 안내(Toast)를 띄울 자리가 들어 있다
export default function AuthForm({
  title,
  submitLabel,
  passwordAutoComplete = "current-password",
  onSubmit,
  emailError,
  passwordError,
  validatePassword,
  isSubmitting = false,
  onInputChange,
}) {
  const formId = useId();
  const passwordRef = useRef(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [formatError, setFormatError] = useState("");
  const [passwordFormatError, setPasswordFormatError] = useState("");

  const isFilled = email.trim() !== "" && password !== "";

  // 다시 입력하면 형식 오류 안내를 지운다
  const handleEmailChange = (e) => {
    setEmail(e.target.value);
    setFormatError("");
    onInputChange?.("email");
  };

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
    setPasswordFormatError("");
    onInputChange?.("password");
  };

  // 비밀번호가 비어 있으면 완료(Enter)로 비밀번호 칸으로 넘어간다
  const handleEmailKeyDown = (e) => {
    if (e.key !== "Enter" || e.nativeEvent.isComposing || password) return;
    e.preventDefault();
    passwordRef.current?.focus();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isFilled || isSubmitting) return;

    const trimmedEmail = email.trim();
    if (!isValidEmail(trimmedEmail)) {
      setFormatError(EMAIL_FORMAT_ERROR);
      return;
    }

    const passwordMessage = validatePassword?.(password) ?? "";
    if (passwordMessage) {
      setPasswordFormatError(passwordMessage);
      return;
    }

    // 비밀번호는 공백을 지우지 않고 그대로 넘긴다
    onSubmit({ email: trimmedEmail, password });
  };

  return (
    <>
      <Main>
        <Title>{title}</Title>
        {/* 브라우저 기본 오류 말풍선 대신 입력창 아래 안내를 쓴다 */}
        <Form id={formId} noValidate onSubmit={handleSubmit}>
          <CommonInput
            label="이메일"
            type="email"
            autoComplete="email"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="next"
            maxLength={EMAIL_MAX_LENGTH}
            value={email}
            onChange={handleEmailChange}
            onKeyDown={handleEmailKeyDown}
            error={formatError || emailError}
          />
          <CommonInput
            ref={passwordRef}
            label="비밀번호"
            type="password"
            autoComplete={passwordAutoComplete}
            maxLength={PASSWORD_MAX_LENGTH}
            value={password}
            onChange={handlePasswordChange}
            error={passwordFormatError || passwordError}
          />
        </Form>
      </Main>

      <Toast hasActionBar />

      {/* 버튼은 <main> 밖에 있으므로 form 속성으로 폼과 연결한다 */}
      {/* TODO: 기획 확정되면 수정 (요청 중 로딩 디자인 없음. 지금은 버튼 비활성만) */}
      <BottomActionBar>
        <CommonButton
          type="submit"
          form={formId}
          disabled={!isFilled || isSubmitting}
        >
          {submitLabel}
        </CommonButton>
      </BottomActionBar>
    </>
  );
}

const Main = styled.main`
  padding: 30px ${({ theme }) => theme.layout.sidePadding} 40px;
`;

const Title = styled.h1`
  ${({ theme }) => theme.typography.title}
  margin-bottom: 32px;
  color: ${({ theme }) => theme.colors.ink};
  white-space: pre-line;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 36px;
`;
