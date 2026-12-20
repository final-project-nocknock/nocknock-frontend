import { DUMMY_ITEM, SUGGESTED_CONDITIONS } from "./requestDummyData";

// 열린 의뢰 더미 데이터 (홈의 광고 받을 품목, 조건 수정하기에서 함께 쓴다)
// id는 /request/:requestId/conditions 주소에 쓴다
// summaryCondition: 품목 옆에 예산과 함께 보이는 조건
// conditions: 조건 수정하기로 열었을 때 채워 둘 출입 조건 (requestDummyData.js와 같은 모양)
// TODO(API): 열린 의뢰 목록, 기준 조회 API 연동 시 더미 데이터 교체
export const OPEN_REQUESTS = [
  {
    id: 1,
    item: DUMMY_ITEM,
    summaryCondition: "물세탁 가능",
    conditions: SUGGESTED_CONDITIONS,
  },
  {
    id: 2,
    item: "통학 백팩",
    summaryCondition: "14인치 노트북 수납",
    conditions: {
      budget: 90000,
      required: [
        { id: "required-1", label: "14인치 노트북 수납", isSelected: true },
      ],
      excluded: [],
    },
  },
  {
    id: 3,
    item: "독서등",
    summaryCondition: "밝기 조절",
    conditions: {
      budget: 50000,
      required: [{ id: "required-1", label: "밝기 조절", isSelected: true }],
      excluded: [],
    },
  },
];
