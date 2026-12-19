package com.poppang.design.components

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.text.BasicText
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clipToBounds
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.StrokeJoin
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.drawscope.withTransform
import androidx.compose.ui.graphics.vector.PathParser
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import com.poppang.design.tokens.PPFontSize
import com.poppang.design.tokens.PPPalette
import com.poppang.design.tokens.PPSpacing

/**
 * Poppang Design BestPopupCell(앱 세트). 값은 PopPang-DesignSystem `components/app/best-popup-cell.yaml`이에요.
 * 패키지로 쓰기: `com.poppang.design:poppang-design-android-components`를 받아요. 직접 코딩: 이 파일을 앱에 복사하고 패키지 이름을 앱에 맞게 바꾼 뒤 토큰 artifact `poppang-design-android`만 받아요. 한 앱에 둘을 섞지 않아요.
 * 추천 팝업 카드예요. 주소는 앞 두 낱말만 보여요. 사진 자리에는 앱이 쓰는 이미지 뷰를 넣어요. [fontFamily]에는 앱의 S-CoreDream FontFamily(`R.font`)를 넘겨요.
 */
@Composable
fun PopPangBestPopupCell(
    name: String,
    address: String,
    modifier: Modifier = Modifier,
    fontFamily: FontFamily = FontFamily.Default,
    image: @Composable () -> Unit,
) {
    Box(modifier.size(width = 194.dp, height = 271.dp).clipToBounds().background(PPPalette.mainGray4), contentAlignment = Alignment.BottomStart) {
        Box(Modifier.matchParentSize(), propagateMinConstraints = true) { image() }
        Box(
            Modifier.fillMaxWidth().height(100.dp).background(
                Brush.verticalGradient(
                    0f to PPPalette.mainBlack.copy(alpha = 0f),
                    0.52f to PPPalette.mainBlack.copy(alpha = 0.5f),
                    0.83f to PPPalette.mainBlack,
                ),
            ),
        )
        Column(Modifier.padding(11.dp), verticalArrangement = Arrangement.spacedBy(PPSpacing.s8)) {
            BasicText(
                text = name,
                style = TextStyle(color = PPPalette.subWhite, fontSize = PPFontSize.body1, fontWeight = FontWeight.Bold, fontFamily = fontFamily, lineHeight = PPFontSize.body1 * 1.151f),
                maxLines = 1,
                overflow = TextOverflow.Ellipsis,
            )
            Row(horizontalArrangement = Arrangement.spacedBy(2.dp), verticalAlignment = Alignment.CenterVertically) {
                AddressIcon(15.dp, PPPalette.mainGray5)
                BasicText(shortAddress(address), style = TextStyle(color = PPPalette.mainGray5, fontSize = PPFontSize.body4, fontWeight = FontWeight.Medium, fontFamily = fontFamily, lineHeight = PPFontSize.body4 * 1.151f))
            }
        }
    }
}

/** 공백으로 나눈 앞 두 낱말이에요. */
private fun shortAddress(address: String): String = address.split(" ").take(2).joinToString(" ")

/** 주소 아이콘(40 × 57 격자). */
@Composable
private fun AddressIcon(size: Dp, color: Color) {
    Canvas(Modifier.size(size)) {
        val ratio = minOf(this.size.width / 40f, this.size.height / 57f)
        withTransform({
            translate((this@Canvas.size.width - 40f * ratio) / 2, (this@Canvas.size.height - 57f * ratio) / 2)
            scale(ratio, ratio, Offset.Zero)
        }) {
            drawPath(svgPath("M 20 55.6 C 14.3 50.8 1.4 35.6 1.4 22.2 C 1.4 11.6 9.8 3.5 20 3.5 C 30.2 3.5 38.6 11.6 38.6 22.2 C 38.6 35.6 25.7 50.8 20 55.6 Z"), color, style = Stroke(2.9f, cap = StrokeCap.Round, join = StrokeJoin.Round))
            drawPath(svgPath("M 20 14.5 C 24.7 14.5 28.5 18.8 28.5 24 C 28.5 29.2 24.7 33.5 20 33.5 C 15.3 33.5 11.5 29.2 11.5 24 C 11.5 18.8 15.3 14.5 20 14.5 Z"), color, style = Stroke(2.9f, cap = StrokeCap.Round, join = StrokeJoin.Round))
        }
    }
}

private fun svgPath(data: String): Path = PathParser().parsePathString(data).toPath()
