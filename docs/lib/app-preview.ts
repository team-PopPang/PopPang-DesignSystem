// 앱 컴포넌트 미리보기 값(6차 R4, D-6 · D-9 · D-10).
// dist/json/components.json의 앱 세트 해석값을 --pp-app-<슬롯>-<속성> CSS 변수로 바꾸는 순수 함수예요.
// 미리보기 CSS는 hex · px를 쓰지 않고 이 변수만 써요. astro · fumadocs를 import하지 않아 루트 vitest로 검사해요.
import data from '../../dist/json/components.json';

interface SpecValue {
  ref?: string;
  value: unknown;
}

type Slots = Record<string, Record<string, SpecValue>>;
type States = Record<string, Slots>;

interface AppSpec {
  platforms: string[];
  definitions: Record<string, States>;
}

interface Component {
  id: string;
  sets: { app?: AppSpec; web?: unknown };
}

export type AppVars = Record<string, string>;

const components = (data as { components: Component[] }).components;

const SHADOW = ['shadowColor', 'shadowOpacity', 'shadowX', 'shadowY', 'shadowBlur'];
const GRADIENT = ['color', 'startOpacity', 'midPosition', 'midOpacity', 'endPosition', 'endOpacity'];

/** 앱 세트만 있는 컴포넌트 id(6차 홈 화면 컴포넌트). */
export function appComponentIds(): string[] {
  return components.filter((c) => c.sets.app && !c.sets.web).map((c) => c.id);
}

const kebab = (s: string) => s.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);

function rgba(hex: string, alpha: number): string {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
}

function cssValue(prop: string, value: unknown): string {
  if (prop === 'fontWeight' && typeof value === 'number') return String(value * 100);
  if (prop === 'letterSpacing' && typeof value === 'number') return `${value}em`;
  return String(value);
}

function slotVars(slot: string, props: Record<string, unknown>, suffix = ''): AppVars {
  const out: AppVars = {};
  const s = kebab(slot);
  const name = (prop: string) => `--pp-app-${s}-${kebab(prop)}${suffix}`;
  const hasShadow = SHADOW.every((p) => p in props);
  const hasGradient = GRADIENT.every((p) => p in props);
  for (const [prop, value] of Object.entries(props)) {
    if (hasShadow && SHADOW.includes(prop)) continue;
    if (hasGradient && GRADIENT.includes(prop)) continue;
    out[name(prop)] = cssValue(prop, value);
  }
  if (hasShadow) {
    const color = rgba(String(props.shadowColor), Number(props.shadowOpacity));
    out[`--pp-app-${s}-shadow${suffix}`] = `${props.shadowX} ${props.shadowY} ${props.shadowBlur} ${color}`;
  }
  if (hasGradient) {
    const c = String(props.color);
    const pct = (n: unknown) => `${Math.round(Number(n) * 100)}%`;
    out[`--pp-app-${s}-gradient${suffix}`] =
      `linear-gradient(to bottom, ${rgba(c, Number(props.startOpacity))} 0%, ` +
      `${rgba(c, Number(props.midOpacity))} ${pct(props.midPosition)}, ` +
      `${rgba(c, Number(props.endOpacity))} ${pct(props.endPosition)})`;
  }
  return out;
}

const values = (slots: Slots | undefined): Record<string, Record<string, unknown>> =>
  Object.fromEntries(
    Object.entries(slots ?? {}).map(([slot, props]) => [slot, Object.fromEntries(Object.entries(props).map(([p, v]) => [p, v.value]))]),
  );

/**
 * 컴포넌트 하나의 CSS 변수. `base:enabled` 위에 고른 상태(selected)를 덮고,
 * `pressed` 값은 `-pressed`를 붙인 변수로 따로 내요(CSS :active가 써요).
 */
export function appVars(id: string, { definition = 'base', state }: { definition?: string; state?: 'selected' } = {}): AppVars {
  const app = components.find((c) => c.id === id)?.sets.app;
  if (!app) throw new Error(`app-preview: components.json에 앱 세트 ${id}가 없어요.`);
  const states = app.definitions[definition] ?? {};
  const merged = values(states.enabled);
  if (state) {
    for (const [slot, props] of Object.entries(values(states[state]))) merged[slot] = { ...merged[slot], ...props };
  }
  const out: AppVars = {};
  for (const [slot, props] of Object.entries(merged)) Object.assign(out, slotVars(slot, props));
  for (const [slot, props] of Object.entries(values(states.pressed))) Object.assign(out, slotVars(slot, props, '-pressed'));
  return out;
}
