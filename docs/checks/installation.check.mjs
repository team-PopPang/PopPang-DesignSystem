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
  it('설치 안내 쪽에 플랫폼 4절과 패키지 8개 좌표가 지금 원천 버전으로 있어요', () => {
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
    expect(text).toContain(`@team-poppang/poppang-design-react@${v}`);
    expect(text).toContain('.external(name: "PopPangDesignComponents")');
    expect(text).toContain(`com.poppang.design:poppang-design-android-components:${v}`);
    expect(text).toContain(`@team-poppang/poppang-design-react-native-components@${v}`);
    expect(text).not.toContain('패키지 대신 컴포넌트 쪽의 구현 코드를 복사해 써요');
    expect(text).toContain("@team-poppang/poppang-design-web/poppang-components.css");
    expect(text).toContain("import { Button } from '@team-poppang/poppang-design-react'");
    expect(text).toContain('read:packages');
    expect(text).not.toContain('3차에서 채워요');
  });

  it('iOS · Android · React Native 절에 컴포넌트 h3이 있어요(D-116)', () => {
    const html = readOut('get-started/installation/index.html');
    const section = (name, next) => html.slice(html.search(new RegExp(`<h2[^>]*>\\s*${name}\\s*</h2>`)), next ? html.search(new RegExp(`<h2[^>]*>\\s*${next}\\s*</h2>`)) : undefined);
    for (const [name, next] of [['iOS', 'Android'], ['Android', '웹'], ['React Native', null]]) {
      const h3 = [...section(name, next).matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/g)].map((m) => strip(m[1]).trim());
      expect(h3.some((t) => t.includes('컴포넌트')), `${name}: ${h3.join(' / ')}`).toBe(true);
    }
  });

  it('React 컴포넌트는 웹 절 아래 h3이에요(D-102)', () => {
    const html = readOut('get-started/installation/index.html');
    const web = html.slice(html.search(/<h2[^>]*>\s*웹\s*<\/h2>/), html.search(/<h2[^>]*>\s*React Native\s*<\/h2>/));
    const h3 = [...web.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/g)].map((m) => strip(m[1]).trim());
    expect(h3.some((t) => t.includes('React 컴포넌트')), h3.join(' / ')).toBe(true);
  });

  it('변경 기록 쪽에 CHANGELOG.md의 버전이 새것부터 모두 있어요', () => {
    const html = readOut('get-started/changelog/index.html');
    const versions = [...html.matchAll(/data-changelog-version="([^"]+)"/g)].map((m) => m[1]);
    expect(versions).toEqual(['0.10.0', '0.9.0', '0.8.0', '0.7.0', '0.6.0', '0.5.0', '0.4.0', '0.3.0', '0.2.0', '0.1.0']);
  });
});
