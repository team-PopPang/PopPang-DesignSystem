import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';

// 모바일 폭(6차 D-28, 원본 CSS를 봐요): 본문 열이 넓은 내용 때문에 화면 밖으로 늘어나지 않고, 사이트 헤더가 좁은 화면에 들어가요.
const css = () => {
  return readFileSync(new URL('../src/styles/global.css', import.meta.url), 'utf8') + readFileSync(new URL('../src/components/example/ComponentExample.astro', import.meta.url), 'utf8');
};

describe('mobile', () => {
  it('좁은 화면의 본문 열은 minmax(0, 1fr)이에요(1fr은 넓은 내용만큼 늘어나요)', () => {
    const narrow = css().match(/@media \(max-width: 40rem\) \{([\s\S]*?)\n\}/g)?.join('\n') ?? '';
    expect(narrow).toMatch(/\.docs\s*\{[^}]*grid-template-columns:\s*minmax\(0, 1fr\)/);
  });

  it('좁은 화면에서 사이트 헤더 검색창은 남은 폭에 맞춰 줄고, 원천 버전은 숨겨요', () => {
    const narrow = css().match(/@media \(max-width: 40rem\) \{([\s\S]*?)\n\}/g)?.join('\n') ?? '';
    expect(narrow).toMatch(/\.site-version\s*\{[^}]*display:\s*none/);
    expect(narrow).toMatch(/\.search\s*\{[^}]*flex:\s*1/);
  });

  it('격자 칸 안의 본문(docs-main)은 min-width: 0이라 넓은 표 때문에 늘어나지 않아요', () => {
    expect(css()).toMatch(/\.docs-main\s*\{[^}]*min-width:\s*0/);
  });

  it('본문 안의 긴 코드는 줄을 바꿔요', () => {
    expect(css()).toMatch(/\.docs-article :not\(pre\) > code\s*\{[^}]*overflow-wrap:\s*anywhere/);
  });

  it('화면 폭 미리보기 틀은 390을 넘지 않고 좁은 화면에서는 줄어요', () => {
    expect(css()).toMatch(/\.pp-example-frame\)\s*\{[^}]*width:\s*min\(24\.375rem, 100%\)/);
  });
});
