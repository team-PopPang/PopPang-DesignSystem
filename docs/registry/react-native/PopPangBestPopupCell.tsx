import React from 'react';
import type {ReactNode} from 'react';
import {Image, StyleSheet, Text, View} from 'react-native';
import {ppTokens} from '@team-poppang/poppang-design-react-native';

/**
 * Poppang Design BestPopupCell(앱 세트). 값은 PopPang-DesignSystem `components/app/best-popup-cell.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react-native-components`를 토큰 패키지와 함께 설치해요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-react-native`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 추천 팝업 카드예요. 주소는 앞 두 낱말만 보여요. 사진 자리에는 앱이 쓰는 이미지 뷰를 넣어요.
 */
export function PopPangBestPopupCell({name, address, image}: {name: string; address: string; image: ReactNode}) {
  return (
    <View style={styles.card}>
      <View style={StyleSheet.absoluteFill}>{image}</View>
      <View pointerEvents="none" style={styles.shade} />
      <View style={styles.texts}>
        <Text numberOfLines={1} style={styles.name}>
          {name}
        </Text>
        <View style={styles.addressRow}>
          <Image resizeMode="contain" source={addressIcon} style={styles.pin} />
          <Text style={styles.address}>{address.split(' ').slice(0, 2).join(' ')}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {backgroundColor: ppTokens.palette.mainGray4, height: 271, justifyContent: 'flex-end', overflow: 'hidden', width: 194},
  shade: {
    bottom: 0,
    // 색 끝 두 자리는 불투명도예요(0 · 0.5 · 1).
    experimental_backgroundImage: `linear-gradient(to bottom, ${ppTokens.palette.mainBlack}00 0%, ${ppTokens.palette.mainBlack}80 52%, ${ppTokens.palette.mainBlack} 83%)`,
    height: 100,
    left: 0,
    position: 'absolute',
    right: 0,
  },
  texts: {gap: ppTokens.spacing.s8, padding: 11},
  name: {color: ppTokens.palette.subWhite, fontFamily: ppTokens.fontWeight.bold, fontSize: ppTokens.fontSize.body1, lineHeight: ppTokens.fontSize.body1 * 1.151},
  addressRow: {alignItems: 'center', flexDirection: 'row', gap: 2},
  pin: {height: 15, tintColor: ppTokens.palette.mainGray5, width: 15},
  address: {color: ppTokens.palette.mainGray5, fontFamily: ppTokens.fontWeight.medium, fontSize: ppTokens.fontSize.body4, lineHeight: ppTokens.fontSize.body4 * 1.151},
});

/** 주소 아이콘 그림이에요. 색은 `tintColor`로 칠해요. */
const addressIcon = {
  uri: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAA5CAQAAADufaHYAAACl0lEQVR42s1X24GbMBAcU4FKUAemg9BB6OBIBUcHdgemA3wV2KmASwXkKhCpQHRAPiSEBLviEX9E/jISo519zC7A/75O0V2JHGdkEBAAenTo8AtPdPsvEijRYGB+LYp9cAUUCzb+FA16ImjWyNy/Hk98oUcHQCDFGSmk2/3EjzX6qWdb4wH7K8PdszONw+kVsIlHa09qHnKCKzd5+hqHlJasXrEtJK/tO3K5qdYIRFk1843LLrJhipk3ryFd4uHmVVluYnpU2xSg/fRw7niQySzs/nVuX0GAKaJCJHEusLFg7Htny27p6ca3sSXte/cqpkSOLJCLt9npcor1SFjOslKTWVk4f8qZHx1KQeZRzfpLMpnXjDwrImH4ME0hmHMypKsEZytE/srtszsJ+GlPh9cZGZOJvacPNr8DAD7YVDY734JnvwEAZ1jzRbBpvJRGxGuZaCYs+oSBUO5htYGxbyWvbqOJ9Z6gHBwRrenURBkA+hhgvgvQXN8lNjphAH56sabWxTsVAvYJ/hCAd5vAJSOp5uUnYfUXV3p3tiGMol+TpZePOaVnXhROHMqZBmmmyr1yNPqRMRU7QOGGAgVurs0uT+d+qht5eCzI5R6A/9OEaBh1qkgBDyK3nMAaUtKGsFibSM/LUKGBgkKLihkCFk2ktDYeXWqunmNMi0Nwo31iOfiof7CvBpl3x0cRSQ9nVKzjc6LiAjraeNsFyHdHF+thx3wY744uH9Vm2motlKm9cRvtCxcOam7ONozDG2fKNubmRXTVFkczUzPhbb1y7Szal1XvbS6DOzMFhpNjtedbtF3tKWpfTUmmd0zBkHuLPiWGdOmG+PS4zk3khIMrcXBd3Re8cH49+nm0gHwJnA/5IrgQcgPcX5/vBfpiOE94AAAAAElFTkSuQmCC',
};
