import React from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import {ppTokens} from '@team-poppang/poppang-design-react-native';
import {PopPangProgressBar} from './PopPangProgressBar';

/**
 * Poppang Design StepHeader(앱 세트). 값은 PopPang-DesignSystem `components/app/step-header.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react-native-components`를 토큰 패키지와 함께 설치해요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-react-native`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 뒤로 가는 동작을 넘기지 않으면 화살표가 보이지 않아요. 직접 코딩할 때는 ProgressBar 파일도 함께 복사해요.
 */
export function PopPangStepHeader({
  label,
  step,
  total,
  onBack,
}: {
  /** 진행 막대의 화면 읽기 이름이에요. */
  label: string;
  /** 1부터 세요. */
  step: number;
  total: number;
  /** 첫 단계처럼 돌아갈 곳이 없으면 넘기지 않아요. */
  onBack?: () => void;
}) {
  return (
    <View style={styles.header}>
      <View style={styles.side}>
        {onBack && (
          <Pressable accessibilityLabel="뒤로" accessibilityRole="button" onPress={onBack} style={styles.back}>
            <Image source={backIcon} style={styles.backIcon} />
          </Pressable>
        )}
      </View>
      <View style={styles.progress}>
        <PopPangProgressBar label={label} value={step} total={total} />
      </View>
      <Text style={styles.step}>
        {step}/{total}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {alignItems: 'center', flexDirection: 'row', height: 37, justifyContent: 'space-between', paddingHorizontal: ppTokens.spacing.s20},
  side: {width: 29},
  back: {height: 37, justifyContent: 'center'},
  backIcon: {height: ppTokens.spacing.s20, tintColor: ppTokens.color.textPrimary, width: ppTokens.spacing.s20},
  progress: {flex: 1, maxWidth: 270},
  step: {color: ppTokens.color.textSecondary, fontFamily: ppTokens.fontWeight.medium, fontSize: ppTokens.fontSize.body2, minWidth: 29, textAlign: 'right'},
});

/** 뒤로 가기 아이콘 그림이에요. 색은 `tintColor`로 칠해요. */
const backIcon = {
  uri: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAQAAAD/5HvMAAACHUlEQVR42u3av0tVcRjH8beaaZfCEgmLUEMKjApsEIwS+gEJiUKDBlG0NQQ1FLS0uOXkIjnUEDg01BAhDg7S4KBBEJQghKaCFQqZv8rseo/DlaDv83VLPo9wn/MPvOCc7/k+vyAXuYhEipQfTDm9pEnTS7kHThVjJBvPMHlqzlGm/nISEmq1nON8/YeTcF7JOcVswJlnj45Tz1zASXNVx2lgwXCu6ziN/Aw4v7mi4zTxK+Asc0nHaWM14CxxQce5xp+AM0e9jnOLtYDznTod5z6ZgPONEzrOgwCTMMURHafdcD5TrcLk0Wk4oxxScfJ5ajgjHFBxCnhmOO8oU3F28tJwBilRcYp4ZThvdAlGin7D6WOXilPCoOG8pkjF2ceQ4Txnh4qzn/eG84R8XZX10XAe6ziVfDKcDj9VVkLCIx2nhukAk+GejlNrqqwMd3ScukiVdVPHKWQy4Kwqiz44E3BWaNnKfGYbhrtX5u6jzh77GXPs72pJ9seY8FBLOsy4p6sDoMLX5ZpNPz4YUrf25xFL0HooUJL2RlPYQiVpNwORJL8Y6fTCVRnksFDMltIvDOktpUqSs2ZDtjvUFWnHHNSSXDWs2KSlN6Fr6bFJ0/MLx7Sk25G28EktyVnjHGKjhR+c1pJaI8OXi1rSZTOeWqFZSzrHoqcBHsBZ5k3ZdENLcjYEBndjcnC3SADuVi3A3TKKw3UdhwtNufjPsQ46TjlqtFIqAwAAAABJRU5ErkJggg==',
};
