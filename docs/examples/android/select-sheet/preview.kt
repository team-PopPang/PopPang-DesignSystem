package com.poppang.design.examples.selectsheet

import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import com.poppang.design.components.PopPangSelectSheet

private val sorts = listOf("newest" to "최신순", "closingSoon" to "마감순", "mostFavorited" to "찜순", "mostViewed" to "조회순")

@Composable
fun SelectSheetPreviewExample() {
    var sort by remember { mutableStateOf("newest") }
    PopPangSelectSheet(title = "정렬", options = sorts, selected = sort, onSelect = { sort = it }, onClose = {})
}
