package com.poppang.design.components

import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.semantics.ProgressBarRangeInfo
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.progressBarRangeInfo
import androidx.compose.ui.semantics.semantics
import com.poppang.design.tokens.PPColor
import com.poppang.design.tokens.PPSpacing

/**
 * Poppang Design ProgressBar(앱 세트). 값은 PopPang-DesignSystem `components/app/progress-bar.yaml`이에요.
 * 패키지로 쓰기: `com.poppang.design:poppang-design-android-components`를 받아요. 직접 코딩: 이 파일을 앱에 복사하고 패키지 이름을 앱에 맞게 바꾼 뒤 토큰 artifact `poppang-design-android`만 받아요. 한 앱에 둘을 섞지 않아요.
 * 놓인 자리의 폭을 채워요. 몇 번째인지는 글로도 함께 보여 줘요.
 */
@Composable
fun PopPangProgressBar(label: String, value: Int, total: Int, modifier: Modifier = Modifier) {
    val target = if (total > 0) (value.toFloat() / total).coerceIn(0f, 1f) else 0f
    val ratio by animateFloatAsState(target, tween(300), label = "PopPangProgressBar")
    Box(
        modifier
            .fillMaxWidth()
            .height(PPSpacing.s4)
            .clip(CircleShape)
            .background(PPColor.divider)
            .semantics {
                contentDescription = label
                progressBarRangeInfo = ProgressBarRangeInfo(target, 0f..1f)
            },
    ) {
        Box(Modifier.fillMaxHeight().fillMaxWidth(ratio).background(PPColor.brand, CircleShape))
    }
}
