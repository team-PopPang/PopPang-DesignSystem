package com.poppang.design.components

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.selection.toggleable
import androidx.compose.foundation.text.BasicText
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.BlurredEdgeTreatment
import androidx.compose.ui.draw.blur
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
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.poppang.design.tokens.PPFontSize
import com.poppang.design.tokens.PPPalette
import com.poppang.design.tokens.PPSpacing
import java.time.LocalDate
import java.time.format.DateTimeFormatter

/**
 * Poppang Design GridPopupCell(앱 세트). 값은 PopPang-DesignSystem `components/app/grid-popup-cell.yaml`이에요.
 * 패키지로 쓰기: `com.poppang.design:poppang-design-android-components`를 받아요. 직접 코딩: 이 파일을 앱에 복사하고 패키지 이름을 앱에 맞게 바꾼 뒤 토큰 artifact `poppang-design-android`만 받아요. 한 앱에 둘을 섞지 않아요.
 * 필터 결과의 팝업 카드예요. 두 줄 격자의 칸 폭을 꽉 채워요. 찜 상태는 부르는 쪽이 가져요. 사진 자리에는 앱이 쓰는 이미지 뷰를 넣어요. [fontFamily]에는 앱의 S-CoreDream FontFamily(`R.font`)를 넘겨요.
 */
@Composable
fun PopPangGridPopupCell(
    name: String,
    address: String,
    startDate: LocalDate,
    endDate: LocalDate,
    favorited: Boolean,
    onFavorite: () -> Unit,
    modifier: Modifier = Modifier,
    fontFamily: FontFamily = FontFamily.Default,
    image: @Composable () -> Unit,
) {
    Column(modifier.fillMaxWidth()) {
        Box(Modifier.fillMaxWidth().height(217.dp).clipToBounds().background(PPPalette.mainGray4)) {
            Box(Modifier.matchParentSize(), propagateMinConstraints = true) { image() }
            Box(
                Modifier
                    .align(Alignment.TopEnd)
                    .toggleable(value = favorited, role = Role.Checkbox, onValueChange = { onFavorite() })
                    .semantics { contentDescription = "찜" }
                    .padding(PPSpacing.s10),
            ) {
                // 하트 모양을 따라가는 옅은 그림자예요.
                Box(Modifier.offset(y = 1.dp).blur(3.dp, BlurredEdgeTreatment.Unbounded)) { Heart(favorited, PPPalette.mainBlack.copy(alpha = 0.25f)) }
                Heart(favorited, if (favorited) PPPalette.mainOrange else PPPalette.subWhite)
            }
        }
        val format = DateTimeFormatter.ofPattern("yy.MM.dd")
        BasicText(
            text = shortAddress(address),
            modifier = Modifier.padding(top = PPSpacing.s10),
            style = TextStyle(color = PPPalette.mainBlack, fontSize = PPFontSize.body4, fontWeight = FontWeight.Normal, fontFamily = fontFamily, lineHeight = PPFontSize.body4 * 1.151f),
        )
        BasicText(
            text = name,
            modifier = Modifier.padding(top = PPSpacing.s5),
            style = TextStyle(color = PPPalette.mainBlack, fontSize = PPFontSize.body2, fontWeight = FontWeight.Medium, fontFamily = fontFamily, lineHeight = PPFontSize.body2 * 1.151f),
            maxLines = 1,
            overflow = TextOverflow.Ellipsis,
        )
        BasicText(
            text = "${startDate.format(format)} - ${endDate.format(format)}",
            modifier = Modifier.padding(top = PPSpacing.s5),
            style = TextStyle(color = PPPalette.mainGray, fontSize = PPFontSize.body4, fontWeight = FontWeight.Normal, fontFamily = fontFamily, lineHeight = PPFontSize.body4 * 1.551f, letterSpacing = (-1).sp),
        )
    }
}

@Composable
private fun Heart(filled: Boolean, color: Color) {
    if (filled) HeartFillIcon(25.dp, color) else HeartIcon(25.dp, color)
}

/** 공백으로 나눈 앞 두 낱말이에요. */
private fun shortAddress(address: String): String = address.split(" ").take(2).joinToString(" ")

/** 찜 하트 아이콘(81 × 80 격자). */
@Composable
private fun HeartIcon(size: Dp, color: Color) {
    Canvas(Modifier.size(size)) {
        val ratio = minOf(this.size.width / 81f, this.size.height / 80f)
        withTransform({
            translate((this@Canvas.size.width - 81f * ratio) / 2, (this@Canvas.size.height - 80f * ratio) / 2)
            scale(ratio, ratio, Offset.Zero)
        }) {
            drawPath(svgPath("M 41 15.6 C 33.3 7.4 19.6 7.2 11.9 15.6 C 5.3 23.2 5.5 35.5 12.4 43.4 L 37.3 68.8 C 39.3 70.8 42.7 70.8 44.7 68.8 L 69.6 43.4 C 76.5 35.5 76.7 23.2 70.1 15.6 C 62.4 7.2 48.7 7.4 41 15.6 Z"), color, style = Stroke(4f, cap = StrokeCap.Round, join = StrokeJoin.Round))
        }
    }
}

/** 채운 찜 하트 아이콘(81 × 80 격자). */
@Composable
private fun HeartFillIcon(size: Dp, color: Color) {
    Canvas(Modifier.size(size)) {
        val ratio = minOf(this.size.width / 81f, this.size.height / 80f)
        withTransform({
            translate((this@Canvas.size.width - 81f * ratio) / 2, (this@Canvas.size.height - 80f * ratio) / 2)
            scale(ratio, ratio, Offset.Zero)
        }) {
            drawPath(svgPath("M 41 15.6 C 33.3 7.4 19.6 7.2 11.9 15.6 C 5.3 23.2 5.5 35.5 12.4 43.4 L 37.3 68.8 C 39.3 70.8 42.7 70.8 44.7 68.8 L 69.6 43.4 C 76.5 35.5 76.7 23.2 70.1 15.6 C 62.4 7.2 48.7 7.4 41 15.6 Z"), color)
            drawPath(svgPath("M 41 15.6 C 33.3 7.4 19.6 7.2 11.9 15.6 C 5.3 23.2 5.5 35.5 12.4 43.4 L 37.3 68.8 C 39.3 70.8 42.7 70.8 44.7 68.8 L 69.6 43.4 C 76.5 35.5 76.7 23.2 70.1 15.6 C 62.4 7.2 48.7 7.4 41 15.6 Z"), color, style = Stroke(4f, cap = StrokeCap.Round, join = StrokeJoin.Round))
        }
    }
}

private fun svgPath(data: String): Path = PathParser().parsePathString(data).toPath()
