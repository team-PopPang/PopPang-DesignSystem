package com.poppang.design.examples.calendar

import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import com.poppang.design.components.PopPangCalendar
import java.time.LocalDate

@Composable
fun CalendarPreviewExample() {
    var date by remember { mutableStateOf(LocalDate.parse("2025-12-15")) }
    PopPangCalendar(
        selected = date,
        onSelect = { date = it },
        counts = mapOf(LocalDate.parse("2025-12-03") to 4, LocalDate.parse("2025-12-15") to 7, LocalDate.parse("2025-12-24") to 21),
    )
}
