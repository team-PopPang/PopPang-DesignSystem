import React, {useEffect, useRef, useState} from 'react';
import type {ReactNode} from 'react';
import {AccessibilityInfo, Animated, Easing, StyleSheet, View} from 'react-native';
import {ppTokens} from '@team-poppang/poppang-design-react-native';

/**
 * Poppang Design Skeleton(앱 세트). 값은 PopPang-DesignSystem `components/app/skeleton.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react-native-components`를 토큰 패키지와 함께 설치해요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-react-native`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 실제 화면 배치를 따라 블록을 놓고, 묶음을 `PopPangSkeletonGroup`으로 감싸요. `width`가 없으면 남은 폭을 모두 써요.
 */
export function PopPangSkeletonBlock({width = '100%', height, radius = ppTokens.radius.small}: {width?: number | '100%'; height: number; radius?: number}) {
  return <View style={{backgroundColor: ppTokens.color.divider, borderRadius: radius, height, maxWidth: '100%', width}} />;
}

/** 묶음 위로 빛을 지나가게 해요. 흰 배경에서 써요. 기기에서 "동작 줄이기"를 켜면 빛이 멈춰요. */
export function PopPangSkeletonGroup({children}: {children: ReactNode}) {
  const progress = useRef(new Animated.Value(0)).current;
  const [width, setWidth] = useState(0);
  useEffect(() => {
    let stopped = false;
    const light = Animated.loop(Animated.timing(progress, {duration: 1300, easing: Easing.linear, toValue: 1, useNativeDriver: true}));
    AccessibilityInfo.isReduceMotionEnabled().then(reduced => {
      if (!reduced && !stopped) light.start();
    });
    return () => {
      stopped = true;
      light.stop();
    };
  }, [progress]);
  return (
    <View accessibilityState={{busy: true}} onLayout={event => setWidth(event.nativeEvent.layout.width)} style={styles.group}>
      {children}
      <Animated.View
        pointerEvents="none"
        style={[styles.light, {transform: [{translateX: progress.interpolate({inputRange: [0, 1], outputRange: [-0.6 * width, width]})}]}]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  group: {overflow: 'hidden'},
  light: {
    bottom: 0,
    experimental_backgroundImage: `linear-gradient(to right, transparent, ${ppTokens.color.background}, transparent)`,
    left: 0,
    opacity: 0.7,
    position: 'absolute',
    top: 0,
    width: '60%',
  },
});
