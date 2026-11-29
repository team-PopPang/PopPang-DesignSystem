package com.poppang.design.components

import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsPressedAsState
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.defaultMinSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicText
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.TextUnit
import androidx.compose.ui.unit.dp
import com.poppang.design.tokens.PPColor
import com.poppang.design.tokens.PPFontSize
import com.poppang.design.tokens.PPRadius
import com.poppang.design.tokens.PPSpacing

/** 모양. Primary 브랜드 배경, Outline 흰 배경과 브랜드 테두리, Text 글자만. */
enum class PopPangButtonVariant { Primary, Outline, Text }

/** 크기. 높이와 글자 크기는 components/app/button.yaml 값이에요. */
enum class PopPangButtonSize(val minHeight: Dp, val fontSize: TextUnit) {
    Large(56.dp, PPFontSize.body2),
    Medium(44.dp, PPFontSize.body2),
    Small(32.dp, PPFontSize.body4),
}

/**
 * Poppang Design Button(앱 세트). 값은 PopPang-DesignSystem `components/app/button.yaml`이에요.
 * 패키지로 쓰기: `com.poppang.design:poppang-design-android-components`를 받아요. 직접 코딩: 이 파일을 앱에 복사하고 패키지 이름을 앱에 맞게 바꾼 뒤 토큰 artifact `poppang-design-android`만 받아요. 한 앱에 둘을 섞지 않아요.
 * Compose foundation만 써요(M3 Button 아님).
 * [fontFamily]에는 앱의 S-CoreDream FontFamily(`R.font`)를 넘겨요. 글자 굵기는 Bold예요.
 */
@Composable
fun PopPangButton(
    text: String,
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
    variant: PopPangButtonVariant = PopPangButtonVariant.Primary,
    size: PopPangButtonSize = PopPangButtonSize.Large,
    enabled: Boolean = true,
    fullWidth: Boolean = false,
    fontFamily: FontFamily = FontFamily.Default,
) {
    val interaction = remember { MutableInteractionSource() }
    val pressed by interaction.collectIsPressedAsState()
    val scale by animateFloatAsState(if (pressed && enabled) 0.95f else 1f, tween(100), label = "PopPangButtonScale")
    val shape = RoundedCornerShape(PPRadius.small)
    val background = when (variant) {
        PopPangButtonVariant.Primary -> PPColor.brand
        PopPangButtonVariant.Outline -> PPColor.background
        PopPangButtonVariant.Text -> Color.Transparent
    }
    val labelColor = if (variant == PopPangButtonVariant.Primary) PPColor.textOnBrand else PPColor.brand

    Box(
        modifier = modifier
            .then(if (fullWidth) Modifier.fillMaxWidth() else Modifier)
            .graphicsLayer {
                scaleX = scale
                scaleY = scale
                alpha = when {
                    !enabled -> 0.4f
                    pressed -> 0.85f
                    else -> 1f
                }
            }
            .defaultMinSize(minHeight = size.minHeight)
            .background(background, shape)
            .then(if (variant == PopPangButtonVariant.Outline) Modifier.border(1.dp, PPColor.brand, shape) else Modifier)
            .clickable(interactionSource = interaction, indication = null, enabled = enabled, role = Role.Button, onClick = onClick)
            .padding(horizontal = if (variant == PopPangButtonVariant.Text) 0.dp else PPSpacing.s20),
        contentAlignment = Alignment.Center,
    ) {
        BasicText(
            text = text,
            style = TextStyle(color = labelColor, fontSize = size.fontSize, fontWeight = FontWeight.Bold, fontFamily = fontFamily),
        )
    }
}
