import { PopPangBadge } from '@team-poppang/poppang-design-react/app';

export default function BadgePreview() {
  return (
    <div style={{ display: 'flex', gap: 4 }}>
      <PopPangBadge text="패션" />
      <PopPangBadge text="성동구" tone="neutral" />
    </div>
  );
}
