// 홈 더미 의뢰(homeDummyData.js)에서 쓰는 더미 데이터
// 의뢰 만들기 화면은 모두 API를 쓴다 (품목 판별, 출입 조건, 심사 결과)

// 홈 더미 의뢰의 품목
// TODO(API): 의뢰 조회 API 연동 시 더미 데이터 교체
export const DUMMY_ITEM = "숏패딩";

// 홈 더미 의뢰의 출입 조건
// budget: 예산 상한(원), isSelected: 선택된 조건
// TODO(API): 의뢰 조회 API 연동 시 더미 데이터 교체
export const SUGGESTED_CONDITIONS = {
  budget: 210000,
  required: [
    { id: "required-1", label: "거위털 충전재", isSelected: true },
    { id: "required-2", label: "물세탁 가능", isSelected: true },
    { id: "required-3", label: "후드 있음", isSelected: false },
    { id: "required-4", label: "엉덩이를 덮는 기장", isSelected: false },
    { id: "required-5", label: "600g 이하", isSelected: false },
    { id: "required-6", label: "발수", isSelected: false },
  ],
  excluded: [
    { id: "excluded-1", label: "큰 로고", isSelected: true },
    { id: "excluded-2", label: "광택 있는 소재", isSelected: false },
    { id: "excluded-3", label: "퍼 장식", isSelected: false },
    { id: "excluded-4", label: "드라이클리닝만 가능", isSelected: false },
  ],
};
