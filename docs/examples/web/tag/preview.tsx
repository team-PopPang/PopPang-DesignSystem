import { PopPangTag } from '@team-poppang/poppang-design-react/app';

export default function TagPreview() {
  return (
    <div style={{ display: 'flex', gap: 8 }}>
      {['전시', '캐릭터', '브랜드'].map((text) => (
        <PopPangTag key={text} text={text} />
      ))}
    </div>
  );
}
