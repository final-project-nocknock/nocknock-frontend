import paddingCharcoalImage from "../assets/images/product/padding-charcoal.webp";
import paddingWhiteImage from "../assets/images/product/padding-white.webp";
import paddingWhiteDetailImage from "../assets/images/product/padding-white-detail.webp";

// 광고 지원서 더미 데이터 (도착 지원서, 홈, 광고 지원서, 상품 상세 화면에서 함께 쓴다)
// id는 /applications/:applicationId 주소에 쓴다
// requestId: 이 지원서가 도착한 의뢰 (homeDummyData.js의 OPEN_REQUESTS)
// price: 원 단위 숫자
// detailImage: 상품 상세에 나란히 보이는 두 번째 사진 (없으면 한 장만 보인다)
// checks: 의뢰 조건 확인. 심사 당시 조건이라 나중에 예산을 낮춰도 바뀌지 않는다
//   광고주가 정보를 주지 않은 조건은 value 대신 isUnverified: true를 넣는다
// features: 상품 특징 표
// TODO(API): 광고 지원서 조회 API 연동 시 더미 데이터 교체
export const APPLICATIONS = [
  {
    id: 1,
    requestId: 1,
    brand: "오브넬",
    name: "하프문 후드 다운",
    color: "차콜",
    price: 198000,
    image: paddingCharcoalImage,
    checks: [
      { label: "21만 원 이하", value: "198,000원" },
      { label: "거위털 충전재", value: "거위 솜털 80%" },
      { label: "물세탁 가능", value: "찬물 손세탁" },
      { label: "큰 로고 제외", value: "겉면 로고 없음" },
    ],
    features: [
      { label: "충전재", value: "거위 솜털 80% · 깃털 20%" },
      { label: "기장", value: "총장 59cm (M)" },
      { label: "후드", value: "일체형 후드" },
      { label: "로고", value: "겉면 로고 없음" },
      { label: "색상", value: "차콜" },
      { label: "무게", value: "590g (M)" },
      { label: "겉감", value: "나일론 100%" },
      { label: "세탁 방법", value: "찬물 손세탁" },
    ],
  },
  {
    id: 2,
    requestId: 1,
    brand: "노스폴드",
    name: "리브 스탠드 다운",
    color: "펄 아이보리",
    price: 168000,
    image: paddingWhiteImage,
    detailImage: paddingWhiteDetailImage,
    checks: [
      { label: "21만 원 이하", value: "168,000원" },
      { label: "거위털 충전재", value: "거위 솜털 90%" },
      { label: "물세탁 가능", value: "세탁기 울코스" },
      { label: "큰 로고 제외", value: "겉면 로고 없음" },
    ],
    features: [
      { label: "충전재", value: "거위 솜털 90% · 깃털 10%" },
      { label: "기장", value: "총장 61cm (M)" },
      { label: "후드", value: "없음 (스탠드칼라)" },
      { label: "로고", value: "겉면 로고 없음" },
      { label: "색상", value: "펄 아이보리" },
      { label: "무게", value: "480g (M)" },
      { label: "겉감", value: "나일론 100%" },
      { label: "세탁 방법", value: "세탁기 울코스" },
    ],
  },
];
