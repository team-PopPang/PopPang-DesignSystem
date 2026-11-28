// 생성된 tokens.ts에서 타입 표기만 빼고 JS로 읽어 ppTokens 객체를 돌려준다.
export async function evalReactNative(source) {
  const js = source.replace(/\} as const;/, '};').replace(/^export type .*$/gm, '');
  return (await import(`data:text/javascript,${encodeURIComponent(js)}`)).ppTokens;
}
