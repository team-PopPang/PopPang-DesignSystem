// SF Symbol을 대신하는 선 아이콘(6차 D-26). SF Symbol 그림은 Apple 플랫폼 밖에서 쓰지 않아서,
// 같은 뜻의 단순한 모양을 직접 그렸어요(24 × 24, 선 색은 currentColor). 크기 · 색은 스펙 변수가 정해요.
const PATHS: Record<string, string[]> = {
  'chevron.down': ['M5 9l7 7 7-7'],
  'square.and.pencil': ['M11 4H6.5A2.5 2.5 0 0 0 4 6.5v11A2.5 2.5 0 0 0 6.5 20h11a2.5 2.5 0 0 0 2.5-2.5V13', 'M17.6 3.6a2 2 0 0 1 2.8 2.8L12 14.8 8.5 15.5l.7-3.5z'],
  'tray.full': ['M3.5 13.5h5l1.5 2.5h4l1.5-2.5h5', 'M3.5 13.5V19a1 1 0 0 0 1 1h15a1 1 0 0 0 1-1v-5.5L18 6H6z', 'M8 9.5h8', 'M9 6.5h6'],
};

export function SfIcon({ name, className }: { name: keyof typeof PATHS | string; className: string }) {
  const paths = PATHS[name];
  if (!paths) throw new Error(`SfIcon: ${name} 모양이 없어요(sf-icons.tsx).`);
  return (
    <svg
      className={`pp-app-sf-icon ${className}`}
      data-sf-symbol={name}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-label={name}
    >
      {paths.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
