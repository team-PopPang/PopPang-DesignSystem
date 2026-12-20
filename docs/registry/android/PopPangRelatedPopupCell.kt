package com.poppang.design.components

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.text.BasicText
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clipToBounds
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.LineHeightStyle
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import com.poppang.design.tokens.PPColor
import com.poppang.design.tokens.PPFontSize
import com.poppang.design.tokens.PPPalette
import com.poppang.design.tokens.PPSpacing
import com.poppang.design.tokens.PPTypography

/**
 * Poppang Design RelatedPopupCell(앱 세트). 값은 PopPang-DesignSystem `components/app/related-popup-cell.yaml`이에요.
 * 패키지로 쓰기: `com.poppang.design:poppang-design-android-components`를 받아요. 직접 코딩: 이 파일을 앱에 복사하고 패키지 이름을 앱에 맞게 바꾼 뒤 토큰 artifact `poppang-design-android`만 받아요. 한 앱에 둘을 섞지 않아요.
 * 주소는 앞 두 낱말만 보여요. 사진 자리에는 앱이 쓰는 이미지 뷰를 넣어요. 가로로 늘어놓고 스크롤하는 일은 부르는 쪽이 해요. [fontFamily]에는 앱의 S-CoreDream FontFamily(`R.font`)를 넘겨요.
 */
@Composable
fun PopPangRelatedPopupCell(
    name: String,
    address: String,
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
    fontFamily: FontFamily = FontFamily.Default,
    image: @Composable () -> Unit,
) {
    val style = TextStyle(color = PPColor.textPrimary, fontSize = PPFontSize.body4, fontWeight = FontWeight.Normal, fontFamily = fontFamily, lineHeight = PPFontSize.body4 * PPTypography.LINE_HEIGHT_RATIO, lineHeightStyle = fullLineHeight)
    Column(modifier.width(115.dp).clickable(role = Role.Button, onClick = onClick)) {
        Box(Modifier.size(115.dp).clipToBounds().background(PPPalette.mainGray3), propagateMinConstraints = true) { image() }
        BasicText(
            text = shortAddress(address),
            modifier = Modifier.padding(top = PPSpacing.s10),
            style = style,
            maxLines = 1,
            overflow = TextOverflow.Ellipsis,
        )
        BasicText(
            text = name,
            modifier = Modifier.padding(top = PPSpacing.s5),
            style = style.copy(fontWeight = FontWeight.Medium),
            maxLines = 1,
            overflow = TextOverflow.Ellipsis,
        )
    }
}

/** 공백으로 나눈 앞 두 낱말이에요. */
private fun shortAddress(address: String): String = address.split(" ").take(2).joinToString(" ")

/** 첫 줄 위와 마지막 줄 아래도 줄 높이만큼 차지해요. iOS와 높이를 맞춰요. */
private val fullLineHeight = LineHeightStyle(alignment = LineHeightStyle.Alignment.Center, trim = LineHeightStyle.Trim.None)
