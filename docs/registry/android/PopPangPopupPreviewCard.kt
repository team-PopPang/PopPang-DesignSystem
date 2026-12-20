package com.poppang.design.components

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.selection.toggleable
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicText
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Paint
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.StrokeJoin
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.drawscope.withTransform
import androidx.compose.ui.graphics.nativeCanvas
import androidx.compose.ui.graphics.toArgb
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
import com.poppang.design.tokens.PPColor
import com.poppang.design.tokens.PPFontSize
import com.poppang.design.tokens.PPPalette
import com.poppang.design.tokens.PPRadius
import com.poppang.design.tokens.PPSpacing
import java.time.LocalDate
import java.time.format.DateTimeFormatter

/**
 * Poppang Design PopupPreviewCard(앱 세트). 값은 PopPang-DesignSystem `components/app/popup-preview-card.yaml`이에요.
 * 패키지로 쓰기: `com.poppang.design:poppang-design-android-components`를 받아요. 직접 코딩: 이 파일을 앱에 복사하고 패키지 이름을 앱에 맞게 바꾼 뒤 토큰 artifact `poppang-design-android`만 받아요. 한 앱에 둘을 섞지 않아요.
 * 찜 상태는 부르는 쪽이 가져요. 사진 자리에는 앱이 쓰는 이미지 뷰를 넣어요. 직접 코딩할 때는 Badge 파일도 함께 복사해요. [fontFamily]에는 앱의 S-CoreDream FontFamily(`R.font`)를 넘겨요.
 */
@Composable
fun PopPangPopupPreviewCard(
    name: String,
    region: String,
    startDate: LocalDate,
    endDate: LocalDate,
    favorited: Boolean,
    onFavorite: () -> Unit,
    onDetail: () -> Unit,
    onClose: () -> Unit,
    modifier: Modifier = Modifier,
    category: String? = null,
    fontFamily: FontFamily = FontFamily.Default,
    image: @Composable () -> Unit,
) {
    val format = DateTimeFormatter.ofPattern("yy.MM.dd")
    val rounded = RoundedCornerShape(PPRadius.medium)
    Column(
        modifier = modifier
            .fillMaxWidth()
            .softShadow(corner = 18.dp, blur = 28.dp, y = PPSpacing.s4, alpha = 0.12f)
            .background(PPColor.background, RoundedCornerShape(18.dp))
            .padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp),
    ) {
        Row(horizontalArrangement = Arrangement.spacedBy(14.dp)) {
            Box(Modifier.size(width = 72.dp, height = 92.dp).clip(RoundedCornerShape(PPSpacing.s8)).background(PPPalette.mainGray3), propagateMinConstraints = true) { image() }
            Column(Modifier.weight(1f).height(92.dp), verticalArrangement = Arrangement.spacedBy(PPSpacing.s8)) {
                Row(horizontalArrangement = Arrangement.spacedBy(PPSpacing.s4)) {
                    if (category != null) PopPangBadge(category, fontFamily = fontFamily)
                    PopPangBadge(region, tone = PopPangBadgeTone.Neutral, fontFamily = fontFamily)
                }
                BasicText(
                    text = name,
                    modifier = Modifier.weight(1f),
                    style = TextStyle(color = PPColor.textPrimary, fontSize = 16.sp, fontWeight = FontWeight.ExtraBold, fontFamily = fontFamily, lineHeight = 16.sp * 1.151f),
                    maxLines = 2,
                    overflow = TextOverflow.Ellipsis,
                )
                BasicText(
                    text = "${startDate.format(format)} ~ ${endDate.format(format)}",
                    style = TextStyle(color = PPColor.textSecondary, fontSize = PPFontSize.body3, fontWeight = FontWeight.Normal, fontFamily = fontFamily, lineHeight = PPFontSize.body3 * 1.151f),
                    maxLines = 1,
                )
            }
            Box(
                modifier = Modifier
                    .size(PPSpacing.s24)
                    .clickable(role = Role.Button, onClick = onClose)
                    .semantics { contentDescription = "닫기" },
                contentAlignment = Alignment.Center,
            ) { CloseIcon(PPSpacing.s12, PPColor.textSecondary) }
        }
        Row(horizontalArrangement = Arrangement.spacedBy(PPSpacing.s8)) {
            Box(
                modifier = Modifier
                    .size(43.dp)
                    .clip(rounded)
                    .border(1.dp, if (favorited) PPColor.brand else PPColor.divider, rounded)
                    .toggleable(value = favorited, role = Role.Checkbox, onValueChange = { onFavorite() })
                    .semantics { contentDescription = "찜하기" },
                contentAlignment = Alignment.Center,
            ) {
                if (favorited) HeartFillIcon(PPSpacing.s20, PPColor.brand) else HeartIcon(PPSpacing.s20, PPColor.textPrimary)
            }
            Box(
                modifier = Modifier
                    .weight(1f)
                    .height(43.dp)
                    .clip(rounded)
                    .background(PPColor.brand)
                    .clickable(role = Role.Button, onClick = onDetail),
                contentAlignment = Alignment.Center,
            ) {
                BasicText(text = "상세보기", style = TextStyle(color = PPColor.background, fontSize = PPFontSize.body1, fontWeight = FontWeight.Bold, fontFamily = fontFamily))
            }
        }
    }
}

/** iOS 그림자와 같은 흐림이에요. */
private fun Modifier.softShadow(corner: Dp, blur: Dp, y: Dp, alpha: Float): Modifier = drawBehind {
    val shadow = Paint().asFrameworkPaint().apply {
        color = PPColor.background.toArgb()
        setShadowLayer(blur.toPx() / 2, 0f, y.toPx(), PPColor.textStrong.copy(alpha = alpha).toArgb())
    }
    val radius = minOf(corner.toPx(), size.minDimension / 2)
    drawContext.canvas.nativeCanvas.drawRoundRect(0f, 0f, size.width, size.height, radius, radius, shadow)
}

/** 닫기 아이콘(24 × 24 격자). */
@Composable
private fun CloseIcon(size: Dp, color: Color) {
    Canvas(Modifier.size(size)) {
        val ratio = minOf(this.size.width / 24f, this.size.height / 24f)
        withTransform({
            translate((this@Canvas.size.width - 24f * ratio) / 2, (this@Canvas.size.height - 24f * ratio) / 2)
            scale(ratio, ratio, Offset.Zero)
        }) {
            drawPath(svgPath("M 2 2 L 22 22 M 22 2 L 2 22"), color, style = Stroke(2.8f, cap = StrokeCap.Round, join = StrokeJoin.Round))
        }
    }
}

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
