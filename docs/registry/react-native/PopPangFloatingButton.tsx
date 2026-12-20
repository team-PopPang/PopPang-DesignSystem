import React from 'react';
import type {ReactNode} from 'react';
import {Pressable, StyleSheet, Text} from 'react-native';
import {ppTokens} from '@team-poppang/poppang-design-react-native';

export type PopPangFloatingButtonLayout = 'label' | 'icon';
export type PopPangFloatingButtonTone = 'light' | 'dark';

/**
 * Poppang Design FloatingButton(앱 세트). 값은 PopPang-DesignSystem `components/app/floating-button.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react-native-components`를 토큰 패키지와 함께 설치해요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-react-native`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * `label`은 그림과 글자를 함께, `icon`은 그림만 보여요. 그림만 보일 때도 글자는 화면 읽기 이름으로 쓰여요.
 */
export function PopPangFloatingButton({
  label,
  layout = 'label',
  tone = 'light',
  onPress,
  icon,
}: {
  label: string;
  layout?: PopPangFloatingButtonLayout;
  tone?: PopPangFloatingButtonTone;
  onPress: () => void;
  /** 넘겨받은 색과 크기로 그려요: `(color, size) => <Image style={{height: size, tintColor: color, width: size}} />` */
  icon: (color: string, size: number) => ReactNode;
}) {
  const color = tone === 'dark' ? ppTokens.color.background : ppTokens.color.textPrimary;
  return (
    <Pressable accessibilityLabel={label} accessibilityRole="button" onPress={onPress} style={[styles.button, layout === 'icon' ? styles.round : styles.pill, tone === 'dark' && styles.dark]}>
      {icon(color, layout === 'icon' ? ppTokens.spacing.s24 : 16)}
      {layout === 'label' && (
        <Text numberOfLines={1} style={[styles.label, {color}]}>
          {label}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {alignItems: 'center', alignSelf: 'flex-start', backgroundColor: ppTokens.color.background, borderRadius: 9999, flexDirection: 'row', justifyContent: 'center'},
  dark: {backgroundColor: ppTokens.palette.mainBlack},
  pill: {boxShadow: `0 2px 16px ${ppTokens.color.textStrong}26`, gap: 6, height: 38, paddingHorizontal: 18},
  round: {boxShadow: `0 2px ${ppTokens.spacing.s12}px ${ppTokens.color.textStrong}26`, height: 42, width: 42},
  label: {fontFamily: ppTokens.fontWeight.bold, fontSize: ppTokens.fontSize.body2},
});
