import React, {useEffect, useRef} from 'react';
import {Animated, Easing, StyleSheet, View} from 'react-native';
import {ppTokens} from '@team-poppang/poppang-design-react-native';

/**
 * Poppang Design ProgressBar(앱 세트). 값은 PopPang-DesignSystem `components/app/progress-bar.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react-native-components`를 토큰 패키지와 함께 설치해요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-react-native`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 놓인 자리의 폭을 채워요. 몇 번째인지는 글로도 함께 보여 줘요.
 */
export function PopPangProgressBar({
  label,
  value,
  total,
}: {
  /** 화면 읽기 이름이에요. */
  label: string;
  value: number;
  total: number;
}) {
  const ratio = Math.min(Math.max(value / total, 0), 1);
  const progress = useRef(new Animated.Value(ratio)).current;
  useEffect(() => {
    Animated.timing(progress, {duration: 300, easing: Easing.inOut(Easing.ease), toValue: ratio, useNativeDriver: false}).start();
  }, [progress, ratio]);
  return (
    <View accessible accessibilityLabel={label} accessibilityRole="progressbar" accessibilityValue={{max: total, min: 0, now: value}} style={styles.track}>
      <Animated.View style={[styles.bar, {width: progress.interpolate({inputRange: [0, 1], outputRange: ['0%', '100%']})}]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {backgroundColor: ppTokens.color.divider, borderRadius: ppTokens.spacing.s4, height: ppTokens.spacing.s4, overflow: 'hidden', width: '100%'},
  bar: {backgroundColor: ppTokens.color.brand, borderRadius: ppTokens.spacing.s4, height: '100%'},
});
