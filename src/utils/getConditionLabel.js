// 서버 조건의 화면 문구. 제외 조건은 서버가 "큰 로고"처럼 주므로 뒤에 "제외"를 붙인다
export default function getConditionLabel({ conditionType, content }) {
  return conditionType === "AVOID" ? `${content} 제외` : content;
}
