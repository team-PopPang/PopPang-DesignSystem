package com.poppang.design.components

import androidx.compose.animation.core.animateDpAsState
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.selection.selectable
import androidx.compose.foundation.selection.selectableGroup
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.text.BasicText
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.em
import com.poppang.design.tokens.PPColor
import com.poppang.design.tokens.PPFontSize
import com.poppang.design.tokens.PPPalette
import com.poppang.design.tokens.PPSpacing
import com.poppang.design.tokens.PPTypography

/**
 * Poppang Design SegmentedControl(앱 세트). 값은 PopPang-DesignSystem `components/app/segmented-control.yaml`이에요.
 * 패키지로 쓰기: `com.poppang.design:poppang-design-android-components`를 받아요. 직접 코딩: 이 파일을 앱에 복사하고 패키지 이름을 앱에 맞게 바꾼 뒤 토큰 artifact `poppang-design-android`만 받아요. 한 앱에 둘을 섞지 않아요.
 * 고른 자리는 부르는 쪽이 가져요. 아래 내용은 [selected]를 보고 바꿔요. [fontFamily]에는 앱의 S-CoreDream FontFamily(`R.font`)를 넘겨요.
 */
@Composable
fun PopPangSegmentedControl(
    segments: List<String>,
    selected: Int,
    onSelect: (Int) -> Unit,
    modifier: Modifier = Modifier,
    fontFamily: FontFamily = FontFamily.Default,
) {
    Column(modifier.fillMaxWidth()) {
        Row(Modifier.selectableGroup()) {
            segments.forEachIndexed { index, segment ->
                Box(
                    modifier = Modifier
                        .weight(1f)
                        .selectable(selected = index == selected, role = Role.Tab, onClick = { onSelect(index) })
                        .padding(vertical = PPSpacing.s10),
                    contentAlignment = Alignment.Center,
                ) {
                    BasicText(
                        text = segment,
                        style = TextStyle(
                            color = if (index == selected) PPColor.brand else PPPalette.mainGray3,
                            fontSize = PPFontSize.body4,
                            fontWeight = FontWeight.Medium,
                            fontFamily = fontFamily,
                            lineHeight = PPFontSize.body4 * 1.551f,
                            letterSpacing = PPTypography.LETTER_SPACING_RATIO.em,
                        ),
                    )
                }
            }
        }
        BoxWithConstraints(Modifier.fillMaxWidth().height(PPSpacing.s4), contentAlignment = Alignment.CenterStart) {
            val width = maxWidth / segments.size.coerceAtLeast(1)
            val start by animateDpAsState(width * selected, tween(250), label = "PopPangSegmentedControlStart")
            Box(Modifier.fillMaxWidth().height(2.dp).background(PPColor.divider))
            Box(Modifier.offset(x = start).width(width).height(PPSpacing.s4).background(PPColor.brand, CircleShape))
        }
    }
}
