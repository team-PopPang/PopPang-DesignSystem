import React, {useEffect, useRef} from 'react';
import {Animated, Easing, StyleSheet, View} from 'react-native';
import {ppTokens} from '@team-poppang/poppang-design-react-native';

/**
 * Poppang Design PageIndicator(앱 세트). 값은 PopPang-DesignSystem `components/app/page-indicator.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react-native-components`를 토큰 패키지와 함께 설치해요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-react-native`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 보여 주기만 해요. 넘기는 동작은 화면 쪽에 둬요. `current`는 0부터 세요.
 */
export function PopPangPageIndicator({count, current}: {count: number; current: number}) {
  return (
    <View accessible accessibilityLabel={`${count}쪽 중 ${current + 1}쪽`} style={styles.row}>
      {Array.from({length: count}, (_, index) => (
        <Dot key={index} on={index === current} />
      ))}
    </View>
  );
}

function Dot({on}: {on: boolean}) {
  const progress = useRef(new Animated.Value(on ? 1 : 0)).current;
  useEffect(() => {
    Animated.timing(progress, {duration: 500, easing: Easing.inOut(Easing.ease), toValue: on ? 1 : 0, useNativeDriver: false}).start();
  }, [on, progress]);
  const range = (outputRange: number[] | string[]) => progress.interpolate({inputRange: [0, 1], outputRange});
  return <Animated.View style={[styles.dot, {backgroundColor: range([ppTokens.color.border, ppTokens.color.textPrimary]), width: range([ppTokens.spacing.s8, 17])}]} />;
}

const styles = StyleSheet.create({
  row: {flexDirection: 'row', gap: ppTokens.spacing.s10, justifyContent: 'center'},
  dot: {borderRadius: ppTokens.spacing.s8, height: ppTokens.spacing.s8},
});
