package com.poppang.design.components

import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.core.animateDpAsState
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.semantics.clearAndSetSemantics
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.unit.dp
import com.poppang.design.tokens.PPColor
import com.poppang.design.tokens.PPSpacing

/**
 * Poppang Design PageIndicator(앱 세트). 값은 PopPang-DesignSystem `components/app/page-indicator.yaml`이에요.
 * 패키지로 쓰기: `com.poppang.design:poppang-design-android-components`를 받아요. 직접 코딩: 이 파일을 앱에 복사하고 패키지 이름을 앱에 맞게 바꾼 뒤 토큰 artifact `poppang-design-android`만 받아요. 한 앱에 둘을 섞지 않아요.
 * 보여 주기만 해요. 넘기는 동작은 화면 쪽에 둬요. `current`는 0부터 세요.
 */
@Composable
fun PopPangPageIndicator(count: Int, current: Int, modifier: Modifier = Modifier) {
    Row(
        modifier = modifier.clearAndSetSemantics { contentDescription = "${count}쪽 중 ${current + 1}쪽" },
        horizontalArrangement = Arrangement.spacedBy(PPSpacing.s10),
    ) {
        repeat(count) { index ->
            val width by animateDpAsState(if (index == current) 17.dp else PPSpacing.s8, tween(500), label = "PopPangPageIndicatorWidth")
            val color by animateColorAsState(if (index == current) PPColor.textPrimary else PPColor.border, tween(500), label = "PopPangPageIndicatorColor")
            Box(Modifier.size(width = width, height = PPSpacing.s8).background(color, CircleShape))
        }
    }
}
