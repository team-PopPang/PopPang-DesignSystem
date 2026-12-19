package com.poppang.design.components

import androidx.compose.animation.core.LinearEasing
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.drawWithContent
import androidx.compose.ui.graphics.BlendMode
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.CompositingStrategy
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.unit.Dp
import com.poppang.design.tokens.PPColor
import com.poppang.design.tokens.PPRadius

/**
 * Poppang Design Skeleton(앱 세트). 값은 PopPang-DesignSystem `components/app/skeleton.yaml`이에요.
 * 패키지로 쓰기: `com.poppang.design:poppang-design-android-components`를 받아요. 직접 코딩: 이 파일을 앱에 복사하고 패키지 이름을 앱에 맞게 바꾼 뒤 토큰 artifact `poppang-design-android`만 받아요. 한 앱에 둘을 섞지 않아요.
 * 실제 화면 배치를 따라 블록을 놓고, 묶음 전체에 [popPangSkeletonShimmer]를 한 번 입혀요. [width]가 없으면 남은 폭을 모두 써요.
 */
@Composable
fun PopPangSkeletonBlock(height: Dp, modifier: Modifier = Modifier, width: Dp? = null, radius: Dp = PPRadius.small) {
    Box(
        modifier
            .then(if (width == null) Modifier.fillMaxWidth() else Modifier.width(width))
            .height(height)
            .background(PPColor.divider, RoundedCornerShape(radius)),
    )
}

/** 묶음 위로 빛을 지나가게 해요. 기기에서 애니메이션을 끄면 빛도 멈춰요. */
@Composable
fun Modifier.popPangSkeletonShimmer(): Modifier {
    val progress by rememberInfiniteTransition(label = "PopPangSkeleton")
        .animateFloat(0f, 1f, infiniteRepeatable(tween(1300, easing = LinearEasing)), label = "PopPangSkeletonProgress")
    return graphicsLayer { compositingStrategy = CompositingStrategy.Offscreen }
        .drawWithContent {
            drawContent()
            val band = size.width * 0.6f
            val start = progress * (size.width + band) - band
            // SrcAtop이라 블록을 그린 곳에만 빛이 보여요.
            drawRect(
                brush = Brush.horizontalGradient(
                    listOf(Color.Transparent, PPColor.background.copy(alpha = 0.7f), Color.Transparent),
                    startX = start,
                    endX = start + band,
                ),
                blendMode = BlendMode.SrcAtop,
            )
        }
}
