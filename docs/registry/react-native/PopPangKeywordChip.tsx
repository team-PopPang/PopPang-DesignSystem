import React from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import {ppTokens} from '@team-poppang/poppang-design-react-native';

/**
 * Poppang Design KeywordChip(앱 세트). 값은 PopPang-DesignSystem `components/app/keyword-chip.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react-native-components`를 토큰 패키지와 함께 설치해요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-react-native`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 글자와 지우기가 따로 눌려요. 여러 개는 부르는 쪽에서 줄을 바꿔 놓아요.
 */
export function PopPangKeywordChip({label, onPress, onRemove}: {label: string; onPress: () => void; onRemove: () => void}) {
  return (
    <View style={styles.chip}>
      <Pressable accessibilityRole="button" onPress={onPress} style={styles.keyword}>
        <Text numberOfLines={1} style={styles.label}>
          {label}
        </Text>
      </Pressable>
      <Pressable accessibilityLabel={`${label} 지우기`} accessibilityRole="button" onPress={onRemove} style={styles.remove}>
        <Image resizeMode="contain" source={removeIcon} style={styles.icon} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    alignSelf: 'flex-start',
    borderRadius: 20,
    // 테두리는 iOS처럼 크기에 더하지 않아요.
    boxShadow: `0 0 0 0.75px ${ppTokens.color.divider}, inset 0 0 0 0.75px ${ppTokens.color.divider}`,
    flexDirection: 'row',
  },
  keyword: {justifyContent: 'center', paddingLeft: 14, paddingRight: ppTokens.spacing.s20},
  label: {color: ppTokens.color.textPrimary, fontFamily: ppTokens.fontWeight.regular, fontSize: ppTokens.fontSize.caption3, lineHeight: ppTokens.fontSize.caption3 * 1.151},
  remove: {padding: ppTokens.spacing.s5},
  icon: {height: 25, tintColor: ppTokens.color.textPrimary, width: 25},
});

/** 지우기 아이콘 그림이에요. 색은 `tintColor`로 칠해요. */
const removeIcon = {
  uri: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAABQCAQAAAAkGDomAAAApUlEQVR42u3XwQ2CQBBG4T964WgJW8L23wwlYAd6VIPCxGD2Jb7vPISXEJYhkSRJkiRJ0ijnL69rueRamOuZSnMHa5kzpxXyltLc4XqW3HZvXZsaljg0bz9geN52BCLvcwgm730MKm8dhMt7jULmPSdC8x6JP8g7/cfKAX/E8JcEfszAD2r4pw6+LMDXLfjCil/58T9NSSvetjNXB0mSJEmSJFXcAWHEfqY4XmqBAAAAAElFTkSuQmCC',
};
