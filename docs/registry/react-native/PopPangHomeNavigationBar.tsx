import React from 'react';
import type {ReactNode} from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import {ppTokens} from '@team-poppang/poppang-design-react-native';

/**
 * Poppang Design HomeNavigationBar(앱 세트). 값은 PopPang-DesignSystem `components/app/home-navigation-bar.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react-native-components`를 토큰 패키지와 함께 설치해요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-react-native`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 홈 화면 맨 위 바예요. 제보 관리 버튼은 관리자에게만 보여요. 그 동작을 넘길 때만 그려요.
 */
export function PopPangHomeNavigationBar({
  onSearch,
  onAlert,
  onReport,
  onManageReports,
}: {
  onSearch: () => void;
  onAlert: () => void;
  onReport: () => void;
  onManageReports?: () => void;
}) {
  return (
    <View style={styles.bar}>
      <Text accessibilityRole="header" style={styles.title}>
        POP PANG
      </Text>
      <BarButton label="검색" onPress={onSearch}>
        <Image resizeMode="contain" source={searchIcon} style={styles.search} />
      </BarButton>
      <BarButton label="알림" onPress={onAlert}>
        <Image resizeMode="contain" source={bellIcon} style={styles.alert} />
      </BarButton>
      <View style={styles.report}>
        <BarButton label="제보" onPress={onReport}>
          <Image resizeMode="contain" source={reportIcon} style={styles.symbol} />
        </BarButton>
      </View>
      {onManageReports && (
        <BarButton label="제보 관리" onPress={onManageReports}>
          <Image resizeMode="contain" source={manageIcon} style={styles.symbol} />
        </BarButton>
      )}
    </View>
  );
}

/** 누르면 살짝 작아지고 흐려져요. */
function BarButton({label, onPress, children}: {label: string; onPress: () => void; children: ReactNode}) {
  return (
    <Pressable accessibilityLabel={label} accessibilityRole="button" onPress={onPress} style={({pressed}) => [styles.button, pressed && styles.pressed]}>
      {children}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  bar: {alignItems: 'center', flexDirection: 'row', height: 55, paddingHorizontal: ppTokens.spacing.s15, paddingTop: ppTokens.spacing.s10},
  // S-CoreDream 9(Black)는 토큰에 없는 굵기라 글꼴 이름을 바로 써요.
  title: {color: ppTokens.palette.mainOrange, fontFamily: 'scdream9', fontSize: ppTokens.fontSize.title1, lineHeight: ppTokens.fontSize.title1 * 1.551, letterSpacing: ppTokens.fontSize.title1 * ppTokens.letterSpacingRatio, marginRight: 'auto'},
  button: {borderRadius: 6, padding: ppTokens.spacing.s10},
  pressed: {opacity: 0.85, transform: [{scale: 0.95}]},
  search: {height: 25, tintColor: ppTokens.palette.mainBlack, width: 25},
  alert: {height: ppTokens.spacing.s20, tintColor: ppTokens.palette.mainBlack, width: ppTokens.spacing.s20},
  report: {transform: [{translateY: -1.5}]},
  symbol: {height: 21, tintColor: ppTokens.palette.subBlack, width: 21},
});

/** 검색 아이콘 그림이에요. 색은 `tintColor`로 칠해요. */
const searchIcon = {
  uri: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAABQCAQAAAAkGDomAAACoUlEQVR42u1a27WbMBCc6wrUwVUHUQfhVhB3EHVgOoBbgd0BdEA6IKnA7gBcAaQC5yMgIx4GW7s2ydHw4eNjWEazeqw0Bjw8PDw8PP5rvDlHEJBQkHhvvtf4jRNKnF7fuAARclwmrgoZNORrqAmEN6jZV4Lg2fR2qBaSa68c6ll9MEAySFuJnzij7PTJL1AQvbtSfJp72LAfKKMHRFoohCisuwtsOclJq9dViCep2YqnFsmIj15XjcMiclctu8/uuekVD43K2BrXjPTyu7Sb0pFYxaMJnJI1NKSjFxHR61MMqNJ7TS5NvMr0ZUERsDDhqFbVrWly7B5MUycEAHAwc6mk0i8hLjUqM58S6UddNGmjoaCYXsgn1k5uHPqhYtOvu7IU7iF+MJW8bT+cqRQ3k798bT55CNZmzxI82kLOBANA6JahoHn8yFZfqmW9cDO5JP3FmY3gybxJuBDk3N2WvXc9RLB8AkHx2Cjmx9lFwdXglQTfl3Sjzex8uFIFF40w5+q6XVVWSVC4TWXSVGxgO7xbtFZNK1g37VRsBBfpt5ldirgOfL41n79cq42caYA4V0uCZUfXIqFofs6m4VU/TTHO6DVM3HcknBoS6WdrGDJsOQuKYBl5miM6/eztIc3x0Y7+nDXoHP66UvxOGGv0fNkt7K7jERAXISmB17G3TAzyFT61jARx98RyHFiN5BQPlmek7xhmkUWMkWLcM7bmzVaFyDIeC6hOFAaKsue+XZBBj7xGjHrJWdM1WCn2dbyYujhHhgQZ8kEjhv4UM0XZMwjnrjHjkZkiIKFHlRpa2dvZTFRs2woohMhG/fcCyQ0v+Q6Kb6DaQgoICNSoUS4+coqNf1zjYw3/E7ml4gErRUxZfPFAIyEtiD08PDw8PP4l/AF44E1B6MxAqAAAAABJRU5ErkJggg==',
};

