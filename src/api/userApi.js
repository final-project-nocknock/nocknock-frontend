import client from "./client";

// { userId, email, onboardingCompleted, onboardingCompletedAt, createdAt }
export const getMe = () => client.get("/users/me");

// 여러 번 불러도 결과가 같다. 응답 모양이 명세와 서버 README가 달라서 응답 값은 쓰지 않는다.
export const completeOnboarding = () => client.patch("/users/me/onboarding");
