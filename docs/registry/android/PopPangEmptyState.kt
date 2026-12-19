package com.poppang.design.components

import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.tween
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsPressedAsState
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.text.BasicText
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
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
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.em
import com.poppang.design.tokens.PPColor
import com.poppang.design.tokens.PPFontSize
import com.poppang.design.tokens.PPSpacing
import com.poppang.design.tokens.PPTypography

/**
 * Poppang Design EmptyState(앱 세트). 값은 PopPang-DesignSystem `components/app/empty-state.yaml`이에요.
 * 패키지로 쓰기: `com.poppang.design:poppang-design-android-components`를 받아요. 직접 코딩: 이 파일을 앱에 복사하고 패키지 이름을 앱에 맞게 바꾼 뒤 토큰 artifact `poppang-design-android`만 받아요. 한 앱에 둘을 섞지 않아요.
 * 할 수 있는 일이 있을 때만 버튼을 둬요. 그림을 넘기지 않으면 안내 그림이 나와요. [fontFamily]에는 앱의 S-CoreDream FontFamily(`R.font`)를 넘겨요.
 */
@Composable
fun PopPangEmptyState(
    title: String,
    modifier: Modifier = Modifier,
    actionLabel: String? = null,
    onAction: (() -> Unit)? = null,
    fontFamily: FontFamily = FontFamily.Default,
    icon: @Composable () -> Unit = { NoticeIcon(50.dp, PPColor.textTertiary) },
) {
    Column(modifier.fillMaxWidth(), horizontalAlignment = Alignment.CenterHorizontally) {
        icon()
        BasicText(
            text = title,
            modifier = Modifier.padding(top = PPSpacing.s10),
            style = TextStyle(color = PPColor.textPrimary, fontSize = PPFontSize.body2, fontWeight = FontWeight.Medium, fontFamily = fontFamily, lineHeight = PPFontSize.body2 * 1.551f, letterSpacing = PPTypography.LETTER_SPACING_RATIO.em, textAlign = TextAlign.Center),
        )
        if (actionLabel != null && onAction != null) ActionButton(actionLabel, onAction, fontFamily)
    }
}

/** 누르면 살짝 작아지고 흐려져요. */
@Composable
private fun ActionButton(label: String, onClick: () -> Unit, fontFamily: FontFamily) {
    val interaction = remember { MutableInteractionSource() }
    val pressed by interaction.collectIsPressedAsState()
    val scale by animateFloatAsState(if (pressed) 0.95f else 1f, tween(100), label = "PopPangEmptyStateScale")
    Box(
        modifier = Modifier
            .padding(top = 16.dp)
            .graphicsLayer {
                scaleX = scale
                scaleY = scale
                alpha = if (pressed) 0.85f else 1f
            }
            .height(40.dp)
            .clip(CircleShape)
            .background(PPColor.brand)
            .clickable(interactionSource = interaction, indication = null, role = Role.Button, onClick = onClick)
            .padding(horizontal = PPSpacing.s20),
        contentAlignment = Alignment.Center,
    ) {
        BasicText(text = label, style = TextStyle(color = PPColor.background, fontSize = PPFontSize.body2, fontWeight = FontWeight.Medium, fontFamily = fontFamily))
    }
}

/** 안내 아이콘(200 × 200 격자). */
@Composable
private fun NoticeIcon(size: Dp, color: Color) {
    Canvas(Modifier.size(size)) {
        val ratio = minOf(this.size.width / 200f, this.size.height / 200f)
        withTransform({
            translate((this@Canvas.size.width - 200f * ratio) / 2, (this@Canvas.size.height - 200f * ratio) / 2)
            scale(ratio, ratio, Offset.Zero)
        }) {
            drawPath(svgPath("M 100 25 C 141.4 25 175 58.6 175 100 C 175 141.4 141.4 175 100 175 C 58.6 175 25 141.4 25 100 C 25 58.6 58.6 25 100 25 Z"), color, style = Stroke(12.5f, cap = StrokeCap.Round, join = StrokeJoin.Round))
            drawPath(svgPath("M 97 56.2 C 102.2 56.2 106.4 60.4 106.4 65.6 C 106.4 70.8 102.2 75 97 75 C 91.8 75 87.6 70.8 87.6 65.6 C 87.6 60.4 91.8 56.2 97 56.2 Z"), color)
            drawPath(svgPath("M 93.6 93.6 C 97.2 93.6 100 96.6 100 100.4 L 100 129.6 C 100 134 102.6 137.2 106.8 137.2"), color, style = Stroke(12.5f, cap = StrokeCap.Round, join = StrokeJoin.Round))
        }
    }
}

private fun svgPath(data: String): Path = PathParser().parsePathString(data).toPath()
