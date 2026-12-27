// 홈 그림에 함께 쓰는 예시 팝업이에요.
import { PopupArt } from '../../../examples/web/popup-art';

export const nothing = () => {};
export const PERIOD = { startDate: '2025-12-01', endDate: '2025-12-31', onFavorite: nothing };
export const LIFESTYLE = { name: '성수 라이프스타일 팝업', address: '서울 성동구 성수동', image: <PopupArt name="lifestyle" /> };
export const DESSERT = { name: '홍대 디저트 마켓', address: '서울 마포구 서교동', image: <PopupArt name="dessert" /> };
export const FASHION = { name: '더현대 패션 쇼룸', address: '서울 영등포구 여의도동', image: <PopupArt name="fashion" /> };
export const CHARACTER = { name: '잠실 캐릭터 굿즈 페어', address: '서울 송파구 잠실동', image: <PopupArt name="character" /> };
