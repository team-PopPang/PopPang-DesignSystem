package com.poppang.design.components

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.text.BasicText
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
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
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import com.poppang.design.tokens.PPColor
import com.poppang.design.tokens.PPFontSize
import com.poppang.design.tokens.PPSpacing

/**
 * Poppang Design StepHeader(앱 세트). 값은 PopPang-DesignSystem `components/app/step-header.yaml`이에요.
 * 패키지로 쓰기: `com.poppang.design:poppang-design-android-components`를 받아요. 직접 코딩: 이 파일을 앱에 복사하고 패키지 이름을 앱에 맞게 바꾼 뒤 토큰 artifact `poppang-design-android`만 받아요. 한 앱에 둘을 섞지 않아요.
 * 뒤로 가는 동작을 넘기지 않으면 화살표가 보이지 않아요. 직접 코딩할 때는 ProgressBar 파일도 함께 복사해요. [fontFamily]에는 앱의 S-CoreDream FontFamily(`R.font`)를 넘겨요.
 */
@Composable
fun PopPangStepHeader(
    label: String,
    step: Int,
    total: Int,
    modifier: Modifier = Modifier,
    onBack: (() -> Unit)? = null,
    fontFamily: FontFamily = FontFamily.Default,
) {
    Row(
        modifier = modifier
            .fillMaxWidth()
            .height(37.dp)
            .padding(horizontal = PPSpacing.s20),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Box(Modifier.width(29.dp)) {
            if (onBack != null) {
                Box(
                    modifier = Modifier
                        .size(width = 29.dp, height = 37.dp)
                        .clickable(role = Role.Button, onClick = onBack)
                        .semantics { contentDescription = "뒤로" },
                    contentAlignment = Alignment.CenterStart,
                ) { BackIcon(PPSpacing.s20, PPColor.textPrimary) }
            }
        }
        Box(Modifier.weight(1f), contentAlignment = Alignment.Center) {
            PopPangProgressBar(label = label, value = step, total = total, modifier = Modifier.widthIn(max = 270.dp))
        }
        BasicText(
            text = "$step/$total",
            modifier = Modifier.widthIn(min = 29.dp),
            style = TextStyle(color = PPColor.textSecondary, fontSize = PPFontSize.body2, fontWeight = FontWeight.Medium, fontFamily = fontFamily, textAlign = TextAlign.End),
            maxLines = 1,
        )
    }
}

/** 뒤로 가기 아이콘(24 × 24 격자). */
@Composable
private fun BackIcon(size: Dp, color: Color) {
    Canvas(Modifier.size(size)) {
        val ratio = minOf(this.size.width / 24f, this.size.height / 24f)
        withTransform({
            translate((this@Canvas.size.width - 24f * ratio) / 2, (this@Canvas.size.height - 24f * ratio) / 2)
            scale(ratio, ratio, Offset.Zero)
        }) {
            drawPath(svgPath("M 17 2.4 L 7 12 L 17 21.6"), color, style = Stroke(2.2f, cap = StrokeCap.Round, join = StrokeJoin.Round))
        }
    }
}

private fun svgPath(data: String): Path = PathParser().parsePathString(data).toPath()
