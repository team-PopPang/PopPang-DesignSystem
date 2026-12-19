import React from 'react';
import type {ReactNode} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {ppTokens} from '@team-poppang/poppang-design-react-native';

/**
 * Poppang Design ComingPopupCell(앱 세트). 값은 PopPang-DesignSystem `components/app/coming-popup-cell.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react-native-components`를 토큰 패키지와 함께 설치해요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-react-native`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 오픈 예정 팝업 카드예요. 남은 날이 1 이상이면 "오픈 D-N", 아니면 "오늘 오픈"이에요. 사진 자리에는 앱이 쓰는 이미지 뷰를 넣어요.
 */
export function PopPangComingPopupCell({name, address, daysUntilOpen, image}: {name: string; address: string; daysUntilOpen: number; image: ReactNode}) {
  return (
    <View style={styles.card}>
      <View style={styles.image}>{image}</View>
      <View style={styles.texts}>
        <Text style={styles.dday}>{daysUntilOpen >= 1 ? `오픈 D-${daysUntilOpen}` : '오늘 오픈'}</Text>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.address}>{address.split(' ').slice(0, 2).join(' ')}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: ppTokens.palette.subWhite,
    borderRadius: ppTokens.radius.small,
    // 색 끝 두 자리는 불투명도(0.2)예요.
    boxShadow: `0 0 13px ${ppTokens.palette.mainGray3}33, 0 0 0 0.05px ${ppTokens.palette.mainGray3}`,
    flexDirection: 'row',
    height: 138,
    width: 283,
  },
  image: {
    backgroundColor: ppTokens.palette.mainGray4,
    borderRadius: ppTokens.radius.small,
    height: 118,
    margin: ppTokens.spacing.s10,
    overflow: 'hidden',
    width: 94.4,
  },
  texts: {flex: 1, gap: ppTokens.spacing.s5, paddingVertical: ppTokens.spacing.s15},
  dday: {color: ppTokens.palette.mainOrange, fontFamily: ppTokens.fontWeight.bold, fontSize: ppTokens.fontSize.caption1, lineHeight: ppTokens.fontSize.caption1 * 1.151},
  name: {color: ppTokens.palette.mainBlack, fontFamily: ppTokens.fontWeight.medium, fontSize: ppTokens.fontSize.body3, lineHeight: ppTokens.fontSize.body3 * 1.151},
  address: {color: ppTokens.palette.mainGray, fontFamily: ppTokens.fontWeight.regular, fontSize: ppTokens.fontSize.caption1, lineHeight: ppTokens.fontSize.caption1 * 1.151, marginTop: 'auto'},
});
