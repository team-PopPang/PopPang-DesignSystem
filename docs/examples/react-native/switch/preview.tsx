import React, {useState} from 'react';
import {View} from 'react-native';
import {PopPangSwitch} from '@team-poppang/poppang-design-react-native-components';

export default function SwitchPreview() {
  const [on, setOn] = useState(true);
  return (
    <View style={{flexDirection: 'row', gap: 16}}>
      <PopPangSwitch label="키워드 알림" checked={on} onChange={setOn} />
      <PopPangSwitch label="마케팅 알림" checked={!on} onChange={next => setOn(!next)} />
      <PopPangSwitch label="쓸 수 없는 알림" checked disabled onChange={() => {}} />
    </View>
  );
}
