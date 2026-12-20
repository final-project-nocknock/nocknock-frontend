import paddingCharcoalImage from "../assets/images/product/padding-charcoal.webp";
import paddingWhiteImage from "../assets/images/product/padding-white.webp";

// 광고 지원서 더미 데이터 (도착 지원서, 홈, 광고 지원서 화면에서 함께 쓴다)
// id는 /applications/:applicationId 주소에 쓴다
// requestId: 이 지원서가 도착한 의뢰 (homeDummyData.js의 OPEN_REQUESTS)
// price: 원 단위 숫자
// TODO(API): 광고 지원서 조회 API 연동 시 더미 데이터 교체
export const APPLICATIONS = [
  {
    id: 1,
    requestId: 1,
    brand: "오브넬",
    name: "하프문 후드 다운",
    price: 198000,
    image: paddingCharcoalImage,
  },
  {
    id: 2,
    requestId: 1,
    brand: "노스폴드",
    name: "리브 스탠드 다운",
    price: 168000,
    image: paddingWhiteImage,
  },
];
