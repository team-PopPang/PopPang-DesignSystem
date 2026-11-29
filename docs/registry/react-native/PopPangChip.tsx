import React from 'react';
import {Pressable, StyleSheet, Text} from 'react-native';
import {ppTokens} from '@team-poppang/poppang-design-react-native';

/**
 * Poppang Design Chip(앱 세트). 값은 PopPang-DesignSystem `components/app/chip.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react-native-components`를 토큰 패키지와 함께 설치해요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-react-native`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 선택 상태는 부르는 쪽이 가져요. 비활성 상태는 없어요.
 */
export function PopPangChip({label, selected, onPress}: {label: string; selected: boolean; onPress: () => void}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{selected}}
      onPress={onPress}
      style={({pressed}) => [styles.chip, selected && styles.chipSelected, pressed && styles.pressed]}>
      <Text style={[styles.label, selected && styles.labelSelected]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    alignItems: 'center',
    backgroundColor: ppTokens.color.background,
    borderColor: ppTokens.color.divider,
    borderRadius: 9999,
    borderWidth: 1,
    justifyContent: 'center',
    minHeight: 39,
    paddingHorizontal: ppTokens.spacing.s15,
  },
  chipSelected: {backgroundColor: ppTokens.color.brandSubtle, borderColor: ppTokens.color.brand},
  label: {color: ppTokens.color.textPrimary, fontFamily: ppTokens.fontWeight.light, fontSize: ppTokens.fontSize.body2},
  labelSelected: {color: ppTokens.color.brand, fontFamily: ppTokens.fontWeight.extraBold},
  pressed: {opacity: 0.85, transform: [{scale: 0.95}]},
});
