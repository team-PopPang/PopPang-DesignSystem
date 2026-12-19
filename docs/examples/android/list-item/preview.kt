package com.poppang.design.examples.listitem

import androidx.compose.foundation.layout.Column
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import com.poppang.design.components.PopPangListItem
import com.poppang.design.components.PopPangListItemSize
import com.poppang.design.components.PopPangSwitch

@Composable
fun ListItemPreviewExample() {
    var alert by remember { mutableStateOf(true) }
    Column {
        PopPangListItem(title = "홍길동", size = PopPangListItemSize.Large, onClick = {})
        PopPangListItem(title = "키워드 알림", description = "키워드의 팝업이 등록되면 안내해 드립니다.") {
            PopPangSwitch(checked = alert, onCheckedChange = { alert = it }, label = "키워드 알림")
        }
        PopPangListItem(title = "공지사항", onClick = {})
        PopPangListItem(title = "문의하기", onClick = {})
    }
}
