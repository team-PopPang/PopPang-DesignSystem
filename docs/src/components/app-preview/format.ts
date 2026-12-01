// 홈 화면 카드 글자 규칙(6차 R10 · R11 · R13). 날짜는 'YYYY-MM-DD'이고, 빌드 결과가 늘 같도록 기준일을 인자로 받아요.

/** 공백으로 나눈 앞 두 낱말(iOS String+Core.swift:4-8). */
export function shortAddress(address: string): string {
  return address.split(' ').filter(Boolean).slice(0, 2).join(' ');
}

const day = (ymd: string) => {
  const [y, m, d] = ymd.split('-').map(Number);
  return Date.UTC(y, m - 1, d) / 86_400_000;
};

/** 시작일 0시 − 기준일 0시가 1 이상이면 "오픈 D-N", 아니면 "오늘 오픈"(iOS ComingPopupCell.swift:68-81). */
export function dDay(startDate: string, today: string): string {
  const diff = day(startDate) - day(today);
  return diff > 0 ? `오픈 D-${diff}` : '오늘 오픈';
}

/** "yy.MM.dd - yy.MM.dd"(iOS GridPopupCell.swift:123, DateFormatter+Core.swift:4-9). */
export function period(startDate: string, endDate: string): string {
  const f = (ymd: string) => ymd.slice(2).replaceAll('-', '.');
  return `${f(startDate)} - ${f(endDate)}`;
}
