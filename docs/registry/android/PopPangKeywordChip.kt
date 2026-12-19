package com.poppang.design.components

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicText
import androidx.compose.runtime.Composable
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
import androidx.compose.ui.graphics.vector.PathParser
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import com.poppang.design.tokens.PPColor
import com.poppang.design.tokens.PPFontSize
import com.poppang.design.tokens.PPSpacing

/**
 * Poppang Design KeywordChip(앱 세트). 값은 PopPang-DesignSystem `components/app/keyword-chip.yaml`이에요.
 * 패키지로 쓰기: `com.poppang.design:poppang-design-android-components`를 받아요. 직접 코딩: 이 파일을 앱에 복사하고 패키지 이름을 앱에 맞게 바꾼 뒤 토큰 artifact `poppang-design-android`만 받아요. 한 앱에 둘을 섞지 않아요.
 * 글자와 지우기가 따로 눌려요. 여러 개는 부르는 쪽에서 줄을 바꿔 놓아요. [fontFamily]에는 앱의 S-CoreDream FontFamily(`R.font`)를 넘겨요.
 */
@Composable
fun PopPangKeywordChip(
    label: String,
    onClick: () -> Unit,
    onRemove: () -> Unit,
    modifier: Modifier = Modifier,
    fontFamily: FontFamily = FontFamily.Default,
) {
    val shape = RoundedCornerShape(20.dp)
    Row(modifier.clip(shape).border(1.5.dp, PPColor.divider, shape), verticalAlignment = Alignment.CenterVertically) {
        Box(
            modifier = Modifier
                .height(25.dp + PPSpacing.s5 * 2)
                .clickable(role = Role.Button, onClick = onClick)
                .padding(start = 14.dp, end = PPSpacing.s20),
            contentAlignment = Alignment.Center,
        ) {
            BasicText(
                text = label,
                style = TextStyle(color = PPColor.textPrimary, fontSize = PPFontSize.caption3, fontWeight = FontWeight.Normal, fontFamily = fontFamily, lineHeight = PPFontSize.caption3 * 1.151f),
                maxLines = 1,
            )
        }
        Box(
            Modifier
                .clickable(role = Role.Button, onClick = onRemove)
                .semantics { contentDescription = "$label 지우기" }
                .padding(PPSpacing.s5),
        ) { RemoveIcon(25.dp, PPColor.textPrimary) }
    }
}

/** 지우기 아이콘(80 × 80 격자). */
@Composable
private fun RemoveIcon(size: Dp, color: Color) {
    Canvas(Modifier.size(size)) {
        val ratio = minOf(this.size.width / 80f, this.size.height / 80f)
        withTransform({
            translate((this@Canvas.size.width - 80f * ratio) / 2, (this@Canvas.size.height - 80f * ratio) / 2)
            scale(ratio, ratio, Offset.Zero)
        }) {
            drawPath(svgPath("M 28 29.8 L 48.4 50.2 M 48.4 29.8 L 28 50.2"), color, style = Stroke(2.2f, cap = StrokeCap.Round, join = StrokeJoin.Round))
        }
    }
}

private fun svgPath(data: String): Path = PathParser().parsePathString(data).toPath()
