import { describe, expect, it } from 'vitest';
import { loadSet } from '../src/model/load.mjs';
import { validateSet } from '../src/model/validate.mjs';

const fixture = (name) => new URL(`./fixtures/invalid/${name}/`, import.meta.url).pathname;
const codes = (dir, set = 'app') => validateSet(loadSet(dir, set)).map((e) => e.code);

describe('validate', () => {
  it('앱 세트 원천은 오류가 없다', () => {
    expect(validateSet(loadSet(new URL('../tokens/app/', import.meta.url).pathname, 'app'))).toEqual([]);
  });

  it('웹 세트 원천은 오류가 없다', () => {
    expect(validateSet(loadSet(new URL('../tokens/web/', import.meta.url).pathname, 'web'))).toEqual([]);
  });

  it('웹 세트가 앱 세트 이름을 가리키면 오류다', () => {
    expect(codes(fixture('cross-set-alias'), 'web')).toContain('alias-missing');
  });

  it('같은 세트에 없는 토큰을 가리키는 alias는 오류다', () => {
    expect(codes(fixture('broken-alias'))).toContain('alias-missing');
  });

  it('컬렉션의 모드 값이 빠지면 오류다', () => {
    expect(codes(fixture('missing-mode'))).toContain('mode-missing');
  });

  it('$<종류>.로 시작하지 않는 이름은 오류다', () => {
    expect(codes(fixture('bad-name'))).toContain('name-invalid');
  });

  it('지원 플랫폼이 ios · android · web 밖이면 오류다', () => {
    expect(codes(fixture('bad-platform'))).toContain('platform-invalid');
  });

  it('alias가 돌고 돌면 오류다', () => {
    expect(codes(fixture('alias-cycle'))).toContain('alias-cycle');
  });
});
