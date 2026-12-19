import { useState } from 'react';
import { PopPangTabBar } from '../../../registry/typescript/PopPangTabBar';

const icon = (path: string) => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
    <path d={path} />
  </svg>
);

const TABS = [
  { key: 'home', title: '홈', icon: icon('M3 9.5 12 3l9 6.5V21H3zM9 21v-8h6v8') },
  { key: 'calendar', title: '캘린더', icon: icon('M4 5h16v16H4zM4 10h16M8 2v5M16 2v5') },
  { key: 'map', title: '팝팡지도', icon: icon('M12 22s8-7.5 8-12.5a8 8 0 0 0-16 0C4 14.5 12 22 12 22zM12 6.5a3 3 0 1 0 0 6 3 3 0 0 0 0-6') },
  { key: 'favorites', title: '팝팡', icon: icon('M12 21 3.5 12a5.2 5.2 0 0 1 0-7.2 5 5 0 0 1 7.2 0L12 6.1l1.3-1.3a5 5 0 0 1 7.2 0 5.2 5.2 0 0 1 0 7.2z') },
  { key: 'profile', title: '마이', icon: icon('M12 3a5 5 0 1 0 0 10 5 5 0 0 0 0-10M4 22v-1a8 8 0 0 1 16 0v1') },
];

export default function TabBarPreview() {
  const [tab, setTab] = useState('home');
  return <PopPangTabBar items={TABS} selected={tab} onSelect={setTab} />;
}
