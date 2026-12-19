import { ppTokens } from '@team-poppang/poppang-design-web/app-tokens.mjs';

const fontFamily = `'${ppTokens.fontFamily}', system-ui, sans-serif`;

/**
 * Poppang Design HomeBestHeader(앱 세트). 값은 PopPang-DesignSystem `components/app/home-best-header.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react/app`에서 불러와요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-web`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 추천 팝업 줄의 머리예요.
 */
export function PopPangHomeBestHeader({ nickname }: { nickname: string }) {
  return (
    <h2 style={{ margin: 0, color: ppTokens.palette.mainBlack, fontFamily, fontSize: ppTokens.fontSize.body1, fontWeight: 600, lineHeight: 1.151 }}>
      <span style={{ color: ppTokens.palette.mainOrange }}>{nickname}</span>님을 위한 팝업
    </h2>
  );
}
