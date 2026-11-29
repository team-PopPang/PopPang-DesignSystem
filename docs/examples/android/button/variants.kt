package com.poppang.design.examples.button

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Row
import androidx.compose.runtime.Composable
import com.poppang.design.components.PopPangButton
import com.poppang.design.components.PopPangButtonVariant
import com.poppang.design.tokens.PPSpacing

@Composable
fun ButtonVariantsExample() {
    Row(horizontalArrangement = Arrangement.spacedBy(PPSpacing.s12)) {
        PopPangButton(text = "저장", onClick = {}, variant = PopPangButtonVariant.Primary)
        PopPangButton(text = "취소", onClick = {}, variant = PopPangButtonVariant.Outline)
        PopPangButton(text = "더 보기", onClick = {}, variant = PopPangButtonVariant.Text)
    }
}
