package com.poppang.design.components

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.CircleShape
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
import androidx.compose.ui.semantics.clearAndSetSemantics
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.semantics.stateDescription
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import com.poppang.design.tokens.PPColor
import com.poppang.design.tokens.PPFontSize
import com.poppang.design.tokens.PPSpacing

/** [Menu]는 글자와 화살표, [Icon]은 필터 그림만 보여요. */
enum class PopPangFilterChipType { Menu, Icon }

/**
 * Poppang Design FilterChip(앱 세트). 값은 PopPang-DesignSystem `components/app/filter-chip.yaml`이에요.
 * 패키지로 쓰기: `com.poppang.design:poppang-design-android-components`를 받아요. 직접 코딩: 이 파일을 앱에 복사하고 패키지 이름을 앱에 맞게 바꾼 뒤 토큰 artifact `poppang-design-android`만 받아요. 한 앱에 둘을 섞지 않아요.
 * 고른 값은 부르는 쪽이 가져요. `icon`은 글자 없이 필터 그림만 보여요. [fontFamily]에는 앱의 S-CoreDream FontFamily(`R.font`)를 넘겨요.
 */
@Composable
fun PopPangFilterChip(
    label: String,
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
    type: PopPangFilterChipType = PopPangFilterChipType.Menu,
    selected: Boolean = false,
    expanded: Boolean = false,
    fontFamily: FontFamily = FontFamily.Default,
) {
    val color = if (selected) PPColor.brand else PPColor.textPrimary
    Row(
        modifier = modifier
            .softShadow(corner = 30.dp, blur = PPSpacing.s8, y = 1.dp, alpha = 0.06f)
            .height(30.dp)
            .then(if (type == PopPangFilterChipType.Icon) Modifier.width(35.dp) else Modifier)
            .clip(CircleShape)
            .background(if (selected) PPColor.brandSubtle else PPColor.background)
            .then(if (selected) Modifier.border(1.dp, PPColor.brand, CircleShape) else Modifier)
            .clickable(role = Role.Button, onClick = onClick)
            .semantics {
                contentDescription = label
                if (selected) stateDescription = "적용됨"
            }
            .padding(horizontal = if (type == PopPangFilterChipType.Icon) 0.dp else PPSpacing.s12),
        horizontalArrangement = Arrangement.spacedBy(PPSpacing.s4, Alignment.CenterHorizontally),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        if (type == PopPangFilterChipType.Icon) {
            FilterIcon(16.dp, color)
        } else {
            BasicText(
                text = label,
                modifier = Modifier.clearAndSetSemantics {},
                style = TextStyle(color = color, fontSize = PPFontSize.body3, fontWeight = FontWeight.Medium, fontFamily = fontFamily),
                maxLines = 1,
            )
            if (expanded) ChevronUpIcon(PPSpacing.s10, color) else ChevronDownIcon(PPSpacing.s10, color)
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

/** 아래 화살표 아이콘(24 × 24 격자). */
@Composable
private fun ChevronDownIcon(size: Dp, color: Color) {
    Canvas(Modifier.size(size)) {
        val ratio = minOf(this.size.width / 24f, this.size.height / 24f)
        withTransform({
            translate((this@Canvas.size.width - 24f * ratio) / 2, (this@Canvas.size.height - 24f * ratio) / 2)
            scale(ratio, ratio, Offset.Zero)
        }) {
            drawPath(svgPath("M 2.6 7.4 L 12 16.6 L 21.4 7.4"), color, style = Stroke(3.2f, cap = StrokeCap.Round, join = StrokeJoin.Round))
        }
    }
}

/** 위 화살표 아이콘(24 × 24 격자). */
@Composable
private fun ChevronUpIcon(size: Dp, color: Color) {
    Canvas(Modifier.size(size)) {
        val ratio = minOf(this.size.width / 24f, this.size.height / 24f)
        withTransform({
            translate((this@Canvas.size.width - 24f * ratio) / 2, (this@Canvas.size.height - 24f * ratio) / 2)
            scale(ratio, ratio, Offset.Zero)
        }) {
            drawPath(svgPath("M 2.6 16.6 L 12 7.4 L 21.4 16.6"), color, style = Stroke(3.2f, cap = StrokeCap.Round, join = StrokeJoin.Round))
        }
    }
}

/** 필터 아이콘(24 × 24 격자). */
@Composable
private fun FilterIcon(size: Dp, color: Color) {
    Canvas(Modifier.size(size)) {
        val ratio = minOf(this.size.width / 24f, this.size.height / 24f)
        withTransform({
            translate((this@Canvas.size.width - 24f * ratio) / 2, (this@Canvas.size.height - 24f * ratio) / 2)
            scale(ratio, ratio, Offset.Zero)
        }) {
            drawPath(svgPath("M 2.5 5.2 L 12.9 5.2 M 18.7 5.2 L 21.5 5.2 M 2.5 12 L 5.3 12 M 11.1 12 L 21.5 12 M 2.5 18.8 L 12.9 18.8 M 18.7 18.8 L 21.5 18.8"), color, style = Stroke(2.2f, cap = StrokeCap.Round, join = StrokeJoin.Round))
            drawPath(svgPath("M 15.8 3.1 C 17 3.1 17.9 4 17.9 5.2 C 17.9 6.4 17 7.3 15.8 7.3 C 14.6 7.3 13.7 6.4 13.7 5.2 C 13.7 4 14.6 3.1 15.8 3.1 Z M 8.2 9.9 C 9.4 9.9 10.3 10.8 10.3 12 C 10.3 13.2 9.4 14.1 8.2 14.1 C 7 14.1 6.1 13.2 6.1 12 C 6.1 10.8 7 9.9 8.2 9.9 Z M 15.8 16.7 C 17 16.7 17.9 17.6 17.9 18.8 C 17.9 20 17 20.9 15.8 20.9 C 14.6 20.9 13.7 20 13.7 18.8 C 13.7 17.6 14.6 16.7 15.8 16.7 Z"), color, style = Stroke(1.4f, cap = StrokeCap.Round, join = StrokeJoin.Round))
        }
    }
}

private fun svgPath(data: String): Path = PathParser().parsePathString(data).toPath()
