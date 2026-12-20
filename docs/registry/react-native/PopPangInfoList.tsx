import React from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import {ppTokens} from '@team-poppang/poppang-design-react-native';

export interface PopPangInfoListItem {
  label: string;
  value: string;
  /** 넘기면 값 뒤에 복사 버튼이 보여요. */
  onCopy?: () => void;
}

/**
 * Poppang Design InfoList(앱 세트). 값은 PopPang-DesignSystem `components/app/info-list.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react-native-components`를 토큰 패키지와 함께 설치해요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-react-native`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 복사하는 동작을 넘긴 줄에만 복사 버튼이 보여요. 이름은 글자 수를 맞춰야 값이 나란히 놓여요.
 */
export function PopPangInfoList({items}: {items: PopPangInfoListItem[]}) {
  return (
    <View style={styles.list}>
      {items.map(item => (
        <View key={item.label} style={styles.row}>
          <Text style={styles.label}>{item.label}</Text>
          <Text style={styles.value}>{item.value}</Text>
          {item.onCopy && (
            <Pressable accessibilityLabel={`${item.label} 복사`} accessibilityRole="button" onPress={item.onCopy} style={styles.copy}>
              <Image source={copyIcon} style={styles.copyIcon} />
            </Pressable>
          )}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: {gap: ppTokens.spacing.s8},
  row: {alignItems: 'flex-start', flexDirection: 'row'},
  label: {color: ppTokens.color.textSecondary, fontFamily: ppTokens.fontWeight.regular, fontSize: ppTokens.fontSize.body1, lineHeight: ppTokens.fontSize.body1 * ppTokens.lineHeightRatio},
  value: {color: ppTokens.color.textPrimary, fontFamily: ppTokens.fontWeight.regular, fontSize: ppTokens.fontSize.body1, lineHeight: ppTokens.fontSize.body1 * ppTokens.lineHeightRatio, flexShrink: 1, marginLeft: ppTokens.spacing.s20},
  copy: {marginLeft: ppTokens.spacing.s5},
  copyIcon: {height: ppTokens.spacing.s20, tintColor: ppTokens.color.textTertiary, width: ppTokens.spacing.s20},
});

/** 복사 아이콘 그림이에요. 색은 `tintColor`로 칠해요. */
const copyIcon = {
  uri: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAQAAAD/5HvMAAABwklEQVR42u2ZzysEYRjHP6stCSkKRZGDHISbcHIwR3H0B6wtFxJp5MpBDlw5uLo5K+WEk/y6SNE6bJHQyK+TdfDSrsbY2fdZbTzfOTzTOzPP+3nf93lnnvcdUKlU+VUkp6eq6aaVMquabzhgh0eJJgzjkRI5kvTbA00Lwbwfrzh2OC28iAKlSFCaXkE0JNAgxQCcsMitVdMacKkEGuhiM3c3a6ZdvQITasL4mkgvLArppMbYpADQh49aG6C8S4EUSIEUSIG+KOr7RR+ggyrf+9uNXeUp0O8Dx2ywLZF+uTyL5TrLgVnlkLlvIaiH4swJpscxUsRtYqiaeeGQiNFjE0NdlJv0a4QLK5BKZnGACE64SMoEajN2iS3LnjlnxmTL7TZDVmGsJzBY3hef+mJUIAVSIAVSIAX6f0C+uUU079WW0ORb3siYOTv6XaBOzgKv37NTWDE0yXXhAL3gsvLzQlFWd+zhv5O/zzqn2axcZXVIn76HFEiBFEiB/i7QlbF1Ap7rjb3EYgftwFgXrHfQxj+/ZRYqJSH8i/eZZruOdngVBZqyH3tHrJc8RsNPmojvwHV/u5OfrR44YjczOVWpVIWhN5azVAxJhmrTAAAAAElFTkSuQmCC',
};
