import React from 'react';
import type {ReactNode} from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import {ppTokens} from '@team-poppang/poppang-design-react-native';
import {PopPangBadge} from './PopPangBadge';

/**
 * Poppang Design PopupPreviewCard(앱 세트). 값은 PopPang-DesignSystem `components/app/popup-preview-card.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react-native-components`를 토큰 패키지와 함께 설치해요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-react-native`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 찜 상태는 부르는 쪽이 가져요. 사진 자리에는 앱이 쓰는 이미지 뷰를 넣어요. 직접 코딩할 때는 Badge 파일도 함께 복사해요.
 */
export function PopPangPopupPreviewCard({
  name,
  category,
  region,
  startDate,
  endDate,
  favorited,
  onFavorite,
  onDetail,
  onClose,
  image,
}: {
  name: string;
  category?: string;
  region: string;
  /** `2026-10-22` 모양이에요. */
  startDate: string;
  endDate: string;
  favorited: boolean;
  onFavorite: () => void;
  onDetail: () => void;
  onClose: () => void;
  image: ReactNode;
}) {
  const short = (date: string) => date.slice(2).replace(/-/g, '.');
  return (
    <View style={styles.card}>
      <View style={styles.summary}>
        <View style={styles.image}>{image}</View>
        <View style={styles.content}>
          <View style={styles.badges}>
            {category !== undefined && <PopPangBadge text={category} />}
            <PopPangBadge text={region} tone="neutral" />
          </View>
          <Text numberOfLines={2} style={styles.name}>
            {name}
          </Text>
          <Text numberOfLines={1} style={styles.period}>
            {short(startDate)} ~ {short(endDate)}
          </Text>
        </View>
        <Pressable accessibilityLabel="닫기" accessibilityRole="button" onPress={onClose} style={styles.close}>
          <Image source={closeIcon} style={styles.closeIcon} />
        </Pressable>
      </View>
      <View style={styles.footer}>
        <Pressable accessibilityLabel="찜하기" accessibilityRole="button" accessibilityState={{selected: favorited}} onPress={onFavorite} style={[styles.favorite, favorited && styles.favoriteOn]}>
          <Image resizeMode="contain" source={favorited ? heartFillIcon : heartIcon} style={[styles.heart, favorited && styles.heartOn]} />
        </Pressable>
        <Pressable accessibilityRole="button" onPress={onDetail} style={styles.action}>
          <Text style={styles.actionLabel}>상세보기</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {backgroundColor: ppTokens.color.background, borderRadius: 18, boxShadow: `0 ${ppTokens.spacing.s4}px 28px ${ppTokens.color.textStrong}1F`, gap: 14, padding: 16},
  summary: {flexDirection: 'row'},
  image: {backgroundColor: ppTokens.palette.mainGray3, borderRadius: ppTokens.spacing.s8, height: 92, overflow: 'hidden', width: 72},
  content: {flex: 1, gap: ppTokens.spacing.s8, height: 92, marginHorizontal: 14},
  badges: {flexDirection: 'row', gap: ppTokens.spacing.s4},
  name: {color: ppTokens.color.textPrimary, fontFamily: ppTokens.fontWeight.extraBold, fontSize: 16, lineHeight: 16 * 1.151},
  period: {color: ppTokens.color.textSecondary, fontFamily: ppTokens.fontWeight.regular, fontSize: ppTokens.fontSize.body3, lineHeight: ppTokens.fontSize.body3 * 1.151, marginTop: 'auto'},
  close: {alignItems: 'center', height: ppTokens.spacing.s24, justifyContent: 'center', width: ppTokens.spacing.s24},
  closeIcon: {height: ppTokens.spacing.s12, tintColor: ppTokens.color.textSecondary, width: ppTokens.spacing.s12},
  footer: {flexDirection: 'row', gap: ppTokens.spacing.s8},
  // 테두리는 iOS처럼 크기에 더하지 않아요.
  favorite: {alignItems: 'center', borderRadius: ppTokens.radius.medium, boxShadow: `inset 0 0 0 1px ${ppTokens.color.divider}`, height: 43, justifyContent: 'center', width: 43},
  favoriteOn: {boxShadow: `inset 0 0 0 1px ${ppTokens.color.brand}`},
  heart: {height: ppTokens.spacing.s20, tintColor: ppTokens.color.textPrimary, width: ppTokens.spacing.s20},
  heartOn: {tintColor: ppTokens.color.brand},
  action: {alignItems: 'center', backgroundColor: ppTokens.color.brand, borderRadius: ppTokens.radius.medium, flex: 1, height: 43, justifyContent: 'center'},
  actionLabel: {color: ppTokens.color.background, fontFamily: ppTokens.fontWeight.bold, fontSize: ppTokens.fontSize.body1},
});

