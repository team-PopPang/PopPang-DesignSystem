package com.poppang.design.components

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.CircleShape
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
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import com.poppang.design.tokens.PPPalette
import com.poppang.design.tokens.PPSpacing

/**
 * Poppang Design HomeTopAnchorButton(앱 세트). 값은 PopPang-DesignSystem `components/app/home-top-anchor-button.yaml`이에요.
 * 패키지로 쓰기: `com.poppang.design:poppang-design-android-components`를 받아요. 직접 코딩: 이 파일을 앱에 복사하고 패키지 이름을 앱에 맞게 바꾼 뒤 토큰 artifact `poppang-design-android`만 받아요. 한 앱에 둘을 섞지 않아요.
 * 목록을 위로 올려요. 화면 오른쪽 아래에서 20씩 띄워 두고, 화면 높이의 1.5배만큼 내려갔을 때 보여요.
 */
@Composable
fun PopPangHomeTopAnchorButton(onClick: () -> Unit, modifier: Modifier = Modifier, visible: Boolean = true) {
    if (!visible) return
    Box(
        modifier = modifier
            .size(52.dp)
            .drawBehind {
                val shadow = Paint().asFrameworkPaint().apply {
                    color = PPPalette.subWhite.toArgb()
                    setShadowLayer(4.dp.toPx(), 0f, 4.dp.toPx(), PPPalette.subBlack.copy(alpha = 0.05f).toArgb())
                }
                drawContext.canvas.nativeCanvas.drawCircle(center.x, center.y, size.minDimension / 2, shadow)
            }
            .clip(CircleShape)
            .clickable(role = Role.Button, onClick = onClick)
            .semantics { contentDescription = "위로 가기" },
        contentAlignment = Alignment.Center,
    ) {
        ArrowIcon(PPSpacing.s20, PPPalette.mainBlack)
    }
}

/** 위로 화살표 아이콘(52 × 57 격자). */
@Composable
private fun ArrowIcon(size: Dp, color: Color) {
    Canvas(Modifier.size(size)) {
        val ratio = minOf(this.size.width / 52f, this.size.height / 57f)
        withTransform({
            translate((this@Canvas.size.width - 52f * ratio) / 2, (this@Canvas.size.height - 57f * ratio) / 2)
            scale(ratio, ratio, Offset.Zero)
        }) {
            drawPath(svgPath("M 25.9 2.7 L 25.9 57"), color, style = Stroke(3.9f, cap = StrokeCap.Butt, join = StrokeJoin.Round))
            drawPath(svgPath("M 1.6 27 L 25.9 2.7 L 50.2 27"), color, style = Stroke(3.9f, cap = StrokeCap.Butt, join = StrokeJoin.Round))
        }
    }
}

private fun svgPath(data: String): Path = PathParser().parsePathString(data).toPath()
