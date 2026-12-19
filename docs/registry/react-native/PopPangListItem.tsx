import React from 'react';
import type {ReactNode} from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import {ppTokens} from '@team-poppang/poppang-design-react-native';

/**
 * Poppang Design ListItem(앱 세트). 값은 PopPang-DesignSystem `components/app/list-item.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react-native-components`를 토큰 패키지와 함께 설치해요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-react-native`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 누르는 동작을 넘기면 오른쪽에 화살표가 보여요. 스위치처럼 따로 누르는 것을 오른쪽에 둘 때는 줄 전체의 동작을 넘기지 않아요.
 */
export function PopPangListItem({
  title,
  description,
  size = 'medium',
  onPress,
  trailing,
}: {
  title: string;
  description?: string;
  size?: PopPangListItemSize;
  onPress?: () => void;
  /** 화살표 대신 오른쪽에 둘 것이에요. */
  trailing?: ReactNode;
}) {
  const content = (
    <>
      <View style={styles.texts}>
        <Text style={size === 'large' ? styles.large : styles.medium}>{title}</Text>
        {description !== undefined && <Text style={styles.description}>{description}</Text>}
      </View>
      {trailing ?? (onPress && <Image resizeMode="contain" source={moreIcon} style={styles.arrow} />)}
    </>
  );
  if (!onPress) return <View style={styles.row}>{content}</View>;
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={styles.row}>
      {content}
    </Pressable>
  );
}

export type PopPangListItemSize = 'medium' | 'large';

const styles = StyleSheet.create({
  row: {alignItems: 'center', flexDirection: 'row', gap: ppTokens.spacing.s8, paddingHorizontal: ppTokens.spacing.s24, paddingVertical: ppTokens.spacing.s10},
  texts: {flex: 1},
  medium: {color: ppTokens.color.textStrong, fontFamily: ppTokens.fontWeight.regular, fontSize: ppTokens.fontSize.body4, letterSpacing: ppTokens.fontSize.body4 * ppTokens.letterSpacingRatio, lineHeight: ppTokens.fontSize.body4 * 1.551},
  large: {color: ppTokens.color.textStrong, fontFamily: ppTokens.fontWeight.bold, fontSize: ppTokens.fontSize.body1, letterSpacing: ppTokens.fontSize.body1 * ppTokens.letterSpacingRatio, lineHeight: ppTokens.fontSize.body1 * 1.551},
  description: {color: ppTokens.color.textStrong, fontFamily: ppTokens.fontWeight.light, fontSize: ppTokens.fontSize.caption2, letterSpacing: ppTokens.fontSize.caption2 * ppTokens.letterSpacingRatio, lineHeight: ppTokens.fontSize.caption2 * 1.551},
  arrow: {height: 16, tintColor: ppTokens.color.textTertiary, width: 16},
});

/** 더보기 화살표 아이콘 그림이에요. 색은 `tintColor`로 칠해요. */
const moreIcon = {
  uri: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAxCAQAAABq3aGNAAAAnUlEQVR42t2WwRFAMBAAFy8/JShBCTqhBB3QCR1ogQqUkBJSQnwIXu5mMLhXHruTu1zm5uD+yLBYarlgcDicXLGLIFQiYvLlnAPjuTAQ6BSAzqclruWvSvEmZdIqyU8VS/aIksgU45VG1sjUK5N0VJTrHeE9w06Z0r7oSveshvTixh1/kxIvP4VDr8Pbx/BKhzcfw+s34WjxbdcQ4jMjsQDEolsAvAAAAABJRU5ErkJggg==',
};
