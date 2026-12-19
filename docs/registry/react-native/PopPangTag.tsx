import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {ppTokens} from '@team-poppang/poppang-design-react-native';

/**
 * Poppang Design Tag(앱 세트). 값은 PopPang-DesignSystem `components/app/tag.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react-native-components`를 토큰 패키지와 함께 설치해요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-react-native`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 보여 주기만 해요. 눌러서 고르는 것은 Chip을 써요.
 */
export function PopPangTag({text}: {text: string}) {
  return (
    <View style={styles.tag}>
      <Text numberOfLines={1} style={styles.label}>
        {text}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tag: {
    alignSelf: 'flex-start',
    backgroundColor: ppTokens.color.brandSubtle,
    borderRadius: ppTokens.radius.medium,
    paddingHorizontal: ppTokens.spacing.s10,
    paddingVertical: ppTokens.spacing.s5,
  },
  label: {color: ppTokens.color.brand, fontFamily: ppTokens.fontWeight.regular, fontSize: ppTokens.fontSize.caption1, lineHeight: ppTokens.fontSize.caption1 * ppTokens.lineHeightRatio},
});
