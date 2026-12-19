package com.poppang.design.components

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.selection.selectable
import androidx.compose.foundation.selection.selectableGroup
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicText
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.heading
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.poppang.design.tokens.PPColor
import com.poppang.design.tokens.PPFontSize
import com.poppang.design.tokens.PPSpacing

/**
 * Poppang Design SelectSheet(앱 세트). 값은 PopPang-DesignSystem `components/app/select-sheet.yaml`이에요.
 * 패키지로 쓰기: `com.poppang.design:poppang-design-android-components`를 받아요. 직접 코딩: 이 파일을 앱에 복사하고 패키지 이름을 앱에 맞게 바꾼 뒤 토큰 artifact `poppang-design-android`만 받아요. 한 앱에 둘을 섞지 않아요.
 * 시트 안의 내용이에요. 시트를 올리고 내리는 일은 부르는 쪽이 해요. 고르면 [onSelect] 다음에 [onClose]를 불러요. [fontFamily]에는 앱의 S-CoreDream FontFamily(`R.font`)를 넘겨요.
 */
@Composable
fun <T> PopPangSelectSheet(
    title: String,
    options: List<Pair<T, String>>,
    selected: T,
    onSelect: (T) -> Unit,
    onClose: () -> Unit,
    modifier: Modifier = Modifier,
    fontFamily: FontFamily = FontFamily.Default,
) {
    Column(
        modifier = modifier
            .fillMaxWidth()
            .background(PPColor.background, RoundedCornerShape(topStart = 30.dp, topEnd = 30.dp))
            .padding(28.dp),
    ) {
        Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween, verticalAlignment = Alignment.CenterVertically) {
            BasicText(
                text = title,
                modifier = Modifier.semantics { heading() },
                style = TextStyle(color = PPColor.textPrimary, fontSize = PPFontSize.title3, fontWeight = FontWeight.Bold, fontFamily = fontFamily),
            )
            Canvas(
                Modifier
                    .size(17.dp)
                    .clickable(role = Role.Button, onClick = onClose)
                    .semantics { contentDescription = "닫기" },
            ) {
                val line = 2.dp.toPx()
                drawLine(PPColor.textStrong, Offset(line, line), Offset(size.width - line, size.height - line), line)
                drawLine(PPColor.textStrong, Offset(size.width - line, line), Offset(line, size.height - line), line)
            }
        }
        Column(Modifier.padding(top = 28.dp).selectableGroup(), verticalArrangement = Arrangement.spacedBy(PPSpacing.s10)) {
            options.forEach { (value, label) ->
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(40.dp)
                        .selectable(selected = value == selected, role = Role.RadioButton) {
                            onSelect(value)
                            onClose()
                        },
                    horizontalArrangement = Arrangement.spacedBy(PPSpacing.s15),
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    Radio(selected = value == selected)
                    BasicText(
                        text = label,
                        style = TextStyle(color = PPColor.textPrimary, fontSize = PPFontSize.body1, fontWeight = FontWeight.Normal, fontFamily = fontFamily),
                    )
                }
            }
        }
    }
}

@Composable
private fun Radio(selected: Boolean) {
    Box(
        modifier = Modifier
            .size(15.dp)
            .background(if (selected) PPColor.brand else Color.Transparent, CircleShape)
            .border(0.75.dp, if (selected) PPColor.brand else PPColor.border, CircleShape),
        contentAlignment = Alignment.Center,
    ) {
        Box(Modifier.size(6.75.dp).background(if (selected) PPColor.background else PPColor.divider, CircleShape))
    }
}
