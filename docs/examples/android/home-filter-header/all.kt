package com.poppang.design.examples.homefilterheader

import androidx.compose.runtime.Composable
import com.poppang.design.components.PopPangHomeFilterHeader

@Composable
fun HomeFilterHeaderAllExample() {
    PopPangHomeFilterHeader(sort = "최신순", onRegion = {}, onSort = {})
}
