import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {ppTokens} from '@team-poppang/poppang-design-react-native';

/**
 * Poppang Design RegionButton(앱 세트). 값은 PopPang-DesignSystem `components/app/region-button.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react-native-components`를 토큰 패키지와 함께 설치해요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-react-native`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 누르면 지역 시트를 열어요. 시트는 부르는 쪽이 올려요.
 */
export function PopPangRegionButton({label = '지역', onPress}: {label?: string; onPress: () => void}) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={styles.button}>
      <Text numberOfLines={1} style={styles.label}>
        {label}
      </Text>
      <ChevronIcon />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    backgroundColor: ppTokens.palette.subWhite,
    borderRadius: 17,
    // 테두리는 iOS처럼 크기에 더하지 않아요.
    boxShadow: `0 0 0 1px ${ppTokens.palette.mainGray5}`,
    flexDirection: 'row',
    gap: ppTokens.spacing.s8,
    justifyContent: 'center',
    minWidth: 60,
    paddingHorizontal: ppTokens.spacing.s10,
    paddingVertical: ppTokens.spacing.s8,
  },
  label: {color: ppTokens.palette.mainGray, fontFamily: ppTokens.fontWeight.light, fontSize: ppTokens.fontSize.caption2, lineHeight: ppTokens.fontSize.caption2 * 1.551, letterSpacing: ppTokens.fontSize.caption2 * ppTokens.letterSpacingRatio},
});

/** 아래 화살표예요. 네모의 두 변만 그려 45도 돌려요. */
function ChevronIcon() {
  return (
    <View style={{alignItems: 'center', height: 10, justifyContent: 'center', width: 10}}>
      <View
        style={{
          borderBottomWidth: 0.7,
          borderColor: ppTokens.palette.mainGray,
          borderRightWidth: 0.7,
          height: 7.07,
          transform: [{translateY: -2.45}, {rotate: '45deg'}],
          width: 7.07,
        }}
      />
    </View>
  );
}
