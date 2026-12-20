import React from 'react';
import {Image, Pressable, StyleSheet, Text} from 'react-native';
import {ppTokens} from '@team-poppang/poppang-design-react-native';

export type PopPangFilterChipType = 'menu' | 'icon';

/**
 * Poppang Design FilterChip(앱 세트). 값은 PopPang-DesignSystem `components/app/filter-chip.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react-native-components`를 토큰 패키지와 함께 설치해요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-react-native`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 고른 값은 부르는 쪽이 가져요. `icon`은 글자 없이 필터 그림만 보여요.
 */
export function PopPangFilterChip({
  label,
  type = 'menu',
  selected = false,
  expanded = false,
  onPress,
}: {
  /** `icon`에서는 화면 읽기 이름으로 쓰여요. */
  label: string;
  type?: PopPangFilterChipType;
  /** 거르는 값이 있는지예요. */
  selected?: boolean;
  /** 메뉴나 시트가 열려 있는지예요. */
  expanded?: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityLabel={selected ? `${label}, 적용됨` : label}
      accessibilityRole="button"
      accessibilityState={{expanded}}
      onPress={onPress}
      style={[styles.chip, type === 'icon' ? styles.icon : styles.menu, selected && styles.selected]}>
      {type === 'icon' ? (
        <Image source={filterIcon} style={[styles.filter, selected && styles.iconOn]} />
      ) : (
        <>
          <Text numberOfLines={1} style={[styles.label, selected && styles.labelOn]}>
            {label}
          </Text>
          <Image source={expanded ? chevronUpIcon : chevronDownIcon} style={[styles.chevron, selected && styles.iconOn]} />
        </>
      )}
    </Pressable>
  );
}

const shadow = `0 1px ${ppTokens.spacing.s8}px ${ppTokens.color.textStrong}0F`;

const styles = StyleSheet.create({
  chip: {alignItems: 'center', alignSelf: 'flex-start', backgroundColor: ppTokens.color.background, borderRadius: 9999, boxShadow: shadow, flexDirection: 'row', height: 30, justifyContent: 'center'},
  menu: {gap: ppTokens.spacing.s4, paddingHorizontal: ppTokens.spacing.s12},
  icon: {width: 35},
  // 테두리는 iOS처럼 크기에 더하지 않아요.
  selected: {backgroundColor: ppTokens.color.brandSubtle, boxShadow: `${shadow}, inset 0 0 0 1px ${ppTokens.color.brand}`},
  label: {color: ppTokens.color.textPrimary, fontFamily: ppTokens.fontWeight.medium, fontSize: ppTokens.fontSize.body3},
  labelOn: {color: ppTokens.color.brand},
  chevron: {height: ppTokens.spacing.s10, tintColor: ppTokens.color.textPrimary, width: ppTokens.spacing.s10},
  filter: {height: 16, tintColor: ppTokens.color.textPrimary, width: 16},
  iconOn: {tintColor: ppTokens.color.brand},
});

/** 아래 화살표 아이콘 그림이에요. 색은 `tintColor`로 칠해요. */
const chevronDownIcon = {
  uri: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAQAAAD/5HvMAAACc0lEQVR42u2YTUhUURTHf2WtWrQQRARBBCnRiEjCpA9iUiIiZKAiiAgjiCAIIlpEELQJBAmiiCCIFmat2ov7cCckDAgiGFEp1lS+/GpuiwmbN++dO+/jPIu4v7sZuOf8z3/evDn3AxwOh8PhcDgc/xSbKj5v5zSdLDLG2AZVz5FjG295RTE42cc85vcYpT5zM/WMrtebp696ugNvfdpgmKAhUzsNTPjqeXT4A0Z80wbDJI2Z2WlkMlBvxB8yFwgwFGjKxE4ThZBqc/4gLyTEMEWzup1mpkJref6w8dAgwzQtqnZamBYqjfsDB4QwwwytanZamRHrDFT3o2ExdJY2FTttzIo1hn0dEYA6novhH+hMbWcH70T9l2wJS6njmZjykV2p7Ozkvaj9ItxO+Yd7KKYt0JXYzm4+ibpP2Wxf2x6IqZ/Zl8jOntAuVx5P7HbKlu5bLHXHtrO3Yo2sHo9r2ylbGhIlvrA/lp0uFkStR8F/lsxdUeY7RyKrHKAo6gzGfdR3RKlFcpEUDvJV1LiX5GW8abHUWzP7MN907QDcECWXOGnNPCYs1wbD7TQN7boou0y/mHWcH2LerbQt/zIlQXqFfGjGCZaEjBLXNBbFS/wUCqxxLhB9ihXRzlWtbcNFi6XzvsgzrIp2rmhurM6Khda4EDNKidrfPfpzVML+dsR705TIsyxaKontIZ/lAc/WYeJ2KyVsPThuP1eiN6IlL8KKp8Qhyzr+ZwE+upHXOLadTtxdkxI9FktFev7GZZe0W06y81Yi7DyR9GyiRPWJK83pTYn2itueAu2al55J2Uo/3cAbXrPq7pEdDofD4XA4/jN+AVvLOW9Ns40jAAAAAElFTkSuQmCC',
};

