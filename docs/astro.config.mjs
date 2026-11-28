// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import fumadocs from '@fumadocs/astro';

export default defineConfig({
  // 공개 저장소 team-PopPang/poppang-design의 GitHub Pages 주소예요(D-36). 저장소 이름이 바뀌면 base도 바꿔요.
  site: 'https://team-poppang.github.io',
  base: '/poppang-design',
  outDir: './out',
  compressHTML: true,
  integrations: [react(), fumadocs({ collections: { docs: { dir: 'content' } } })],
  vite: {
    // 셸 테마와 토큰 데이터를 저장소 루트 dist/에서 읽어요.
    server: { fs: { allow: ['..'] } },
  },
});
