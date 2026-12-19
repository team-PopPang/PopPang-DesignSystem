package com.poppang.design.examples.listpopupcell

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import com.poppang.design.components.PopPangListPopupCell
import com.poppang.design.tokens.PPPalette
import java.time.LocalDate

@Composable
fun ListPopupCellPreviewExample() {
    var favorited by remember { mutableStateOf(true) }
    // 앱에서는 이 자리에 팝업 사진(예: Coil의 AsyncImage)을 넣어요.
    PopPangListPopupCell(
        name = "성수 라이프스타일 팝업",
        address = "서울 성동구 성수동",
        startDate = LocalDate.parse("2025-12-01"),
        endDate = LocalDate.parse("2025-12-31"),
        viewCount = 1280,
        favoriteCount = 86,
        favorited = favorited,
        onFavorite = { favorited = !favorited },
    ) {
        Box(Modifier.background(PPPalette.mainOrange))
    }
}
