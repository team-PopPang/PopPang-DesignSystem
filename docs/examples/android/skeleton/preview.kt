package com.poppang.design.examples.skeleton

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.poppang.design.components.PopPangSkeletonBlock
import com.poppang.design.components.popPangSkeletonShimmer
import com.poppang.design.tokens.PPRadius
import com.poppang.design.tokens.PPSpacing

@Composable
fun SkeletonPreviewExample() {
    Column(Modifier.popPangSkeletonShimmer(), verticalArrangement = Arrangement.spacedBy(PPSpacing.s12)) {
        PopPangSkeletonBlock(height = 22.dp, width = 220.dp)
        PopPangSkeletonBlock(height = 15.dp)
        PopPangSkeletonBlock(height = 15.dp)
        PopPangSkeletonBlock(height = 40.dp, radius = PPRadius.medium)
    }
}
