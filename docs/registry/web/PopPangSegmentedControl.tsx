import { ppTokens } from '@team-poppang/poppang-design-web/app-tokens.mjs';

/**
 * Poppang Design SegmentedControl(앱 세트). 값은 PopPang-DesignSystem `components/app/segmented-control.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react/app`에서 불러와요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-web`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 고른 자리는 부르는 쪽이 가져요. 아래 내용은 `selected`를 보고 바꿔요.
 */
export function PopPangSegmentedControl({ segments, selected, onSelect }: { segments: string[]; selected: number; onSelect: (index: number) => void }) {
  return (
    <div style={{ width: '100%' }}>
      <div style={{ display: 'flex' }}>
        {segments.map((segment, index) => (
          <button
            key={segment}
            type="button"
            aria-pressed={index === selected}
            onClick={() => onSelect(index)}
            style={{
              flex: 1,
              padding: 0,
              paddingBlock: ppTokens.spacing.s10,
              border: 0,
              background: 'none',
              color: index === selected ? ppTokens.color.brand : ppTokens.palette.mainGray3,
              fontFamily: `'${ppTokens.fontFamily}', system-ui, sans-serif`,
              fontSize: ppTokens.fontSize.body4,
              fontWeight: 500,
              lineHeight: 1.551,
              letterSpacing: `${ppTokens.letterSpacingRatio}em`,
              cursor: 'pointer',
            }}
          >
            {segment}
          </button>
        ))}
      </div>
      <div aria-hidden="true" style={{ position: 'relative', height: ppTokens.spacing.s4 }}>
        <span style={{ position: 'absolute', insetInline: 0, top: '50%', height: 2, transform: 'translateY(-50%)', background: ppTokens.color.divider }} />
        <span
          style={{
            position: 'absolute',
            left: 0,
            width: `calc(100% / ${segments.length})`,
            height: ppTokens.spacing.s4,
            borderRadius: ppTokens.spacing.s4,
            background: ppTokens.color.brand,
            transform: `translateX(calc(100% * ${selected}))`,
            transition: 'transform 250ms ease-in-out',
          }}
        />
      </div>
    </div>
  );
}
