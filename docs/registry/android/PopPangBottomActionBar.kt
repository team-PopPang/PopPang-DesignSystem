package com.poppang.design.components

import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.tween
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsPressedAsState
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
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.StrokeJoin
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.drawscope.withTransform
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.graphics.vector.PathParser
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.clearAndSetSemantics
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.LineHeightStyle
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import com.poppang.design.tokens.PPColor
import com.poppang.design.tokens.PPFontSize
import com.poppang.design.tokens.PPRadius
import com.poppang.design.tokens.PPSpacing

/**
 * Poppang Design BottomActionBar(앱 세트). 값은 PopPang-DesignSystem `components/app/bottom-action-bar.yaml`이에요.
 * 패키지로 쓰기: `com.poppang.design:poppang-design-android-components`를 받아요. 직접 코딩: 이 파일을 앱에 복사하고 패키지 이름을 앱에 맞게 바꾼 뒤 토큰 artifact `poppang-design-android`만 받아요. 한 앱에 둘을 섞지 않아요.
 * 찜 상태는 부르는 쪽이 가져요. 아래 안전 영역은 부르는 쪽이 더해요. [fontFamily]에는 앱의 S-CoreDream FontFamily(`R.font`)를 넘겨요.
 */
@Composable
fun PopPangBottomActionBar(
    actionText: String,
    onAction: () -> Unit,
    favoriteCount: Int,
    favorited: Boolean,
    onFavorite: () -> Unit,
    modifier: Modifier = Modifier,
    fontFamily: FontFamily = FontFamily.Default,
) {
    val interaction = remember { MutableInteractionSource() }
    val pressed by interaction.collectIsPressedAsState()
    val scale by animateFloatAsState(if (pressed) 0.95f else 1f, tween(100), label = "PopPangBottomActionBarScale")
    Row(
        modifier = modifier
            .fillMaxWidth()
            .background(PPColor.backgroundSecondary)
            .padding(start = PPSpacing.screenHorizontal, top = PPSpacing.s10, end = 25.dp, bottom = PPSpacing.s10),
        horizontalArrangement = Arrangement.spacedBy(PPSpacing.s20),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Box(
            modifier = Modifier
                .weight(1f)
                .graphicsLayer {
                    scaleX = scale
                    scaleY = scale
                    alpha = if (pressed) 0.85f else 1f
                }
                .height(40.dp)
                .background(PPColor.brand, RoundedCornerShape(PPRadius.small))
                .clickable(interactionSource = interaction, indication = null, role = Role.Button, onClick = onAction),
            contentAlignment = Alignment.Center,
        ) {
            BasicText(text = actionText, style = TextStyle(color = PPColor.textOnBrand, fontSize = PPFontSize.body4, fontWeight = FontWeight.Medium, fontFamily = fontFamily), maxLines = 1)
        }
        Column(
            modifier = Modifier
                .toggleable(value = favorited, role = Role.Checkbox, onValueChange = { onFavorite() })
                .semantics { contentDescription = "찜 $favoriteCount" },
            verticalArrangement = Arrangement.spacedBy(2.dp),
            horizontalAlignment = Alignment.CenterHorizontally,
        ) {
            if (favorited) HeartFillIcon(25.dp, PPColor.brand) else HeartIcon(25.dp, PPColor.textStrong)
            BasicText(
                text = "$favoriteCount",
                modifier = Modifier.clearAndSetSemantics {},
                style = TextStyle(color = PPColor.textPrimary, fontSize = PPFontSize.body4, fontWeight = FontWeight.Medium, fontFamily = fontFamily, lineHeight = PPFontSize.body4 * 1.25f, lineHeightStyle = fullLineHeight),
                maxLines = 1,
            )
        }
    }
}

/** 첫 줄 위와 마지막 줄 아래도 줄 높이만큼 차지해요. iOS와 높이를 맞춰요. */
private val fullLineHeight = LineHeightStyle(alignment = LineHeightStyle.Alignment.Center, trim = LineHeightStyle.Trim.None)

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
