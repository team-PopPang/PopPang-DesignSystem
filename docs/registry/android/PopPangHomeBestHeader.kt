package com.poppang.design.components

import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.text.BasicText
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.semantics.heading
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.SpanStyle
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.buildAnnotatedString
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.withStyle
import com.poppang.design.tokens.PPFontSize
import com.poppang.design.tokens.PPPalette

/**
 * Poppang Design HomeBestHeader(앱 세트). 값은 PopPang-DesignSystem `components/app/home-best-header.yaml`이에요.
 * 패키지로 쓰기: `com.poppang.design:poppang-design-android-components`를 받아요. 직접 코딩: 이 파일을 앱에 복사하고 패키지 이름을 앱에 맞게 바꾼 뒤 토큰 artifact `poppang-design-android`만 받아요. 한 앱에 둘을 섞지 않아요.
 * 추천 팝업 줄의 머리예요. [fontFamily]에는 앱의 S-CoreDream FontFamily(`R.font`)를 넘겨요.
 */
@Composable
fun PopPangHomeBestHeader(
    nickname: String,
    modifier: Modifier = Modifier,
    fontFamily: FontFamily = FontFamily.Default,
) {
    BasicText(
        text = buildAnnotatedString {
            withStyle(SpanStyle(color = PPPalette.mainOrange)) { append(nickname) }
            append("님을 위한 팝업")
        },
        modifier = modifier.fillMaxWidth().semantics { heading() },
        style = TextStyle(color = PPPalette.mainBlack, fontSize = PPFontSize.body1, fontWeight = FontWeight.Bold, fontFamily = fontFamily, lineHeight = PPFontSize.body1 * 1.151f),
    )
}
