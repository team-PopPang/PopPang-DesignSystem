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
import androidx.compose.foundation.layout.widthIn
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
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.em
import com.poppang.design.tokens.PPFontSize
import com.poppang.design.tokens.PPPalette
import com.poppang.design.tokens.PPSpacing
import com.poppang.design.tokens.PPTypography

/**
 * Poppang Design RegionButton(앱 세트). 값은 PopPang-DesignSystem `components/app/region-button.yaml`이에요.
 * 패키지로 쓰기: `com.poppang.design:poppang-design-android-components`를 받아요. 직접 코딩: 이 파일을 앱에 복사하고 패키지 이름을 앱에 맞게 바꾼 뒤 토큰 artifact `poppang-design-android`만 받아요. 한 앱에 둘을 섞지 않아요.
 * 누르면 지역 시트를 열어요. 시트는 부르는 쪽이 올려요. [fontFamily]에는 앱의 S-CoreDream FontFamily(`R.font`)를 넘겨요.
 */
@Composable
fun PopPangRegionButton(
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
    text: String = "지역",
    fontFamily: FontFamily = FontFamily.Default,
) {
    Row(
        modifier = modifier
            .widthIn(min = 60.dp)
            .background(PPPalette.subWhite, RoundedCornerShape(17.dp))
            .border(1.dp, PPPalette.mainGray5, RoundedCornerShape(17.dp))
            .clip(RoundedCornerShape(17.dp))
            .clickable(role = Role.Button, onClick = onClick)
            .padding(horizontal = PPSpacing.s10, vertical = PPSpacing.s8),
        horizontalArrangement = Arrangement.spacedBy(PPSpacing.s8, Alignment.CenterHorizontally),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        BasicText(
            text = text,
            style = TextStyle(color = PPPalette.mainGray, fontSize = PPFontSize.caption2, fontWeight = FontWeight.Light, fontFamily = fontFamily, lineHeight = PPFontSize.caption2 * 1.551f, letterSpacing = PPTypography.LETTER_SPACING_RATIO.em),
            maxLines = 1,
        )
        ChevronIcon(10.dp, PPPalette.mainGray)
    }
}

/** 아래 화살표 아이콘(24 × 24 격자). */
@Composable
private fun ChevronIcon(size: Dp, color: Color) {
    Canvas(Modifier.size(size)) {
        val ratio = minOf(this.size.width / 24f, this.size.height / 24f)
        withTransform({
            translate((this@Canvas.size.width - 24f * ratio) / 2, (this@Canvas.size.height - 24f * ratio) / 2)
            scale(ratio, ratio, Offset.Zero)
        }) {
            drawPath(svgPath("M 0.9 6.1 L 12 17.2 L 23.1 6.1"), color, style = Stroke(1.6f, cap = StrokeCap.Round, join = StrokeJoin.Round))
        }
    }
}

private fun svgPath(data: String): Path = PathParser().parsePathString(data).toPath()
