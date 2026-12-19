package com.poppang.design.examples.segmentedcontrol

import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import com.poppang.design.components.PopPangSegmentedControl

@Composable
fun SegmentedControlPreviewExample() {
    var selected by remember { mutableStateOf(0) }
    PopPangSegmentedControl(segments = listOf("리스트", "캘린더"), selected = selected, onSelect = { selected = it })
}