/** 닫기 아이콘 그림이에요. 색은 `tintColor`로 칠해요. */
const closeIcon = {
  uri: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAQAAAD/5HvMAAABhElEQVR42s3aMQ6DMAwF0N9OvQhXaq+Rrdy1GweBDpUoQgnEif/H6VIpSH4KEdjBQLBxW//dMQD4YBYLCnFfmLBgwYSXlFOI+8SMZf0lGSdtos54/hdt2kzoSGkXdcL9NzHsJjSklIk6lEFsUsrGHEq3jE3Kc9Zbtt/UbFKes9nU5YsYpOpIqbBKo4Tzzl/MJpk4fJKZwyU1cXikZg6H1MXxJ3VzfEkuHD+SG8eH5MrpJ7lz+kgUTjuJxmkjUTl2Ep1jI0k49SQZp44k5ZyT5Jxj0iWco3VYLqjuTlbpgtWxkWScOpKUc06Sc463d+o5UGOMR6z18S/AXZ5GYyyOlFT/rB5jcSSvjvIrVHO+ZMoG5aTzBENKqst3ZKT69EtCsmWDdJI9OaWS2nJlGqk9daeQ+ioJd1J/YeNK8qmz3Eh+ZZ8LybcK7Sb5F8VdJE6N3kziHRk0kbgnGGYS/0DFRNKc71STgn0EDvaZPFwjQbhWi3DNKOHadcI1NAGBWr7CNsWFGV+VCK/gYiXNOwAAAABJRU5ErkJggg==',
};

/** 찜 하트 아이콘 그림이에요. 색은 `tintColor`로 칠해요. */
const heartIcon = {
  uri: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFEAAABQCAQAAADL2lEYAAAC4ElEQVR42u2a0YGjIBCG/1wFdrB0EEvwOrCDWEKuAu3A7QA78DrIXQXxKohbgW4FuYdEBUQFBeHB38cw4XNmGGEUOHTo0KEdddIaHSBCAAIAaFGhRaVoSRD2ljVqVGhN30qEHA88R1eDEsnsTSWgaCSWd1BEZuACXKVw7PUAfXuIt0ylcLxlst17S3jDlXKWy3iKmKdZ/+Uj4woVvtEC+HjnF6saP1EDICgRcr+0qFDjCwBwRjAKcYFf+tlJOP81KBEJQC8vF8K4GBfOfw0ySc4FiFEIviRbAD8lcKySiXRokM1aEg5TC5IFvAshU5lM7cbGcylDBoxRoTTNS1cO8KoRs08GUmk+2htkmvkbv7Ow0S4lWT8nXR6cMIHSV4gGjVJqYLSmu3lj1SA/VlZSsgoQCHBXC3ba3wvB3iJ9sZpNsMfKLDSjrC9WwVIePhz48BXsZikfb+qryrIfb1P30OVh6Awxmg91tHEtm1G3Gvrn+g+upr30xyniX4FGivjPKWJ31DjLED+EQW5U91VSguiH6n7xShCJMMiN2jnE0Y+OyjdPI0Uk/iJ+eeHFrq58yxArsSI50XmurvjxdLmLTxf5M9pdNpKeIZjf6WTOEOn8Tmc4wzXOlky3iUiWt5Ru/JiqrIZha+7t2WXw483ZWl48lgw9hdxJkJ8qbYLbRMdwH8BSt+mU7gyofPYkTIcw3RFQa5GGDOTVKuCFAQz1G0id8cVHQHZbYQ+SnSFe9xeJVUg2Tsn6v0m2BUJxSW7MdjuQbGHLzLWCzEEaBjQPaQGQh9zae7QEaA5y6Gg/UcBae3I9pGVAE5A35p0YbDd610BSBtDq2ahYCUl1X6KZglSdLDdWEbQh1UKW7g0oJn7gIyBfPuYhHQGKkKWPgCIk9RFQfP9PfQQUNwXUR8DpU3fuD+D4G5Gc+7rMC8DxVz1P/wCnIL0ClH1MRE1tFk6GMUOEAGr8Nv8J5aFDhw7tov+sgdtKi1/PIwAAAABJRU5ErkJggg==',
};

/** 채운 찜 하트 아이콘 그림이에요. 색은 `tintColor`로 칠해요. */
const heartFillIcon = {
  uri: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFEAAABQCAQAAADL2lEYAAACIklEQVR42u2awXHCMBBFf0gDSgURFcQlcMyRDuISyClH3EEmFdipgKQC6AB3gFOBnVs4OQdDbIhsS9jSLjP6OjHDDk+rRdrVCvDy8vJyqBujbwvMICABAAVSFEg1LSWCP8sMGVIUY09lhlfsUP4bOVYIOycVIkausNwixmwcOIGFEq45dogPHjq1XCrhTi3D4d7rw6vH8sSyH28ETIFYG+/4Y/IQeVtDyxjCHFAa+K8Zm3M8aftPNT3LgMOGESQFoBGkIAKsILViMiYDrP44vQpJAUuUmPNd5JbFvj1DfOmbgwMJ7LFpTyOMdycrKjCt04zJWRxyAKwyqhatyePwONbqhRbI2eSxjaVuLnTAKNUWNQ1XRFwD4oMK8Z4VolRvOmAVjQpEyR+xYIVYXCniFyvEbxViygox5Y+44X5GA3eqM7poJpLkPmzJFz/ZIL63Zd1Ct0i0rAzT+sPkbC964+ZD1bGTM6gAZVcF+IM9Hol9+Nz/t6WtYFacL52MLp4kUUTmJglhQACZm5YmriHzS2qnGaf7MPqLvAGtDTeQi2EbqX3IaPhuH3EHtAsZjXduRtwB7UAm42cgEXfAcSG39nK5aCRAq+VH4qqJRgfpqG2ScAe8vHhw2ngSxk8LSvedMVNIktadCSRZb1G3NUza/NQpaMm7s32QLNrHXZA8+tsdkGwA2yBZAVaQyfBXYBj8xFLnIWUAIMMHs0aTl5eXl65+AekJMq2+PqRgAAAAAElFTkSuQmCC',
};
