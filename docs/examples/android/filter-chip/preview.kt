package com.poppang.design.examples.filterchip

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Row
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.unit.dp
import com.poppang.design.components.PopPangFilterChip
import com.poppang.design.components.PopPangFilterChipType

@Composable
fun FilterChipPreviewExample() {
    var open by remember { mutableStateOf(false) }
    Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
        PopPangFilterChip(label = "필터", onClick = {}, type = PopPangFilterChipType.Icon)
        PopPangFilterChip(label = "패션 외 1", onClick = {}, selected = true)
        PopPangFilterChip(label = "지역", onClick = { open = !open }, expanded = open)
    }
}
