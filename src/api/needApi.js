import client from "./client";

// 의뢰 문장으로 품목을 판별한다. 의뢰와 기준은 저장하지 않는다. LLM이라 최대 10초 걸린다
// content: 앞뒤 공백 제거 후 1~100자
// { supported, category: { categoryId, name }, hasCriteria, existingOpenNeedId, classificationMethod }
//   category는 지원하지 않는 품목이면 null, existingOpenNeedId는 같은 품목의 열린 의뢰가 없으면 null
export const classifyNeed = (content) =>
  client.post("/needs/classify", { content });

// 의뢰를 등록하고 첫 심사를 시작한다 (HTTP 202). 출입 조건을 먼저 저장해야 한다
// 같은 품목의 열린 의뢰가 있으면 409 NEED409 (data.existingNeedId), 저장한 기준이 없으면 409 CRITERIA409
// 응답은 getNeed와 같은 모양 (latestReview.status는 PROCESSING)
export const createNeed = ({ categoryId, content }) =>
  client.post("/needs", { categoryId, content });

// 의뢰와 최신 심사 상태. 없으면 404 NEED404
// { needId, categoryId, categoryName, content, status, createdAt, closedAt, latestReview, remainingKnockCount }
// latestReview: { reviewId, status, hasPassedProducts, knockCount, firstKnockId, rejectionCounts, startedAt, completedAt }
//   status: PROCESSING / COMPLETED / FAILED. knockCount, firstKnockId는 COMPLETED일 때만 있다
//   rejectionCounts: [{ reason, criterionId, label, count }] label은 "21만 원 초과"처럼 서버가 만든 문구
export const getNeed = (needId) => client.get(`/needs/${needId}`);

// 열린 의뢰 목록 (최신순)
// { needs: [{ needId, categoryId, categoryName, content, status, createdAt, closedAt, latestReview, remainingKnockCount }] }
export const getOpenNeeds = () =>
  client.get("/needs", { params: { status: "OPEN" } });

// 의뢰 마치기. 그 의뢰로 도착해 결정을 기다리던 지원서도 만료된다. 없는 의뢰면 404 NEED404
// { needId, status, closedAt, expiredKnockCount }
export const closeNeed = (needId) =>
  client.patch(`/needs/${needId}`, { status: "CLOSED" });

// 지금 저장한 출입 조건으로 다시 심사한다 (HTTP 202)
// 진행 중인 심사가 있으면 409 REVIEW409, 마친 의뢰면 409 NEED409
// { needId, reviewId, status }
export const requestReview = (needId) =>
  client.post(`/needs/${needId}/reviews`);
