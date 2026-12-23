import client from "./client";

// 품목의 저장한 출입 조건. 저장 전이면 404 CRITERIA404, 없는 품목이면 404 CATEGORY404
// { criteriaSetId, categoryId, categoryName, budgetMax, items: [{ criterionId, conditionType, content, source, sortOrder }], updatedAt }
export const getCriteria = (categoryId) =>
  client.get(`/criteria/${categoryId}`);

// 출입 조건 전체를 바꿔 저장한다 (빠진 조건은 지워진다). 응답은 getCriteria와 같다
// body: { budgetMax, items: [{ conditionType, content, source, sortOrder }] }
export const saveCriteria = (categoryId, body) =>
  client.put(`/criteria/${categoryId}`, body);
