import client from "./client";

// 결정을 기다리는 광고 지원서 목록. reviewId를 넣으면 그 심사로 도착한 지원서만 준다
// { totalCount, knocks: [{ knockId, needId, reviewId, product: { name, advertiserName, price, imageUrl } }] }
export const getKnocks = (reviewId) =>
  client.get("/knocks", { params: reviewId ? { reviewId } : undefined });

// 광고 지원서 상세. 없으면 404 KNOCK404. 조회하면 서버에 열어 본 것으로 남는다
// { knockId, needId, reviewId, status,
//   product: { name, advertiserName, price, color, imageUrl, features: [{ name, value }] },
//   checks: [{ conditionType, content, result, evidence }] }
export const getKnock = (knockId) => client.get(`/knocks/${knockId}`);

// 들여보내기. 이미 결정한 지원서면 409 KNOCK409
// { knockId, status }
export const admitKnock = (knockId) => client.post(`/knocks/${knockId}/admit`);

// 돌려보내기. 이미 결정한 지원서면 409 KNOCK409
// reasons: PRICE_TOO_HIGH / UNWANTED_BRAND / DESIGN_MISMATCH / SIMILAR_OWNED / CONDITION_MISMATCH / OTHER. 건너뛰면 빈 배열
// memo: OTHER가 있으면 꼭 넣고(50자까지), 없으면 null. 맞지 않으면 400 FEEDBACK400
// { knockId, needId, categoryId, status, nextKnockId,
//   budgetSuggestion: { categoryName, productPrice, suggestedBudget } } nextKnockId, budgetSuggestion은 없으면 null
export const returnKnock = (knockId, { reasons, memo }) =>
  client.post(`/knocks/${knockId}/return`, { reasons, memo });
