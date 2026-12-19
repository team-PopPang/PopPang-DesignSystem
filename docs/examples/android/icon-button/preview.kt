package com.poppang.design.examples.iconbutton

import androidx.compose.foundation.layout.Row
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.painter.ColorPainter
import androidx.compose.ui.unit.dp
import com.poppang.design.components.PopPangIconButton

@Composable
fun IconButtonPreviewExample() {
    // 그림은 앱의 R.drawable을 painterResource로 넘겨요. 여기서는 빈 그림을 써요.
    val icon = ColorPainter(Color.Black)
    Row {
        PopPangIconButton(icon = icon, label = "검색", onClick = {}, size = 25.dp)
        PopPangIconButton(icon = icon, label = "알림", onClick = {})
    }
}
