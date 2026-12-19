package com.poppang.design.examples.hometopanchorbutton

import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.runtime.Composable
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import com.poppang.design.components.PopPangHomeTopAnchorButton
import com.poppang.design.tokens.PPSpacing
import kotlinx.coroutines.launch

@Composable
fun HomeTopAnchorButtonPreviewExample() {
    val scroll = rememberScrollState()
    val scope = rememberCoroutineScope()
    Box(Modifier.fillMaxSize()) {
        Column(Modifier.verticalScroll(scroll)) { /* 목록 */ }
        PopPangHomeTopAnchorButton(
            onClick = { scope.launch { scroll.animateScrollTo(0) } },
            modifier = Modifier.align(Alignment.BottomEnd).padding(end = PPSpacing.s20, bottom = PPSpacing.s20),
        )
    }
}
