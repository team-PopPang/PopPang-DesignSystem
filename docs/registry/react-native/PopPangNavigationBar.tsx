import React from 'react';
import type {ReactNode} from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {ppTokens} from '@team-poppang/poppang-design-react-native';

/**
 * Poppang Design NavigationBar(앱 세트). 값은 PopPang-DesignSystem `components/app/navigation-bar.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react-native-components`를 토큰 패키지와 함께 설치해요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-react-native`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * `trailing`에는 오른쪽에 둘 동작을 넣고, `separator`는 아래 구분선을 켜요. 상단 안전 영역은 높이에 들어 있지 않아요.
 */
export function PopPangNavigationBar({title, onBack, trailing, separator = false}: {title: string; onBack: () => void; trailing?: ReactNode; separator?: boolean}) {
  return (
    <View style={styles.bar}>
      <View pointerEvents="none" style={styles.titleBox}>
        <Text accessibilityRole="header" numberOfLines={1} style={styles.title}>
          {title}
        </Text>
      </View>
      <Pressable accessibilityLabel="뒤로" accessibilityRole="button" onPress={onBack} style={styles.back}>
        <BackIcon />
      </Pressable>
      {trailing}
      {separator && <View style={styles.separator} />}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    alignItems: 'center',
    backgroundColor: ppTokens.color.background,
    flexDirection: 'row',
    height: 44,
    justifyContent: 'space-between',
    paddingHorizontal: ppTokens.spacing.screenHorizontal,
  },
  titleBox: {...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center'},
  title: {color: ppTokens.color.textPrimary, fontFamily: ppTokens.fontWeight.medium, fontSize: ppTokens.fontSize.title3},
  back: {height: 44, justifyContent: 'center', width: 32},
  separator: {backgroundColor: ppTokens.color.divider, height: 1, left: 0, position: 'absolute', right: 0, top: 44},
});

/** 왼쪽 화살표예요. 가로줄 하나와, 45도 돌린 네모의 두 변이에요. */
function BackIcon() {
  const color = ppTokens.color.textStrong;
  return (
    <View style={{height: 18, justifyContent: 'center', width: 18}}>
      <View style={{backgroundColor: color, height: 1.5, width: 18}} />
      <View style={{borderBottomWidth: 1.5, borderColor: color, borderLeftWidth: 1.5, height: 12.7, left: 2.6, position: 'absolute', transform: [{rotate: '45deg'}], width: 12.7}} />
    </View>
  );
}