/** 위 화살표 아이콘 그림이에요. 색은 `tintColor`로 칠해요. */
const chevronUpIcon = {
  uri: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAQAAAD/5HvMAAACiElEQVR42u2YS0hUURjHf2quWrQQRARBBDGz6GXlowc1KRYRIr2LHmYSVhAEtQiCaFO0iCAiiCCCzFq1F/fhTkgYEESwqNTUqTTNx2lRTd659zsz9859uDj/u5zvfN/vzLn3exwwMjIyMjIyMjJaVsrxwUc+zdQA73jLXPRbqiSO+vvEqYwaZwMjSRyFYpzqKHE2MmbBUSgm2BoVzma+2nAUiklqosCpI+GIo1AkqAsbZzvfRByF4gd7wsTZyXctjkIxxd6wcBqYToujUEzTEAZOEz8zwlEoZjkYNM5+Fzh/kJqDxGlhVgi8yKKI1BIUzmF+iTiXucCC8Os8p4LAOcaciNMBwHkN0hm/cU6IOPOcTVodF60WOOcnTptm76ctlkc1/+Mlv3DaNTgnbdaHNG/aFT9wLrr+fg4wIyJdzRbnmqcMs0+TrW5mg3NddDuTJgc3acrLLa84NzSFM32V2qUpwHe94NzW4MQy8rBD06Lcc4tzR9Pp7M7YS72mibvvZjR6ILqZpNbVxqqFNleheJzZEJbDQ9HFBNtcH/0mh0Hg3/OE3PQ4j8Tl42zxOCqNij6f6pFyeSYuHWG95/Sxhk+i35fkScvyeC4u+8K6rBLsaj6Kvl+xwhnnhbjkM1VZl6AKPoj+X5Nvf3c6RfNhyn0p0uUMizE6U7+4VtF0iDLf2pgyhsQ4rVbTXsFskFJfG71SBoVIvVZD51I4QInvrXAJA8IUZ5FTpohTHMiwULzkRun/M2o16rIZ9FMU2DhVRL8tXpfVpCrl0PooDHTgLKQv5cBsiaVxSc3ppiDwkbyA7mS8MRqdLj1XcYS1TNFDT0jXFjFirOQ9b0iY+2cjIyMjIyMjo2Wq31EEOXx5KcHFAAAAAElFTkSuQmCC',
};

/** 필터 아이콘 그림이에요. 색은 `tintColor`로 칠해요. */
const filterIcon = {
  uri: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAQAAAD/5HvMAAADUklEQVR42u2aTUgUYRjHf61ItkKElJZQfnQog0IoQiEqMj0UmB3MrEtdpFIPlQgmkYesWxc91KHAwksqWhZ9aXWyj0urrkFU5mf5hSl9mJu7dnAaZ2dmd8yd8S2a/1zmHZ559z/PPO/z/ud5FmzYsPGfYZFF84aRwR7WEsUwbhp4IfYxM3jNtN/RTJI4OoVMqehMM804u8XQ2Y9Ph84MpaSFj6FI3rJKOm+nniESyCVWutJs7CUloWgKWRcioWh2SGfnOYcPACfVZElXG/mhuecNFQxpp4qlN4Cr53M89JvbSX9Q617ZhwpUmkhnmlzV7JcM7Ct/GzrkW5JNjaVu1fiDgX2yllCXqYSWa2IrOLr0OE6Y+Mqu+83twB3UemLWQ8pVtpUykokIwS8eJlkDgI8cauXfKKdEOu9kmSrVTNBKGS+tSosxfJWe2ssNskjlMI9lT7gJW/hMXRTwxUyxS4x+uKpLx0u+OElzmi8qOn1kihUgMZTSwgAe+rjPMZbY0tPW1ADEs5EVjNJJm2jiDnJxKVZND6dCyukhYil3dDJLGwli6ITzNEDu/agnrKzHRQWFUVwMKMb3rA3qODapIsPHd2pxAjDCcerxAtu4wgbJ4ihjhIfAYIJ2jZyTwrYCbxDN8pPNfoLrk2nayUuFQijKyDO47abKvsRUDZ6nlbDZBq59rho/MzV0srWE/hLMEqoxsExRjVNN5VEzn6De4hfUA9YEtfGy/0advOzzqcMLbOeyXDg4wrg1yz4wyhVP85lWP9/cFbN1PAng7B7DD0DLNtdGHTqtojbXmVjL4ZWCTDcnWSxeoMVJAu09blvb2rAYKymlhUE89POAE1JqFbYii+UayKzY3SeOzjXdJOqjQAyh4iDlmDQRsTNbsKoikxQO0SRT6jAuWJld0vOwWlIJB6hTbM9n/rykZ27Rs0qltdrnWvR0KEpxZn4a16lUVUNQ6wiKtITiTY2lEdV4yLCMoSHkMpVQnGpsJFRcVjdfHuHftJpz88Xs9tQKdkpnFzgrtaciqZbz9G0mCdqeMruB5+Sd3MDroJ5BEjkoX2kifeFTY1bAj6mxkP0/TxToNoHHRDWBAdLo0AT5etF/JEhnL4lEMUw7t6zr9tiwYeOfxy/pLRvxyr2iEgAAAABJRU5ErkJggg==',
};
