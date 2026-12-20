import { PopPangFloatingButton } from '@team-poppang/poppang-design-react/app';

// 그림은 앱의 아이콘을 넣어요. 색은 currentColor로 그려요.
const svg = { viewBox: '0 0 24 24', width: '100%', height: '100%', fill: 'none', stroke: 'currentColor', strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
const list = (
  <svg {...svg}>
    <path d="M 8.6 5.8 L 20.9 5.8 M 8.6 12 L 20.9 12 M 8.6 18.2 L 20.9 18.2" strokeWidth="2" />
    <path d="M 3.7 4.3 C 4.5 4.3 5.2 5 5.2 5.8 C 5.2 6.6 4.5 7.3 3.7 7.3 C 2.9 7.3 2.2 6.6 2.2 5.8 C 2.2 5 2.9 4.3 3.7 4.3 Z M 3.7 10.5 C 4.5 10.5 5.2 11.2 5.2 12 C 5.2 12.8 4.5 13.5 3.7 13.5 C 2.9 13.5 2.2 12.8 2.2 12 C 2.2 11.2 2.9 10.5 3.7 10.5 Z M 3.7 16.7 C 4.5 16.7 5.2 17.4 5.2 18.2 C 5.2 19 4.5 19.7 3.7 19.7 C 2.9 19.7 2.2 19 2.2 18.2 C 2.2 17.4 2.9 16.7 3.7 16.7 Z" fill="currentColor" stroke="none" />
  </svg>
);
const map = (
  <svg {...svg}>
    <path d="M 3.2 7 L 9 3.4 L 15 6.9 L 20.8 3.7 L 20.8 17 L 15 20.6 L 9 17.1 L 3.2 20.3 Z M 9 3.4 L 9 17.1 M 15 6.9 L 15 20.6" strokeWidth="2" />
  </svg>
);
const scope = (
  <svg {...svg}>
    <path d="M 12 4.4 C 16.2 4.4 19.6 7.8 19.6 12 C 19.6 16.2 16.2 19.6 12 19.6 C 7.8 19.6 4.4 16.2 4.4 12 C 4.4 7.8 7.8 4.4 12 4.4 Z M 12 1.9 L 12 7.6 M 12 16.4 L 12 22.1 M 1.9 12 L 7.6 12 M 16.4 12 L 22.1 12" strokeWidth="1.8" />
  </svg>
);

export default function FloatingButtonPreview() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <PopPangFloatingButton label="목록 보기" onClick={() => {}}>
        {list}
      </PopPangFloatingButton>
      <PopPangFloatingButton label="지도 보기" tone="dark" onClick={() => {}}>
        {map}
      </PopPangFloatingButton>
      <PopPangFloatingButton label="내 위치" layout="icon" onClick={() => {}}>
        {scope}
      </PopPangFloatingButton>
    </div>
  );
}
