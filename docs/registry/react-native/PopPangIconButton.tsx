import React from 'react';
import type {ReactNode} from 'react';
import {Pressable, StyleSheet} from 'react-native';
import {ppTokens} from '@team-poppang/poppang-design-react-native';

/**
 * Poppang Design IconButton(앱 세트). 값은 PopPang-DesignSystem `components/app/icon-button.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react-native-components`를 토큰 패키지와 함께 설치해요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-react-native`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 누르는 영역은 그림보다 사방으로 10씩 넓어요. 화면 읽기 이름을 꼭 넘겨요.
 */
export function PopPangIconButton({
  label,
  onPress,
  size = ppTokens.spacing.s20,
  icon,
}: {
  /** 화면 읽기 이름이에요. */
  label: string;
  onPress: () => void;
  size?: number;
  /** 넘겨받은 색과 크기로 그려요: `(color, size) => <Image style={{height: size, tintColor: color, width: size}} />` */
  icon: (color: string, size: number) => ReactNode;
}) {
  return (
    <Pressable accessibilityLabel={label} accessibilityRole="button" onPress={onPress} style={({pressed}) => [styles.button, pressed && styles.pressed]}>
      {icon(ppTokens.color.textPrimary, size)}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {alignSelf: 'flex-start', borderRadius: 6, padding: ppTokens.spacing.s10},
  pressed: {opacity: 0.85, transform: [{scale: 0.95}]},
});
