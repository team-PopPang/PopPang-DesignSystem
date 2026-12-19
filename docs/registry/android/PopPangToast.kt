package com.poppang.design.components

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.slideInVertically
import androidx.compose.animation.slideOutVertically
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicText
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.rememberUpdatedState
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.semantics.LiveRegionMode
import androidx.compose.ui.semantics.liveRegion
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.poppang.design.tokens.PPColor
import com.poppang.design.tokens.PPFontSize
import com.poppang.design.tokens.PPPalette
import com.poppang.design.tokens.PPRadius
import com.poppang.design.tokens.PPSpacing
import kotlinx.coroutines.delay

/**
 * Poppang Design Toast(앱 세트). 값은 PopPang-DesignSystem `components/app/toast.yaml`이에요.
 * 패키지로 쓰기: `com.poppang.design:poppang-design-android-components`를 받아요. 직접 코딩: 이 파일을 앱에 복사하고 패키지 이름을 앱에 맞게 바꾼 뒤 토큰 artifact `poppang-design-android`만 받아요. 한 앱에 둘을 섞지 않아요.
 * 보이기 시작하고 1.5초가 지나면 숨기라고 알려요. 화면 위쪽에 겹쳐 놓아요. [fontFamily]에는 앱의 S-CoreDream FontFamily(`R.font`)를 넘겨요.
 */
@Composable
fun PopPangToast(
    message: String,
    visible: Boolean,
    onHide: () -> Unit,
    modifier: Modifier = Modifier,
    fontFamily: FontFamily = FontFamily.Default,
) {
    val hide by rememberUpdatedState(onHide)
    LaunchedEffect(visible, message) {
        if (visible) {
            delay(1500)
            hide()
        }
    }
    AnimatedVisibility(
        visible = visible,
        modifier = modifier,
        enter = slideInVertically(tween(350)) { -it } + fadeIn(tween(350)),
        exit = slideOutVertically(tween(350)) { -it } + fadeOut(tween(350)),
    ) {
        Box(
            modifier = Modifier
                .padding(top = 16.dp)
                .height(30.dp)
                .widthIn(min = 200.dp)
                .background(PPPalette.mainWhite, RoundedCornerShape(PPRadius.medium))
                .semantics { liveRegion = LiveRegionMode.Polite }
                .padding(horizontal = PPSpacing.s15),
            contentAlignment = Alignment.Center,
        ) {
            BasicText(text = message, style = TextStyle(color = PPColor.textPrimary, fontSize = PPFontSize.body3, fontWeight = FontWeight.Normal, fontFamily = fontFamily), maxLines = 1)
        }
    }
}
