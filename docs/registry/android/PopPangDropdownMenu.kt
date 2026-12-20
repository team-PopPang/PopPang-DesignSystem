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
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.selection.toggleable
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicText
import androidx.compose.foundation.verticalScroll
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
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
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import com.poppang.design.tokens.PPColor
import com.poppang.design.tokens.PPFontSize
import com.poppang.design.tokens.PPPalette
import com.poppang.design.tokens.PPRadius
import com.poppang.design.tokens.PPSpacing

/**
 * Poppang Design DropdownMenu(앱 세트). 값은 PopPang-DesignSystem `components/app/dropdown-menu.yaml`이에요.
 * 패키지로 쓰기: `com.poppang.design:poppang-design-android-components`를 받아요. 직접 코딩: 이 파일을 앱에 복사하고 패키지 이름을 앱에 맞게 바꾼 뒤 토큰 artifact `poppang-design-android`만 받아요. 한 앱에 둘을 섞지 않아요.
 * 고르는 중인 값은 메뉴가 가지고 있다가 적용을 누르면 알려 줘요. 메뉴를 띄우고 닫는 일은 부르는 쪽이 해요. [fontFamily]에는 앱의 S-CoreDream FontFamily(`R.font`)를 넘겨요.
 */
@Composable
fun <T> PopPangDropdownMenu(
    options: List<Pair<T, String>>,
    selected: Set<T>,
    onApply: (Set<T>) -> Unit,
    modifier: Modifier = Modifier,
    fontFamily: FontFamily = FontFamily.Default,
) {
    var draft by remember { mutableStateOf(selected) }
    val shape = RoundedCornerShape(14.dp)
    Column(
        modifier = modifier
            .width(220.dp)
            .softShadow(corner = 14.dp, blur = PPSpacing.s24, y = PPSpacing.s4, alpha = 0.12f)
            .background(PPColor.background, shape)
            .border(1.dp, PPColor.divider, shape)
            .padding(PPSpacing.s8),
    ) {
        Column(Modifier.heightIn(max = 252.dp).verticalScroll(rememberScrollState())) {
            options.forEach { (value, label) ->
                val on = value in draft
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(42.dp)
                        .toggleable(value = on, role = Role.Checkbox) { draft = if (it) draft + value else draft - value }
                        .padding(horizontal = PPSpacing.s12),
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    BasicText(
                        text = label,
                        modifier = Modifier.weight(1f),
                        style = TextStyle(color = if (on) PPColor.brand else PPColor.textPrimary, fontSize = PPFontSize.body1, fontWeight = if (on) FontWeight.Medium else FontWeight.Normal, fontFamily = fontFamily),
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis,
                    )
                    if (on) CheckIcon(PPSpacing.s12, PPColor.brand)
                }
            }
        }
        Row(Modifier.padding(top = 6.dp), horizontalArrangement = Arrangement.spacedBy(6.dp)) {
            FooterButton("초기화", PPColor.textPrimary, PPPalette.mainWhite, FontWeight.Medium, fontFamily, Modifier.width(70.dp)) { draft = emptySet() }
            FooterButton("${draft.size}개 적용", PPColor.background, PPColor.brand, FontWeight.Bold, fontFamily, Modifier.weight(1f)) { onApply(draft) }
        }
    }
}

@Composable
private fun FooterButton(text: String, color: Color, background: Color, weight: FontWeight, fontFamily: FontFamily, modifier: Modifier, onClick: () -> Unit) {
    Box(
        modifier = modifier
            .height(40.dp)
            .clip(RoundedCornerShape(PPRadius.medium))
            .background(background)
            .clickable(role = Role.Button, onClick = onClick),
        contentAlignment = Alignment.Center,
    ) {
        BasicText(text = text, style = TextStyle(color = color, fontSize = PPFontSize.body2, fontWeight = weight, fontFamily = fontFamily), maxLines = 1)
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

/** 체크 아이콘(24 × 24 격자). */
@Composable
private fun CheckIcon(size: Dp, color: Color) {
    Canvas(Modifier.size(size)) {
        val ratio = minOf(this.size.width / 24f, this.size.height / 24f)
        withTransform({
            translate((this@Canvas.size.width - 24f * ratio) / 2, (this@Canvas.size.height - 24f * ratio) / 2)
            scale(ratio, ratio, Offset.Zero)
        }) {
            drawPath(svgPath("M 2.4 13.6 L 9 21.6 L 21.6 2.4"), color, style = Stroke(3f, cap = StrokeCap.Round, join = StrokeJoin.Round))
        }
    }
}

private fun svgPath(data: String): Path = PathParser().parsePathString(data).toPath()
