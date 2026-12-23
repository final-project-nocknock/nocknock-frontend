import client from "./client";

// 품목 목록과 품목별 추천 조건 칩
// { categories: [{ categoryId, name, recommendedChips: [{ type, order, content }] }] }
// type: "MUST_HAVE"(필수) / "AVOID"(제외)
export const getCategories = () => client.get("/categories");
