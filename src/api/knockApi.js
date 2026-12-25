import client from "./client";

// 결정을 기다리는 광고 지원서 목록
// { totalCount, knocks: [{ knockId, needId, reviewId, product: { name, advertiserName, price, imageUrl } }] }
export const getKnocks = () => client.get("/knocks");

// 광고 지원서 상세. 없으면 404 KNOCK404. 조회하면 서버에 열어 본 것으로 남는다
// { knockId, needId, reviewId, status,
//   product: { name, advertiserName, price, color, imageUrl, features: [{ name, value }] },
//   checks: [{ conditionType, content, result, evidence }] }
export const getKnock = (knockId) => client.get(`/knocks/${knockId}`);

// 들여보내기. 이미 결정한 지원서면 409 KNOCK409
// { knockId, status }
export const admitKnock = (knockId) => client.post(`/knocks/${knockId}/admit`);
