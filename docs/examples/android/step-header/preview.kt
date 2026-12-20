package com.poppang.design.examples.stepheader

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
import com.poppang.design.components.PopPangStepHeader

@Composable
fun StepHeaderPreviewExample() {
    var step by remember { mutableStateOf(2) }
    val back = { step -= 1 }
    Column(verticalArrangement = Arrangement.spacedBy(24.dp), horizontalAlignment = Alignment.CenterHorizontally) {
        PopPangStepHeader(label = "가입 단계", step = step, total = 3, onBack = if (step > 1) back else null)
        PopPangButton(text = "다음", onClick = { step += 1 }, enabled = step < 3, variant = PopPangButtonVariant.Outline, size = PopPangButtonSize.Small)
    }
}
