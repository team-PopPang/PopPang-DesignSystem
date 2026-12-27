import { describe, expect, it } from 'vitest';
import { exactFirst, type SearchRow } from '../lib/search-rows';

const row = (type: string, content: string): SearchRow => ({ id: content, url: '/', type, content });

describe('search-rows', () => {
  const rows = [row('page', '$radius.small'), row('text', '버튼 모서리'), row('page', 'RegionButton'), row('text', '다른 이름: 지역 버튼, 지역 선택'), row('page', 'Button'), row('text', '다른 이름: 버튼'), row('text', '누르는 버튼')];
  const titles = (query: string) => exactFirst(rows, query).filter((r) => r.type === 'page').map((r) => r.content);

  it('다른 이름이나 제목이 똑같은 쪽을 줄과 함께 맨 앞으로 옮겨요', () => {
    expect(exactFirst(rows, '버튼').slice(0, 3).map((r) => r.content)).toEqual(['Button', '다른 이름: 버튼', '누르는 버튼']);
    expect(titles('지역버튼')[0]).toBe('RegionButton');
    expect(titles('BUTTON')[0]).toBe('Button');
  });

  it('똑같은 이름이 없으면 순서를 바꾸지 않아요', () => {
    expect(exactFirst(rows, '모서리')).toEqual(rows);
    expect(exactFirst([], '버튼')).toEqual([]);
  });
});
