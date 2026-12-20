import { describe, expect, it } from 'vitest';
import { getComponent as answerComponent, getInstallGuide, getTokens as answerTokens, listComponents as answerList, PLATFORMS } from '../../mcp/answers.mjs';
import { listComponents } from '../lib/components';
import { guideText, mcpData } from '../lib/mcp-data';
import { getTokens } from '../lib/tokens';

const data = mcpData();

describe('mcp-data', () => {
  it('모든 컴포넌트와 토큰이 한 번씩 있어요', () => {
    expect(data.components.map((c) => c.id).sort()).toEqual(listComponents().map((c) => c.id).sort());
    expect(data.tokens).toHaveLength(getTokens().length);
  });

  it('컴포넌트마다 네 플랫폼의 대표 예제와 사양이 있고, 구현 코드가 있으면 선언도 있어요', () => {
    for (const c of data.components) {
      expect(c.examples[0]!.name, c.id).toBe('preview');
      for (const p of PLATFORMS as (keyof typeof c.api)[]) {
        expect(c.examples[0]!.code[p], `${c.id} ${p}`).toBeTruthy();
        expect(c.spec[p]!.length, `${c.id} ${p}`).toBeGreaterThan(0);
        if (c.source[p]) expect(c.api[p], `${c.id} ${p}`).toMatch(/PopPang|public init/);
        expect(c.api[p] ?? '', `${c.id} ${p}`).not.toContain('private');
      }
    }
  });

  it('설명에는 문서 태그 · import · 상대 링크 · 빈 제목이 남지 않아요', () => {
    for (const c of data.components) {
      expect(c.guide, c.id).not.toMatch(/^import |^<[A-Z]/m);
      expect(c.guide, c.id).not.toMatch(/\]\(\.\.?\//);
      expect(c.guide, c.id).not.toMatch(/^#{2,3} [^\n]*\s*(?![\s\S])/m);
      expect(c.guide, c.id).toContain('## Props');
    }
    expect(guideText('---\ntitle: A\n---\n\nimport B from \'b\';\n\n<B id="a" />\n\n## 설치\n\n글\n\n## 예제\n\n### 크기\n\n<B />\n\n## Props\n\n[C](../c/)\n', 'https://x.io/components/a/')).toBe('## Props\n\n[C](https://x.io/components/c/)');
  });

  it('설치 방법은 플랫폼 절만 담고 조각이 코드로 바뀌어요', () => {
    for (const [p, coordinate] of Object.entries({ ios: '.package(url:', android: 'com.poppang.design:poppang-design-android-components:', 'react-native': 'poppang-design-react-native-components@', web: 'poppang-design-react@' })) {
      const text = getInstallGuide(data, { platform: p });
      expect(text, p).toContain(`${coordinate}`);
      expect(text, p).not.toContain('<InstallSnippet');
      expect(text.match(/^## /gm), p).toHaveLength(1);
    }
  });

  it('후보 표와 기획 문서는 들어가지 않아요', () => {
    expect(JSON.stringify(data)).not.toMatch(/analysis\/candidates|tech-spec/);
  });
});

describe('mcp-answers', () => {
  it('목록에 모든 컴포넌트가 나와요', () => {
    for (const c of data.components) expect(answerList(data)).toContain(`- ${c.name}: `);
  });

  it('이름은 대소문자 · 띄어쓰기 · PopPang을 가리지 않아요', () => {
    for (const name of ['ListItem', 'list-item', 'list item', 'PopPangListItem']) expect(answerComponent(data, { name, platform: 'ios' })).toContain('# ListItem (iOS)');
  });

  it('없는 컴포넌트는 지어내지 않고 비슷한 것이나 전체 이름을 알려요', () => {
    expect(() => answerComponent(data, { name: 'Carousel', platform: 'ios' })).toThrow(/없어요.*Toast/);
    expect(() => answerComponent(data, { name: 'popup cell', platform: 'ios' })).toThrow(/비슷한 컴포넌트: .*GridPopupCell/);
    expect(() => answerComponent(data, { name: '', platform: 'ios' })).toThrow(/없어요/);
  });

  it('구현 코드와 사양 값은 달라고 할 때만 나와요', () => {
    expect(answerComponent(data, { name: 'Switch', platform: 'android' })).not.toContain('## 구현 코드');
    const full = answerComponent(data, { name: 'Switch', platform: 'android', include_source: true });
    expect(full).toContain('## 구현 코드');
    expect(full).toContain('$color.role.brand');
    expect(answerComponent(data, { name: 'Button', platform: 'web', include_source: true })).toContain('패키지를 설치해 쓰세요');
  });

  it('토큰은 그 플랫폼의 이름으로 찾아요', () => {
    expect(answerTokens(data, { platform: 'ios', query: 'brand 강조' })).toContain('`PPTokens.Role.brand` = #FF7A00');
    expect(answerTokens(data, { platform: 'web', query: 'brand' })).toContain('`--pp-color-role-brand` = #E8503C');
    expect(answerTokens(data, { platform: 'web' })).not.toContain('PPTokens');
    expect(() => answerTokens(data, { platform: 'web', query: '없는말' })).toThrow(/찾지 못했어요/);
  });
});
