package com.poppang.design.examples.dialog

import androidx.compose.runtime.Composable
import com.poppang.design.components.PopPangDialog

@Composable
fun DialogPreviewExample() {
    PopPangDialog(title = "알림을 끌까요?", onConfirm = {}, description = "새 팝업이 열려도 알려 드리지 않아요.", confirmText = "끄기", onCancel = {})
}
