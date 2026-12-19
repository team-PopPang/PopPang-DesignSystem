import React, {useState} from 'react';
import {Image} from 'react-native';
import {PopPangTabBar} from '@team-poppang/poppang-design-react-native-components';

// 그림은 앱의 아이콘 파일을 넣어요: require('./assets/home.png')
const icon = (uri: string) => (color: string) => <Image source={{uri}} style={{height: 24, tintColor: color, width: 24}} />;

const TABS = [
  {key: 'home', title: '홈', icon: icon('home')},
  {key: 'calendar', title: '캘린더', icon: icon('calendar')},
  {key: 'map', title: '팝팡지도', icon: icon('map')},
  {key: 'favorites', title: '팝팡', icon: icon('favorites')},
  {key: 'profile', title: '마이', icon: icon('profile')},
];

export default function TabBarPreview() {
  const [tab, setTab] = useState('home');
  return <PopPangTabBar items={TABS} selected={tab} onSelect={setTab} />;
}
