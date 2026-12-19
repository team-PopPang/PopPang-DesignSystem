package com.poppang.design.examples.bestpopupcell

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import com.poppang.design.components.PopPangBestPopupCell
import com.poppang.design.tokens.PPPalette

@Composable
fun BestPopupCellLongNameExample() {
    // 앱에서는 이 자리에 팝업 사진(예: Coil의 AsyncImage)을 넣어요.
    PopPangBestPopupCell(name = "잠실 캐릭터 굿즈 페어 겨울 한정 컬렉션 팝업 스토어", address = "서울 송파구 잠실동") {
        Box(Modifier.background(PPPalette.mainOrange))
    }
}
