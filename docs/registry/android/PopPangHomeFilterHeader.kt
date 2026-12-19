package com.poppang.design.components

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.text.BasicText
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.em
import com.poppang.design.tokens.PPFontSize
import com.poppang.design.tokens.PPPalette
import com.poppang.design.tokens.PPSpacing
import com.poppang.design.tokens.PPTypography

/**
 * Poppang Design HomeFilterHeader(앱 세트). 값은 PopPang-DesignSystem `components/app/home-filter-header.yaml`이에요.
 * 패키지로 쓰기: `com.poppang.design:poppang-design-android-components`를 받아요. 직접 코딩: 이 파일을 앱에 복사하고 패키지 이름을 앱에 맞게 바꾼 뒤 토큰 artifact `poppang-design-android`만 받아요. 한 앱에 둘을 섞지 않아요.
 * 필터 결과의 머리예요. 지역이 없으면 "전체"를 보이고, 구가 "전체"면 보이지 않아요. 직접 코딩할 때는 RegionButton · SortButton 파일도 함께 복사해요. [fontFamily]에는 앱의 S-CoreDream FontFamily(`R.font`)를 넘겨요.
 */
@Composable
fun PopPangHomeFilterHeader(
    sort: String,
    onRegion: () -> Unit,
    onSort: () -> Unit,
    modifier: Modifier = Modifier,
    region: String = "전체",
    district: String = "전체",
    fontFamily: FontFamily = FontFamily.Default,
) {
    Row(modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(PPSpacing.s8), verticalAlignment = Alignment.CenterVertically) {
        val style = TextStyle(color = PPPalette.mainBlack, fontSize = PPFontSize.title3, fontWeight = FontWeight.Medium, fontFamily = fontFamily, lineHeight = PPFontSize.title3 * 1.551f, letterSpacing = PPTypography.LETTER_SPACING_RATIO.em)
        BasicText(region, style = style, maxLines = 1)
        if (district != "전체") BasicText(district, style = style, maxLines = 1)
        Spacer(Modifier.weight(1f))
        PopPangRegionButton(onClick = onRegion, fontFamily = fontFamily)
        PopPangSortButton(text = sort, onClick = onSort, fontFamily = fontFamily)
    }
}
