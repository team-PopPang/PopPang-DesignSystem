package com.poppang.design.components

import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.tween
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsPressedAsState
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.RoundedCornerShape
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
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.heading
import androidx.compose.ui.semantics.semantics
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
 * Poppang Design HomeNavigationBar(앱 세트). 값은 PopPang-DesignSystem `components/app/home-navigation-bar.yaml`이에요.
 * 패키지로 쓰기: `com.poppang.design:poppang-design-android-components`를 받아요. 직접 코딩: 이 파일을 앱에 복사하고 패키지 이름을 앱에 맞게 바꾼 뒤 토큰 artifact `poppang-design-android`만 받아요. 한 앱에 둘을 섞지 않아요.
 * 홈 화면 맨 위 바예요. 제보 관리 버튼은 관리자에게만 보여요. 그 동작을 넘길 때만 그려요. [fontFamily]에는 앱의 S-CoreDream FontFamily(`R.font`)를 넘겨요.
 */
@Composable
fun PopPangHomeNavigationBar(
    onSearch: () -> Unit,
    onAlert: () -> Unit,
    onReport: () -> Unit,
    modifier: Modifier = Modifier,
    onManageReports: (() -> Unit)? = null,
    fontFamily: FontFamily = FontFamily.Default,
) {
    Row(
        modifier = modifier
            .fillMaxWidth()
            .height(55.dp)
            .padding(top = PPSpacing.s10)
            .padding(horizontal = PPSpacing.s15),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        BasicText(
            text = "POP PANG",
            modifier = Modifier.weight(1f).semantics { heading() },
            style = TextStyle(color = PPPalette.mainOrange, fontSize = PPFontSize.title1, fontWeight = FontWeight.Black, fontFamily = fontFamily, lineHeight = PPFontSize.title1 * 1.551f, letterSpacing = PPTypography.LETTER_SPACING_RATIO.em),
            maxLines = 1,
        )
        BarButton("검색", onSearch) { SearchIcon(25.dp, PPPalette.mainBlack) }
        BarButton("알림", onAlert) { BellIcon(PPSpacing.s20, PPPalette.mainBlack) }
        BarButton("제보", onReport, Modifier.offset(y = (-1.5).dp)) { ReportIcon(21.dp, PPPalette.subBlack) }
        if (onManageReports != null) BarButton("제보 관리", onManageReports) { ManageIcon(21.dp, PPPalette.subBlack) }
    }
}

/** 누르면 살짝 작아지고 흐려져요. */
@Composable
private fun BarButton(label: String, onClick: () -> Unit, modifier: Modifier = Modifier, icon: @Composable () -> Unit) {
    val interaction = remember { MutableInteractionSource() }
    val pressed by interaction.collectIsPressedAsState()
    val scale by animateFloatAsState(if (pressed) 0.95f else 1f, tween(100), label = "PopPangHomeNavigationBarScale")
    Box(
        modifier = modifier
            .graphicsLayer {
                scaleX = scale
                scaleY = scale
                alpha = if (pressed) 0.85f else 1f
            }
            .clip(RoundedCornerShape(6.dp))
            .clickable(interactionSource = interaction, indication = null, role = Role.Button, onClick = onClick)
            .semantics { contentDescription = label }
            .padding(PPSpacing.s10),
    ) { icon() }
}

/** 검색 아이콘(80 × 80 격자). */
@Composable
private fun SearchIcon(size: Dp, color: Color) {
    Canvas(Modifier.size(size)) {
        val ratio = minOf(this.size.width / 80f, this.size.height / 80f)
        withTransform({
            translate((this@Canvas.size.width - 80f * ratio) / 2, (this@Canvas.size.height - 80f * ratio) / 2)
            scale(ratio, ratio, Offset.Zero)
        }) {
            drawPath(svgPath("M 38.4 13.3 C 52.2 13.3 63.4 24.5 63.4 38.3 C 63.4 52.1 52.2 63.3 38.4 63.3 C 24.6 63.3 13.4 52.1 13.4 38.3 C 13.4 24.5 24.6 13.3 38.4 13.3 Z"), color, style = Stroke(4.2f, cap = StrokeCap.Round, join = StrokeJoin.Round))
            drawPath(svgPath("M 56.4 56.4 L 67 67"), color, style = Stroke(4.2f, cap = StrokeCap.Round, join = StrokeJoin.Round))
        }
    }
}

