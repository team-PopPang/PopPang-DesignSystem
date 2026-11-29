package com.poppang.design.examples.button

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Row
import androidx.compose.runtime.Composable
import com.poppang.design.components.PopPangButton
import com.poppang.design.components.PopPangButtonVariant
import com.poppang.design.tokens.PPSpacing

@Composable
fun ButtonDisabledExample() {
    Row(horizontalArrangement = Arrangement.spacedBy(PPSpacing.s12)) {
        PopPangButton(text = "저장", onClick = {}, enabled = false)
        PopPangButton(text = "취소", onClick = {}, variant = PopPangButtonVariant.Outline, enabled = false)
    }
}
