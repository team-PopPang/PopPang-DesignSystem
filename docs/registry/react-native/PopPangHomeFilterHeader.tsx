import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {ppTokens} from '@team-poppang/poppang-design-react-native';
import {PopPangRegionButton} from './PopPangRegionButton';
import {PopPangSortButton} from './PopPangSortButton';

/**
 * Poppang Design HomeFilterHeader(앱 세트). 값은 PopPang-DesignSystem `components/app/home-filter-header.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react-native-components`를 토큰 패키지와 함께 설치해요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-react-native`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 필터 결과의 머리예요. 지역이 없으면 "전체"를 보이고, 구가 "전체"면 보이지 않아요. 직접 코딩할 때는 RegionButton · SortButton 파일도 함께 복사해요.
 */
export function PopPangHomeFilterHeader({
  region = '전체',
  district = '전체',
  sort,
  onRegion,
  onSort,
}: {
  region?: string;
  district?: string;
  sort: string;
  onRegion: () => void;
  onSort: () => void;
}) {
  return (
    <View style={styles.row}>
      <Text style={styles.region}>{region}</Text>
      {district !== '전체' && <Text style={styles.region}>{district}</Text>}
      <View style={styles.space} />
      <PopPangRegionButton onPress={onRegion} />
      <PopPangSortButton label={sort} onPress={onSort} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {alignItems: 'center', flexDirection: 'row', gap: ppTokens.spacing.s8},
  region: {color: ppTokens.palette.mainBlack, fontFamily: ppTokens.fontWeight.medium, fontSize: ppTokens.fontSize.title3, lineHeight: ppTokens.fontSize.title3 * 1.551, letterSpacing: ppTokens.fontSize.title3 * ppTokens.letterSpacingRatio},
  space: {flex: 1},
});
