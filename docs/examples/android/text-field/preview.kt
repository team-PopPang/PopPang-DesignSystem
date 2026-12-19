package com.poppang.design.examples.textfield

import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import com.poppang.design.components.PopPangTextField
import com.poppang.design.components.PopPangTextFieldStatus

@Composable
fun TextFieldPreviewExample() {
    var name by remember { mutableStateOf("팝팡") }
    val status = when {
        name.isEmpty() -> PopPangTextFieldStatus.None
        name.length >= 2 -> PopPangTextFieldStatus.Success
        else -> PopPangTextFieldStatus.Error
    }
    PopPangTextField(value = name, onValueChange = { name = it }, placeholder = "닉네임(두 글자 이상)", status = status)
}
