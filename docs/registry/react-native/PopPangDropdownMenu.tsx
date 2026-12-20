import React, {useState} from 'react';
import {Image, Pressable, ScrollView, StyleSheet, Text, View} from 'react-native';
import {ppTokens} from '@team-poppang/poppang-design-react-native';

export interface PopPangDropdownMenuOption<Value extends string> {
  value: Value;
  label: string;
}

/**
 * Poppang Design DropdownMenu(앱 세트). 값은 PopPang-DesignSystem `components/app/dropdown-menu.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react-native-components`를 토큰 패키지와 함께 설치해요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-react-native`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 고르는 중인 값은 메뉴가 가지고 있다가 적용을 누르면 알려 줘요. 메뉴를 띄우고 닫는 일은 부르는 쪽이 해요.
 */
export function PopPangDropdownMenu<Value extends string>({
  label,
  options,
  selected,
  onApply,
}: {
  /** 화면 읽기 이름이에요. */
  label: string;
  options: PopPangDropdownMenuOption<Value>[];
  /** 지금 적용된 값이에요. 메뉴를 띄울 때 고른 채로 시작해요. */
  selected: Value[];
  onApply: (values: Value[]) => void;
}) {
  const [draft, setDraft] = useState<Value[]>(selected);
  const toggle = (value: Value) => setDraft(draft.includes(value) ? draft.filter(v => v !== value) : [...draft, value]);
  return (
    <View accessibilityLabel={label} style={styles.menu}>
      <ScrollView bounces={false} style={styles.list}>
        {options.map(option => {
          const on = draft.includes(option.value);
          return (
            <Pressable key={option.value} accessibilityRole="checkbox" accessibilityState={{checked: on}} onPress={() => toggle(option.value)} style={styles.option}>
              <Text numberOfLines={1} style={[styles.optionLabel, on && styles.optionLabelOn]}>
                {option.label}
              </Text>
              {on && <Image source={checkIcon} style={styles.check} />}
            </Pressable>
          );
        })}
      </ScrollView>
      <View style={styles.footer}>
        <Pressable accessibilityRole="button" onPress={() => setDraft([])} style={[styles.button, styles.reset]}>
          <Text style={styles.resetLabel}>초기화</Text>
        </Pressable>
        <Pressable accessibilityRole="button" onPress={() => onApply(draft)} style={[styles.button, styles.apply]}>
          <Text style={styles.applyLabel}>{draft.length}개 적용</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  menu: {
    backgroundColor: ppTokens.color.background,
    borderRadius: 14,
    // 테두리는 iOS처럼 크기에 더하지 않아요.
    boxShadow: `inset 0 0 0 1px ${ppTokens.color.divider}, 0 ${ppTokens.spacing.s4}px ${ppTokens.spacing.s24}px ${ppTokens.color.textStrong}1F`,
    padding: ppTokens.spacing.s8,
    width: 220,
  },
  list: {flexGrow: 0, maxHeight: 252},
  option: {alignItems: 'center', flexDirection: 'row', height: 42, justifyContent: 'space-between', paddingHorizontal: ppTokens.spacing.s12},
  optionLabel: {color: ppTokens.color.textPrimary, fontFamily: ppTokens.fontWeight.regular, fontSize: ppTokens.fontSize.body1},
  optionLabelOn: {color: ppTokens.color.brand, fontFamily: ppTokens.fontWeight.medium},
  check: {height: ppTokens.spacing.s12, tintColor: ppTokens.color.brand, width: ppTokens.spacing.s12},
  footer: {flexDirection: 'row', gap: 6, marginTop: 6},
  button: {alignItems: 'center', borderRadius: ppTokens.radius.medium, height: 40, justifyContent: 'center'},
  reset: {backgroundColor: ppTokens.palette.mainWhite, width: 70},
  resetLabel: {color: ppTokens.color.textPrimary, fontFamily: ppTokens.fontWeight.medium, fontSize: ppTokens.fontSize.body2},
  apply: {backgroundColor: ppTokens.color.brand, flex: 1},
  applyLabel: {color: ppTokens.color.background, fontFamily: ppTokens.fontWeight.bold, fontSize: ppTokens.fontSize.body2},
});

/** 체크 아이콘 그림이에요. 색은 `tintColor`로 칠해요. */
const checkIcon = {
  uri: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAQAAAD/5HvMAAACs0lEQVR42u2aS0hUYRiGn7Gx7KJGFxwoCITuFEoU4qICu2xcRURRVBBY0MJFUAs3MZsgIimKIJTAggqKNhEhCRFFQRCzKLptKgzULK3UTNPTIhdO86bOOJ3Xhd+/G5jvPOf/zjn/9z/nwGSMHFPMx4+xjiI+MTARJqOABn4RENDKXj9OlPsEw8YeN9CxJJyANnKdOEv58RdQQBlAjgUnh3ryUn6d5Zuf6pTZCRigyIVTTJcAuuzCidAocNp983NI4ATsduEsoEPg3PZdzncETicLXTj7ZbkO+BbSzwKniYgL6KbA6aLYhbNTluuwC2cerQLnkWnpAq4KnB4Wu3AqZbmOuHAKaRY4T3zt8yWB08tKF04FgwKoxtfIvxc4CV+7ekHg9LPGhbNRlivuwpnBW4HzUnTTIUWt7JzLXThlQ7vS5HHShTONFwLnNdNdQCdkuda7cEroE0BnfRrhmcB5R74L6LjAGWSLC2cVPwXQxUxc2g7quUYNsXGV66nAaaYw3UT5w/RRBxVZsz5/RmX6iRqSEnxnddasT8CV9BMVMZByT8zPwPo8FDgtzE0faJNI9ICpWbA+AdszW3dUqrosWJ8bmV2KubRJpOo0rE9Tdq2P1gD9Y36cHZT/H5fqPS9TfmWFy/pEuSeRXjHbZX3myJYzoJGoy/oso1Mmr/VZn62y8Qyo8lmfoxKojw0+61MnD9Iuzjok65PHY4mUSHkbEZr1ifFBIt1KOvdQrU+pXJmGb4NDtz7b5L58kF0+6xOXc9TDWpf1iXBdIn1kucv6zCQhkbrlk6o0jE3NIlokktH6lNM7BpxQrc++UXFCtz6nRwE6RehfiNwdAeeNw/oU8Pyf5TJZnyV8kUDnsMVm+ieS9VF7U6P1QZr5M+D/Iis+tHB0E/8frUYkozuuBEjwjckwxG/I57DDD+agtAAAAABJRU5ErkJggg==',
};
