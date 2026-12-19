package com.poppang.design.examples.tag

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Row
import androidx.compose.runtime.Composable
import com.poppang.design.components.PopPangTag
import com.poppang.design.tokens.PPSpacing

@Composable
fun TagPreviewExample() {
    Row(horizontalArrangement = Arrangement.spacedBy(PPSpacing.s8)) {
        listOf("전시", "캐릭터", "브랜드").forEach { PopPangTag(it) }
    }
}
