import paddingCharcoalImage from "../assets/images/product/padding-charcoal.webp";
import paddingWhiteImage from "../assets/images/product/padding-white.webp";
import paddingWhiteDetailImage from "../assets/images/product/padding-white-detail.webp";

// 서버 지원서(knock) → 화면 지원서(application) 변환

// 아직 결정하지 않은 상태: WAITING(대기), OPENED(열어 봄)
const UNDECIDED_STATUSES = ["WAITING", "OPENED"];

// 서버에 사진 주소가 없는 상품에 대신 쓰는 사진. 여기에도 없으면 빈 칸으로 보인다
// TODO(API): 서버에 상품 사진이 등록되면 삭제
// detailImage: 상품 상세에 나란히 보이는 두 번째 사진. 서버는 사진을 한 장만 준다
const FALLBACK_IMAGES = {
  "하프문 후드 다운": { image: paddingCharcoalImage },
  "리브 스탠드 다운": {
    image: paddingWhiteImage,
    detailImage: paddingWhiteDetailImage,
  },
};

const getImages = ({ name, imageUrl }) =>
  imageUrl ? { image: imageUrl } : FALLBACK_IMAGES[name];

// 제외 조건은 서버가 "큰 로고"처럼 주므로 뒤에 "제외"를 붙인다
const getCheckLabel = ({ conditionType, content }) =>
  conditionType === "AVOID" ? `${content} 제외` : content;

// 목록의 지원서 한 건
export const toApplicationSummary = ({ knockId, needId, product }) => ({
  id: knockId,
  requestId: needId,
  brand: product.advertiserName,
  name: product.name,
  price: product.price,
  ...getImages(product),
});

// 상세의 지원서 한 건
// color: 없으면 null
// checks: 의뢰 조건 확인. 광고주가 정보를 주지 않은 조건은 isUnverified가 true다
// features: 상품 특징 표
export const toApplication = (knock) => ({
  ...toApplicationSummary(knock),
  isUndecided: UNDECIDED_STATUSES.includes(knock.status),
  color: knock.product.color,
  checks: knock.checks.map((check) => ({
    label: getCheckLabel(check),
    value: check.evidence,
    isUnverified: check.result === "UNKNOWN" || !check.evidence,
  })),
  features: knock.product.features.map(({ name, value }) => ({
    label: name,
    value,
  })),
});
