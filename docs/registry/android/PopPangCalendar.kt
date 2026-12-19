package com.poppang.design.components

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.selection.selectable
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.text.BasicText
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.StrokeJoin
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.drawscope.withTransform
import androidx.compose.ui.graphics.vector.PathParser
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.clearAndSetSemantics
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.heading
import androidx.compose.ui.semantics.selected
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.em
import androidx.compose.ui.unit.sp
import com.poppang.design.tokens.PPColor
import com.poppang.design.tokens.PPFontSize
import com.poppang.design.tokens.PPSpacing
import com.poppang.design.tokens.PPTypography
import java.time.LocalDate
import java.time.YearMonth

private val WEEKDAYS = listOf("일", "월", "화", "수", "목", "금", "토")

/**
 * Poppang Design Calendar(앱 세트). 값은 PopPang-DesignSystem `components/app/calendar.yaml`이에요.
 * 패키지로 쓰기: `com.poppang.design:poppang-design-android-components`를 받아요. 직접 코딩: 이 파일을 앱에 복사하고 패키지 이름을 앱에 맞게 바꾼 뒤 토큰 artifact `poppang-design-android`만 받아요. 한 앱에 둘을 섞지 않아요.
 * 고른 날짜는 부르는 쪽이 가져요. 달을 넘기면 그 달에서 오늘과 같은 날을 골라요(그날이 없으면 마지막 날). [fontFamily]에는 앱의 S-CoreDream FontFamily(`R.font`)를 넘겨요.
 */
@Composable
fun PopPangCalendar(
    selected: LocalDate,
    onSelect: (LocalDate) -> Unit,
    modifier: Modifier = Modifier,
    counts: Map<LocalDate, Int> = emptyMap(),
    fontFamily: FontFamily = FontFamily.Default,
) {
    val month = YearMonth.from(selected)
    // 일요일이 첫 칸이에요. 앞쪽 빈칸과 마지막 주의 남는 칸은 null이에요.
    val blanks = List<LocalDate?>(month.atDay(1).dayOfWeek.value % 7) { null }
    val weeks = (blanks + List(month.lengthOfMonth()) { month.atDay(it + 1) }).chunked(7) { week -> week + List(7 - week.size) { null } }
    // 옮긴 달에서 오늘과 같은 날을 골라요. 그날이 없으면 그 달의 마지막 날이에요.
    val move = { by: Long ->
        val to = month.plusMonths(by)
        onSelect(to.atDay(minOf(LocalDate.now().dayOfMonth, to.lengthOfMonth())))
    }
    Column(modifier.fillMaxWidth().padding(horizontal = PPSpacing.screenHorizontal)) {
        Row(Modifier.fillMaxWidth().padding(horizontal = PPSpacing.s10), horizontalArrangement = Arrangement.SpaceBetween, verticalAlignment = Alignment.CenterVertically) {
            ArrowButton("이전 달", { move(-1) }) { PreviousIcon(PPSpacing.s20, PPColor.textPrimary) }
            BasicText(
                text = "${month.year}년 ${month.monthValue}월",
                modifier = Modifier.semantics { heading() },
                style = TextStyle(color = PPColor.textPrimary, fontSize = PPFontSize.title3, fontWeight = FontWeight.Medium, fontFamily = fontFamily, lineHeight = PPFontSize.title3 * 1.551f, letterSpacing = PPTypography.LETTER_SPACING_RATIO.em),
            )
            ArrowButton("다음 달", { move(1) }) { NextIcon(PPSpacing.s20, PPColor.textPrimary) }
        }
        Row(Modifier.fillMaxWidth().padding(top = 28.dp).clearAndSetSemantics {}) {
            WEEKDAYS.forEach { weekday ->
                BasicText(
                    text = weekday,
                    modifier = Modifier.weight(1f),
                    style = TextStyle(color = PPColor.textTertiary, fontSize = PPFontSize.body4, fontWeight = FontWeight.Normal, fontFamily = fontFamily, lineHeight = PPFontSize.body4 * 1.551f, letterSpacing = PPTypography.LETTER_SPACING_RATIO.em, textAlign = TextAlign.Center),
                )
            }
        }
        Column(Modifier.padding(top = PPSpacing.s8), verticalArrangement = Arrangement.spacedBy(PPSpacing.s15)) {
            weeks.forEach { week ->
                Row(Modifier.fillMaxWidth()) {
                    week.forEach { date ->
                        if (date == null) {
                            Spacer(Modifier.weight(1f).height(43.dp))
                        } else {
                            DayCell(date, date == selected, counts[date] ?: 0, { onSelect(date) }, Modifier.weight(1f), fontFamily)
                        }
                    }
                }
            }
        }
    }
}

