package com.poppang.design.examples.progressbar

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
import com.poppang.design.components.PopPangProgressBar

@Composable
fun ProgressBarPreviewExample() {
    var step by remember { mutableStateOf(1) }
    Column(verticalArrangement = Arrangement.spacedBy(24.dp), horizontalAlignment = Alignment.CenterHorizontally) {
        PopPangProgressBar(label = "가입 단계", value = step, total = 3)
        PopPangButton(text = "다음", onClick = { step = step % 3 + 1 }, variant = PopPangButtonVariant.Outline, size = PopPangButtonSize.Small)
    }
}
