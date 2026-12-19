import React from 'react';
import {StyleSheet, Text} from 'react-native';
import {ppTokens} from '@team-poppang/poppang-design-react-native';

/**
 * Poppang Design HomeBestHeader(앱 세트). 값은 PopPang-DesignSystem `components/app/home-best-header.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react-native-components`를 토큰 패키지와 함께 설치해요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-react-native`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 추천 팝업 줄의 머리예요.
 */
export function PopPangHomeBestHeader({nickname}: {nickname: string}) {
  return (
    <Text accessibilityRole="header" style={styles.title}>
      <Text style={styles.nickname}>{nickname}</Text>님을 위한 팝업
    </Text>
  );
}

const styles = StyleSheet.create({
  title: {color: ppTokens.palette.mainBlack, fontFamily: ppTokens.fontWeight.bold, fontSize: ppTokens.fontSize.body1, lineHeight: ppTokens.fontSize.body1 * 1.151},
  nickname: {color: ppTokens.palette.mainOrange},
});
