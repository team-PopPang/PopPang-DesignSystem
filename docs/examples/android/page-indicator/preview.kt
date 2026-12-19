package com.poppang.design.examples.pageindicator

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.unit.dp
import com.poppang.design.components.PopPangButton
import com.poppang.design.components.PopPangButtonSize
import com.poppang.design.components.PopPangButtonVariant
import com.poppang.design.components.PopPangPageIndicator

@Composable
fun PageIndicatorPreviewExample() {
    var page by remember { mutableStateOf(0) }
    Column(verticalArrangement = Arrangement.spacedBy(24.dp), horizontalAlignment = Alignment.CenterHorizontally) {
        PopPangPageIndicator(count = 3, current = page)
        PopPangButton(text = "다음", onClick = { page = (page + 1) % 3 }, variant = PopPangButtonVariant.Outline, size = PopPangButtonSize.Small)
    }
}
