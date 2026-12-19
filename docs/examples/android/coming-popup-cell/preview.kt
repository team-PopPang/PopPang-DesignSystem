package com.poppang.design.examples.comingpopupcell

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import com.poppang.design.components.PopPangComingPopupCell
import com.poppang.design.tokens.PPPalette

@Composable
fun ComingPopupCellPreviewExample() {
    // 앱에서는 이 자리에 팝업 사진(예: Coil의 AsyncImage)을 넣어요.
    PopPangComingPopupCell(name = "홍대 디저트 마켓", address = "서울 마포구 서교동", daysUntilOpen = 3) {
        Box(Modifier.background(PPPalette.mainOrange))
    }
}
