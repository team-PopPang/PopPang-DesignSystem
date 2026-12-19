import React, {useEffect, useRef} from 'react';
import {Animated, Easing, Pressable, StyleSheet} from 'react-native';
import {ppTokens} from '@team-poppang/poppang-design-react-native';

/**
 * Poppang Design Switch(앱 세트). 값은 PopPang-DesignSystem `components/app/switch.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react-native-components`를 토큰 패키지와 함께 설치해요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-react-native`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 켠 상태는 부르는 쪽이 가져요. 보이는 이름은 따로 두고, 화면 읽기 이름을 꼭 넘겨요.
 */
export function PopPangSwitch({
  label,
  checked,
  onChange,
  disabled = false,
}: {
  /** 화면 읽기 이름이에요. */
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
}) {
  const position = useRef(new Animated.Value(checked ? 1 : 0)).current;
  useEffect(() => {
    Animated.timing(position, {duration: 200, easing: Easing.inOut(Easing.ease), toValue: checked ? 1 : 0, useNativeDriver: false}).start();
  }, [checked, position]);
  const range = (outputRange: number[] | string[]) => position.interpolate({inputRange: [0, 1], outputRange});
  return (
    <Pressable
      accessibilityLabel={label}
      accessibilityRole="switch"
      accessibilityState={{checked, disabled}}
      disabled={disabled}
      onPress={() => onChange(!checked)}
      style={disabled && styles.disabled}>
      <Animated.View style={[styles.track, {backgroundColor: range([ppTokens.color.divider, ppTokens.color.brand])}]}>
        <Animated.View style={[styles.thumb, {transform: [{translateX: range([0, 51 - 31])}]}]} />
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  disabled: {opacity: 0.5},
  track: {borderRadius: 31, height: 31, padding: 2, width: 51},
  thumb: {
    backgroundColor: ppTokens.color.background,
    borderRadius: 27,
    boxShadow: [{blurRadius: ppTokens.spacing.s8, color: `${ppTokens.color.textStrong}26`, offsetX: 0, offsetY: 3}],
    height: 27,
    width: 27,
  },
});
