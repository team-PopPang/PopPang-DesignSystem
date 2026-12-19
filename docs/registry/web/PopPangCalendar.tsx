import { type ReactNode } from 'react';
import { ppTokens } from '@team-poppang/poppang-design-web/app-tokens.mjs';

const fontFamily = `'${ppTokens.fontFamily}', system-ui, sans-serif`;

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'];

/** 날짜를 `2025-12-15` 모양으로 써요. */
const write = (year: number, month: number, day: number) => [year, String(month).padStart(2, '0'), String(day).padStart(2, '0')].join('-');

/** 그 달의 마지막 날이에요. */
const lastDay = (year: number, month: number) => new Date(year, month, 0).getDate();

/**
 * Poppang Design Calendar(앱 세트). 값은 PopPang-DesignSystem `components/app/calendar.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react/app`에서 불러와요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-web`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 고른 날짜는 부르는 쪽이 가져요. 달을 넘기면 그 달에서 오늘과 같은 날을 골라요(그날이 없으면 마지막 날).
 */
export function PopPangCalendar({
  selected,
  onSelect,
  counts = {},
}: {
  /** `2025-12-15` 모양이에요. */
  selected: string;
  onSelect: (date: string) => void;
  /** 날짜별 건수예요. 없거나 0이면 적지 않아요. */
  counts?: Record<string, number>;
}) {
  const [year, month, day] = selected.split('-').map(Number) as [number, number, number];
  const firstWeekday = new Date(year, month - 1, 1).getDay();
  const days = Array.from({ length: lastDay(year, month) }, (_, index) => index + 1);
  const move = (by: number) => {
    const first = new Date(year, month - 1 + by, 1);
    const [toYear, toMonth] = [first.getFullYear(), first.getMonth() + 1];
    onSelect(write(toYear, toMonth, Math.min(new Date().getDate(), lastDay(toYear, toMonth))));
  };
  const columns = { display: 'grid', gridTemplateColumns: 'repeat(7, minmax(0, 1fr))' };
  return (
    <div style={{ boxSizing: 'border-box', width: '100%', paddingInline: ppTokens.spacing.screenHorizontal, color: ppTokens.color.textPrimary, fontFamily, fontSize: ppTokens.fontSize.body4, letterSpacing: `${ppTokens.letterSpacingRatio}em` }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingInline: ppTokens.spacing.s10 }}>
        <ArrowButton label="이전 달" onClick={() => move(-1)}>
          <PreviousIcon size={ppTokens.spacing.s20} />
        </ArrowButton>
        <strong aria-live="polite" style={{ fontSize: ppTokens.fontSize.title3, fontWeight: 500, lineHeight: 1.551 }}>
          {year}년 {month}월
        </strong>
        <ArrowButton label="다음 달" onClick={() => move(1)}>
          <NextIcon size={ppTokens.spacing.s20} />
        </ArrowButton>
      </div>
      <div aria-hidden="true" style={{ ...columns, marginTop: 28, color: ppTokens.color.textTertiary, fontWeight: 400, lineHeight: 1.551, textAlign: 'center' }}>
        {WEEKDAYS.map((weekday) => (
          <span key={weekday}>{weekday}</span>
        ))}
      </div>
      <div style={{ ...columns, rowGap: ppTokens.spacing.s15, marginTop: ppTokens.spacing.s8 }}>
        {days.map((value) => {
          const date = write(year, month, value);
          const count = counts[date] ?? 0;
          const on = value === day;
          return (
            <button
              key={date}
              type="button"
              aria-label={`${month}월 ${value}일${count > 0 ? `, ${count}건` : ''}`}
              aria-pressed={on}
              onClick={() => onSelect(date)}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: ppTokens.spacing.s5,
                gridColumnStart: value === 1 ? firstWeekday + 1 : undefined,
                height: 43,
                padding: 0,
                border: 0,
                background: 'none',
                color: 'inherit',
                font: 'inherit',
                letterSpacing: 'inherit',
                cursor: 'pointer',
              }}
            >
              <span
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 28,
                  height: 28,
                  borderRadius: 28,
                  background: on ? ppTokens.color.brand : 'none',
                  color: on ? ppTokens.color.textOnBrand : undefined,
                  fontWeight: 600,
                }}
              >
                {value}
              </span>
              <span style={{ height: ppTokens.spacing.s10, color: ppTokens.color.brand, fontSize: 8, fontWeight: 500, lineHeight: `${ppTokens.spacing.s10}px`, whiteSpace: 'nowrap' }}>
                {count > 0 && `+${count}건`}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ArrowButton({ label, onClick, children }: { label: string; onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" aria-label={label} onClick={onClick} style={{ display: 'flex', padding: 0, border: 0, background: 'none', color: 'inherit', cursor: 'pointer' }}>
      {children}
    </button>
  );
}

/** 이전 달 화살표 아이콘. 색은 부모의 글자색을 따라요. */
const PreviousIcon = ({ size }: { size: number }) => (
  <svg viewBox="0 0 20 20" width={size} height={size} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M 9.9 2.1 L 2.2 10 L 9.9 17.9" strokeWidth="1.8" />
  </svg>
);

/** 다음 달 화살표 아이콘. 색은 부모의 글자색을 따라요. */
const NextIcon = ({ size }: { size: number }) => (
  <svg viewBox="0 0 20 20" width={size} height={size} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M 10.1 2.1 L 17.8 10 L 10.1 17.9" strokeWidth="1.8" />
  </svg>
);
