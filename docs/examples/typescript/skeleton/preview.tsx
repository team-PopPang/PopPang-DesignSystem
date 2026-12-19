import { PopPangSkeletonBlock, PopPangSkeletonGroup } from '../../../registry/typescript/PopPangSkeleton';

export default function SkeletonPreview() {
  return (
    <PopPangSkeletonGroup>
      <div style={{ display: 'grid', gap: 12 }}>
        <PopPangSkeletonBlock width={220} height={22} />
        <PopPangSkeletonBlock height={15} />
        <PopPangSkeletonBlock height={15} />
        <PopPangSkeletonBlock height={40} radius={10} />
      </div>
    </PopPangSkeletonGroup>
  );
}
