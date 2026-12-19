package com.poppang.design.examples.switch

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Row
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.unit.dp
import com.poppang.design.components.PopPangSwitch

@Composable
fun SwitchPreviewExample() {
    var on by remember { mutableStateOf(true) }
    Row(horizontalArrangement = Arrangement.spacedBy(16.dp)) {
        PopPangSwitch(checked = on, onCheckedChange = { on = it }, label = "키워드 알림")
        PopPangSwitch(checked = !on, onCheckedChange = { on = !it }, label = "마케팅 알림")
        PopPangSwitch(checked = true, onCheckedChange = {}, label = "쓸 수 없는 알림", enabled = false)
    }
}
