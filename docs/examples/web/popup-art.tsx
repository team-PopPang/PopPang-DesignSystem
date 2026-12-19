// 팝업 포스터 자리표시 그림(문서용). 실제 팝업 사진 대신 앱 팔레트 색의 단순한 도형으로 그려요(사진 · 남의 그림을 쓰지 않아요).
// 앱에서는 이 자리에 사진(<img>)을 넣어요. 그림은 자리를 꽉 채워 잘려요(iOS scaledToFill과 같아요).
import type { ReactNode } from 'react';
import { ppTokens } from '@team-poppang/poppang-design-web/app-tokens.mjs';

const { mainOrange: orange, subOrange2: cream, mainBlack: ink, mainGray3: gray, subWhite: white, mainGreen: green } = ppTokens.palette;

const ART = {
  lifestyle: (
    <>
      <rect width="160" height="200" fill={cream} />
      <circle cx="122" cy="44" r="18" fill={orange} opacity="0.35" />
      <path d="M28 200V104a40 40 0 0 1 80 0v96z" fill={orange} />
      <path d="M46 200v-92a22 22 0 0 1 44 0v92z" fill={cream} />
      <path d="M118 200v-30h24v30z" fill={ink} />
      <path d="M130 170c0-22-12-28-16-30 0 16 6 26 16 30zm0 0c0-26 10-34 16-38 2 18-4 32-16 38z" fill={green} />
    </>
  ),
  dessert: (
    <>
      <rect width="160" height="200" fill={orange} />
      <path d="M50 104h60l-30 74z" fill={ink} />
      <circle cx="62" cy="92" r="24" fill={cream} />
      <circle cx="98" cy="92" r="24" fill={white} />
      <circle cx="80" cy="64" r="26" fill={cream} />
      <circle cx="80" cy="34" r="8" fill={green} />
    </>
  ),
  fashion: (
    <>
      <rect width="160" height="200" fill={ink} />
      <path d="M80 52v-8a8 8 0 1 0-8-8" fill="none" stroke={gray} strokeWidth="3" strokeLinecap="round" />
      <path d="M80 52 38 74l-10 62 18 4 6-30v66h56v-66l6 30 18-4-10-62z" fill={cream} />
      <path d="m66 60 14 26 14-26-14-8z" fill={orange} />
      <path d="M80 86v90" stroke={gray} strokeWidth="2" />
    </>
  ),
  character: (
    <>
      <rect width="160" height="200" fill={green} />
      <circle cx="52" cy="66" r="18" fill={cream} />
      <circle cx="108" cy="66" r="18" fill={cream} />
      <path d="M24 200v-78a56 56 0 0 1 112 0v78z" fill={cream} />
      <circle cx="62" cy="120" r="5" fill={ink} />
      <circle cx="98" cy="120" r="5" fill={ink} />
      <path d="M70 134a10 10 0 0 0 20 0" fill="none" stroke={ink} strokeWidth="4" strokeLinecap="round" />
      <path d="M48 200v-18a32 32 0 0 1 64 0v18z" fill={gray} opacity="0.45" />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type PopupArtName = keyof typeof ART;

export function PopupArt({ name }: { name: PopupArtName }) {
  return (
    <svg viewBox="0 0 160 200" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" style={{ display: 'block' }} aria-hidden="true">
      {ART[name]}
    </svg>
  );
}
