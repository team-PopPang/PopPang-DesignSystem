package com.poppang.design.examples.dialog

import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.platform.LocalView
import androidx.compose.ui.window.Dialog
import androidx.compose.ui.window.DialogProperties
import androidx.compose.ui.window.DialogWindowProvider
import com.poppang.design.components.PopPangButton
import com.poppang.design.components.PopPangButtonVariant
import com.poppang.design.components.PopPangDialog
import com.poppang.design.components.PopPangDialogTone

@Composable
fun DialogConfirmExample() {
    var visible by remember { mutableStateOf(false) }
    val close = { visible = false }
    PopPangButton(text = "회원 탈퇴", onClick = { visible = true }, variant = PopPangButtonVariant.Outline)
    if (visible) {
        Dialog(onDismissRequest = close, properties = DialogProperties(usePlatformDefaultWidth = false, decorFitsSystemWindows = false)) {
            // 뒤를 어둡게 하는 일은 PopPangDialog가 해요. 창이 한 번 더 어둡게 하지 않게 꺼요.
            (LocalView.current.parent as? DialogWindowProvider)?.window?.setDimAmount(0f)
            PopPangDialog(
                title = "탈퇴할까요?",
                onConfirm = close,
                description = "탈퇴하면 모든 데이터가 삭제되고 복구할 수 없어요.",
                confirmText = "탈퇴하기",
                onCancel = close,
                tone = PopPangDialogTone.Danger,
            )
        }
    }
}
