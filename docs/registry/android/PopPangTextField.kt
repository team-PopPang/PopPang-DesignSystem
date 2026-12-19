package com.poppang.design.components

import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.core.tween
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Arrangement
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
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.poppang.design.tokens.PPColor
import com.poppang.design.tokens.PPFontSize

/** 입력값을 확인한 결과예요. */
enum class PopPangTextFieldStatus { None, Success, Error }

/**
 * Poppang Design TextField(앱 세트). 값은 PopPang-DesignSystem `components/app/text-field.yaml`이에요.
 * 패키지로 쓰기: `com.poppang.design:poppang-design-android-components`를 받아요. 직접 코딩: 이 파일을 앱에 복사하고 패키지 이름을 앱에 맞게 바꾼 뒤 토큰 artifact `poppang-design-android`만 받아요. 한 앱에 둘을 섞지 않아요.
 * [status]는 부르는 쪽이 확인한 결과예요. 왜 안 되는지는 입력창 아래에 글로 함께 알려요. [fontFamily]에는 앱의 S-CoreDream FontFamily(`R.font`)를 넘겨요.
 */
@Composable
fun PopPangTextField(
    value: String,
    onValueChange: (String) -> Unit,
    placeholder: String,
    modifier: Modifier = Modifier,
    status: PopPangTextFieldStatus = PopPangTextFieldStatus.None,
    fontFamily: FontFamily = FontFamily.Default,
) {
    val statusColor = when (status) {
        PopPangTextFieldStatus.None -> PPColor.border
        PopPangTextFieldStatus.Success -> PPColor.success
        PopPangTextFieldStatus.Error -> PPColor.error
    }
    val borderColor by animateColorAsState(statusColor, tween(150), label = "PopPangTextFieldBorder")
    val style = TextStyle(color = PPColor.textPrimary, fontSize = PPFontSize.body4, fontWeight = FontWeight.Medium, fontFamily = fontFamily)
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
                    .height(48.dp)
                    .border(0.8.dp, borderColor, RoundedCornerShape(8.dp))
                    .padding(horizontal = 16.dp),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(16.dp),
            ) {
                Box(Modifier.weight(1f), contentAlignment = Alignment.CenterStart) {
                    if (value.isEmpty()) BasicText(placeholder, style = style.copy(color = PPColor.textTertiary))
                    field()
                }
                if (status != PopPangTextFieldStatus.None) StatusIcon(status == PopPangTextFieldStatus.Success, borderColor)
            }
        },
    )
}

/** 색을 채운 원 위의 흰 체크(성공) · 엑스(오류). 좌표는 크기에 대한 비율이에요. */
@Composable
private fun StatusIcon(success: Boolean, color: Color) {
    Canvas(Modifier.size(15.dp).semantics { contentDescription = if (success) "쓸 수 있어요" else "쓸 수 없어요" }) {
        val line = 1.dp.toPx()
        fun at(x: Float, y: Float) = Offset(size.width * x, size.height * y)
        drawCircle(color)
        if (success) {
            drawLine(PPColor.background, at(0.31f, 0.52f), at(0.44f, 0.65f), line)
            drawLine(PPColor.background, at(0.44f, 0.65f), at(0.69f, 0.35f), line)
        } else {
            drawLine(PPColor.background, at(0.33f, 0.33f), at(0.67f, 0.67f), line)
            drawLine(PPColor.background, at(0.67f, 0.33f), at(0.33f, 0.67f), line)
        }
    }
}
