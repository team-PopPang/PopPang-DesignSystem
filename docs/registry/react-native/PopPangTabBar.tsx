import React from 'react';
import type {ReactNode} from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {ppTokens} from '@team-poppang/poppang-design-react-native';

export interface PopPangTabItem {
  key: string;
  title: string;
  /** 24 크기 그림이에요. 탭이 정한 색을 받아 그려요. */
  icon: (color: string) => ReactNode;
}

/**
 * Poppang Design TabBar(앱 세트). 값은 PopPang-DesignSystem `components/app/tab-bar.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react-native-components`를 토큰 패키지와 함께 설치해요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-react-native`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 고른 탭은 부르는 쪽이 가져요. 하단 안전 영역은 높이에 들어 있지 않아요.
 */
export function PopPangTabBar({items, selected, onSelect}: {items: PopPangTabItem[]; selected: string; onSelect: (key: string) => void}) {
  return (
    <View accessibilityRole="tablist" style={styles.bar}>
      <View pointerEvents="none" style={styles.shadow} />
      {items.map(item => {
        const on = item.key === selected;
        return (
          <Pressable key={item.key} accessibilityRole="tab" accessibilityState={{selected: on}} onPress={() => onSelect(item.key)} style={styles.tab}>
            <View style={styles.icon}>{item.icon(on ? ppTokens.color.tabSelected : ppTokens.color.textTertiary)}</View>
            <Text numberOfLines={1} style={[styles.label, on && styles.labelSelected]}>
              {item.title}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {backgroundColor: ppTokens.color.background, flexDirection: 'row', height: 49},
  // 탭바 위로 8만큼 옅게 번지는 그림자예요.
  shadow: {
    experimental_backgroundImage: `linear-gradient(to bottom, transparent, ${ppTokens.color.textStrong})`,
    height: ppTokens.spacing.s8,
    left: 0,
    opacity: 0.07,
    position: 'absolute',
    right: 0,
    top: -ppTokens.spacing.s8,
  },
  tab: {alignItems: 'center', flex: 1},
  // 스펙은 그림과 글자의 세로 중심을 정해요. 중심에서 높이의 절반을 빼요.
  icon: {height: 24, position: 'absolute', top: 18.84 - 24 / 2, transform: [{translateX: -0.5}], width: 24},
  label: {
    color: ppTokens.color.textSecondary,
    fontFamily: ppTokens.fontWeight.light,
    fontSize: ppTokens.fontSize.caption2,
    lineHeight: ppTokens.fontSize.caption2,
    position: 'absolute',
    top: 41.84 - ppTokens.fontSize.caption2 / 2,
  },
  labelSelected: {color: ppTokens.color.tabSelected, fontFamily: ppTokens.fontWeight.bold},
});
