package com.poppang.design.examples.toast

import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import com.poppang.design.components.PopPangButton
import com.poppang.design.components.PopPangButtonVariant
import com.poppang.design.components.PopPangToast

@Composable
fun ToastCopyExample() {
    var copied by remember { mutableStateOf(false) }
    Box(Modifier.fillMaxSize()) {
        PopPangButton(text = "주소 복사", onClick = { copied = true }, modifier = Modifier.align(Alignment.Center), variant = PopPangButtonVariant.Outline)
        PopPangToast(message = "복사되었습니다.", visible = copied, onHide = { copied = false }, modifier = Modifier.align(Alignment.TopCenter))
    }
}
