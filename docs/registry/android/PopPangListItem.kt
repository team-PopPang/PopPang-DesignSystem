package com.poppang.design.components

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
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
import com.poppang.design.tokens.PPColor
import com.poppang.design.tokens.PPFontSize
import com.poppang.design.tokens.PPSpacing
import com.poppang.design.tokens.PPTypography

/** [Large]는 맨 위 닉네임처럼 강조하는 줄이에요. */
enum class PopPangListItemSize { Medium, Large }

/**
 * Poppang Design ListItem(앱 세트). 값은 PopPang-DesignSystem `components/app/list-item.yaml`이에요.
 * 패키지로 쓰기: `com.poppang.design:poppang-design-android-components`를 받아요. 직접 코딩: 이 파일을 앱에 복사하고 패키지 이름을 앱에 맞게 바꾼 뒤 토큰 artifact `poppang-design-android`만 받아요. 한 앱에 둘을 섞지 않아요.
 * 누르는 동작을 넘기면 오른쪽에 화살표가 보여요. 스위치처럼 따로 누르는 것을 오른쪽에 둘 때는 줄 전체의 동작을 넘기지 않아요. [fontFamily]에는 앱의 S-CoreDream FontFamily(`R.font`)를 넘겨요.
 */
@Composable
fun PopPangListItem(
    title: String,
    modifier: Modifier = Modifier,
    description: String? = null,
    size: PopPangListItemSize = PopPangListItemSize.Medium,
    onClick: (() -> Unit)? = null,
    fontFamily: FontFamily = FontFamily.Default,
    trailing: (@Composable () -> Unit)? = null,
) {
    val large = size == PopPangListItemSize.Large
    val titleSize = if (large) PPFontSize.body1 else PPFontSize.body4
    Row(
        modifier = modifier
            .fillMaxWidth()
            .then(if (onClick != null) Modifier.clickable(role = Role.Button, onClick = onClick) else Modifier)
            .padding(vertical = PPSpacing.s10, horizontal = PPSpacing.s24),
        horizontalArrangement = Arrangement.spacedBy(PPSpacing.s8),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Column(Modifier.weight(1f)) {
            BasicText(
                text = title,
                style = TextStyle(color = PPColor.textStrong, fontSize = titleSize, fontWeight = if (large) FontWeight.Bold else FontWeight.Normal, fontFamily = fontFamily, lineHeight = titleSize * 1.551f, letterSpacing = PPTypography.LETTER_SPACING_RATIO.em),
            )
            if (description != null) {
                BasicText(text = description, style = TextStyle(color = PPColor.textStrong, fontSize = PPFontSize.caption2, fontWeight = FontWeight.Light, fontFamily = fontFamily, lineHeight = PPFontSize.caption2 * 1.551f, letterSpacing = PPTypography.LETTER_SPACING_RATIO.em))
            }
        }
        when {
            trailing != null -> trailing()
            onClick != null -> MoreIcon(16.dp, PPColor.textTertiary)
        }
    }
}

/** 더보기 화살표 아이콘(24 × 49 격자). */
@Composable
private fun MoreIcon(size: Dp, color: Color) {
    Canvas(Modifier.size(size)) {
        val ratio = minOf(this.size.width / 24f, this.size.height / 49f)
        withTransform({
            translate((this@Canvas.size.width - 24f * ratio) / 2, (this@Canvas.size.height - 49f * ratio) / 2)
            scale(ratio, ratio, Offset.Zero)
        }) {
            drawPath(svgPath("M 2.3 4.2 L 22.6 25.8 L 2.3 47.4"), color, style = Stroke(3.6f, cap = StrokeCap.Round, join = StrokeJoin.Round))
        }
    }
}

private fun svgPath(data: String): Path = PathParser().parsePathString(data).toPath()
