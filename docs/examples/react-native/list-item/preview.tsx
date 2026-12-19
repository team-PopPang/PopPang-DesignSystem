import React, {useState} from 'react';
import {View} from 'react-native';
import {PopPangListItem, PopPangSwitch} from '@team-poppang/poppang-design-react-native-components';

export default function ListItemPreview() {
  const [alert, setAlert] = useState(true);
  return (
    <View>
      <PopPangListItem title="홍길동" size="large" onPress={() => {}} />
      <PopPangListItem
        title="키워드 알림"
        description="키워드의 팝업이 등록되면 안내해 드립니다."
        trailing={<PopPangSwitch label="키워드 알림" checked={alert} onChange={setAlert} />}
      />
      <PopPangListItem title="공지사항" onPress={() => {}} />
      <PopPangListItem title="문의하기" onPress={() => {}} />
    </View>
  );
}
