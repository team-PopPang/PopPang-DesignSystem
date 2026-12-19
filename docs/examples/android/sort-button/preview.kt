package com.poppang.design.examples.sortbutton

import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import com.poppang.design.components.PopPangSelectSheet
import com.poppang.design.components.PopPangSortButton

private val sorts = listOf("newest" to "최신순", "closingSoon" to "마감순", "mostFavorited" to "찜순", "mostViewed" to "조회순")

@Composable
fun SortButtonPreviewExample() {
    var sort by remember { mutableStateOf("newest") }
    var open by remember { mutableStateOf(false) }
    // 시트를 올리는 일은 앱의 바텀시트(예: ModalBottomSheet)가 해요.
    if (open) {
        PopPangSelectSheet(title = "정렬", options = sorts, selected = sort, onSelect = { sort = it }, onClose = { open = false })
    } else {
        PopPangSortButton(text = sorts.first { it.first == sort }.second, onClick = { open = true })
    }
}
