package com.poppang.design.examples.relatedpopupcell

import androidx.compose.foundation.background
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.rememberScrollState
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.poppang.design.components.PopPangRelatedPopupCell
import com.poppang.design.tokens.PPPalette

private val popups = listOf("홍대 디저트 마켓" to "서울 마포구 서교동", "잠실 캐릭터 굿즈 페어" to "서울 송파구 잠실동", "더현대 패션 쇼룸" to "서울 영등포구 여의도동")

@Composable
fun RelatedPopupCellPreviewExample() {
    Row(Modifier.horizontalScroll(rememberScrollState()), horizontalArrangement = Arrangement.spacedBy(10.dp)) {
        popups.forEach { (name, address) ->
            // 앱에서는 이 자리에 팝업 사진(예: Coil의 AsyncImage)을 넣어요.
            PopPangRelatedPopupCell(name = name, address = address, onClick = {}) {
                Box(Modifier.background(PPPalette.mainOrange))
            }
        }
    }
}
