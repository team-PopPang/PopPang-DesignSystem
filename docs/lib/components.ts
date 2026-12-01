// dist/json/components.json을 빌드 때 읽어 사양 표 · 플랫폼 지원으로 바꾸는 순수 함수(R13, D-83).
// astro · fumadocs를 import하지 않아 루트 vitest로 검사한다.
import data from '../../dist/json/components.json';

export type ComponentSet = 'app' | 'web';

interface SpecValue {
  ref?: string;
  value: unknown;
}

type Definitions = Record<string, Record<string, Record<string, Record<string, SpecValue>>>>;

interface SetSpec {
  platforms: string[];
  schema: { slots: Record<string, unknown>; variants: Record<string, { values: Record<string, { description?: string }> }> };
  definitions: Definitions;
}

export interface Component {
  id: string;
  name: string;
  description?: string;
  sets: Partial<Record<ComponentSet, SetSpec>>;
}

export interface SpecRow {
  definition: string;
  state: string;
  property: string;
  ref: string | null;
  value: string;
}

const components = (data as { components: Component[] }).components;

const PLATFORM_LABELS: Record<string, string> = { ios: 'iOS', android: 'Android', 'react-native': 'React Native', web: '웹' };
const PLATFORM_ORDER = ['ios', 'android', 'react-native', 'web'];

/** components.json의 모든 컴포넌트(id 순). */
export function listComponents(): Component[] {
  return components;
}

export function getComponent(id: string): Component | undefined {
  return components.find((c) => c.id === id);
}

/** 컴포넌트를 지원하는 플랫폼과 그 플랫폼이 쓰는 세트(스펙 metadata.platforms). */
export function componentPlatforms(id: string): { platform: string; label: string; set: ComponentSet }[] {
  const c = getComponent(id);
  if (!c) return [];
  return (Object.entries(c.sets) as [ComponentSet, SetSpec][])
    .flatMap(([set, spec]) => spec.platforms.map((platform) => ({ platform, label: PLATFORM_LABELS[platform] ?? platform, set })))
    .sort((a, b) => PLATFORM_ORDER.indexOf(a.platform) - PLATFORM_ORDER.indexOf(b.platform));
}

/** 세트 하나의 정의를 행으로 편다. 정의 · 상태 · 슬롯.속성마다 하나. */
export function specRows(id: string, set: ComponentSet): SpecRow[] {
  const definitions = getComponent(id)?.sets[set]?.definitions ?? {};
  return Object.entries(definitions).flatMap(([definition, states]) =>
    Object.entries(states).flatMap(([state, slots]) =>
      Object.entries(slots).flatMap(([slot, props]) =>
        Object.entries(props).map(([prop, v]) => ({
          definition,
          state,
          property: `${slot}.${prop}`,
          ref: v.ref ?? null,
          value: String(v.value),
        })),
      ),
    ),
  );
}
