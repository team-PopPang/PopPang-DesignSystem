import React from 'react';
import type {ReactNode} from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import {ppTokens} from '@team-poppang/poppang-design-react-native';

/**
 * Poppang Design ListPopupCell(앱 세트). 값은 PopPang-DesignSystem `components/app/list-popup-cell.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react-native-components`를 토큰 패키지와 함께 설치해요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-react-native`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 세로 목록의 팝업 카드예요. 찜 상태는 부르는 쪽이 가져요. 사진 자리에는 앱이 쓰는 이미지 뷰를 넣어요.
 */
export function PopPangListPopupCell({
  name,
  address,
  startDate,
  endDate,
  viewCount,
  favoriteCount,
  favorited,
  onFavorite,
  image,
}: {
  name: string;
  address: string;
  /** `2025-12-01` 모양이에요. */
  startDate: string;
  endDate: string;
  viewCount: number;
  favoriteCount: number;
  favorited: boolean;
  onFavorite: () => void;
  image: ReactNode;
}) {
  const short = (date: string) => date.slice(2).replace(/-/g, '.');
  return (
    <View style={styles.cell}>
      <View style={styles.image}>{image}</View>
      <View style={styles.content}>
        <Text style={styles.address}>{address.split(' ').slice(0, 2).join(' ')}</Text>
        <Text numberOfLines={1} style={styles.name}>
          {name}
        </Text>
        <Text style={styles.period}>
          {short(startDate)} - {short(endDate)}
        </Text>
        <View style={styles.stats}>
          <View accessible accessibilityLabel={`조회 ${viewCount}`} style={styles.count}>
            <Image resizeMode="contain" source={viewCountIcon} style={styles.icon} />
            <Text style={styles.number}>{viewCount}</Text>
          </View>
          <Pressable accessibilityLabel={`찜 ${favoriteCount}`} accessibilityRole="button" accessibilityState={{selected: favorited}} onPress={onFavorite} style={styles.count}>
            <Image resizeMode="contain" source={favoriteCountIcon} style={[styles.icon, favorited && styles.iconOn]} />
            <Text style={[styles.number, styles.favorite, favorited && styles.favoriteOn]}>{favoriteCount}</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  cell: {flexDirection: 'row'},
  image: {backgroundColor: ppTokens.palette.mainGray3, height: 133, overflow: 'hidden', width: 106},
  content: {flex: 1, marginLeft: 18, paddingVertical: ppTokens.spacing.s10},
  address: {color: ppTokens.color.textPrimary, fontFamily: ppTokens.fontWeight.regular, fontSize: ppTokens.fontSize.body4, lineHeight: ppTokens.fontSize.body4 * 1.151},
  name: {color: ppTokens.color.textPrimary, fontFamily: ppTokens.fontWeight.medium, fontSize: ppTokens.fontSize.body2, lineHeight: ppTokens.fontSize.body2 * 1.151, marginTop: ppTokens.spacing.s5},
  period: {color: ppTokens.color.textSecondary, fontFamily: ppTokens.fontWeight.regular, fontSize: ppTokens.fontSize.body4, lineHeight: ppTokens.fontSize.body4 * 1.551, letterSpacing: -1, marginTop: ppTokens.spacing.s5},
  stats: {alignSelf: 'flex-end', flexDirection: 'row', gap: ppTokens.spacing.s5, marginTop: 'auto'},
  count: {alignItems: 'center', flexDirection: 'row', gap: ppTokens.spacing.s5},
  icon: {height: ppTokens.spacing.s12, tintColor: ppTokens.color.textSecondary, width: ppTokens.spacing.s12},
  iconOn: {tintColor: ppTokens.color.brand},
  number: {color: ppTokens.color.textStrong, fontFamily: ppTokens.fontWeight.regular, fontSize: ppTokens.fontSize.caption3, letterSpacing: ppTokens.fontSize.caption3 * ppTokens.letterSpacingRatio, lineHeight: ppTokens.fontSize.caption3 * 1.551},
  favorite: {color: ppTokens.color.textSecondary},
  favoriteOn: {color: ppTokens.color.brand},
});

/** 조회 수 아이콘 그림이에요. 색은 `tintColor`로 칠해요. */
const viewCountIcon = {
  uri: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC0AAAAhCAQAAADn0epqAAACC0lEQVR42p2Wa2HjMBCEvxSBIIhBzeB8CGoGNYOagc2gZuAwCARdESRFoDBwiiD3w7Kt1zpupH96jGZHuyMd2G6Kgjc0BQoFwJUbV7648I8nm6LCMHIX+8hA+XvYdhPU75Y6D3LIjFUMLvipXbjwzY0rABrNKwXaW3Hlr5vd5Gs8RoYmOMRvmgbrrW23gQtvsdmlY+3tOAeRRMDjol+ZzZWSYhPe5sFX4GMkgqKNZKoTcc4yuF6Au+RSx2xexBDHZUaFwFYAbjey+l0AN/7gIAB/BJeqgMJTdkyUP7mZZr2GaeAkiDRSRTPdEnx81dbtcHJZQb05llwSdjE/10pflJlzWq4T50FIVZPqCkC/EjLZ0NbzpcJp3LxKRJko9TO3JlMI01a5wKb5tEimTDEv7tTbs96bgXZYL86x/kgLRHtSi+vF7Q2An1V2nbC5C1L5+WNFIesVwgg5YLO8511p/lj/yJn3u3D+kAG2QqxtmMpqqTqd5R2XUyk6TpVWaSX4mQ6M/pOOIRjJ23JEsdsBHvbY1Ve/bxD9Vid+YRO3rkRX73LpdFy2NplXvueEYaBPSl/xuezspMrq9zyhidfYx8C+5pN/lzv+V+urUz32BBuoOlBlKrVmCN5MszfKOrm4kTMGg8Emz7D97c+vFtPuHrCtnjPMgj74gfhRGJptEQ47j9Bo7399efx5hP8feOeFbeT4UQAAAABJRU5ErkJggg==',
};

/** 찜 수 아이콘 그림이에요. 색은 `tintColor`로 칠해요. */
const favoriteCountIcon = {
  uri: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAlCAQAAACaaWM4AAABIUlEQVR42q2Wy3WDMBBFr/EmS5VACSnBJbgEOggdhA5MB7gDl8BxBaSDcQdKB8pC2LGNAAnNm+1wNUef94BnGWp6BIdD6KkoeZeh5jL22JmesfEbi5tU9/SBoQt0OE5TaDmuGSrhCMAxuOC9p3zFzbf6qvla6bD/yKXpUkowHnhSwTkcjZ/PqZXFFBzQk6Hah448Qx877H0rVXTb4VBVAdrAmyrvVxv4U3BVBV7hoHixnb+CvRqu92Pqzfh4dTozdil+GGMML0+4zgZW7wfeZuHa0B3avpPDnJvJRuufNcAt6SLLfpqKlHV7TkFKnNvHIiU+PGKQkpZFa8ghPdoMwwJuY7Cdg7hzTk62cY8sRc3070UP2WhFTxU2qBx9xv5U/QH5KrUduqUXAgAAAABJRU5ErkJggg==',
};
