package com.poppang.design.components

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.text.BasicText
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.drawWithContent
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.heading
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import com.poppang.design.tokens.PPColor
import com.poppang.design.tokens.PPFontSize
import com.poppang.design.tokens.PPSpacing

/**
 * Poppang Design NavigationBar(앱 세트). 값은 PopPang-DesignSystem `components/app/navigation-bar.yaml`이에요.
 * 패키지로 쓰기: `com.poppang.design:poppang-design-android-components`를 받아요. 직접 코딩: 이 파일을 앱에 복사하고 패키지 이름을 앱에 맞게 바꾼 뒤 토큰 artifact `poppang-design-android`만 받아요. 한 앱에 둘을 섞지 않아요.
 * [trailing]에는 오른쪽에 둘 동작을 넣고, [separator]는 아래 구분선을 켜요. [fontFamily]에는 앱의 S-CoreDream FontFamily(`R.font`)를 넘겨요.
 */
@Composable
fun PopPangNavigationBar(
    title: String,
    onBack: () -> Unit,
    modifier: Modifier = Modifier,
    separator: Boolean = false,
    fontFamily: FontFamily = FontFamily.Default,
    trailing: @Composable () -> Unit = {},
) {
    Box(
        modifier = modifier
            .fillMaxWidth()
            .height(44.dp)
            .background(PPColor.background)
            .drawWithContent {
                drawContent()
                if (separator) drawRect(PPColor.divider, topLeft = Offset(0f, size.height), size = Size(size.width, 1.dp.toPx()))
            }
            .padding(horizontal = PPSpacing.screenHorizontal),
        contentAlignment = Alignment.Center,
    ) {
        BasicText(
            text = title,
            modifier = Modifier.semantics { heading() },
            style = TextStyle(color = PPColor.textPrimary, fontSize = PPFontSize.title3, fontWeight = FontWeight.Medium, fontFamily = fontFamily),
            maxLines = 1,
            overflow = TextOverflow.Ellipsis,
        )
        Row(Modifier.fillMaxSize(), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.SpaceBetween) {
            Box(
                modifier = Modifier
                    .size(width = 32.dp, height = 44.dp)
                    .clickable(role = Role.Button, onClick = onBack)
                    .semantics { contentDescription = "뒤로" },
                contentAlignment = Alignment.CenterStart,
            ) {
                Canvas(Modifier.size(18.dp)) {
                    val middle = center.y
                    val line = 1.5.dp.toPx()
                    drawLine(PPColor.textStrong, Offset(0f, middle), Offset(size.width, middle), line)
                    drawLine(PPColor.textStrong, Offset(0f, middle), Offset(middle, 0f), line)
                    drawLine(PPColor.textStrong, Offset(0f, middle), Offset(middle, size.height), line)
                }
            }
            trailing()
        }
    }
}
