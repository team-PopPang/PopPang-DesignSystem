import React from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import {ppTokens} from '@team-poppang/poppang-design-react-native';

/**
 * Poppang Design HomeComingHeader(앱 세트). 값은 PopPang-DesignSystem `components/app/home-coming-header.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react-native-components`를 토큰 패키지와 함께 설치해요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-react-native`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 오픈 예정 팝업 줄의 머리예요. 오른쪽 화살표를 누르면 전체를 보러 가요.
 */
export function PopPangHomeComingHeader({onMore}: {onMore: () => void}) {
  return (
    <View style={styles.row}>
      <View style={styles.texts}>
        <Text style={styles.eyebrow}>COMING SOON</Text>
        <Text accessibilityRole="header" style={styles.title}>
          오픈 예정 팝업
        </Text>
      </View>
      <Pressable accessibilityLabel="오픈 예정 팝업 더보기" accessibilityRole="button" onPress={onMore}>
        <Image resizeMode="contain" source={moreIcon} style={styles.arrow} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between'},
  texts: {gap: 3},
  eyebrow: {color: ppTokens.palette.mainOrange, fontFamily: ppTokens.fontWeight.medium, fontSize: ppTokens.fontSize.caption1, lineHeight: ppTokens.fontSize.caption1 * 1.151},
  title: {color: ppTokens.palette.mainBlack, fontFamily: ppTokens.fontWeight.bold, fontSize: ppTokens.fontSize.body1, lineHeight: ppTokens.fontSize.body1 * 1.151},
  arrow: {height: 16, tintColor: ppTokens.palette.mainGray2, width: 16},
});

/** 더보기 화살표 아이콘 그림이에요. 색은 `tintColor`로 칠해요. */
const moreIcon = {
  uri: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAxCAQAAABq3aGNAAAAnUlEQVR42t2WwRFAMBAAFy8/JShBCTqhBB3QCR1ogQqUkBJSQnwIXu5mMLhXHruTu1zm5uD+yLBYarlgcDicXLGLIFQiYvLlnAPjuTAQ6BSAzqclruWvSvEmZdIqyU8VS/aIksgU45VG1sjUK5N0VJTrHeE9w06Z0r7oSveshvTixh1/kxIvP4VDr8Pbx/BKhzcfw+s34WjxbdcQ4jMjsQDEolsAvAAAAABJRU5ErkJggg==',
};
