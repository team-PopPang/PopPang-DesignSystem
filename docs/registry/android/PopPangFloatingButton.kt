package com.poppang.design.components

import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.text.BasicText
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.graphics.ColorFilter
import androidx.compose.ui.graphics.Paint
import androidx.compose.ui.graphics.nativeCanvas
import androidx.compose.ui.graphics.painter.Painter
import androidx.compose.ui.graphics.toArgb
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.clearAndSetSemantics
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import com.poppang.design.tokens.PPColor
import com.poppang.design.tokens.PPFontSize
import com.poppang.design.tokens.PPPalette
import com.poppang.design.tokens.PPSpacing

/** [Label]은 그림과 글자, [Icon]은 그림만 보여요. */
enum class PopPangFloatingButtonLayout { Label, Icon }

/** [Light]는 흰 바탕, [Dark]는 어두운 바탕이에요. */
enum class PopPangFloatingButtonTone { Light, Dark }

/**
 * Poppang Design FloatingButton(앱 세트). 값은 PopPang-DesignSystem `components/app/floating-button.yaml`이에요.
 * 패키지로 쓰기: `com.poppang.design:poppang-design-android-components`를 받아요. 직접 코딩: 이 파일을 앱에 복사하고 패키지 이름을 앱에 맞게 바꾼 뒤 토큰 artifact `poppang-design-android`만 받아요. 한 앱에 둘을 섞지 않아요.
 * `label`은 그림과 글자를 함께, `icon`은 그림만 보여요. 그림만 보일 때도 글자는 화면 읽기 이름으로 쓰여요. [fontFamily]에는 앱의 S-CoreDream FontFamily(`R.font`)를 넘겨요.
 */
@Composable
fun PopPangFloatingButton(
    icon: Painter,
    label: String,
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
    layout: PopPangFloatingButtonLayout = PopPangFloatingButtonLayout.Label,
    tone: PopPangFloatingButtonTone = PopPangFloatingButtonTone.Light,
    fontFamily: FontFamily = FontFamily.Default,
) {
    val round = layout == PopPangFloatingButtonLayout.Icon
    val dark = tone == PopPangFloatingButtonTone.Dark
    val color = if (dark) PPColor.background else PPColor.textPrimary
    Row(
        modifier = modifier
            .softShadow(corner = 42.dp, blur = if (round) PPSpacing.s12 else 16.dp, y = 2.dp, alpha = 0.15f)
            .then(if (round) Modifier.size(42.dp) else Modifier.height(38.dp))
            .clip(CircleShape)
            .background(if (dark) PPPalette.mainBlack else PPColor.background)
            .clickable(role = Role.Button, onClick = onClick)
            .semantics { contentDescription = label }
            .padding(horizontal = if (round) 0.dp else 18.dp),
        horizontalArrangement = Arrangement.spacedBy(6.dp, Alignment.CenterHorizontally),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Image(painter = icon, contentDescription = null, modifier = Modifier.size(if (round) PPSpacing.s24 else 16.dp), colorFilter = ColorFilter.tint(color))
        if (!round) {
            BasicText(
                text = label,
                modifier = Modifier.clearAndSetSemantics {},
                style = TextStyle(color = color, fontSize = PPFontSize.body2, fontWeight = FontWeight.Bold, fontFamily = fontFamily),
                maxLines = 1,
            )
        }
    }
}

/** iOS 그림자와 같은 흐림이에요. */
private fun Modifier.softShadow(corner: Dp, blur: Dp, y: Dp, alpha: Float): Modifier = drawBehind {
    val shadow = Paint().asFrameworkPaint().apply {
        color = PPColor.background.toArgb()
        setShadowLayer(blur.toPx() / 2, 0f, y.toPx(), PPColor.textStrong.copy(alpha = alpha).toArgb())
    }
    val radius = minOf(corner.toPx(), size.minDimension / 2)
    drawContext.canvas.nativeCanvas.drawRoundRect(0f, 0f, size.width, size.height, radius, radius, shadow)
}
