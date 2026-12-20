package com.poppang.design.components

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicText
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.heading
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.LineHeightStyle
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.em
import com.poppang.design.tokens.PPColor
import com.poppang.design.tokens.PPFontSize
import com.poppang.design.tokens.PPPalette
import com.poppang.design.tokens.PPRadius
import com.poppang.design.tokens.PPSpacing
import com.poppang.design.tokens.PPTypography

/** [Danger]는 탈퇴 · 삭제처럼 되돌릴 수 없는 일에 써요. */
enum class PopPangDialogTone { Default, Danger }

/**
 * Poppang Design Dialog(앱 세트). 값은 PopPang-DesignSystem `components/app/dialog.yaml`이에요.
 * 패키지로 쓰기: `com.poppang.design:poppang-design-android-components`를 받아요. 직접 코딩: 이 파일을 앱에 복사하고 패키지 이름을 앱에 맞게 바꾼 뒤 토큰 artifact `poppang-design-android`만 받아요. 한 앱에 둘을 섞지 않아요.
 * 놓인 자리를 꽉 채워 뒤를 어둡게 해요. 창을 띄우고 닫는 일은 부르는 쪽이 해요. 취소하는 동작을 넘기면 버튼이 둘이에요. [fontFamily]에는 앱의 S-CoreDream FontFamily(`R.font`)를 넘겨요.
 */
@Composable
fun PopPangDialog(
    title: String,
    onConfirm: () -> Unit,
    modifier: Modifier = Modifier,
    description: String? = null,
    confirmText: String = "확인",
    cancelText: String = "취소",
    onCancel: (() -> Unit)? = null,
    tone: PopPangDialogTone = PopPangDialogTone.Default,
    fontFamily: FontFamily = FontFamily.Default,
) {
    val style = TextStyle(color = PPColor.textPrimary, fontSize = PPFontSize.body2, fontWeight = FontWeight.Normal, fontFamily = fontFamily, lineHeight = PPFontSize.body2 * 1.551f, letterSpacing = PPTypography.LETTER_SPACING_RATIO.em, textAlign = TextAlign.Center, lineHeightStyle = fullLineHeight)
    Box(
        modifier = modifier
            .fillMaxSize()
            .background(PPColor.textStrong.copy(alpha = 0.4f))
            .padding(horizontal = 30.dp),
        contentAlignment = Alignment.Center,
    ) {
        Column(
            modifier = Modifier
                .widthIn(max = 330.dp)
                .fillMaxWidth()
                .background(PPColor.background, RoundedCornerShape(PPRadius.large))
                .padding(start = PPSpacing.s20, top = 30.dp, end = PPSpacing.s20, bottom = PPSpacing.s20),
            verticalArrangement = Arrangement.spacedBy(PPSpacing.s20),
        ) {
            BasicText(
                text = title,
                modifier = Modifier.fillMaxWidth().semantics { heading() },
                style = style.copy(fontSize = PPFontSize.title3, fontWeight = FontWeight.Bold, lineHeight = PPFontSize.title3 * 1.551f),
            )
            if (description != null) {
                BasicText(text = description, modifier = Modifier.fillMaxWidth().padding(horizontal = PPSpacing.s10), style = style)
            }
            Row(horizontalArrangement = Arrangement.spacedBy(PPSpacing.s8)) {
                if (onCancel != null) DialogButton(cancelText, PPColor.textPrimary, PPPalette.mainWhite, fontFamily, Modifier.weight(1f), onCancel)
                val background = if (tone == PopPangDialogTone.Danger) PPColor.error else PPPalette.mainBlack
                DialogButton(confirmText, PPPalette.mainWhite, background, fontFamily, Modifier.weight(1f), onConfirm)
            }
        }
    }
}

@Composable
private fun DialogButton(text: String, color: Color, background: Color, fontFamily: FontFamily, modifier: Modifier, onClick: () -> Unit) {
    Box(
        modifier = modifier
            .height(55.dp)
            .clip(RoundedCornerShape(PPRadius.medium))
            .background(background)
            .clickable(role = Role.Button, onClick = onClick),
        contentAlignment = Alignment.Center,
    ) {
        BasicText(text = text, style = TextStyle(color = color, fontSize = PPFontSize.body1, fontWeight = FontWeight.Medium, fontFamily = fontFamily), maxLines = 1)
    }
}

/** 첫 줄 위와 마지막 줄 아래도 줄 높이만큼 차지해요. iOS와 높이를 맞춰요. */
private val fullLineHeight = LineHeightStyle(alignment = LineHeightStyle.Alignment.Center, trim = LineHeightStyle.Trim.None)
