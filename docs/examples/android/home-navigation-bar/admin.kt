package com.poppang.design.examples.homenavigationbar

import androidx.compose.runtime.Composable
import com.poppang.design.components.PopPangHomeNavigationBar

@Composable
fun HomeNavigationBarAdminExample() {
    PopPangHomeNavigationBar(onSearch = {}, onAlert = {}, onReport = {}, onManageReports = {})
}
