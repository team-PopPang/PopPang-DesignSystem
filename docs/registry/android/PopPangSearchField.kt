package com.poppang.design.components

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicText
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.poppang.design.tokens.PPColor
import com.poppang.design.tokens.PPFontSize
import com.poppang.design.tokens.PPRadius

/**
 * Poppang Design SearchField(앱 세트). 값은 PopPang-DesignSystem `components/app/search-field.yaml`이에요.
 * 패키지로 쓰기: `com.poppang.design:poppang-design-android-components`를 받아요. 직접 코딩: 이 파일을 앱에 복사하고 패키지 이름을 앱에 맞게 바꾼 뒤 토큰 artifact `poppang-design-android`만 받아요. 한 앱에 둘을 섞지 않아요.
 * 안내 글은 아무것도 쓰지 않았을 때만 보여요. [fontFamily]에는 앱의 S-CoreDream FontFamily(`R.font`)를 넘겨요.
 */
@Composable
fun PopPangSearchField(
    value: String,
    onValueChange: (String) -> Unit,
    placeholder: String,
    modifier: Modifier = Modifier,
    fontFamily: FontFamily = FontFamily.Default,
) {
    val style = TextStyle(color = PPColor.textStrong, fontSize = PPFontSize.caption1, fontWeight = FontWeight.Medium, fontFamily = fontFamily)
    BasicTextField(
        value = value,
        onValueChange = onValueChange,
        modifier = modifier.fillMaxWidth(),
        singleLine = true,
        textStyle = style,
        cursorBrush = SolidColor(PPColor.textPrimary),
        decorationBox = { field ->
            Row(
                modifier = Modifier
                    .height(45.dp)
                    .background(PPColor.backgroundSecondary, RoundedCornerShape(PPRadius.small))
                    .padding(horizontal = 16.dp),
                verticalAlignment = Alignment.CenterVertically,
            ) {
                Box(Modifier.weight(1f), contentAlignment = Alignment.CenterStart) {
                    if (value.isEmpty()) BasicText(placeholder, style = style.copy(color = PPColor.textSecondary, fontWeight = FontWeight.Normal))
                    field()
                }
                Canvas(Modifier.size(17.dp)) {
                    val line = 1.5.dp.toPx()
                    val radius = size.width * 0.45f
                    drawCircle(PPColor.textSecondary, radius - line / 2, Offset(radius, radius), style = Stroke(line))
                    drawLine(PPColor.textSecondary, Offset(radius * 1.7f, radius * 1.7f), Offset(size.width, size.height), line)
                }
            }
        },
    )
}
