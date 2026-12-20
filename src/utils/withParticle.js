// [받침이 있을 때, 없을 때, 한글이 아닐 때]
const PARTICLES = {
  으로: ["으로", "로", "(으)로"],
  은: ["은", "는", "은(는)"],
  을: ["을", "를", "을(를)"],
};

// 받침에 따라 조사를 붙인다. particle: "으로"(기본) / "은" / "을"
// 숏패딩 → "숏패딩으로", 니트 → "니트로", 텀블러 → "텀블러로" ("으로"는 ㄹ 받침도 "로")
// withParticle("숏패딩", "은") → "숏패딩은"
export default function withParticle(word, particle = "으로") {
  const [withFinal, withoutFinal, unknown] = PARTICLES[particle];

  const code = word.charCodeAt(word.length - 1) - 0xac00;
  if (Number.isNaN(code) || code < 0 || code > 11171) return word + unknown;

  const finalConsonant = code % 28; // 0: 받침 없음, 8: ㄹ
  const hasFinal =
    finalConsonant !== 0 && !(particle === "으로" && finalConsonant === 8);
  return word + (hasFinal ? withFinal : withoutFinal);
}
