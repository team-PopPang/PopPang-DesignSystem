// 생성 파일. 직접 고치지 않는다. PopPang-DesignSystem의 tokens/app/에서 만든다.
// 원천 버전 0.10.0

/** Poppang Design 앱 세트 토큰(iOS · Android · React Native 공통) */
export const ppTokens = {
  sourceVersion: '0.10.0',
  /** 팔레트: 역할 색이 가리키는 원래 색 */
  palette: {
    mainOrange: '#FF7A00',
    subOrange2: '#FFF6ED',
    mainBlack: '#333333',
    subBlack: '#000000',
    mainGray: '#777777',
    mainGray2: '#AAAAAA',
    mainGray3: '#CCCCCC',
    mainGray4: '#F8F8F8',
    mainGray5: '#EEEEEE',
    mainWhite: '#F1F1F1',
    subWhite: '#FFFFFF',
    mainRed: '#DD0000',
    mainGreen: '#006813',
  },
  /** 역할 색: 화면은 이 이름만 쓴다 */
  color: {
    brand: '#FF7A00',
    brandSubtle: '#FFF6ED',
    textPrimary: '#333333',
    textStrong: '#000000',
    textSecondary: '#777777',
    textTertiary: '#AAAAAA',
    textOnBrand: '#F1F1F1',
    background: '#FFFFFF',
    backgroundSecondary: '#F8F8F8',
    border: '#CCCCCC',
    divider: '#EEEEEE',
    error: '#DD0000',
    success: '#006813',
    tabSelected: '#A3172B',
  },
  /** 여백과 간격(dp) */
  spacing: {
    s4: 4,
    s5: 5,
    s8: 8,
    s10: 10,
    s12: 12,
    s15: 15,
    s20: 20,
    s24: 24,
    screenHorizontal: 15,
  },
  /** 모서리 둥글기(dp) */
  radius: {
    small: 5,
    medium: 10,
    large: 16,
  },
  /** 글자 크기 */
  fontSize: {
    display: 26,
    title1: 20,
    title2: 18,
    title3: 17,
    body1: 15,
    body2: 14,
    body3: 13,
    body4: 12,
    caption1: 11,
    caption2: 10,
    caption3: 9,
  },
  /** 글자 크기 대비 행간 배수 */
  lineHeightRatio: 1.4,
  /** 글자 크기 대비 자간 비율 */
  letterSpacingRatio: 0.02,
  /** 글꼴 패밀리 */
  fontFamily: 'S-CoreDream',
  /** 굵기 → 글꼴 파일 이름(S-CoreDream 번호) */
  fontWeight: {
    light: 'scdream3',
    regular: 'scdream4',
    medium: 'scdream5',
    bold: 'scdream6',
    extraBold: 'scdream7',
  },
  /** 글자 스타일마다 기본 굵기(fontWeight의 이름) */
  defaultWeight: {
    display: 'extraBold',
    title1: 'bold',
    title2: 'bold',
    title3: 'bold',
    body1: 'medium',
    body2: 'medium',
    body3: 'regular',
    body4: 'regular',
    caption1: 'regular',
    caption2: 'light',
    caption3: 'regular',
  },
} as const;

export type PPTokens = typeof ppTokens;
