package com.poppang.design.components

import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.core.animateDpAsState
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.selection.toggleable
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.graphics.Paint
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.graphics.nativeCanvas
import androidx.compose.ui.graphics.toArgb
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.unit.dp
import com.poppang.design.tokens.PPColor
import com.poppang.design.tokens.PPSpacing

/**
 * Poppang Design Switch(앱 세트). 값은 PopPang-DesignSystem `components/app/switch.yaml`이에요.
 * 패키지로 쓰기: `com.poppang.design:poppang-design-android-components`를 받아요. 직접 코딩: 이 파일을 앱에 복사하고 패키지 이름을 앱에 맞게 바꾼 뒤 토큰 artifact `poppang-design-android`만 받아요. 한 앱에 둘을 섞지 않아요.
 * 켠 상태는 부르는 쪽이 가져요. 보이는 이름은 따로 두고, 화면 읽기 이름을 꼭 넘겨요.
 */
@Composable
fun PopPangSwitch(
    checked: Boolean,
    onCheckedChange: (Boolean) -> Unit,
    label: String,
    modifier: Modifier = Modifier,
    enabled: Boolean = true,
) {
    val track by animateColorAsState(if (checked) PPColor.brand else PPColor.divider, tween(200), label = "PopPangSwitchTrack")
    val position by animateDpAsState(if (checked) 51.dp - 31.dp else 0.dp, tween(200), label = "PopPangSwitchThumb")
    Box(
        modifier = modifier
            .graphicsLayer { alpha = if (enabled) 1f else 0.5f }
            .size(width = 51.dp, height = 31.dp)
            .clip(CircleShape)
            .background(track)
            .toggleable(value = checked, enabled = enabled, role = Role.Switch, onValueChange = onCheckedChange)
            .semantics { contentDescription = label }
            .padding(2.dp),
    ) {
        Box(
            Modifier
                .offset(x = position)
                .size(27.dp)
                .drawBehind {
                    val shadow = Paint().asFrameworkPaint().apply {
                        color = PPColor.background.toArgb()
                        setShadowLayer(PPSpacing.s8.toPx() / 2, 0f, 3.dp.toPx(), PPColor.textStrong.copy(alpha = 0.15f).toArgb())
                    }
                    drawContext.canvas.nativeCanvas.drawCircle(center.x, center.y, size.minDimension / 2, shadow)
                },
        )
    }
}
