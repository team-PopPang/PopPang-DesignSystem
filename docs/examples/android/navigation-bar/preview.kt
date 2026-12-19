package com.poppang.design.examples.navigationbar

import androidx.compose.runtime.Composable
import com.poppang.design.components.PopPangNavigationBar

@Composable
fun NavigationBarPreviewExample() {
    PopPangNavigationBar(title = "프로필 설정", onBack = {}, separator = true)
}
