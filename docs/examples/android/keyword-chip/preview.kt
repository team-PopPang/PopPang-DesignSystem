package com.poppang.design.examples.keywordchip

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Row
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.unit.dp
import com.poppang.design.components.PopPangKeywordChip

@Composable
fun KeywordChipPreviewExample() {
    var keywords by remember { mutableStateOf(listOf("성수", "디저트", "캐릭터 굿즈")) }
    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
        keywords.forEach { keyword ->
            PopPangKeywordChip(label = keyword, onClick = {}, onRemove = { keywords = keywords - keyword })
        }
    }
}
