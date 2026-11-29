import { SETS, resolveComponent } from '../model/component.mjs';

// 컴포넌트 스펙에서 dist/json/components.json을 만든다(문서 사양 표 · MCP가 읽는 공통 데이터).
// 컴포넌트마다 세트별 platforms · schema · definitions를 담고, 값은 토큰 참조(ref)와 같은 세트에서 푼 값(value)을 함께 낸다.
export function generateComponentsJson({ components, tokens }, { version }) {
  const ids = [...new Set(components.map((c) => c.id))].sort();
  const out = {
    $generated: {
      note: '생성 파일. 직접 고치지 않는다. PopPang-DesignSystem의 components/app/ · components/web/에서 만든다.',
      sourceVersion: version,
    },
    components: ids.map((id) => {
      const mine = components.filter((c) => c.id === id);
      const first = mine[0];
      const sets = {};
      for (const set of SETS) {
        const c = mine.find((x) => x.set === set);
        if (!c) continue;
        sets[set] = { platforms: c.platforms, schema: c.schema, definitions: resolveComponent(c, tokens[set]) };
      }
      return { id, name: first.name, description: first.description, sets };
    }),
  };
  return `${JSON.stringify(out, null, 2)}\n`;
}
