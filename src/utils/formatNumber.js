// 천 단위 쉼표: 198000 → "198,000"
// 값이 없거나 숫자가 아니면 빈 문자열
export default function formatNumber(value) {
  if (value === null || value === undefined || value === "") return "";

  const number = Number(value);
  return Number.isNaN(number) ? "" : number.toLocaleString("ko-KR");
}
