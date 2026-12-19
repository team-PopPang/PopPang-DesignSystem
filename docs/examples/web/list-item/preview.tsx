import { useState } from 'react';
import { PopPangListItem, PopPangSwitch } from '@team-poppang/poppang-design-react/app';

export default function ListItemPreview() {
  const [alert, setAlert] = useState(true);
  return (
    <div>
      <PopPangListItem title="홍길동" size="large" onClick={() => {}} />
      <PopPangListItem
        title="키워드 알림"
        description="키워드의 팝업이 등록되면 안내해 드립니다."
        trailing={<PopPangSwitch label="키워드 알림" checked={alert} onChange={setAlert} />}
      />
      <PopPangListItem title="공지사항" onClick={() => {}} />
      <PopPangListItem title="문의하기" onClick={() => {}} />
    </div>
  );
}