/** 알림 아이콘(67 × 60 격자). */
@Composable
private fun BellIcon(size: Dp, color: Color) {
    Canvas(Modifier.size(size)) {
        val ratio = minOf(this.size.width / 67f, this.size.height / 60f)
        withTransform({
            translate((this@Canvas.size.width - 67f * ratio) / 2, (this@Canvas.size.height - 60f * ratio) / 2)
            scale(ratio, ratio, Offset.Zero)
        }) {
            drawPath(svgPath("M 31 5.7 C 23 7.8 17.2 15 17.2 24 L 17.2 38.8 L 10.9 45 L 10.9 49 L 61.2 49 L 61.2 45 L 55 38.8 L 55 24 C 55 15 49.2 7.8 41.2 5.7 C 41 3 38.8 1.8 36.1 1.8 C 33.4 1.8 31.2 3 31 5.7 Z"), color, style = Stroke(3.6f, cap = StrokeCap.Butt, join = StrokeJoin.Round))
            drawPath(svgPath("M 14.2 3.2 C 8.8 8.8 5.9 17 5.9 26.8 M 57.6 3.2 C 63 8.8 66.3 17 66.3 26.8"), color, style = Stroke(5.8f, cap = StrokeCap.Butt, join = StrokeJoin.Round))
            drawPath(svgPath("M 27.6 53.8 L 44.6 53.8 C 43.2 57.8 39.8 60 36.1 60 C 32.4 60 29 57.8 27.6 53.8 Z"), color)
        }
    }
}

/** 제보 아이콘(24 × 24 격자). */
@Composable
private fun ReportIcon(size: Dp, color: Color) {
    Canvas(Modifier.size(size)) {
        val ratio = minOf(this.size.width / 24f, this.size.height / 24f)
        withTransform({
            translate((this@Canvas.size.width - 24f * ratio) / 2, (this@Canvas.size.height - 24f * ratio) / 2)
            scale(ratio, ratio, Offset.Zero)
        }) {
            drawPath(svgPath("M 11 4 L 6.5 4 C 5.1 4 4 5.1 4 6.5 L 4 17.5 C 4 18.9 5.1 20 6.5 20 L 17.5 20 C 18.9 20 20 18.9 20 17.5 L 20 13 M 17.6 3.6 C 18.4 2.8 19.6 2.8 20.4 3.6 C 21.2 4.4 21.2 5.6 20.4 6.4 L 12 14.8 L 8.5 15.5 L 9.2 12 Z"), color, style = Stroke(1.6f, cap = StrokeCap.Round, join = StrokeJoin.Round))
        }
    }
}

/** 제보 관리 아이콘(24 × 24 격자). */
@Composable
private fun ManageIcon(size: Dp, color: Color) {
    Canvas(Modifier.size(size)) {
        val ratio = minOf(this.size.width / 24f, this.size.height / 24f)
        withTransform({
            translate((this@Canvas.size.width - 24f * ratio) / 2, (this@Canvas.size.height - 24f * ratio) / 2)
            scale(ratio, ratio, Offset.Zero)
        }) {
            drawPath(svgPath("M 3.5 13.5 L 8.5 13.5 L 10 16 L 14 16 L 15.5 13.5 L 20.5 13.5 M 3.5 13.5 L 3.5 19 C 3.5 19.6 3.9 20 4.5 20 L 19.5 20 C 20.1 20 20.5 19.6 20.5 19 L 20.5 13.5 L 18 6 L 6 6 Z M 8 9.5 L 16 9.5 M 9 6.5 L 15 6.5"), color, style = Stroke(1.6f, cap = StrokeCap.Round, join = StrokeJoin.Round))
        }
    }
}

private fun svgPath(data: String): Path = PathParser().parsePathString(data).toPath()
