package com.poppang.design.examples.button

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Row
import androidx.compose.runtime.Composable
import com.poppang.design.components.PopPangButton
import com.poppang.design.components.PopPangButtonSize
import com.poppang.design.tokens.PPSpacing

@Composable
fun ButtonSizesExample() {
    Row(horizontalArrangement = Arrangement.spacedBy(PPSpacing.s12)) {
        PopPangButton(text = "큰 버튼", onClick = {}, size = PopPangButtonSize.Large)
        PopPangButton(text = "보통 버튼", onClick = {}, size = PopPangButtonSize.Medium)
        PopPangButton(text = "작은 버튼", onClick = {}, size = PopPangButtonSize.Small)
    }
}