/** 알림 아이콘 그림이에요. 색은 `tintColor`로 칠해요. */
const bellIcon = {
  uri: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEMAAAA8CAQAAACXt8/sAAACY0lEQVR42u2Z23WjMBCGf3xSgEpQB3EHqxJcAh0kHUAHeCsQqcBnK2A7IB3gDuQOlIfYgKSREFcn5zA82KBh9DE3cQHmCkOGChoaNVIsLhJZhBZHA93bGvCIszLIWAgNHQFiQnyDsEEIDR0DkrVGwyBvDoSGRhFpu4iF8IMIFFCtTgkGjrLnEekJjmn73Q9xtK7tQmhUlg6/J6syjlIopXWmiEu52oo0Q+EEoYvyxRnLnLqqYzJJBpW4ZURBIu3pcKQoB2qHWeNEhpyCBo6GgcrnUACpEbYGx6DHRbj8hAWheobFYLWlPWvKAhHGPJV9Yn8w915BOdgZHu4vvZ49+y+4Nhzp81M+qhfnnmRnVoA9hZp6qj0fvSjknmQ085CskcYKiFuaY6T0ZFtDYTReX1yiVwtfjjRkMr67GJzoivbI9GVckP5gLsbJW0CSLquR8ugjZ9BF4SSSrfroFqdZGKLtIIwsW2I1SInTm9m3UYoIS9upDm2cOrkaGN/yfzbGRxt+YqZDm4id3Hr//9x//83G+CRmcjDgwWCEh+ZhvIaUyI7WiyjD/Dv4R5IS8ybtbieJoeYemyrab/+AHyE/BOPF2r8+geHaYSRPckOy58aOsWPsGDvG2hhylTnlWHW92A2x+UAmp0HwRTD4eJDlISaArAMxEqRYDcIGyWOer9aAMEFUzMMCX61NcPthJIm8kV9arDleIlSf1EVvm81+C2H83QzjIzx8tl7Cr7GpCW8Vd/kNIgZjL7YBqYIQ9Vb+4IFqUisuBHC/uSkPxHHbDOHEd9hqS0+g90GivL90biCnJuYX6FiXvi9sEIAAAAAASUVORK5CYII=',
};

/** 제보 아이콘 그림이에요. 색은 `tintColor`로 칠해요. */
const reportIcon = {
  uri: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAD8AAAA/CAQAAAD9VthUAAABg0lEQVR42u2ZWY6DMAxADeq9cE825mRxT0Y/plMBjXG80I6qOF+gkBdvWQxAly5fKwj4KXCB5dHo3XB6osUpDOr84cB0RxqV6ndXYLvhpFYO4NYvFMPVmw6n3XiUBycVjpUxFd8T/KyeGG7CJLnqx7XPt55e2vxPgWSpa/6Hr78XuuXCSYmXZ8Q3dTPCsVUpsqWIEb5TahSHuxnhKC4tuFJlbk06OkHzF4uOCWt7q+YM13x8AB7Hh+BRfBAew4fhEXwC3I9PgXvxSXAfPg3uwSfC7fhUuBVPuXDrluPcWHK0j2heWvdQWXvpuKRrTtIpz5N4s9vnIfwk3IUCAefxPedF+8UReAwICNPunSvVPPilct9x5nnGWS+wyIyhwAvCLcafN2nDjwTkmOEuBhPPADBlQD14OKM4NMJH5d/hWYl0j0yWpdV7v9cLFmjpTOnlReN1mVLhldEGZRM9qmy1+Bw3CxflFhUtjWLl4DfCfyeQNYUiR/xw6q8AztwfunTp8h1yB+f3y75T2D/zAAAAAElFTkSuQmCC',
};

/** 제보 관리 아이콘 그림이에요. 색은 `tintColor`로 칠해요. */
const manageIcon = {
  uri: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAD8AAAA/CAQAAAD9VthUAAABXklEQVR42u2YTZKEIAyFkfJe/eZk4smkT8Zsxpqy1fwRXHTlubHKgpgvIQRSCoVCoVDoEU3Md3RbqPahW2rdz2Y1XhyMt9QogvmBAC+22LdT9KCMNoQZRqLXhWM7OMDgn9nfWA/mC0ugHt7xh1+d//ufl46o44KgGb1FDP5ZgR6GUmPE/4leWwNKD/4zenutI/FnIfqqTrrPkUtP1kPpO+zZ75X1AvxZmPUeW+7yXMExFx9v9CT+PBy9Er83ehL/fEK/63XRJr1TZSoAGA9Bjy89rZNg9CZDb5tA0pp2mr/3X7Ytkb3ef3/3Pk3/Ynq3Rq6aRdL3UR6CXBWF/AodfDCxhcq4k3mYU+vGfFZWL64WrkNbQ3ZxpZHe0/7V9KOdbE767WPy2wyeOGKG+TAvyPz9TAaHS6XjdiUqS3C6z+HOfkNvs8RVMV/0c+ugQF9Uxem2c/E23XXBGAqFvke/xNE9DbN8QyIAAAAASUVORK5CYII=',
};
