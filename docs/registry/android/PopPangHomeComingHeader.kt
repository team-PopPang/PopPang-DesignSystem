package com.poppang.design.components

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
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
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import com.poppang.design.tokens.PPFontSize
import com.poppang.design.tokens.PPPalette

/**
 * Poppang Design HomeComingHeader(앱 세트). 값은 PopPang-DesignSystem `components/app/home-coming-header.yaml`이에요.
 * 패키지로 쓰기: `com.poppang.design:poppang-design-android-components`를 받아요. 직접 코딩: 이 파일을 앱에 복사하고 패키지 이름을 앱에 맞게 바꾼 뒤 토큰 artifact `poppang-design-android`만 받아요. 한 앱에 둘을 섞지 않아요.
 * 오픈 예정 팝업 줄의 머리예요. 오른쪽 화살표를 누르면 전체를 보러 가요. [fontFamily]에는 앱의 S-CoreDream FontFamily(`R.font`)를 넘겨요.
 */
@Composable
fun PopPangHomeComingHeader(
    onMore: () -> Unit,
    modifier: Modifier = Modifier,
    fontFamily: FontFamily = FontFamily.Default,
) {
    Row(modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) {
        Column(Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(3.dp)) {
            BasicText("COMING SOON", style = TextStyle(color = PPPalette.mainOrange, fontSize = PPFontSize.caption1, fontWeight = FontWeight.Medium, fontFamily = fontFamily, lineHeight = PPFontSize.caption1 * 1.151f))
            BasicText("오픈 예정 팝업", style = TextStyle(color = PPPalette.mainBlack, fontSize = PPFontSize.body1, fontWeight = FontWeight.Bold, fontFamily = fontFamily, lineHeight = PPFontSize.body1 * 1.151f))
        }
        Box(
            Modifier
                .clickable(role = Role.Button, onClick = onMore)
                .semantics { contentDescription = "오픈 예정 팝업 더보기" },
        ) { MoreIcon(16.dp, PPPalette.mainGray2) }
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
