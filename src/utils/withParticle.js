// 받침에 따라 "으로" / "로"를 붙인다
// 숏패딩 → "숏패딩으로", 니트 → "니트로", 텀블러 → "텀블러로" (ㄹ 받침은 "로")
// 끝 글자가 한글이 아니면 "(으)로"를 붙인다
export default function withParticle(word) {
  const code = word.charCodeAt(word.length - 1) - 0xac00;
  if (Number.isNaN(code) || code < 0 || code > 11171) return `${word}(으)로`;

  const finalConsonant = code % 28; // 0: 받침 없음, 8: ㄹ
  return finalConsonant === 0 || finalConsonant === 8
    ? `${word}로`
    : `${word}으로`;
}
