package com.poppang.design.examples.bestpopupcell

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import com.poppang.design.components.PopPangBestPopupCell
import com.poppang.design.tokens.PPPalette

@Composable
fun BestPopupCellPreviewExample() {
    // 앱에서는 이 자리에 팝업 사진(예: Coil의 AsyncImage)을 넣어요.
    PopPangBestPopupCell(name = "성수 라이프스타일 팝업", address = "서울 성동구 성수동") {
        Box(Modifier.background(PPPalette.mainOrange))
    }
}
