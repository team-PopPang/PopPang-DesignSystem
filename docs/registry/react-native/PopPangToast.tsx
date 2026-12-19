import React, {useEffect, useRef} from 'react';
import {AccessibilityInfo, Animated, Easing, StyleSheet, Text} from 'react-native';
import {ppTokens} from '@team-poppang/poppang-design-react-native';

/**
 * Poppang Design Toast(앱 세트). 값은 PopPang-DesignSystem `components/app/toast.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react-native-components`를 토큰 패키지와 함께 설치해요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-react-native`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 보이기 시작하고 1.5초가 지나면 숨기라고 알려요. 화면 위쪽에 겹쳐 놓아요.
 */
export function PopPangToast({
  message,
  visible,
  onHide,
}: {
  message: string;
  visible: boolean;
  /** 1.5초가 지나면 불러요. 넘기지 않으면 저절로 사라지지 않아요. */
  onHide?: () => void;
}) {
  const progress = useRef(new Animated.Value(visible ? 1 : 0)).current;
  const hide = useRef(onHide);
  useEffect(() => {
    hide.current = onHide;
  });
  useEffect(() => {
    Animated.timing(progress, {duration: 350, easing: Easing.inOut(Easing.ease), toValue: visible ? 1 : 0, useNativeDriver: true}).start();
    if (!visible) return;
    AccessibilityInfo.announceForAccessibility(message);
    const timer = setTimeout(() => hide.current?.(), 1500);
    return () => clearTimeout(timer);
  }, [message, progress, visible]);
  return (
    <Animated.View
      accessibilityElementsHidden={!visible}
      importantForAccessibility={visible ? 'auto' : 'no-hide-descendants'}
      pointerEvents="none"
      style={[styles.toast, {opacity: progress, transform: [{translateY: progress.interpolate({inputRange: [0, 1], outputRange: [-30 - 16, 0]})}]}]}>
      <Text numberOfLines={1} style={styles.label}>
        {message}
      </Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  toast: {
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: ppTokens.palette.mainWhite,
    borderRadius: ppTokens.radius.medium,
    height: 30,
    justifyContent: 'center',
    marginTop: 16,
    maxWidth: '100%',
    minWidth: 200,
    paddingHorizontal: ppTokens.spacing.s15,
  },
  label: {color: ppTokens.color.textPrimary, fontFamily: ppTokens.fontWeight.regular, fontSize: ppTokens.fontSize.body3},
});
