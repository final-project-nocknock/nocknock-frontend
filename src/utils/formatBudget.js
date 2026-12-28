import formatNumber from "./formatNumber";

const MAN = 10000;

// 예산은 만 원 단위로 줄여 쓴다: 210000 → "21만 원"
// 만 원으로 나누어떨어지지 않으면 그대로 쓴다: 215000 → "215,000원"
export default function formatBudget(value) {
  return value >= MAN && value % MAN === 0
    ? `${formatNumber(value / MAN)}만 원`
    : `${formatNumber(value)}원`;
}
