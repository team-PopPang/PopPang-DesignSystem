import React from 'react';
import type {ReactNode} from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import {ppTokens} from '@team-poppang/poppang-design-react-native';

/**
 * Poppang Design EmptyState(앱 세트). 값은 PopPang-DesignSystem `components/app/empty-state.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react-native-components`를 토큰 패키지와 함께 설치해요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-react-native`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 할 수 있는 일이 있을 때만 버튼을 둬요. 그림을 넘기지 않으면 안내 그림이 나와요.
 */
export function PopPangEmptyState({
  title,
  actionLabel,
  onAction,
  icon,
}: {
  title: string;
  actionLabel?: string;
  onAction?: () => void;
  /** 안내 그림 대신 보일 그림이에요. */
  icon?: ReactNode;
}) {
  return (
    <View style={styles.empty}>
      {icon ?? <Image resizeMode="contain" source={noticeIcon} style={styles.icon} />}
      <Text style={styles.title}>{title}</Text>
      {actionLabel !== undefined && onAction && (
        <Pressable accessibilityRole="button" onPress={onAction} style={({pressed}) => [styles.action, pressed && styles.pressed]}>
          <Text style={styles.actionLabel}>{actionLabel}</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  empty: {alignItems: 'center'},
  icon: {height: 50, tintColor: ppTokens.color.textTertiary, width: 50},
  title: {color: ppTokens.color.textPrimary, fontFamily: ppTokens.fontWeight.medium, fontSize: ppTokens.fontSize.body2, letterSpacing: ppTokens.fontSize.body2 * ppTokens.letterSpacingRatio, lineHeight: ppTokens.fontSize.body2 * 1.551, marginTop: ppTokens.spacing.s10, textAlign: 'center'},
  action: {backgroundColor: ppTokens.color.brand, borderRadius: 40, height: 40, justifyContent: 'center', marginTop: 16, paddingHorizontal: ppTokens.spacing.s20},
  pressed: {opacity: 0.85, transform: [{scale: 0.95}]},
  actionLabel: {color: ppTokens.color.background, fontFamily: ppTokens.fontWeight.medium, fontSize: ppTokens.fontSize.body2},
});

/** 안내 아이콘 그림이에요. 색은 `tintColor`로 칠해요. */
const noticeIcon = {
  uri: 'data:image/png;base64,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',
};
