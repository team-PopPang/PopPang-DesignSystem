package com.poppang.design.examples.chip

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Row
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import com.poppang.design.components.PopPangChip
import com.poppang.design.tokens.PPSpacing

private val categories = listOf("패션", "뷰티", "디저트", "캐릭터", "전시")

@Composable
fun ChipGroupExample() {
    var selected by remember { mutableStateOf(setOf("디저트")) }
    Row(horizontalArrangement = Arrangement.spacedBy(PPSpacing.s8)) {
        categories.forEach { name ->
            PopPangChip(
                text = name,
                selected = name in selected,
                onClick = { selected = if (name in selected) selected - name else selected + name },
            )
        }
    }
}
