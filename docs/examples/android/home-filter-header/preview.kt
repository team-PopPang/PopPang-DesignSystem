package com.poppang.design.examples.homefilterheader

import androidx.compose.runtime.Composable
import com.poppang.design.components.PopPangHomeFilterHeader

@Composable
fun HomeFilterHeaderPreviewExample() {
    PopPangHomeFilterHeader(region = "서울", district = "성동구", sort = "마감순", onRegion = {}, onSort = {})
}
