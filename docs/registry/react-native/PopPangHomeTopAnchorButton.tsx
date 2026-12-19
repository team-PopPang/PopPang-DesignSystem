import React from 'react';
import {Image, Pressable, StyleSheet} from 'react-native';
import {ppTokens} from '@team-poppang/poppang-design-react-native';

/**
 * Poppang Design HomeTopAnchorButton(앱 세트). 값은 PopPang-DesignSystem `components/app/home-top-anchor-button.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react-native-components`를 토큰 패키지와 함께 설치해요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-react-native`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 목록을 위로 올려요. 화면 오른쪽 아래에서 20씩 띄워 두고, 화면 높이의 1.5배만큼 내려갔을 때 보여요.
 */
export function PopPangHomeTopAnchorButton({visible = true, onPress}: {visible?: boolean; onPress: () => void}) {
  if (!visible) return null;
  return (
    <Pressable accessibilityLabel="위로 가기" accessibilityRole="button" onPress={onPress} style={styles.button}>
      <Image resizeMode="contain" source={arrowIcon} style={styles.icon} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    backgroundColor: ppTokens.palette.subWhite,
    borderRadius: 52 / 2,
    // 색 끝 두 자리는 불투명도(0.05)예요.
    boxShadow: `0 4px 4px ${ppTokens.palette.subBlack}0D`,
    height: 52,
    justifyContent: 'center',
    width: 52,
  },
  icon: {height: ppTokens.spacing.s20, tintColor: ppTokens.palette.mainBlack, width: ppTokens.spacing.s20},
});

/** 위로 화살표 아이콘 그림이에요. 색은 `tintColor`로 칠해요. */
const arrowIcon = {
  uri: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADQAAAA5CAQAAADT78C+AAAA5klEQVR42u3WyxGEIBAE0NbagEzBTMyEVDYkM9EM3MPif4AeBE/Tp4GCevQNQB8HhxfisGCpT/2Z6tTOVKXOTDXqzlShZKY4tTOTMLkaTLfNXWnqzGBboSx1ZY5QQerOnKFClMRcoQKUzNyhh1SIkaAHVJiRoUwqxoSgDCrOhCEllWJikIJKM3GIpBgmBREUx6ShBMUyDBSheIaDApSGYSGB0jE8dKFaNH57Ro+x6D9jRI/Zzw0ADHQbXaO11YTBS+gAus1yfCNFASN/PB/yafFSDDLIIIMMMsgggwwySJWP+sY3D/oBBY5i0GeljhoAAAAASUVORK5CYII=',
};
