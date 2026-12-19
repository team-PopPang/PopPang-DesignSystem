import { PopPangIconButton } from '@team-poppang/poppang-design-react/app';

const icon = (path: string) => (
  <svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d={path} />
  </svg>
);

export default function IconButtonPreview() {
  return (
    <div style={{ display: 'flex' }}>
      <PopPangIconButton label="검색" size={25} onClick={() => {}}>
        {icon('M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14M16 16l4.5 4.5')}
      </PopPangIconButton>
      <PopPangIconButton label="알림" onClick={() => {}}>
        {icon('M6 17V10.5a6 6 0 0 1 12 0V17l2 2H4zM10 21.5h4')}
      </PopPangIconButton>
    </div>
  );
}
