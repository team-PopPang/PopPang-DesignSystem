package com.poppang.design.examples.dropdownmenu

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.unit.dp
import com.poppang.design.components.PopPangDropdownMenu
import com.poppang.design.components.PopPangFilterChip

private val categories = listOf("fashion" to "패션", "beauty" to "뷰티", "food" to "음식", "character" to "캐릭터")

@Composable
fun DropdownMenuPreviewExample() {
    var open by remember { mutableStateOf(true) }
    var applied by remember { mutableStateOf(setOf("fashion")) }
    Column(verticalArrangement = Arrangement.spacedBy(6.dp)) {
        PopPangFilterChip(label = "카테고리", onClick = { open = !open }, selected = applied.isNotEmpty(), expanded = open)
        if (open) {
            PopPangDropdownMenu(
                options = categories,
                selected = applied,
                onApply = {
                    applied = it
                    open = false
                },
            )
        }
    }
}
