import React from 'react';
import type {ReactNode} from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {ppTokens} from '@team-poppang/poppang-design-react-native';

/**
 * Poppang Design RelatedPopupCell(앱 세트). 값은 PopPang-DesignSystem `components/app/related-popup-cell.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react-native-components`를 토큰 패키지와 함께 설치해요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-react-native`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 주소는 앞 두 낱말만 보여요. 사진 자리에는 앱이 쓰는 이미지 뷰를 넣어요. 가로로 늘어놓고 스크롤하는 일은 부르는 쪽이 해요.
 */
export function PopPangRelatedPopupCell({name, address, onPress, image}: {name: string; address: string; onPress: () => void; image: ReactNode}) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={styles.cell}>
      <View style={styles.image}>{image}</View>
      <Text numberOfLines={1} style={styles.address}>
        {address.split(' ').slice(0, 2).join(' ')}
      </Text>
      <Text numberOfLines={1} style={styles.name}>
        {name}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  cell: {width: 115},
  image: {backgroundColor: ppTokens.palette.mainGray3, height: 115, overflow: 'hidden', width: 115},
  address: {color: ppTokens.color.textPrimary, fontFamily: ppTokens.fontWeight.regular, fontSize: ppTokens.fontSize.body4, lineHeight: ppTokens.fontSize.body4 * ppTokens.lineHeightRatio, marginTop: ppTokens.spacing.s10},
  name: {color: ppTokens.color.textPrimary, fontFamily: ppTokens.fontWeight.medium, fontSize: ppTokens.fontSize.body4, lineHeight: ppTokens.fontSize.body4 * ppTokens.lineHeightRatio, marginTop: ppTokens.spacing.s5},
});
