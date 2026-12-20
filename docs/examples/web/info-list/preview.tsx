import { PopPangInfoList } from '@team-poppang/poppang-design-react/app';

const ADDRESS = '서울 성동구 연무장길 7';

export default function InfoListPreview() {
  return (
    <PopPangInfoList
      items={[
        { label: '운영 장소', value: ADDRESS, onCopy: () => navigator.clipboard?.writeText(ADDRESS) },
        { label: '운영 날짜', value: '2026.10.22 - 2026.10.29' },
        { label: '운영 시간', value: '11:00 - 20:00' },
      ]}
    />
  );
}
