import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {ppTokens} from '@team-poppang/poppang-design-react-native';

export type PopPangDialogTone = 'default' | 'danger';

/**
 * Poppang Design Dialog(앱 세트). 값은 PopPang-DesignSystem `components/app/dialog.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react-native-components`를 토큰 패키지와 함께 설치해요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-react-native`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 놓인 자리를 꽉 채워 뒤를 어둡게 해요. 창을 띄우고 닫는 일은 부르는 쪽이 해요. 취소하는 동작을 넘기면 버튼이 둘이에요.
 */
export function PopPangDialog({
  title,
  description,
  confirmLabel = '확인',
  onConfirm,
  cancelLabel = '취소',
  onCancel,
  tone = 'default',
}: {
  title: string;
  description?: string;
  confirmLabel?: string;
  onConfirm: () => void;
  cancelLabel?: string;
  /** 넘기면 취소 버튼이 왼쪽에 생겨요. */
  onCancel?: () => void;
  /** `danger`는 탈퇴 · 삭제처럼 되돌릴 수 없는 일에 써요. */
  tone?: PopPangDialogTone;
}) {
  return (
    <View accessibilityViewIsModal style={styles.overlay}>
      <View style={styles.panel}>
        <Text accessibilityRole="header" style={styles.title}>
          {title}
        </Text>
        {description !== undefined && <Text style={styles.description}>{description}</Text>}
        <View style={styles.actions}>
          {onCancel && (
            <Pressable accessibilityRole="button" onPress={onCancel} style={[styles.button, styles.cancel]}>
              <Text numberOfLines={1} style={[styles.label, styles.cancelLabel]}>
                {cancelLabel}
              </Text>
            </Pressable>
          )}
          <Pressable accessibilityRole="button" onPress={onConfirm} style={[styles.button, tone === 'danger' && styles.danger]}>
            <Text numberOfLines={1} style={styles.label}>
              {confirmLabel}
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {alignItems: 'center', backgroundColor: `${ppTokens.color.textStrong}66`, bottom: 0, justifyContent: 'center', left: 0, paddingHorizontal: 30, position: 'absolute', right: 0, top: 0},
  panel: {
    backgroundColor: ppTokens.color.background,
    borderRadius: ppTokens.radius.large,
    maxWidth: 330,
    paddingBottom: ppTokens.spacing.s20,
    paddingHorizontal: ppTokens.spacing.s20,
    paddingTop: 30,
    width: '100%',
  },
  title: {color: ppTokens.color.textPrimary, fontFamily: ppTokens.fontWeight.bold, fontSize: ppTokens.fontSize.title3, letterSpacing: ppTokens.fontSize.title3 * ppTokens.letterSpacingRatio, lineHeight: ppTokens.fontSize.title3 * 1.551, textAlign: 'center'},
  description: {color: ppTokens.color.textPrimary, fontFamily: ppTokens.fontWeight.regular, fontSize: ppTokens.fontSize.body2, letterSpacing: ppTokens.fontSize.body2 * ppTokens.letterSpacingRatio, lineHeight: ppTokens.fontSize.body2 * 1.551, marginTop: ppTokens.spacing.s20, paddingHorizontal: ppTokens.spacing.s10, textAlign: 'center'},
  actions: {flexDirection: 'row', gap: ppTokens.spacing.s8, marginTop: ppTokens.spacing.s20},
  button: {alignItems: 'center', backgroundColor: ppTokens.palette.mainBlack, borderRadius: ppTokens.radius.medium, flex: 1, height: 55, justifyContent: 'center'},
  danger: {backgroundColor: ppTokens.color.error},
  cancel: {backgroundColor: ppTokens.palette.mainWhite},
  label: {color: ppTokens.palette.mainWhite, fontFamily: ppTokens.fontWeight.medium, fontSize: ppTokens.fontSize.body1},
  cancelLabel: {color: ppTokens.color.textPrimary},
});
