package com.poppang.design.examples.chip

import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import com.poppang.design.components.PopPangChip

@Composable
fun ChipPreviewExample() {
    var selected by remember { mutableStateOf(false) }
    PopPangChip(text = "디저트", selected = selected, onClick = { selected = !selected })
}
