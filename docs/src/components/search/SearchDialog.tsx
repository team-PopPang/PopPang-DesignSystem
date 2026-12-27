// 머리 검색 상자. '/' 또는 ⌘K(Ctrl K)로 열고, 화살표로 고르고, Enter로 가요.
import { useEffect, useId, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import { useStaticSearch, type SearchResultItem } from 'fumadocs-core/search/client';
import { exactFirst, type SearchRow } from '../../../lib/search-rows';

interface Props {
  /** base가 붙은 정적 색인 주소. 예: /PopPang-DesignSystem/api/search.json */
  from: string;
}

function toRows(items: SearchResultItem[]): SearchRow[] {
  const rows: SearchRow[] = [];
  for (const item of items) {
    if (item.type === 'table') {
      for (const row of item.rows) rows.push({ id: row.id, url: row.url, type: row.type, content: row.content });
    } else {
      rows.push({ id: item.id, url: item.url, type: item.type, content: item.content });
    }
  }
  return rows;
}

/** 글을 쓰는 중이면 '/'를 단축키로 쓰지 않아요. */
const isTyping = (target: EventTarget | null) => target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));

export default function SearchDialog({ from }: Props) {
  const { search, onSearchChange, data, isLoading } = useStaticSearch({ from });
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const box = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const id = useId();

  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (box.current && !box.current.contains(event.target as Node)) setOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      const commandK = (event.metaKey || event.ctrlKey) && !event.altKey && !event.shiftKey && event.key.toLowerCase() === 'k';
      const slash = event.key === '/' && !event.metaKey && !event.ctrlKey && !event.altKey && !isTyping(event.target);
      if (!commandK && !slash) return;
      event.preventDefault();
      input.current?.focus();
      input.current?.select();
    }
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const rows = data ? exactFirst(toRows(data.items), data.query).slice(0, 12) : [];
  const show = open && search.trim().length > 0;
  const current = show && active < rows.length ? active : -1;

  function onKeyDown(event: ReactKeyboardEvent<HTMLInputElement>) {
    // 한글을 조합하는 중의 Enter와 화살표는 글자를 확정하는 키라서 넘겨요.
    if (event.nativeEvent.isComposing) return;
    if (event.key === 'Escape') {
      setOpen(false);
    } else if ((event.key === 'ArrowDown' || event.key === 'ArrowUp') && show && rows.length > 0) {
      event.preventDefault();
      const step = event.key === 'ArrowDown' ? 1 : -1;
      const next = current < 0 ? (step > 0 ? 0 : rows.length - 1) : (current + step + rows.length) % rows.length;
      setActive(next);
      list.current?.children[next]?.scrollIntoView({ block: 'nearest' });
    } else if (event.key === 'Enter' && show && rows.length > 0) {
      event.preventDefault();
      // 아직 찾는 중이면 앞서 친 말의 결과라서 가지 않아요.
      if (isLoading) return;
      setOpen(false);
      window.location.assign(rows[Math.max(current, 0)]!.url);
    }
  }

  return (
    <div className="search" ref={box}>
      <svg className="search-icon" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
        <circle cx="7" cy="7" r="4.75" />
        <path d="m10.5 10.5 3.25 3.25" />
      </svg>
      <input
        ref={input}
        type="search"
        className="search-input"
        placeholder="문서 · 토큰 검색"
        aria-label="문서 · 토큰 검색"
        aria-keyshortcuts="/ Meta+K Control+K"
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={show}
        aria-controls={`${id}-list`}
        aria-activedescendant={current >= 0 ? `${id}-${current}` : undefined}
        autoComplete="off"
        value={search}
        onFocus={() => setOpen(true)}
        onChange={(event) => {
          onSearchChange(event.target.value);
          setActive(-1);
          setOpen(true);
        }}
        onKeyDown={onKeyDown}
      />
      <kbd className="search-key" aria-hidden="true">
        /
      </kbd>
      {show && rows.length === 0 && (
        <p className="search-results search-empty" role="status">
          {isLoading ? '찾는 중…' : '결과가 없어요'}
        </p>
      )}
      {show && rows.length > 0 && (
        <ul className="search-results" role="listbox" id={`${id}-list`} aria-label="검색 결과" ref={list}>
          {rows.map((row, i) => (
            <li key={row.id} id={`${id}-${i}`} role="option" aria-selected={i === current} className={`search-row search-row-${row.type}`}>
              <a href={row.url} tabIndex={-1}>
                {row.content}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
