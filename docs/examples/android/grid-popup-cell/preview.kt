package com.poppang.design.examples.gridpopupcell

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import com.poppang.design.components.PopPangGridPopupCell
import com.poppang.design.tokens.PPPalette
import java.time.LocalDate

@Composable
fun GridPopupCellPreviewExample() {
    var favorited by remember { mutableStateOf(false) }
    // 앱에서는 이 자리에 팝업 사진(예: Coil의 AsyncImage)을 넣어요.
    PopPangGridPopupCell(
        name = "더현대 패션 쇼룸",
        address = "서울 영등포구 여의도동",
        startDate = LocalDate.parse("2025-12-01"),
        endDate = LocalDate.parse("2025-12-31"),
        favorited = favorited,
        onFavorite = { favorited = !favorited },
    ) {
        Box(Modifier.background(PPPalette.mainOrange))
    }
}
