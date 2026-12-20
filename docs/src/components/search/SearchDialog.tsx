// 머리 검색 상자. 사이트에서 JS로 동작하는 곳은 여기 하나예요(D-34).
import { useEffect, useRef, useState } from 'react';
import { useStaticSearch, type SearchResultItem } from 'fumadocs-core/search/client';

interface Props {
  /** base가 붙은 정적 색인 주소. 예: /PopPang-DesignSystem/api/search.json */
  from: string;
}

interface Row {
  id: string;
  url: string;
  type: string;
  content: string;
}

function toRows(items: SearchResultItem[]): Row[] {
  const rows: Row[] = [];
  for (const item of items) {
    if (item.type === 'table') {
      for (const row of item.rows) rows.push({ id: row.id, url: row.url, type: row.type, content: row.content });
    } else {
      rows.push({ id: item.id, url: item.url, type: item.type, content: item.content });
    }
  }
  return rows;
}

export default function SearchDialog({ from }: Props) {
  const { search, onSearchChange, data, isLoading } = useStaticSearch({ from });
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (box.current && !box.current.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  const rows = data ? toRows(data.items).slice(0, 12) : [];
  const show = open && search.trim().length > 0;

  return (
    <div className="search" ref={box}>
      <svg className="search-icon" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
        <circle cx="7" cy="7" r="4.75" />
        <path d="m10.5 10.5 3.25 3.25" />
      </svg>
      <input
        type="search"
        className="search-input"
        placeholder="문서 · 토큰 검색"
        aria-label="문서 · 토큰 검색"
        value={search}
        onFocus={() => setOpen(true)}
        onChange={(event) => {
          onSearchChange(event.target.value);
          setOpen(true);
        }}
        onKeyDown={(event) => {
          if (event.key === 'Escape') setOpen(false);
        }}
      />
      {show && (
        <ul className="search-results" role="listbox">
          {isLoading && rows.length === 0 && <li className="search-empty">찾는 중…</li>}
          {!isLoading && rows.length === 0 && <li className="search-empty">결과가 없어요</li>}
          {rows.map((row) => (
            <li key={row.id} className={`search-row search-row-${row.type}`}>
              <a href={row.url}>{row.content}</a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
