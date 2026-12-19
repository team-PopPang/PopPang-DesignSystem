import React, {useEffect, useRef} from 'react';
import {Animated, Pressable, StyleSheet, Text, View} from 'react-native';
import {ppTokens} from '@team-poppang/poppang-design-react-native';

/**
 * Poppang Design SegmentedControl(앱 세트). 값은 PopPang-DesignSystem `components/app/segmented-control.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react-native-components`를 토큰 패키지와 함께 설치해요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-react-native`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 고른 자리는 부르는 쪽이 가져요. 아래 내용은 `selected`를 보고 바꿔요.
 */
export function PopPangSegmentedControl({segments, selected, onSelect}: {segments: string[]; selected: number; onSelect: (index: number) => void}) {
  const position = useRef(new Animated.Value(selected)).current;
  useEffect(() => {
    // 밑줄의 왼쪽 자리(%)를 움직여서 네이티브 드라이버는 쓸 수 없어요.
    Animated.timing(position, {duration: 250, toValue: selected, useNativeDriver: false}).start();
  }, [position, selected]);
  return (
    <View>
      <View accessibilityRole="tablist" style={styles.row}>
        {segments.map((segment, index) => (
          <Pressable key={segment} accessibilityRole="tab" accessibilityState={{selected: index === selected}} onPress={() => onSelect(index)} style={styles.segment}>
            <Text style={[styles.label, index === selected && styles.labelSelected]}>{segment}</Text>
          </Pressable>
        ))}
      </View>
      <View style={styles.track}>
        <View style={styles.line} />
        <Animated.View
          style={[
            styles.indicator,
            {
              left: position.interpolate({inputRange: [0, segments.length], outputRange: ['0%', '100%']}),
              width: `${100 / segments.length}%`,
            },
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {flexDirection: 'row'},
  segment: {alignItems: 'center', flex: 1, paddingVertical: ppTokens.spacing.s10},
  label: {color: ppTokens.palette.mainGray3, fontFamily: ppTokens.fontWeight.medium, fontSize: ppTokens.fontSize.body4, lineHeight: ppTokens.fontSize.body4 * 1.551, letterSpacing: ppTokens.fontSize.body4 * ppTokens.letterSpacingRatio},
  labelSelected: {color: ppTokens.color.brand},
  track: {height: ppTokens.spacing.s4, justifyContent: 'center'},
  line: {backgroundColor: ppTokens.color.divider, height: 2},
  indicator: {backgroundColor: ppTokens.color.brand, borderRadius: ppTokens.spacing.s4, height: ppTokens.spacing.s4, position: 'absolute'},
});
