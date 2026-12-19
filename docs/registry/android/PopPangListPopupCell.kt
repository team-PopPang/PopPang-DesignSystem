package com.poppang.design.components

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.selection.toggleable
import androidx.compose.foundation.text.BasicText
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clipToBounds
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.StrokeJoin
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.drawscope.withTransform
import androidx.compose.ui.graphics.vector.PathParser
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.clearAndSetSemantics
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.em
import androidx.compose.ui.unit.sp
import com.poppang.design.tokens.PPColor
import com.poppang.design.tokens.PPFontSize
import com.poppang.design.tokens.PPPalette
import com.poppang.design.tokens.PPSpacing
import com.poppang.design.tokens.PPTypography
import java.time.LocalDate
import java.time.format.DateTimeFormatter

/**
 * Poppang Design ListPopupCell(앱 세트). 값은 PopPang-DesignSystem `components/app/list-popup-cell.yaml`이에요.
 * 패키지로 쓰기: `com.poppang.design:poppang-design-android-components`를 받아요. 직접 코딩: 이 파일을 앱에 복사하고 패키지 이름을 앱에 맞게 바꾼 뒤 토큰 artifact `poppang-design-android`만 받아요. 한 앱에 둘을 섞지 않아요.
 * 세로 목록의 팝업 카드예요. 찜 상태는 부르는 쪽이 가져요. 사진 자리에는 앱이 쓰는 이미지 뷰를 넣어요. [fontFamily]에는 앱의 S-CoreDream FontFamily(`R.font`)를 넘겨요.
 */
@Composable
fun PopPangListPopupCell(
    name: String,
    address: String,
    startDate: LocalDate,
    endDate: LocalDate,
    viewCount: Int,
    favoriteCount: Int,
    favorited: Boolean,
    onFavorite: () -> Unit,
    modifier: Modifier = Modifier,
    fontFamily: FontFamily = FontFamily.Default,
    image: @Composable () -> Unit,
) {
    val format = DateTimeFormatter.ofPattern("yy.MM.dd")
    Row(modifier.fillMaxWidth().height(133.dp)) {
        Box(Modifier.size(width = 106.dp, height = 133.dp).clipToBounds().background(PPPalette.mainGray3), propagateMinConstraints = true) { image() }
        Column(Modifier.weight(1f).padding(start = 18.dp).padding(vertical = PPSpacing.s10)) {
            BasicText(
                text = shortAddress(address),
                style = TextStyle(color = PPColor.textPrimary, fontSize = PPFontSize.body4, fontWeight = FontWeight.Normal, fontFamily = fontFamily, lineHeight = PPFontSize.body4 * 1.151f),
            )
            BasicText(
                text = name,
                modifier = Modifier.padding(top = PPSpacing.s5),
                style = TextStyle(color = PPColor.textPrimary, fontSize = PPFontSize.body2, fontWeight = FontWeight.Medium, fontFamily = fontFamily, lineHeight = PPFontSize.body2 * 1.151f),
                maxLines = 1,
                overflow = TextOverflow.Ellipsis,
            )
            BasicText(
                text = "${startDate.format(format)} - ${endDate.format(format)}",
                modifier = Modifier.padding(top = PPSpacing.s5),
                style = TextStyle(color = PPColor.textSecondary, fontSize = PPFontSize.body4, fontWeight = FontWeight.Normal, fontFamily = fontFamily, lineHeight = PPFontSize.body4 * 1.551f, letterSpacing = (-1).sp),
            )
            Spacer(Modifier.weight(1f))
            Row(Modifier.align(Alignment.End), horizontalArrangement = Arrangement.spacedBy(PPSpacing.s5)) {
                Count("조회 $viewCount", viewCount, PPColor.textStrong, fontFamily) { ViewCountIcon(PPSpacing.s12, PPColor.textSecondary) }
                val color = if (favorited) PPColor.brand else PPColor.textSecondary
                Count("찜 $favoriteCount", favoriteCount, color, fontFamily, Modifier.toggleable(value = favorited, role = Role.Checkbox, onValueChange = { onFavorite() })) {
                    FavoriteCountIcon(PPSpacing.s12, color)
                }
            }
        }
    }
}

@Composable
private fun Count(label: String, value: Int, color: Color, fontFamily: FontFamily, modifier: Modifier = Modifier, icon: @Composable () -> Unit) {
    Row(modifier.semantics(mergeDescendants = true) { contentDescription = label }, horizontalArrangement = Arrangement.spacedBy(PPSpacing.s5), verticalAlignment = Alignment.CenterVertically) {
        icon()
        BasicText(text = "$value", modifier = Modifier.clearAndSetSemantics {}, style = TextStyle(color = color, fontSize = PPFontSize.caption3, fontWeight = FontWeight.Normal, fontFamily = fontFamily, lineHeight = PPFontSize.caption3 * 1.551f, letterSpacing = PPTypography.LETTER_SPACING_RATIO.em))
    }
}

/** 공백으로 나눈 앞 두 낱말이에요. */
private fun shortAddress(address: String): String = address.split(" ").take(2).joinToString(" ")

/** 조회 수 아이콘(45 × 33 격자). */
@Composable
private fun ViewCountIcon(size: Dp, color: Color) {
    Canvas(Modifier.size(size)) {
        val ratio = minOf(this.size.width / 45f, this.size.height / 33f)
        withTransform({
            translate((this@Canvas.size.width - 45f * ratio) / 2, (this@Canvas.size.height - 33f * ratio) / 2)
            scale(ratio, ratio, Offset.Zero)
        }) {
            drawPath(svgPath("M 1.6 16.5 C 1.6 12.2 10.4 1.4 22.5 1.4 C 34.6 1.4 43.4 12.2 43.4 16.5 C 43.4 20.8 34.6 31.6 22.5 31.6 C 10.4 31.6 1.6 20.8 1.6 16.5 Z"), color, style = Stroke(3f, cap = StrokeCap.Round, join = StrokeJoin.Round))
            drawPath(svgPath("M 22.5 8.2 C 27 8.2 30.6 11.8 30.6 16.3 C 30.6 20.8 27 24.4 22.5 24.4 C 18 24.4 14.4 20.8 14.4 16.3 C 14.4 11.8 18 8.2 22.5 8.2 Z"), color, style = Stroke(3f, cap = StrokeCap.Round, join = StrokeJoin.Round))
        }
    }
}

/** 찜 수 아이콘(40 × 37 격자). */
@Composable
private fun FavoriteCountIcon(size: Dp, color: Color) {
    Canvas(Modifier.size(size)) {
        val ratio = minOf(this.size.width / 40f, this.size.height / 37f)
        withTransform({
            translate((this@Canvas.size.width - 40f * ratio) / 2, (this@Canvas.size.height - 37f * ratio) / 2)
            scale(ratio, ratio, Offset.Zero)
        }) {
            drawPath(svgPath("M 20 5.2 C 17.4 1.6 13.8 -0.2 10.4 0.1 C 4.6 0.4 0 5 0 11.4 C 0 15.6 1.8 18.6 4.6 21.6 C 9.4 26.6 14.6 31.4 20 36.8 C 25.4 31.4 30.6 26.6 35.4 21.6 C 38.2 18.6 40 15.6 40 11.4 C 40 5 35.4 0.4 29.6 0.1 C 26.2 -0.2 22.6 1.6 20 5.2 Z"), color)
        }
    }
}

private fun svgPath(data: String): Path = PathParser().parsePathString(data).toPath()
