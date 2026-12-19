// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import fumadocs from '@fumadocs/astro';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  // 공개 저장소 team-PopPang/poppang-design의 GitHub Pages 주소예요(D-36). 저장소 이름이 바뀌면 base도 바꿔요.
  site: 'https://team-poppang.github.io',
  base: '/poppang-design',
  outDir: './out',
  // 모든 쪽 주소 끝에 '/'를 붙여 MDX 상대 링크가 dev와 배포본에서 같게 풀려요(D-53).
  trailingSlash: 'always',
  compressHTML: true,
  integrations: [react(), fumadocs({ collections: { docs: { dir: 'content' } } })],
  vite: {
    // 셸 테마와 토큰 데이터를 저장소 루트 dist/에서 읽어요.
    server: { fs: { allow: ['..'] } },
    // 웹 예제는 React 패키지를 빌드본(lib/) 대신 원본(src/)으로 읽어요(D-86). packages:build 없이도 문서가 빌드돼요.
    resolve: {
      alias: {
        '@team-poppang/poppang-design-react/app': fileURLToPath(new URL('./registry/web/index.ts', import.meta.url)),
        '@team-poppang/poppang-design-react': fileURLToPath(new URL('../packages/react/src/index.ts', import.meta.url)),
        // 앱과 같은 모습의 웹 컴포넌트(docs/registry/web)와 그 값 객체예요. 빌드본 대신 원문과 생성 파일을 바로 읽어요.
        '@team-poppang/poppang-design-web/app-tokens.mjs': fileURLToPath(new URL('../dist/react-native/tokens.ts', import.meta.url)),
      },
    },
  },
});
