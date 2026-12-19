package com.poppang.design.examples.searchfield

import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import com.poppang.design.components.PopPangSearchField

@Composable
fun SearchFieldPreviewExample() {
    var text by remember { mutableStateOf("") }
    PopPangSearchField(value = text, onValueChange = { text = it }, placeholder = "팝업 이름이나 지역을 검색해 보세요")
}
