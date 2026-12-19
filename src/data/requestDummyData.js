// 의뢰 만들기 더미 데이터
// TODO(API): 의뢰 문장 분석(품목·조건 추천) API 연동 시 더미 데이터 교체

// 의뢰 문장에서 뽑은 품목
export const DUMMY_ITEM = "숏패딩";

// 품목에 맞춰 추천하는 출입 조건
// budget: 예산 상한(원), isSelected: 처음부터 선택된 조건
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

// 심사 결과
// TODO(API): 심사 결과 조회 API 연동 시 더미 데이터 교체

// 결과 화면 전환값: true면 도착 지원서, false면 통과 0건
export const DUMMY_REVIEW_HAS_PASSED = true;

// 심사를 통과한 지원서 id (applicationDummyData.js의 APPLICATIONS)
export const PASSED_APPLICATION_IDS = DUMMY_REVIEW_HAS_PASSED ? [1, 2] : [];

// 돌려보낸 이유와 건수
export const REJECTED_REASONS = [
  { id: "reason-1", label: "21만 원을 넘는 상품", count: 5 },
  { id: "reason-2", label: "집에서 물세탁할 수 없는 상품", count: 3 },
  { id: "reason-3", label: "큰 로고가 있는 상품", count: 2 },
];
