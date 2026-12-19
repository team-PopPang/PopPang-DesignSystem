import React from 'react';
import {StyleSheet, TextInput, View} from 'react-native';
import {ppTokens} from '@team-poppang/poppang-design-react-native';

export type PopPangTextFieldStatus = 'none' | 'success' | 'error';

const BORDER = {none: ppTokens.color.border, success: ppTokens.color.success, error: ppTokens.color.error};

/**
 * Poppang Design TextField(앱 세트). 값은 PopPang-DesignSystem `components/app/text-field.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react-native-components`를 토큰 패키지와 함께 설치해요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-react-native`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * `status`는 부르는 쪽이 확인한 결과예요. 왜 안 되는지는 입력창 아래에 글로 함께 알려요.
 */
export function PopPangTextField({
  value,
  onChangeText,
  placeholder,
  status = 'none',
}: {
  value: string;
  onChangeText: (value: string) => void;
  placeholder: string;
  status?: PopPangTextFieldStatus;
}) {
  return (
    <View style={[styles.field, {borderColor: BORDER[status]}]}>
      <TextInput
        accessibilityLabel={placeholder}
        cursorColor={ppTokens.color.textPrimary}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={ppTokens.color.textTertiary}
        selectionColor={ppTokens.color.textPrimary}
        style={styles.input}
        value={value}
      />
      {status !== 'none' && <StatusIcon status={status} />}
    </View>
  );
}

const styles = StyleSheet.create({
  field: {alignItems: 'center', borderRadius: 8, borderWidth: 0.8, flexDirection: 'row', gap: 16, height: 48, paddingHorizontal: 16},
  input: {color: ppTokens.color.textPrimary, fontFamily: ppTokens.fontWeight.medium, fontSize: ppTokens.fontSize.body4, flex: 1, height: 48, padding: 0},
});

/** 색을 채운 원 위의 흰 체크(성공) · 엑스(오류)예요. */
function StatusIcon({status}: {status: 'success' | 'error'}) {
  const line = {backgroundColor: ppTokens.color.background, height: 1, position: 'absolute'} as const;
  return (
    <View
      accessibilityLabel={status === 'success' ? '쓸 수 있어요' : '쓸 수 없어요'}
      accessibilityRole="image"
      style={{alignItems: 'center', backgroundColor: BORDER[status], borderRadius: 7.5, height: 15, justifyContent: 'center', width: 15}}>
      {status === 'success' ? (
        <View style={{borderBottomWidth: 1, borderColor: ppTokens.color.background, borderRightWidth: 1, height: 6.5, transform: [{translateY: -0.8}, {rotate: '45deg'}], width: 3.6}} />
      ) : (
        <>
          <View style={{...line, transform: [{rotate: '45deg'}], width: 7}} />
          <View style={{...line, transform: [{rotate: '-45deg'}], width: 7}} />
        </>
      )}
    </View>
  );
}
