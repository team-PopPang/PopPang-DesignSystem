// 생성 파일. 직접 고치지 않는다. PopPang-DesignSystem의 tokens/app/에서 만든다.
// 원천 버전 0.10.0

import SwiftUI

/// Poppang Design 앱 세트 토큰(iOS · Android 공통)
public enum PPTokens {
    /// 원천 버전
    public static let sourceVersion = "0.10.0"

    /// 팔레트: 역할 색이 가리키는 원래 색
    public enum Palette {
        public static let mainOrange = Color(red: 0xFF / 255, green: 0x7A / 255, blue: 0x00 / 255)
        public static let subOrange2 = Color(red: 0xFF / 255, green: 0xF6 / 255, blue: 0xED / 255)
        public static let mainBlack = Color(red: 0x33 / 255, green: 0x33 / 255, blue: 0x33 / 255)
        public static let subBlack = Color(red: 0x00 / 255, green: 0x00 / 255, blue: 0x00 / 255)
        public static let mainGray = Color(red: 0x77 / 255, green: 0x77 / 255, blue: 0x77 / 255)
        public static let mainGray2 = Color(red: 0xAA / 255, green: 0xAA / 255, blue: 0xAA / 255)
        public static let mainGray3 = Color(red: 0xCC / 255, green: 0xCC / 255, blue: 0xCC / 255)
        public static let mainGray4 = Color(red: 0xF8 / 255, green: 0xF8 / 255, blue: 0xF8 / 255)
        public static let mainGray5 = Color(red: 0xEE / 255, green: 0xEE / 255, blue: 0xEE / 255)
        public static let mainWhite = Color(red: 0xF1 / 255, green: 0xF1 / 255, blue: 0xF1 / 255)
        public static let subWhite = Color(red: 0xFF / 255, green: 0xFF / 255, blue: 0xFF / 255)
        public static let mainRed = Color(red: 0xDD / 255, green: 0x00 / 255, blue: 0x00 / 255)
        public static let mainGreen = Color(red: 0x00 / 255, green: 0x68 / 255, blue: 0x13 / 255)
    }

    /// 역할 색: 화면은 이 이름만 쓴다
    public enum Role {
        /// 주요 버튼 배경, 강조 글자 · 아이콘
        public static let brand = Palette.mainOrange
        /// 브랜드 색을 옅게 깐 배경
        public static let brandSubtle = Palette.subOrange2
        /// 본문 글자
        public static let textPrimary = Palette.mainBlack
        /// 가장 진한 글자
        public static let textStrong = Palette.subBlack
        /// 보조 설명 글자
        public static let textSecondary = Palette.mainGray
        /// 안내 · 비활성 글자
        public static let textTertiary = Palette.mainGray2
        /// 브랜드 색 배경 위의 글자
        public static let textOnBrand = Palette.mainWhite
        /// 기본 화면 배경
        public static let background = Palette.subWhite
        /// 구역을 나누는 옅은 회색 배경
        public static let backgroundSecondary = Palette.mainGray4
        /// 입력창 · 카드 테두리
        public static let border = Palette.mainGray3
        /// 구분선
        public static let divider = Palette.mainGray5
        /// 오류 안내
        public static let error = Palette.mainRed
        /// 성공 안내
        public static let success = Palette.mainGreen
        /// 탭바에서 고른 탭의 아이콘 · 글자 (팔레트 없이 직접 값)
        public static let tabSelected = Color(red: 0xA3 / 255, green: 0x17 / 255, blue: 0x2B / 255)
    }

    /// 여백과 간격(pt)
    public enum Spacing {
        public static let s4: CGFloat = 4
        public static let s5: CGFloat = 5
        public static let s8: CGFloat = 8
        public static let s10: CGFloat = 10
        public static let s12: CGFloat = 12
        public static let s15: CGFloat = 15
        public static let s20: CGFloat = 20
        public static let s24: CGFloat = 24
        /// 화면 좌우 여백
        public static let screenHorizontal: CGFloat = 15
    }

    /// 모서리 둥글기(pt)
    public enum Radius {
        /// 버튼 · 입력창
        public static let small: CGFloat = 5
        /// 카드 · 이미지
        public static let medium: CGFloat = 10
        /// 시트 · 큰 카드
        public static let large: CGFloat = 16
    }

    /// 글자 크기(pt)
    public enum FontSize {
        public static let display: CGFloat = 26
        public static let title1: CGFloat = 20
        public static let title2: CGFloat = 18
        public static let title3: CGFloat = 17
        public static let body1: CGFloat = 15
        public static let body2: CGFloat = 14
        public static let body3: CGFloat = 13
        public static let body4: CGFloat = 12
        public static let caption1: CGFloat = 11
        public static let caption2: CGFloat = 10
        public static let caption3: CGFloat = 9
    }

    /// 글자 크기 대비 행간 배수
    public static let lineHeightRatio: Double = 1.4
    /// 글자 크기 대비 자간 비율
    public static let letterSpacingRatio: Double = 0.02
    /// 글꼴 패밀리
    public static let fontFamily = "S-CoreDream"

    /// 굵기. 값은 S-CoreDream 파일 번호
    public enum FontWeight: Int, CaseIterable, Sendable {
        case light = 3
        case regular = 4
        case medium = 5
        case bold = 6
        case extraBold = 7

        /// PostScript 이름(UIFont(name:size:)에 넘긴다)
        public var postScriptName: String {
            switch self {
            case .light: "S-CoreDream-3Light"
            case .regular: "S-CoreDream-4Regular"
            case .medium: "S-CoreDream-5Medium"
            case .bold: "S-CoreDream-6Bold"
            case .extraBold: "S-CoreDream-7ExtraBold"
            }
        }

        /// 글꼴 파일 이름(확장자 없음)
        public var fileName: String { "SCDream\(rawValue)" }
    }

    /// 글자 스타일마다 기본 굵기
    public enum DefaultWeight {
        public static let display: FontWeight = .extraBold
        public static let title1: FontWeight = .bold
        public static let title2: FontWeight = .bold
        public static let title3: FontWeight = .bold
        public static let body1: FontWeight = .medium
        public static let body2: FontWeight = .medium
        public static let body3: FontWeight = .regular
        public static let body4: FontWeight = .regular
        public static let caption1: FontWeight = .regular
        public static let caption2: FontWeight = .light
        public static let caption3: FontWeight = .regular
    }
}
