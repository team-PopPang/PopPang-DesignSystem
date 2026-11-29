import { describe, it, expect } from 'vitest';
import { readOut } from './out.mjs';
import { sourceVersion } from '../lib/tokens.ts';

const strip = (html) =>
  html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ');

describe('installation', () => {
  it('설치 안내 쪽에 플랫폼 4절과 패키지 5개 좌표가 지금 원천 버전으로 있어요', () => {
    const html = readOut('get-started/installation/index.html');
    const headings = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((m) => strip(m[1]).trim());
    for (const name of ['iOS', 'Android', 'React Native', '웹']) expect(headings).toContain(name);
    const text = strip(html);
    const v = sourceVersion();
    expect(text).toContain(`exact: "${v}"`);
    expect(text).toContain('.external(name: "PopPangDesign")');
    expect(text).toContain(`com.poppang.design:poppang-design-android:${v}`);
    expect(text).toContain('https://maven.pkg.github.com/team-poppang/PopPang-DesignSystem');
    expect(text).toContain(`@team-poppang/poppang-design-web@${v}`);
    expect(text).toContain(`@team-poppang/poppang-design-tailwind4-theme@${v}`);
    expect(text).toContain('@import "@team-poppang/poppang-design-tailwind4-theme"');
    expect(text).toContain(`@team-poppang/poppang-design-react-native@${v}`);
    expect(text).toContain('read:packages');
    expect(text).not.toContain('3차에서 채워요');
  });

  it('변경 기록 쪽에 CHANGELOG.md의 버전이 새것부터 모두 있어요', () => {
    const html = readOut('get-started/changelog/index.html');
    const versions = [...html.matchAll(/data-changelog-version="([^"]+)"/g)].map((m) => m[1]);
    expect(versions).toEqual(['0.4.0', '0.3.0', '0.2.0', '0.1.0']);
  });
});
