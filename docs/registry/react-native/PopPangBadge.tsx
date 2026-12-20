import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {ppTokens} from '@team-poppang/poppang-design-react-native';

export type PopPangBadgeTone = 'brand' | 'neutral';

/**
 * Poppang Design Badge(앱 세트). 값은 PopPang-DesignSystem `components/app/badge.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react-native-components`를 토큰 패키지와 함께 설치해요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-react-native`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 보여 주기만 해요. 카드 안에서 쓰고, 한 줄에 두 개까지만 둬요.
 */
export function PopPangBadge({text, tone = 'brand'}: {text: string; tone?: PopPangBadgeTone}) {
  return (
    <View style={[styles.badge, tone === 'neutral' && styles.neutral]}>
      <Text numberOfLines={1} style={[styles.label, tone === 'neutral' && styles.neutralLabel]}>
        {text}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {alignSelf: 'flex-start', backgroundColor: ppTokens.color.brandSubtle, borderRadius: ppTokens.radius.small, height: 17, justifyContent: 'center', paddingHorizontal: 6},
  neutral: {backgroundColor: ppTokens.palette.mainWhite},
  label: {color: ppTokens.color.brand, fontFamily: ppTokens.fontWeight.medium, fontSize: ppTokens.fontSize.caption1},
  neutralLabel: {color: ppTokens.color.textTertiary},
});
