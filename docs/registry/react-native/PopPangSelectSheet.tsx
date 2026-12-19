import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {ppTokens} from '@team-poppang/poppang-design-react-native';

export interface PopPangSelectOption<Value extends string> {
  value: Value;
  label: string;
}

/**
 * Poppang Design SelectSheet(앱 세트). 값은 PopPang-DesignSystem `components/app/select-sheet.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react-native-components`를 토큰 패키지와 함께 설치해요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-react-native`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 시트 안의 내용이에요. 시트를 올리고 내리는 일은 부르는 쪽이 해요. 고르면 `onSelect` 다음에 `onClose`를 불러요.
 */
export function PopPangSelectSheet<Value extends string>({
  title,
  options,
  selected,
  onSelect,
  onClose,
}: {
  title: string;
  options: PopPangSelectOption<Value>[];
  selected: Value;
  onSelect: (value: Value) => void;
  onClose: () => void;
}) {
  return (
    <View style={styles.sheet}>
      <View style={styles.head}>
        <Text accessibilityRole="header" style={styles.title}>
          {title}
        </Text>
        <Pressable accessibilityLabel="닫기" accessibilityRole="button" onPress={onClose}>
          <CloseIcon />
        </Pressable>
      </View>
      <View accessibilityRole="radiogroup" style={styles.options}>
        {options.map(option => {
          const on = option.value === selected;
          return (
            <Pressable
              key={option.value}
              accessibilityRole="radio"
              accessibilityState={{checked: on}}
              onPress={() => {
                onSelect(option.value);
                onClose();
              }}
              style={styles.option}>
              <View style={[styles.radio, on && styles.radioSelected]}>
                <View style={[styles.dot, on && styles.dotSelected]} />
              </View>
              <Text style={styles.label}>{option.label}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sheet: {backgroundColor: ppTokens.color.background, borderTopLeftRadius: 30, borderTopRightRadius: 30, padding: 28},
  head: {alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between'},
  title: {color: ppTokens.color.textPrimary, fontFamily: ppTokens.fontWeight.bold, fontSize: ppTokens.fontSize.title3},
  options: {gap: ppTokens.spacing.s10, marginTop: 28},
  option: {alignItems: 'center', flexDirection: 'row', gap: ppTokens.spacing.s15, height: 40},
  radio: {alignItems: 'center', borderColor: ppTokens.color.border, borderRadius: 15 / 2, borderWidth: 0.75, height: 15, justifyContent: 'center', width: 15},
  radioSelected: {backgroundColor: ppTokens.color.brand, borderColor: ppTokens.color.brand},
  dot: {backgroundColor: ppTokens.color.divider, borderRadius: 6.75 / 2, height: 6.75, width: 6.75},
  dotSelected: {backgroundColor: ppTokens.color.background},
  label: {color: ppTokens.color.textPrimary, fontFamily: ppTokens.fontWeight.regular, fontSize: ppTokens.fontSize.body1},
});

/** 엑스예요. 두 줄을 45도씩 반대로 돌려요. */
function CloseIcon() {
  const line = {backgroundColor: ppTokens.color.textStrong, height: 2, position: 'absolute', width: 16} as const;
  return (
    <View style={{alignItems: 'center', height: 17, justifyContent: 'center', width: 17}}>
      <View style={{...line, transform: [{rotate: '45deg'}]}} />
      <View style={{...line, transform: [{rotate: '-45deg'}]}} />
    </View>
  );
}
