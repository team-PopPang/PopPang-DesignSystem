package com.poppang.design.examples.emptystate

import androidx.compose.runtime.Composable
import com.poppang.design.components.PopPangEmptyState

@Composable
fun EmptyStateActionExample() {
    PopPangEmptyState(title = "팝업을 찾을 수 없어요", actionLabel = "뒤로 가기", onAction = {})
}
