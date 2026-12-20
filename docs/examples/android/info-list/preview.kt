package com.poppang.design.examples.infolist

import androidx.compose.runtime.Composable
import com.poppang.design.components.PopPangInfoList
import com.poppang.design.components.PopPangInfoListItem

@Composable
fun InfoListPreviewExample() {
    PopPangInfoList(
        items = listOf(
            // 복사는 LocalClipboard로 해요.
            PopPangInfoListItem("운영 장소", "서울 성동구 연무장길 7", onCopy = {}),
            PopPangInfoListItem("운영 날짜", "2026.10.22 - 2026.10.29"),
            PopPangInfoListItem("운영 시간", "11:00 - 20:00"),
        ),
    )
}
