import { clearToken, saveToken } from "../utils/authToken";
import client, { AUTH_LOGOUT_EVENT } from "./client";

// 가입하면 바로 로그인 상태가 된다. 토큰을 저장하고 user를 돌려준다.
// user: { userId, email, onboardingCompleted, onboardingCompletedAt, createdAt }
export async function signup({ email, password }) {
  const data = await client.post("/auth/signup", { email, password });
  saveToken(data.accessToken, data.expiresAt);
  return data.user;
}

// 토큰을 저장하고 user를 돌려준다
export async function login({ email, password }) {
  const data = await client.post("/auth/login", { email, password });
  saveToken(data.accessToken, data.expiresAt);
  return data.user;
}

// 서버 토큰을 폐기한다. 실패해도(만료된 토큰 등) 저장한 토큰은 지우고 시작 화면으로 보낸다.
export async function logout() {
  try {
    await client.post("/auth/logout");
  } catch {
    // 로그아웃은 실패해도 화면에서는 로그아웃된 것으로 처리한다
  } finally {
    clearToken();
    window.dispatchEvent(new Event(AUTH_LOGOUT_EVENT));
  }
}
