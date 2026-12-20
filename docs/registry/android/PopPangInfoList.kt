package com.poppang.design.components

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.size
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
import androidx.compose.ui.text.style.LineHeightStyle
import androidx.compose.ui.unit.Dp
import com.poppang.design.tokens.PPColor
import com.poppang.design.tokens.PPFontSize
import com.poppang.design.tokens.PPSpacing
import com.poppang.design.tokens.PPTypography

/** 한 줄이에요. [onCopy]를 넘기면 값 뒤에 복사 버튼이 보여요. */
class PopPangInfoListItem(val label: String, val value: String, val onCopy: (() -> Unit)? = null)

/**
 * Poppang Design InfoList(앱 세트). 값은 PopPang-DesignSystem `components/app/info-list.yaml`이에요.
 * 패키지로 쓰기: `com.poppang.design:poppang-design-android-components`를 받아요. 직접 코딩: 이 파일을 앱에 복사하고 패키지 이름을 앱에 맞게 바꾼 뒤 토큰 artifact `poppang-design-android`만 받아요. 한 앱에 둘을 섞지 않아요.
 * 복사하는 동작을 넘긴 줄에만 복사 버튼이 보여요. 이름은 글자 수를 맞춰야 값이 나란히 놓여요. [fontFamily]에는 앱의 S-CoreDream FontFamily(`R.font`)를 넘겨요.
 */
@Composable
fun PopPangInfoList(items: List<PopPangInfoListItem>, modifier: Modifier = Modifier, fontFamily: FontFamily = FontFamily.Default) {
    val style = TextStyle(color = PPColor.textPrimary, fontSize = PPFontSize.body1, fontWeight = FontWeight.Normal, fontFamily = fontFamily, lineHeight = PPFontSize.body1 * PPTypography.LINE_HEIGHT_RATIO, lineHeightStyle = fullLineHeight)
    Column(modifier, verticalArrangement = Arrangement.spacedBy(PPSpacing.s8)) {
        items.forEach { item ->
            Row(horizontalArrangement = Arrangement.spacedBy(PPSpacing.s20)) {
                BasicText(text = item.label, style = style.copy(color = PPColor.textSecondary), maxLines = 1)
                Row(horizontalArrangement = Arrangement.spacedBy(PPSpacing.s5)) {
                    BasicText(text = item.value, modifier = Modifier.weight(1f, fill = false), style = style)
                    item.onCopy?.let { onCopy ->
                        Box(
                            Modifier
                                .clickable(role = Role.Button, onClick = onCopy)
                                .semantics { contentDescription = "${item.label} 복사" },
                        ) { CopyIcon(PPSpacing.s20, PPColor.textTertiary) }
                    }
                }
            }
        }
    }
}

/** 첫 줄 위와 마지막 줄 아래도 줄 높이만큼 차지해요. iOS와 높이를 맞춰요. */
private val fullLineHeight = LineHeightStyle(alignment = LineHeightStyle.Alignment.Center, trim = LineHeightStyle.Trim.None)

/** 복사 아이콘(24 × 24 격자). */
@Composable
private fun CopyIcon(size: Dp, color: Color) {
    Canvas(Modifier.size(size)) {
        val ratio = minOf(this.size.width / 24f, this.size.height / 24f)
        withTransform({
            translate((this@Canvas.size.width - 24f * ratio) / 2, (this@Canvas.size.height - 24f * ratio) / 2)
            scale(ratio, ratio, Offset.Zero)
        }) {
            drawPath(svgPath("M 8.4 8.4 L 8.4 4 C 8.4 3.3 8.9 2.8 9.6 2.8 L 20 2.8 C 20.7 2.8 21.2 3.3 21.2 4 L 21.2 14.4 C 21.2 15.1 20.7 15.6 20 15.6 L 15.6 15.6 M 4 8.4 L 14.4 8.4 C 15.1 8.4 15.6 8.9 15.6 9.6 L 15.6 20 C 15.6 20.7 15.1 21.2 14.4 21.2 L 4 21.2 C 3.3 21.2 2.8 20.7 2.8 20 L 2.8 9.6 C 2.8 8.9 3.3 8.4 4 8.4 Z"), color, style = Stroke(1.3f, cap = StrokeCap.Round, join = StrokeJoin.Round))
        }
    }
}

private fun svgPath(data: String): Path = PathParser().parsePathString(data).toPath()
