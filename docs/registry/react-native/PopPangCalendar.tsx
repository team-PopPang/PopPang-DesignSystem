import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {ppTokens} from '@team-poppang/poppang-design-react-native';

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'];

/** 날짜를 `2025-12-15` 모양으로 써요. */
const write = (year: number, month: number, day: number) => [year, String(month).padStart(2, '0'), String(day).padStart(2, '0')].join('-');

/** 그 달의 마지막 날이에요. */
const lastDay = (year: number, month: number) => new Date(year, month, 0).getDate();

/**
 * Poppang Design Calendar(앱 세트). 값은 PopPang-DesignSystem `components/app/calendar.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react-native-components`를 토큰 패키지와 함께 설치해요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-react-native`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 고른 날짜는 부르는 쪽이 가져요. 달을 넘기면 그 달에서 오늘과 같은 날을 골라요(그날이 없으면 마지막 날).
 */
export function PopPangCalendar({
  selected,
  onSelect,
  counts = {},
}: {
  /** `2025-12-15` 모양이에요. */
  selected: string;
  onSelect: (date: string) => void;
  /** 날짜별 건수예요. 없거나 0이면 적지 않아요. */
  counts?: Record<string, number>;
}) {
  const [year, month, day] = selected.split('-').map(Number) as [number, number, number];
  // 일요일이 첫 칸이에요. 앞쪽 빈칸과 마지막 주의 남는 칸은 0이에요.
  const days = [...Array<number>(new Date(year, month - 1, 1).getDay()).fill(0), ...Array.from({length: lastDay(year, month)}, (_, index) => index + 1)];
  const weeks = Array.from({length: Math.ceil(days.length / 7)}, (_, week) => Array.from({length: 7}, (__, index) => days[week * 7 + index] ?? 0));
  const move = (by: number) => {
    const first = new Date(year, month - 1 + by, 1);
    const [toYear, toMonth] = [first.getFullYear(), first.getMonth() + 1];
    onSelect(write(toYear, toMonth, Math.min(new Date().getDate(), lastDay(toYear, toMonth))));
  };
  return (
    <View style={styles.calendar}>
      <View style={styles.header}>
        <Pressable accessibilityLabel="이전 달" accessibilityRole="button" onPress={() => move(-1)}>
          <ArrowIcon angle="45deg" />
        </Pressable>
        <Text accessibilityRole="header" style={styles.title}>
          {year}년 {month}월
        </Text>
        <Pressable accessibilityLabel="다음 달" accessibilityRole="button" onPress={() => move(1)}>
          <ArrowIcon angle="-135deg" />
        </Pressable>
      </View>
      <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={styles.weekdays}>
        {WEEKDAYS.map(weekday => (
          <Text key={weekday} style={styles.weekday}>
            {weekday}
          </Text>
        ))}
      </View>
      <View style={styles.weeks}>
        {weeks.map((week, row) => (
          <View key={row} style={styles.week}>
            {week.map((value, column) => {
              if (value === 0) return <View key={column} style={styles.cell} />;
              const date = write(year, month, value);
              const count = counts[date] ?? 0;
              const on = value === day;
              return (
                <Pressable
                  key={column}
                  accessibilityLabel={`${month}월 ${value}일${count > 0 ? `, ${count}건` : ''}`}
                  accessibilityRole="button"
                  accessibilityState={{selected: on}}
                  onPress={() => onSelect(date)}
                  style={styles.cell}>
                  <View style={[styles.day, on && styles.dayOn]}>
                    <Text style={[styles.dayLabel, on && styles.dayLabelOn]}>{value}</Text>
                  </View>
                  <Text numberOfLines={1} style={styles.count}>
                    {count > 0 ? `+${count}건` : ''}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  calendar: {paddingHorizontal: ppTokens.spacing.screenHorizontal},
  header: {alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: ppTokens.spacing.s10},
  title: {color: ppTokens.color.textPrimary, fontFamily: ppTokens.fontWeight.medium, fontSize: ppTokens.fontSize.title3, letterSpacing: ppTokens.fontSize.title3 * ppTokens.letterSpacingRatio, lineHeight: ppTokens.fontSize.title3 * 1.551},
  weekdays: {flexDirection: 'row', marginTop: 28},
  weekday: {color: ppTokens.color.textTertiary, fontFamily: ppTokens.fontWeight.regular, fontSize: ppTokens.fontSize.body4, letterSpacing: ppTokens.fontSize.body4 * ppTokens.letterSpacingRatio, lineHeight: ppTokens.fontSize.body4 * 1.551, flex: 1, textAlign: 'center'},
  weeks: {gap: ppTokens.spacing.s15, marginTop: ppTokens.spacing.s8},
  week: {flexDirection: 'row'},
  cell: {alignItems: 'center', flex: 1, gap: ppTokens.spacing.s5, height: 43},
  day: {alignItems: 'center', borderRadius: 28, height: 28, justifyContent: 'center', width: 28},
  dayOn: {backgroundColor: ppTokens.color.brand},
  dayLabel: {color: ppTokens.color.textPrimary, fontFamily: ppTokens.fontWeight.bold, fontSize: ppTokens.fontSize.body4, letterSpacing: ppTokens.fontSize.body4 * ppTokens.letterSpacingRatio},
  dayLabelOn: {color: ppTokens.color.textOnBrand},
  count: {color: ppTokens.color.brand, fontFamily: ppTokens.fontWeight.medium, fontSize: 8, height: ppTokens.spacing.s10, letterSpacing: 8 * ppTokens.letterSpacingRatio, lineHeight: ppTokens.spacing.s10},
});

/** 왼쪽 · 오른쪽 화살표예요. 네모의 두 변만 그려 돌려요. */
function ArrowIcon({angle}: {angle: string}) {
  return (
    <View style={{alignItems: 'center', height: ppTokens.spacing.s20, justifyContent: 'center', width: ppTokens.spacing.s20}}>
      <View style={{borderBottomWidth: 1.8, borderColor: ppTokens.color.textPrimary, borderLeftWidth: 1.8, height: 12.8, transform: [{rotate: angle}], width: 12.8}} />
    </View>
  );
}
