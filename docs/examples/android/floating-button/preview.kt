package com.poppang.design.examples.floatingbutton

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Row
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.painter.ColorPainter
import androidx.compose.ui.unit.dp
import com.poppang.design.components.PopPangFloatingButton
import com.poppang.design.components.PopPangFloatingButtonLayout
import com.poppang.design.components.PopPangFloatingButtonTone

@Composable
fun FloatingButtonPreviewExample() {
    // 그림은 앱의 R.drawable을 painterResource로 넘겨요. 여기서는 빈 그림을 써요.
    val icon = ColorPainter(Color.Black)
    Row(horizontalArrangement = Arrangement.spacedBy(12.dp), verticalAlignment = Alignment.CenterVertically) {
        PopPangFloatingButton(icon = icon, label = "목록 보기", onClick = {})
        PopPangFloatingButton(icon = icon, label = "지도 보기", onClick = {}, tone = PopPangFloatingButtonTone.Dark)
        PopPangFloatingButton(icon = icon, label = "내 위치", onClick = {}, layout = PopPangFloatingButtonLayout.Icon)
    }
}
