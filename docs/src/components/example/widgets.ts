// 정적 마크업 위의 동작(seed `widgets.ts` 방식, D-87). `data-widget="<이름>"` 요소에 document 이벤트 위임으로 붙어요.
// - tabs: role=tab 버튼을 누르면 같은 root의 탭 · 패널만 바꿔요. data-tab-group이 있으면 localStorage `pp-tabs-sync:<group>`에
//   저장하고 쪽 안의 같은 group 탭을 함께 바꿔요(R12).
// - copy: 가장 가까운 코드 카드([data-code-card])에서 보이는 <pre>의 글자를 복사해요.
// React를 import하지 않아요. DOM을 만들지 않고 속성만 바꿔요.
const SYNC_KEY = 'pp-tabs-sync';
const COPIED_MS = 2000;

function read(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function write(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // 저장소를 못 쓰면 이 쪽에서만 맞춰요.
  }
}

const ownTabs = (root: HTMLElement) =>
  Array.from(root.querySelectorAll<HTMLElement>('[role="tab"]')).filter((t) => t.closest('[data-widget="tabs"]') === root);

function select(root: HTMLElement, value: string): void {
  for (const tab of ownTabs(root)) {
    const on = tab.dataset.value === value;
    tab.setAttribute('aria-selected', String(on));
    tab.tabIndex = on ? 0 : -1;
    const panel = document.getElementById(tab.getAttribute('aria-controls') ?? '');
    if (panel) panel.hidden = !on;
  }
}

function choose(root: HTMLElement, value: string): void {
  const group = root.dataset.tabGroup;
  if (!group) return select(root, value);
  write(`${SYNC_KEY}:${group}`, value);
  for (const other of document.querySelectorAll<HTMLElement>(`[data-widget="tabs"][data-tab-group="${group}"]`)) {
    if (ownTabs(other).some((t) => t.dataset.value === value)) select(other, value);
  }
}

function onClick(event: Event): void {
  const target = event.target as Element;
  const tab = target.closest<HTMLElement>('[role="tab"]');
  const tabsRoot = tab?.closest<HTMLElement>('[data-widget="tabs"]');
  if (tab && tabsRoot) return choose(tabsRoot, tab.dataset.value ?? '');

  const button = target.closest<HTMLElement>('[data-widget="copy"]');
  const card = button?.closest<HTMLElement>('[data-code-card]');
  if (!button || !card) return;
  const pres = Array.from(card.querySelectorAll<HTMLElement>('pre'));
  const pre = pres.find((p) => p.offsetParent !== null) ?? pres[0];
  if (!pre) return;
  void navigator.clipboard.writeText(pre.textContent ?? '').then(() => {
    button.dataset.copied = '';
    button.textContent = '복사됨';
    window.setTimeout(() => {
      delete button.dataset.copied;
      button.textContent = '복사';
    }, COPIED_MS);
  });
}

function onKeydown(event: KeyboardEvent): void {
  const tab = (event.target as Element).closest<HTMLElement>('[role="tab"]');
  const root = tab?.closest<HTMLElement>('[data-widget="tabs"]');
  if (!tab || !root || event.isComposing) return;
  const tabs = ownTabs(root);
  const i = tabs.indexOf(tab);
  const next = event.key === 'ArrowRight' ? tabs[(i + 1) % tabs.length] : event.key === 'ArrowLeft' ? tabs[(i - 1 + tabs.length) % tabs.length] : undefined;
  if (!next) return;
  event.preventDefault();
  choose(root, next.dataset.value ?? '');
  next.focus();
}

/** 저장된 group 선택을 쪽에 반영하고 리스너를 한 번만 붙여요. */
export function initWidgets(): void {
  const w = window as unknown as { __ppWidgets?: boolean };
  if (w.__ppWidgets) return;
  w.__ppWidgets = true;
  document.addEventListener('click', onClick);
  document.addEventListener('keydown', onKeydown);
  for (const root of document.querySelectorAll<HTMLElement>('[data-widget="tabs"][data-tab-group]')) {
    const stored = read(`${SYNC_KEY}:${root.dataset.tabGroup}`);
    if (stored && ownTabs(root).some((t) => t.dataset.value === stored)) select(root, stored);
  }
}
