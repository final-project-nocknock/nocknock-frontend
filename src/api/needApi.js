import client from "./client";

// 열린 의뢰 목록 (최신순)
// { needs: [{ needId, categoryId, categoryName, content, status, createdAt, closedAt, latestReview, remainingKnockCount }] }
export const getOpenNeeds = () =>
  client.get("/needs", { params: { status: "OPEN" } });

// 의뢰 마치기. 그 의뢰로 도착해 결정을 기다리던 지원서도 만료된다. 없는 의뢰면 404 NEED404
// { needId, status, closedAt, expiredKnockCount }
export const closeNeed = (needId) =>
  client.patch(`/needs/${needId}`, { status: "CLOSED" });
