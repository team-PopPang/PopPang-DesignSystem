package com.poppang.design.examples.toast

import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import com.poppang.design.components.PopPangToast

@Composable
fun ToastPreviewExample() {
    var visible by remember { mutableStateOf(true) }
    PopPangToast(message = "복사되었습니다.", visible = visible, onHide = { visible = false })
}
