import React from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import {ppTokens} from '@team-poppang/poppang-design-react-native';

/**
 * Poppang Design BottomActionBar(앱 세트). 값은 PopPang-DesignSystem `components/app/bottom-action-bar.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react-native-components`를 토큰 패키지와 함께 설치해요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-react-native`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 찜 상태는 부르는 쪽이 가져요. 아래 안전 영역은 부르는 쪽이 더해요.
 */
export function PopPangBottomActionBar({
  actionLabel,
  onAction,
  favoriteCount,
  favorited,
  onFavorite,
}: {
  actionLabel: string;
  onAction: () => void;
  favoriteCount: number;
  favorited: boolean;
  onFavorite: () => void;
}) {
  return (
    <View style={styles.bar}>
      <Pressable accessibilityRole="button" onPress={onAction} style={({pressed}) => [styles.action, pressed && styles.pressed]}>
        <Text numberOfLines={1} style={styles.actionLabel}>
          {actionLabel}
        </Text>
      </Pressable>
      <Pressable accessibilityLabel={`찜 ${favoriteCount}`} accessibilityRole="button" accessibilityState={{selected: favorited}} onPress={onFavorite} style={styles.favorite}>
        <Image resizeMode="contain" source={favorited ? heartFillIcon : heartIcon} style={[styles.heart, favorited && styles.heartOn]} />
        <Text style={styles.count}>{favoriteCount}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    alignItems: 'center',
    backgroundColor: ppTokens.color.backgroundSecondary,
    flexDirection: 'row',
    gap: ppTokens.spacing.s20,
    paddingLeft: ppTokens.spacing.screenHorizontal,
    paddingRight: 25,
    paddingVertical: ppTokens.spacing.s10,
  },
  action: {alignItems: 'center', backgroundColor: ppTokens.color.brand, borderRadius: ppTokens.radius.small, flex: 1, height: 40, justifyContent: 'center'},
  pressed: {opacity: 0.85, transform: [{scale: 0.95}]},
  actionLabel: {color: ppTokens.color.textOnBrand, fontFamily: ppTokens.fontWeight.medium, fontSize: ppTokens.fontSize.body4},
  favorite: {alignItems: 'center', gap: 2},
  heart: {height: 25, tintColor: ppTokens.color.textStrong, width: 25},
  heartOn: {tintColor: ppTokens.color.brand},
  count: {color: ppTokens.color.textPrimary, fontFamily: ppTokens.fontWeight.medium, fontSize: ppTokens.fontSize.body4, lineHeight: ppTokens.fontSize.body4 * 1.25},
});

/** 찜 하트 아이콘 그림이에요. 색은 `tintColor`로 칠해요. */
const heartIcon = {
  uri: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFEAAABQCAQAAADL2lEYAAAC4ElEQVR42u2a0YGjIBCG/1wFdrB0EEvwOrCDWEKuAu3A7QA78DrIXQXxKohbgW4FuYdEBUQFBeHB38cw4XNmGGEUOHTo0KEdddIaHSBCAAIAaFGhRaVoSRD2ljVqVGhN30qEHA88R1eDEsnsTSWgaCSWd1BEZuACXKVw7PUAfXuIt0ylcLxlst17S3jDlXKWy3iKmKdZ/+Uj4woVvtEC+HjnF6saP1EDICgRcr+0qFDjCwBwRjAKcYFf+tlJOP81KBEJQC8vF8K4GBfOfw0ySc4FiFEIviRbAD8lcKySiXRokM1aEg5TC5IFvAshU5lM7cbGcylDBoxRoTTNS1cO8KoRs08GUmk+2htkmvkbv7Ow0S4lWT8nXR6cMIHSV4gGjVJqYLSmu3lj1SA/VlZSsgoQCHBXC3ba3wvB3iJ9sZpNsMfKLDSjrC9WwVIePhz48BXsZikfb+qryrIfb1P30OVh6Awxmg91tHEtm1G3Gvrn+g+upr30xyniX4FGivjPKWJ31DjLED+EQW5U91VSguiH6n7xShCJMMiN2jnE0Y+OyjdPI0Uk/iJ+eeHFrq58yxArsSI50XmurvjxdLmLTxf5M9pdNpKeIZjf6WTOEOn8Tmc4wzXOlky3iUiWt5Ru/JiqrIZha+7t2WXw483ZWl48lgw9hdxJkJ8qbYLbRMdwH8BSt+mU7gyofPYkTIcw3RFQa5GGDOTVKuCFAQz1G0id8cVHQHZbYQ+SnSFe9xeJVUg2Tsn6v0m2BUJxSW7MdjuQbGHLzLWCzEEaBjQPaQGQh9zae7QEaA5y6Gg/UcBae3I9pGVAE5A35p0YbDd610BSBtDq2ahYCUl1X6KZglSdLDdWEbQh1UKW7g0oJn7gIyBfPuYhHQGKkKWPgCIk9RFQfP9PfQQUNwXUR8DpU3fuD+D4G5Gc+7rMC8DxVz1P/wCnIL0ClH1MRE1tFk6GMUOEAGr8Nv8J5aFDhw7tov+sgdtKi1/PIwAAAABJRU5ErkJggg==',
};

/** 채운 찜 하트 아이콘 그림이에요. 색은 `tintColor`로 칠해요. */
const heartFillIcon = {
  uri: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFEAAABQCAQAAADL2lEYAAACIklEQVR42u2awXHCMBBFf0gDSgURFcQlcMyRDuISyClH3EEmFdipgKQC6AB3gFOBnVs4OQdDbIhsS9jSLjP6OjHDDk+rRdrVCvDy8vJyqBujbwvMICABAAVSFEg1LSWCP8sMGVIUY09lhlfsUP4bOVYIOycVIkausNwixmwcOIGFEq45dogPHjq1XCrhTi3D4d7rw6vH8sSyH28ETIFYG+/4Y/IQeVtDyxjCHFAa+K8Zm3M8aftPNT3LgMOGESQFoBGkIAKsILViMiYDrP44vQpJAUuUmPNd5JbFvj1DfOmbgwMJ7LFpTyOMdycrKjCt04zJWRxyAKwyqhatyePwONbqhRbI2eSxjaVuLnTAKNUWNQ1XRFwD4oMK8Z4VolRvOmAVjQpEyR+xYIVYXCniFyvEbxViygox5Y+44X5GA3eqM7poJpLkPmzJFz/ZIL63Zd1Ct0i0rAzT+sPkbC964+ZD1bGTM6gAZVcF+IM9Hol9+Nz/t6WtYFacL52MLp4kUUTmJglhQACZm5YmriHzS2qnGaf7MPqLvAGtDTeQi2EbqX3IaPhuH3EHtAsZjXduRtwB7UAm42cgEXfAcSG39nK5aCRAq+VH4qqJRgfpqG2ScAe8vHhw2ngSxk8LSvedMVNIktadCSRZb1G3NUza/NQpaMm7s32QLNrHXZA8+tsdkGwA2yBZAVaQyfBXYBj8xFLnIWUAIMMHs0aTl5eXl65+AekJMq2+PqRgAAAAAElFTkSuQmCC',
};
