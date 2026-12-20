package com.poppang.design.examples.badge

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Row
import androidx.compose.runtime.Composable
import androidx.compose.ui.unit.dp
import com.poppang.design.components.PopPangBadge
import com.poppang.design.components.PopPangBadgeTone

@Composable
fun BadgePreviewExample() {
    Row(horizontalArrangement = Arrangement.spacedBy(4.dp)) {
        PopPangBadge(text = "패션")
        PopPangBadge(text = "성동구", tone = PopPangBadgeTone.Neutral)
    }
}
