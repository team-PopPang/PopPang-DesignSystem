package com.poppang.design.examples.bottomactionbar

import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import com.poppang.design.components.PopPangBottomActionBar

@Composable
fun BottomActionBarPreviewExample() {
    var favorited by remember { mutableStateOf(true) }
    PopPangBottomActionBar(
        actionText = "친구에게 공유하기",
        onAction = {},
        favoriteCount = if (favorited) 87 else 86,
        favorited = favorited,
        onFavorite = { favorited = !favorited },
    )
}
