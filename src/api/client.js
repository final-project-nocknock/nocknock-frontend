import axios from "axios";

import { clearToken, getToken, isTokenExpired } from "../utils/authToken";

// 토큰이 만료·폐기되면 window에 보내는 이벤트. 받는 쪽에서 시작 화면으로 보낸다.
// router를 여기서 가져오면 순환 참조가 생길 수 있어서 이벤트로 알린다.
export const AUTH_LOGOUT_EVENT = "auth:logout";

// TODO: 기획 확정되면 수정 (에러 화면·문구 디자인 없음)
const NETWORK_ERROR_MESSAGE = "네트워크 연결을 확인해 주세요.";
const DEFAULT_ERROR_MESSAGE = "잠시 후 다시 시도해 주세요.";

const client = axios.create({
  baseURL: `${import.meta.env.VITE_API_BASE_URL}/api/v1`,
  // 품목 판별에 LLM이 최대 10초 걸려서 여유를 둔다
  timeout: 15000,
});

function logout() {
  clearToken();
  window.dispatchEvent(new Event(AUTH_LOGOUT_EVENT));
}

client.interceptors.request.use((config) => {
  const token = getToken();
  if (!token) return config;

  // 만료된 토큰은 보내지 않고 바로 로그아웃 처리한다. 로그인·가입은 헤더 없이 그대로 간다.
  if (isTokenExpired()) {
    logout();
    return config;
  }

  config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// 성공: 공통 응답 { success, code, message, data }에서 data만 돌려준다
// 실패: { status, code, message, data }로 통일해서 reject한다
client.interceptors.response.use(
  (response) => response.data.data,
  (error) => {
    // 서버 응답이 없음 (네트워크 오류, 제한 시간 초과)
    if (!error.response) {
      return Promise.reject({
        status: 0,
        code: null,
        message: NETWORK_ERROR_MESSAGE,
        data: null,
      });
    }

    const { status, data: body } = error.response;

    // 토큰 문제는 COMMON401만 해당한다. 로그인 실패(AUTH401)는 로그아웃하지 않는다.
    // 토큰을 붙여 보낸 요청만 처리해서, 위에서 만료로 이미 로그아웃한 경우 이벤트가 두 번 나가지 않게 한다.
    if (body?.code === "COMMON401" && error.config?.headers?.Authorization) {
      logout();
    }

    // 바디가 공통 형식이 아닐 때(예: 게이트웨이 오류 HTML)도 같은 모양으로 맞춘다
    return Promise.reject({
      status,
      code: body?.code ?? null,
      message: body?.message ?? DEFAULT_ERROR_MESSAGE,
      data: body?.data ?? null,
    });
  },
);

export default client;
