import React from 'react';
import type {ReactNode} from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import {ppTokens} from '@team-poppang/poppang-design-react-native';

/**
 * Poppang Design GridPopupCell(앱 세트). 값은 PopPang-DesignSystem `components/app/grid-popup-cell.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react-native-components`를 토큰 패키지와 함께 설치해요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-react-native`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 필터 결과의 팝업 카드예요. 두 줄 격자의 칸 폭을 꽉 채워요. 찜 상태는 부르는 쪽이 가져요. 사진 자리에는 앱이 쓰는 이미지 뷰를 넣어요.
 */
export function PopPangGridPopupCell({
  name,
  address,
  startDate,
  endDate,
  favorited,
  onFavorite,
  image,
}: {
  name: string;
  address: string;
  /** `2025-12-01` 모양이에요. */
  startDate: string;
  endDate: string;
  favorited: boolean;
  onFavorite: () => void;
  image: ReactNode;
}) {
  const short = (date: string) => date.slice(2).replace(/-/g, '.');
  return (
    <View>
      <View style={styles.image}>
        {image}
        <Pressable accessibilityLabel="찜" accessibilityRole="button" accessibilityState={{selected: favorited}} onPress={onFavorite} style={styles.favorite}>
          <Image resizeMode="contain" source={favorited ? heartFillIcon : heartIcon} style={[styles.heart, favorited && styles.heartOn]} />
        </Pressable>
      </View>
      <Text style={styles.address}>{address.split(' ').slice(0, 2).join(' ')}</Text>
      <Text numberOfLines={1} style={styles.name}>
        {name}
      </Text>
      <Text style={styles.period}>
        {short(startDate)} - {short(endDate)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  image: {backgroundColor: ppTokens.palette.mainGray4, height: 217, overflow: 'hidden'},
  favorite: {
    padding: ppTokens.spacing.s10,
    position: 'absolute',
    right: 0,
    // 하트 모양을 따라가는 옅은 그림자예요. iOS에서만 보여요(React Native의 Android는 shadow*를 그리지 않아요).
    shadowColor: ppTokens.palette.mainBlack,
    shadowOffset: {height: 1, width: 0},
    shadowOpacity: 0.25,
    shadowRadius: 3 / 2,
    top: 0,
  },
  heart: {height: 25, tintColor: ppTokens.palette.subWhite, width: 25},
  heartOn: {tintColor: ppTokens.palette.mainOrange},
  address: {color: ppTokens.palette.mainBlack, fontFamily: ppTokens.fontWeight.regular, fontSize: ppTokens.fontSize.body4, lineHeight: ppTokens.fontSize.body4 * 1.151, marginTop: ppTokens.spacing.s10},
  name: {color: ppTokens.palette.mainBlack, fontFamily: ppTokens.fontWeight.medium, fontSize: ppTokens.fontSize.body2, lineHeight: ppTokens.fontSize.body2 * 1.151, marginTop: ppTokens.spacing.s5},
  period: {color: ppTokens.palette.mainGray, fontFamily: ppTokens.fontWeight.regular, fontSize: ppTokens.fontSize.body4, lineHeight: ppTokens.fontSize.body4 * 1.551, letterSpacing: -1, marginTop: ppTokens.spacing.s5},
});

/** 찜 하트 아이콘 그림이에요. 색은 `tintColor`로 칠해요. */
const heartIcon = {
  uri: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFEAAABQCAQAAADL2lEYAAAC4ElEQVR42u2a0YGjIBCG/1wFdrB0EEvwOrCDWEKuAu3A7QA78DrIXQXxKohbgW4FuYdEBUQFBeHB38cw4XNmGGEUOHTo0KEdddIaHSBCAAIAaFGhRaVoSRD2ljVqVGhN30qEHA88R1eDEsnsTSWgaCSWd1BEZuACXKVw7PUAfXuIt0ylcLxlst17S3jDlXKWy3iKmKdZ/+Uj4woVvtEC+HjnF6saP1EDICgRcr+0qFDjCwBwRjAKcYFf+tlJOP81KBEJQC8vF8K4GBfOfw0ySc4FiFEIviRbAD8lcKySiXRokM1aEg5TC5IFvAshU5lM7cbGcylDBoxRoTTNS1cO8KoRs08GUmk+2htkmvkbv7Ow0S4lWT8nXR6cMIHSV4gGjVJqYLSmu3lj1SA/VlZSsgoQCHBXC3ba3wvB3iJ9sZpNsMfKLDSjrC9WwVIePhz48BXsZikfb+qryrIfb1P30OVh6Awxmg91tHEtm1G3Gvrn+g+upr30xyniX4FGivjPKWJ31DjLED+EQW5U91VSguiH6n7xShCJMMiN2jnE0Y+OyjdPI0Uk/iJ+eeHFrq58yxArsSI50XmurvjxdLmLTxf5M9pdNpKeIZjf6WTOEOn8Tmc4wzXOlky3iUiWt5Ru/JiqrIZha+7t2WXw483ZWl48lgw9hdxJkJ8qbYLbRMdwH8BSt+mU7gyofPYkTIcw3RFQa5GGDOTVKuCFAQz1G0id8cVHQHZbYQ+SnSFe9xeJVUg2Tsn6v0m2BUJxSW7MdjuQbGHLzLWCzEEaBjQPaQGQh9zae7QEaA5y6Gg/UcBae3I9pGVAE5A35p0YbDd610BSBtDq2ahYCUl1X6KZglSdLDdWEbQh1UKW7g0oJn7gIyBfPuYhHQGKkKWPgCIk9RFQfP9PfQQUNwXUR8DpU3fuD+D4G5Gc+7rMC8DxVz1P/wCnIL0ClH1MRE1tFk6GMUOEAGr8Nv8J5aFDhw7tov+sgdtKi1/PIwAAAABJRU5ErkJggg==',
};

/** 채운 찜 하트 아이콘 그림이에요. 색은 `tintColor`로 칠해요. */
const heartFillIcon = {
  uri: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFEAAABQCAQAAADL2lEYAAACIklEQVR42u2awXHCMBBFf0gDSgURFcQlcMyRDuISyClH3EEmFdipgKQC6AB3gFOBnVs4OQdDbIhsS9jSLjP6OjHDDk+rRdrVCvDy8vJyqBujbwvMICABAAVSFEg1LSWCP8sMGVIUY09lhlfsUP4bOVYIOycVIkausNwixmwcOIGFEq45dogPHjq1XCrhTi3D4d7rw6vH8sSyH28ETIFYG+/4Y/IQeVtDyxjCHFAa+K8Zm3M8aftPNT3LgMOGESQFoBGkIAKsILViMiYDrP44vQpJAUuUmPNd5JbFvj1DfOmbgwMJ7LFpTyOMdycrKjCt04zJWRxyAKwyqhatyePwONbqhRbI2eSxjaVuLnTAKNUWNQ1XRFwD4oMK8Z4VolRvOmAVjQpEyR+xYIVYXCniFyvEbxViygox5Y+44X5GA3eqM7poJpLkPmzJFz/ZIL63Zd1Ct0i0rAzT+sPkbC964+ZD1bGTM6gAZVcF+IM9Hol9+Nz/t6WtYFacL52MLp4kUUTmJglhQACZm5YmriHzS2qnGaf7MPqLvAGtDTeQi2EbqX3IaPhuH3EHtAsZjXduRtwB7UAm42cgEXfAcSG39nK5aCRAq+VH4qqJRgfpqG2ScAe8vHhw2ngSxk8LSvedMVNIktadCSRZb1G3NUza/NQpaMm7s32QLNrHXZA8+tsdkGwA2yBZAVaQyfBXYBj8xFLnIWUAIMMHs0aTl5eXl65+AekJMq2+PqRgAAAAAElFTkSuQmCC',
};
