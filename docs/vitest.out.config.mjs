// 빌드 결과 검사(`npm run docs:check`). 먼저 `npm run docs:build`로 docs/out을 만들어야 해요.
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['docs/checks/**/*.check.mjs'],
  },
});
