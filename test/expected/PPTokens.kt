// 생성 파일. 직접 고치지 않는다. PopPang-DesignSystem의 tokens/app/에서 만든다.
// 원천 버전 0.10.0

package com.poppang.design.tokens

import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

/** 원천 버전 */
const val PP_TOKENS_SOURCE_VERSION = "0.10.0"

/** 팔레트: 역할 색이 가리키는 원래 색 */
object PPPalette {
    val mainOrange = Color(0xFFFF7A00)
    val subOrange2 = Color(0xFFFFF6ED)
    val mainBlack = Color(0xFF333333)
    val subBlack = Color(0xFF000000)
    val mainGray = Color(0xFF777777)
    val mainGray2 = Color(0xFFAAAAAA)
    val mainGray3 = Color(0xFFCCCCCC)
    val mainGray4 = Color(0xFFF8F8F8)
    val mainGray5 = Color(0xFFEEEEEE)
    val mainWhite = Color(0xFFF1F1F1)
    val subWhite = Color(0xFFFFFFFF)
    val mainRed = Color(0xFFDD0000)
    val mainGreen = Color(0xFF006813)
}

/** 역할 색: 화면은 이 이름만 쓴다 */
object PPColor {
    /** 주요 버튼 배경, 강조 글자 · 아이콘 */
    val brand = PPPalette.mainOrange
    /** 브랜드 색을 옅게 깐 배경 */
    val brandSubtle = PPPalette.subOrange2
    /** 본문 글자 */
    val textPrimary = PPPalette.mainBlack
    /** 가장 진한 글자 */
    val textStrong = PPPalette.subBlack
    /** 보조 설명 글자 */
    val textSecondary = PPPalette.mainGray
    /** 안내 · 비활성 글자 */
    val textTertiary = PPPalette.mainGray2
    /** 브랜드 색 배경 위의 글자 */
    val textOnBrand = PPPalette.mainWhite
    /** 기본 화면 배경 */
    val background = PPPalette.subWhite
    /** 구역을 나누는 옅은 회색 배경 */
    val backgroundSecondary = PPPalette.mainGray4
    /** 입력창 · 카드 테두리 */
    val border = PPPalette.mainGray3
    /** 구분선 */
    val divider = PPPalette.mainGray5
    /** 오류 안내 */
    val error = PPPalette.mainRed
    /** 성공 안내 */
    val success = PPPalette.mainGreen
    /** 탭바에서 고른 탭의 아이콘 · 글자 (팔레트 없이 직접 값) */
    val tabSelected = Color(0xFFA3172B)
}

/** 여백과 간격 */
object PPSpacing {
    val s4 = 4.dp
    val s5 = 5.dp
    val s8 = 8.dp
    val s10 = 10.dp
    val s12 = 12.dp
    val s15 = 15.dp
    val s20 = 20.dp
    val s24 = 24.dp
    /** 화면 좌우 여백 */
    val screenHorizontal = 15.dp
}

/** 모서리 둥글기 */
object PPRadius {
    /** 버튼 · 입력창 */
    val small = 5.dp
    /** 카드 · 이미지 */
    val medium = 10.dp
    /** 시트 · 큰 카드 */
    val large = 16.dp
}

/** 글자 크기 */
object PPFontSize {
    val display = 26.sp
    val title1 = 20.sp
    val title2 = 18.sp
    val title3 = 17.sp
    val body1 = 15.sp
    val body2 = 14.sp
    val body3 = 13.sp
    val body4 = 12.sp
    val caption1 = 11.sp
    val caption2 = 10.sp
    val caption3 = 9.sp
}

/** 글자 비율과 글꼴 패밀리 */
object PPTypography {
    /** 글자 크기 대비 행간 배수 */
    const val LINE_HEIGHT_RATIO = 1.4f
    /** 글자 크기 대비 자간 비율 */
    const val LETTER_SPACING_RATIO = 0.02f
    /** 글꼴 패밀리 */
    const val FONT_FAMILY = "S-CoreDream"
}

/** 굵기. step은 S-CoreDream 파일 번호, fontFile은 res/font 리소스 이름 */
enum class PPFontWeight(val step: Int, val fontFile: String) {
    Light(3, "scdream3"),
    Regular(4, "scdream4"),
    Medium(5, "scdream5"),
    Bold(6, "scdream6"),
    ExtraBold(7, "scdream7"),
}

/** 글자 스타일마다 기본 굵기 */
object PPDefaultWeight {
    val display = PPFontWeight.ExtraBold
    val title1 = PPFontWeight.Bold
    val title2 = PPFontWeight.Bold
    val title3 = PPFontWeight.Bold
    val body1 = PPFontWeight.Medium
    val body2 = PPFontWeight.Medium
    val body3 = PPFontWeight.Regular
    val body4 = PPFontWeight.Regular
    val caption1 = PPFontWeight.Regular
    val caption2 = PPFontWeight.Light
    val caption3 = PPFontWeight.Regular
}
