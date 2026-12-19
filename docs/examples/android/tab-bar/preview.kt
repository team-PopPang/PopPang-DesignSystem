package com.poppang.design.examples.tabbar

import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.painter.ColorPainter
import com.poppang.design.components.PopPangTabBar
import com.poppang.design.components.PopPangTabItem

@Composable
fun TabBarPreviewExample() {
    var selected by remember { mutableStateOf("home") }
    // 그림은 앱의 R.drawable을 painterResource로 넘겨요. 여기서는 빈 그림을 써요.
    val icon = ColorPainter(Color.Black)
    PopPangTabBar(
        items = listOf(
            PopPangTabItem("home", "홈", icon),
            PopPangTabItem("calendar", "캘린더", icon),
            PopPangTabItem("map", "팝팡지도", icon),
            PopPangTabItem("favorites", "팝팡", icon),
            PopPangTabItem("profile", "마이", icon),
        ),
        selected = selected,
        onSelect = { selected = it },
    )
}
