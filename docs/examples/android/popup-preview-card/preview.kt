package com.poppang.design.examples.popuppreviewcard

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import com.poppang.design.components.PopPangPopupPreviewCard
import com.poppang.design.tokens.PPPalette
import java.time.LocalDate

@Composable
fun PopupPreviewCardPreviewExample() {
    var favorited by remember { mutableStateOf(false) }
    // 앱에서는 이 자리에 팝업 사진(예: Coil의 AsyncImage)을 넣어요.
    PopPangPopupPreviewCard(
        name = "성수 라이프스타일 팝업 스토어",
        category = "라이프스타일",
        region = "성동구",
        startDate = LocalDate.parse("2026-10-22"),
        endDate = LocalDate.parse("2026-10-29"),
        favorited = favorited,
        onFavorite = { favorited = !favorited },
        onDetail = {},
        onClose = {},
    ) {
        Box(Modifier.background(PPPalette.mainOrange))
    }
}