@Composable
private fun DayCell(date: LocalDate, on: Boolean, count: Int, onClick: () -> Unit, modifier: Modifier, fontFamily: FontFamily) {
    Column(
        modifier = modifier
            .height(43.dp)
            .selectable(selected = on, role = Role.Button, onClick = onClick)
            .semantics { contentDescription = "${date.monthValue}월 ${date.dayOfMonth}일" + if (count > 0) ", ${count}건" else "" },
        verticalArrangement = Arrangement.spacedBy(PPSpacing.s5),
        horizontalAlignment = Alignment.CenterHorizontally,
    ) {
        Box(Modifier.size(28.dp).background(if (on) PPColor.brand else Color.Transparent, CircleShape).clearAndSetSemantics {}, contentAlignment = Alignment.Center) {
            BasicText(
                text = "${date.dayOfMonth}",
                style = TextStyle(color = if (on) PPColor.textOnBrand else PPColor.textPrimary, fontSize = PPFontSize.body4, fontWeight = FontWeight.Bold, fontFamily = fontFamily, letterSpacing = PPTypography.LETTER_SPACING_RATIO.em),
            )
        }
        Box(Modifier.height(PPSpacing.s10).clearAndSetSemantics {}, contentAlignment = Alignment.Center) {
            if (count > 0) {
                BasicText(
                    text = "+${count}건",
                    style = TextStyle(color = PPColor.brand, fontSize = 8.sp, fontWeight = FontWeight.Medium, fontFamily = fontFamily, letterSpacing = PPTypography.LETTER_SPACING_RATIO.em),
                    maxLines = 1,
                )
            }
        }
    }
}

@Composable
private fun ArrowButton(label: String, onClick: () -> Unit, icon: @Composable () -> Unit) {
    Box(Modifier.clickable(role = Role.Button, onClick = onClick).semantics { contentDescription = label }) { icon() }
}

/** 이전 달 화살표 아이콘(20 × 20 격자). */
@Composable
private fun PreviousIcon(size: Dp, color: Color) {
    Canvas(Modifier.size(size)) {
        val ratio = minOf(this.size.width / 20f, this.size.height / 20f)
        withTransform({
            translate((this@Canvas.size.width - 20f * ratio) / 2, (this@Canvas.size.height - 20f * ratio) / 2)
            scale(ratio, ratio, Offset.Zero)
        }) {
            drawPath(svgPath("M 9.9 2.1 L 2.2 10 L 9.9 17.9"), color, style = Stroke(1.8f, cap = StrokeCap.Round, join = StrokeJoin.Round))
        }
    }
}

/** 다음 달 화살표 아이콘(20 × 20 격자). */
@Composable
private fun NextIcon(size: Dp, color: Color) {
    Canvas(Modifier.size(size)) {
        val ratio = minOf(this.size.width / 20f, this.size.height / 20f)
        withTransform({
            translate((this@Canvas.size.width - 20f * ratio) / 2, (this@Canvas.size.height - 20f * ratio) / 2)
            scale(ratio, ratio, Offset.Zero)
        }) {
            drawPath(svgPath("M 10.1 2.1 L 17.8 10 L 10.1 17.9"), color, style = Stroke(1.8f, cap = StrokeCap.Round, join = StrokeJoin.Round))
        }
    }
}

private fun svgPath(data: String): Path = PathParser().parsePathString(data).toPath()
