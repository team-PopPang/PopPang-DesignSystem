import React from 'react';
import {Pressable, StyleSheet, Text, type StyleProp, type ViewStyle} from 'react-native';
import {ppTokens} from '@team-poppang/poppang-design-react-native';

export type PopPangButtonVariant = 'primary' | 'outline' | 'text';
export type PopPangButtonSize = 'large' | 'medium' | 'small';

/**
 * Poppang Design Button(앱 세트). 값은 PopPang-DesignSystem `components/app/button.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react-native-components`를 토큰 패키지와 함께 설치해요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-react-native`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 글꼴은 `ppTokens.fontWeight.bold`(S-CoreDream 파일 이름)가 앱에 등록돼 있어야 해요.
 */
export function PopPangButton({
  title,
  onPress,
  variant = 'primary',
  size = 'large',
  disabled = false,
  fullWidth = false,
  style,
}: {
  title: string;
  onPress: () => void;
  variant?: PopPangButtonVariant;
  size?: PopPangButtonSize;
  disabled?: boolean;
  fullWidth?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{disabled}}
      disabled={disabled}
      onPress={onPress}
      style={({pressed}) => [
        styles.root,
        styles[variant],
        sizeStyles[size],
        fullWidth && styles.fullWidth,
        pressed && styles.pressed,
        disabled && styles.disabled,
        style,
      ]}>
      <Text style={[styles.label, variant === 'primary' ? styles.labelOnBrand : styles.labelBrand, labelSizes[size]]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  disabled: {opacity: 0.4},
  fullWidth: {alignSelf: 'stretch'},
  label: {fontFamily: ppTokens.fontWeight.bold},
  labelBrand: {color: ppTokens.color.brand},
  labelOnBrand: {color: ppTokens.color.textOnBrand},
  outline: {backgroundColor: ppTokens.color.background, borderColor: ppTokens.color.brand, borderWidth: 1},
  pressed: {opacity: 0.85, transform: [{scale: 0.95}]},
  primary: {backgroundColor: ppTokens.color.brand},
  root: {
    alignItems: 'center',
    borderRadius: ppTokens.radius.small,
    justifyContent: 'center',
    paddingHorizontal: ppTokens.spacing.s20,
  },
  text: {paddingHorizontal: 0},
});

const sizeStyles = StyleSheet.create({
  large: {minHeight: 56},
  medium: {minHeight: 44},
  small: {minHeight: 32},
});

const labelSizes = StyleSheet.create({
  large: {fontSize: ppTokens.fontSize.body2},
  medium: {fontSize: ppTokens.fontSize.body2},
  small: {fontSize: ppTokens.fontSize.body4},
});
