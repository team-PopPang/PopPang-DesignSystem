package com.poppang.design.components

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicText
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.graphics.Paint
import androidx.compose.ui.graphics.nativeCanvas
import androidx.compose.ui.graphics.toArgb
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.poppang.design.tokens.PPFontSize
import com.poppang.design.tokens.PPPalette
import com.poppang.design.tokens.PPRadius
import com.poppang.design.tokens.PPSpacing

/**
 * Poppang Design ComingPopupCell(앱 세트). 값은 PopPang-DesignSystem `components/app/coming-popup-cell.yaml`이에요.
 * 패키지로 쓰기: `com.poppang.design:poppang-design-android-components`를 받아요. 직접 코딩: 이 파일을 앱에 복사하고 패키지 이름을 앱에 맞게 바꾼 뒤 토큰 artifact `poppang-design-android`만 받아요. 한 앱에 둘을 섞지 않아요.
 * 오픈 예정 팝업 카드예요. 남은 날이 1 이상이면 "오픈 D-N", 아니면 "오늘 오픈"이에요. 사진 자리에는 앱이 쓰는 이미지 뷰를 넣어요. [fontFamily]에는 앱의 S-CoreDream FontFamily(`R.font`)를 넘겨요.
 */
@Composable
fun PopPangComingPopupCell(
    name: String,
    address: String,
    daysUntilOpen: Int,
    modifier: Modifier = Modifier,
    fontFamily: FontFamily = FontFamily.Default,
    image: @Composable () -> Unit,
) {
    Row(
        modifier
            .size(width = 283.dp, height = 138.dp)
            .drawBehind {
                val radius = PPRadius.small.toPx()
                val shadow = Paint().asFrameworkPaint().apply {
                    color = PPPalette.subWhite.toArgb()
                    setShadowLayer(13.dp.toPx(), 0f, 0f, PPPalette.mainGray3.copy(alpha = 0.2f).toArgb())
                }
                drawContext.canvas.nativeCanvas.drawRoundRect(0f, 0f, size.width, size.height, radius, radius, shadow)
            }
            .border(0.05.dp, PPPalette.mainGray3, RoundedCornerShape(PPRadius.small)),
    ) {
        Box(
            Modifier
                .padding(PPSpacing.s10)
                .size(width = 94.4.dp, height = 118.dp)
                .clip(RoundedCornerShape(PPRadius.small))
                .background(PPPalette.mainGray4),
            propagateMinConstraints = true,
        ) { image() }
        Column(Modifier.weight(1f).fillMaxHeight().padding(vertical = PPSpacing.s15)) {
            BasicText(
                text = if (daysUntilOpen >= 1) "오픈 D-$daysUntilOpen" else "오늘 오픈",
                style = TextStyle(color = PPPalette.mainOrange, fontSize = PPFontSize.caption1, fontWeight = FontWeight.Bold, fontFamily = fontFamily, lineHeight = PPFontSize.caption1 * 1.151f),
            )
            BasicText(
                text = name,
                modifier = Modifier.padding(top = PPSpacing.s5),
                style = TextStyle(color = PPPalette.mainBlack, fontSize = PPFontSize.body3, fontWeight = FontWeight.Medium, fontFamily = fontFamily, lineHeight = PPFontSize.body3 * 1.151f),
            )
            Spacer(Modifier.weight(1f))
            BasicText(shortAddress(address), style = TextStyle(color = PPPalette.mainGray, fontSize = PPFontSize.caption1, fontWeight = FontWeight.Normal, fontFamily = fontFamily, lineHeight = PPFontSize.caption1 * 1.151f))
        }
    }
}

/** 공백으로 나눈 앞 두 낱말이에요. */
private fun shortAddress(address: String): String = address.split(" ").take(2).joinToString(" ")
