package com.poppang.design.components

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicText
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import com.poppang.design.tokens.PPColor
import com.poppang.design.tokens.PPFontSize
import com.poppang.design.tokens.PPRadius
import com.poppang.design.tokens.PPSpacing
import com.poppang.design.tokens.PPTypography

/**
 * Poppang Design Tag(앱 세트). 값은 PopPang-DesignSystem `components/app/tag.yaml`이에요.
 * 패키지로 쓰기: `com.poppang.design:poppang-design-android-components`를 받아요. 직접 코딩: 이 파일을 앱에 복사하고 패키지 이름을 앱에 맞게 바꾼 뒤 토큰 artifact `poppang-design-android`만 받아요. 한 앱에 둘을 섞지 않아요.
 * 보여 주기만 해요. 눌러서 고르는 것은 [PopPangChip]을 써요. [fontFamily]에는 앱의 S-CoreDream FontFamily(`R.font`)를 넘겨요.
 */
@Composable
fun PopPangTag(
    text: String,
    modifier: Modifier = Modifier,
    fontFamily: FontFamily = FontFamily.Default,
) {
    BasicText(
        text = text,
        modifier = modifier
            .background(PPColor.brandSubtle, RoundedCornerShape(PPRadius.medium))
            .padding(horizontal = PPSpacing.s10, vertical = PPSpacing.s5),
        style = TextStyle(
            color = PPColor.brand,
            fontSize = PPFontSize.caption1,
            fontWeight = FontWeight.Normal,
            fontFamily = fontFamily,
            lineHeight = PPFontSize.caption1 * PPTypography.LINE_HEIGHT_RATIO,
        ),
        maxLines = 1,
    )
}
