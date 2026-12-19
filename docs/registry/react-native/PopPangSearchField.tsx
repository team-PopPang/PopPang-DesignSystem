import React from 'react';
import {StyleSheet, TextInput, View} from 'react-native';
import {ppTokens} from '@team-poppang/poppang-design-react-native';

/**
 * Poppang Design SearchField(앱 세트). 값은 PopPang-DesignSystem `components/app/search-field.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react-native-components`를 토큰 패키지와 함께 설치해요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-react-native`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 안내 글은 아무것도 쓰지 않았을 때만 보여요.
 */
export function PopPangSearchField({value, onChangeText, placeholder}: {value: string; onChangeText: (value: string) => void; placeholder: string}) {
  return (
    <View style={styles.field}>
      <TextInput
        accessibilityLabel={placeholder}
        cursorColor={ppTokens.color.textPrimary}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={ppTokens.color.textSecondary}
        returnKeyType="search"
        selectionColor={ppTokens.color.textPrimary}
        style={[styles.input, value === '' && styles.placeholder]}
        value={value}
      />
      <SearchIcon />
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    alignItems: 'center',
    backgroundColor: ppTokens.color.backgroundSecondary,
    borderRadius: ppTokens.radius.small,
    flexDirection: 'row',
    height: 45,
    paddingHorizontal: 16,
  },
  input: {color: ppTokens.color.textStrong, fontFamily: ppTokens.fontWeight.medium, fontSize: ppTokens.fontSize.caption1, flex: 1, height: 45, padding: 0},
  // TextInput은 안내 글의 굵기를 따로 받지 않아서, 비었을 때만 굵기를 바꿔요.
  placeholder: {fontFamily: ppTokens.fontWeight.regular},
});

/** 돋보기예요. 동그라미와 45도 돌린 손잡이예요. */
function SearchIcon() {
  const color = ppTokens.color.textSecondary;
  return (
    <View style={{height: 17, width: 17}}>
      <View style={{borderColor: color, borderRadius: 8, borderWidth: 1.5, height: 15.5, width: 15.5}} />
      <View style={{backgroundColor: color, height: 1.5, left: 12.3, position: 'absolute', top: 14, transform: [{rotate: '45deg'}], width: 5}} />
    </View>
  );
}
