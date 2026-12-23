// 로그인 토큰 저장소. 유효기간이 30일이라 앱을 다시 열어도 유지되도록 localStorage에 둔다.
const TOKEN_KEY = "accessToken";
const EXPIRES_AT_KEY = "accessTokenExpiresAt";

// 로그인·가입 응답의 accessToken, expiresAt(ISO 8601 UTC)을 저장한다
export function saveToken(accessToken, expiresAt) {
  localStorage.setItem(TOKEN_KEY, accessToken);
  localStorage.setItem(EXPIRES_AT_KEY, expiresAt);
}

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(EXPIRES_AT_KEY);
}

// 만료 시각이 없거나 읽을 수 없으면 만료로 본다
export function isTokenExpired() {
  const expiresAt = Date.parse(localStorage.getItem(EXPIRES_AT_KEY));
  return Number.isNaN(expiresAt) || Date.now() >= expiresAt;
}

// 로그인 상태: 토큰이 있고 만료 전이다
export function hasValidToken() {
  return Boolean(getToken()) && !isTokenExpired();
}
