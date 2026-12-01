// hex · px 리터럴 찾기(R16, 1차 D-30). MDX 검사와 앱 미리보기 CSS 검사(6차 R4)가 같이 써요.
const HEX = /(?<![\w&])#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{4}|[0-9a-f]{3})(?![\w-])/gi;
const PX = /(?<![\w.])\d+(?:\.\d+)?px(?![\w-])/gi;

export function findLiterals(text: string): string[] {
  return [...text.matchAll(HEX), ...text.matchAll(PX)].map((m) => m[0]);
}
