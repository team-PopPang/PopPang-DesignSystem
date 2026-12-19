package com.poppang.design.components

import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.wrapContentSize
import androidx.compose.foundation.selection.selectable
import androidx.compose.foundation.selection.selectableGroup
import androidx.compose.foundation.text.BasicText
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.ColorFilter
import androidx.compose.ui.graphics.painter.Painter
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.poppang.design.tokens.PPColor
import com.poppang.design.tokens.PPFontSize
import com.poppang.design.tokens.PPSpacing

/** [PopPangTabBar]의 탭 하나. 그림은 24 크기로 그리고 색은 탭바가 칠해요. */
class PopPangTabItem<T>(val key: T, val title: String, val icon: Painter)

/**
 * Poppang Design TabBar(앱 세트). 값은 PopPang-DesignSystem `components/app/tab-bar.yaml`이에요.
 * 패키지로 쓰기: `com.poppang.design:poppang-design-android-components`를 받아요. 직접 코딩: 이 파일을 앱에 복사하고 패키지 이름을 앱에 맞게 바꾼 뒤 토큰 artifact `poppang-design-android`만 받아요. 한 앱에 둘을 섞지 않아요.
 * 고른 탭은 부르는 쪽이 가져요. 하단 안전 영역은 높이에 들어 있지 않아요. [fontFamily]에는 앱의 S-CoreDream FontFamily(`R.font`)를 넘겨요.
 */
@Composable
fun <T> PopPangTabBar(
    items: List<PopPangTabItem<T>>,
    selected: T,
    onSelect: (T) -> Unit,
    modifier: Modifier = Modifier,
    fontFamily: FontFamily = FontFamily.Default,
) {
    Row(
        modifier = modifier
            .fillMaxWidth()
            .height(49.dp)
            .drawBehind {
                val shadow = PPSpacing.s8.toPx()
                drawRect(
                    brush = Brush.verticalGradient(listOf(Color.Transparent, PPColor.textStrong.copy(alpha = 0.07f)), startY = -shadow, endY = 0f),
                    topLeft = Offset(0f, -shadow),
                    size = Size(size.width, shadow),
                )
            }
            .background(PPColor.background)
            .selectableGroup(),
    ) {
        items.forEach { item ->
            val isSelected = item.key == selected
            Box(
                modifier = Modifier
                    .weight(1f)
                    .fillMaxHeight()
                    .selectable(selected = isSelected, role = Role.Tab, onClick = { onSelect(item.key) }),
                contentAlignment = Alignment.TopCenter,
            ) {
                // 높이 0인 칸에 가운데 맞춤으로 두면 offset이 곧 중심의 세로 위치예요.
                Box(Modifier.offset(x = (-0.5).dp, y = 18.84.dp).height(0.dp).wrapContentSize(unbounded = true)) {
                    Image(
                        painter = item.icon,
                        contentDescription = null,
                        modifier = Modifier.size(24.dp),
                        colorFilter = ColorFilter.tint(if (isSelected) PPColor.tabSelected else PPColor.textTertiary),
                    )
                }
                Box(Modifier.offset(y = 41.84.dp).height(0.dp).wrapContentSize(unbounded = true)) {
                    BasicText(
                        text = item.title,
                        style = TextStyle(
                            color = if (isSelected) PPColor.tabSelected else PPColor.textSecondary,
                            fontSize = PPFontSize.caption2,
                            fontWeight = if (isSelected) FontWeight.Bold else FontWeight.Light,
                            fontFamily = fontFamily,
                        ),
                    )
                }
            }
        }
    }
}
