package com.poppang.design.components

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicText
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.poppang.design.tokens.PPColor
import com.poppang.design.tokens.PPFontSize
import com.poppang.design.tokens.PPPalette
import com.poppang.design.tokens.PPRadius

/** [Brand]는 눈에 띄어야 하는 분류, [Neutral]은 지역처럼 덧붙는 정보예요. */
enum class PopPangBadgeTone { Brand, Neutral }

/**
 * Poppang Design Badge(앱 세트). 값은 PopPang-DesignSystem `components/app/badge.yaml`이에요.
 * 패키지로 쓰기: `com.poppang.design:poppang-design-android-components`를 받아요. 직접 코딩: 이 파일을 앱에 복사하고 패키지 이름을 앱에 맞게 바꾼 뒤 토큰 artifact `poppang-design-android`만 받아요. 한 앱에 둘을 섞지 않아요.
 * 보여 주기만 해요. 카드 안에서 쓰고, 한 줄에 두 개까지만 둬요. [fontFamily]에는 앱의 S-CoreDream FontFamily(`R.font`)를 넘겨요.
 */
@Composable
fun PopPangBadge(
    text: String,
    modifier: Modifier = Modifier,
    tone: PopPangBadgeTone = PopPangBadgeTone.Brand,
    fontFamily: FontFamily = FontFamily.Default,
) {
    val brand = tone == PopPangBadgeTone.Brand
    Box(
        modifier = modifier
            .height(17.dp)
            .background(if (brand) PPColor.brandSubtle else PPPalette.mainWhite, RoundedCornerShape(PPRadius.small))
            .padding(horizontal = 6.dp),
        contentAlignment = Alignment.Center,
    ) {
        BasicText(
            text = text,
            style = TextStyle(color = if (brand) PPColor.brand else PPColor.textTertiary, fontSize = PPFontSize.caption1, fontWeight = FontWeight.Medium, fontFamily = fontFamily),
            maxLines = 1,
        )
    }
}
