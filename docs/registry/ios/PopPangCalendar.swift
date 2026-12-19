import PopPangDesign
import SwiftUI

/// Poppang Design Calendar(앱 세트). 값은 PopPang-DesignSystem `components/app/calendar.yaml`이에요.
/// 패키지로 쓰기: SPM product `PopPangDesignComponents`를 받고 `import PopPangDesignComponents`. 직접 코딩: 이 파일을 앱에 복사하고 토큰 product `PopPangDesign`만 받아요. 한 앱에 둘을 섞지 않아요.
/// 고른 날짜는 부르는 쪽이 가져요. 달을 넘기면 그 달에서 오늘과 같은 날을 골라요(그날이 없으면 마지막 날).
public struct PopPangCalendar: View {
    @Binding private var selection: Date
    private let counts: [Date: Int]
    private let calendar: Calendar

    /// `counts`의 날짜는 그날 0시(`Calendar.startOfDay(for:)`)예요. 없거나 0이면 적지 않아요.
    public init(selection: Binding<Date>, counts: [Date: Int] = [:]) {
        _selection = selection
        self.counts = counts
        var calendar = Calendar(identifier: .gregorian)
        calendar.locale = Locale(identifier: "ko_KR")
        self.calendar = calendar
    }

    public var body: some View {
        VStack(spacing: 0) {
            header
                .padding(.horizontal, PPTokens.Spacing.s10)

            LazyVGrid(columns: columns, spacing: 0) {
                ForEach(calendar.shortWeekdaySymbols, id: \.self) { weekday in
                    text(weekday, weight: .regular, size: PPTokens.FontSize.body4)
                        .padding(.vertical, PPTokens.FontSize.body4 * (PPTokens.lineHeightRatio - 1) / 2)
                        .foregroundStyle(PPTokens.Role.textTertiary)
                }
            }
            .padding(.top, 28)
            .accessibilityHidden(true)

            LazyVGrid(columns: columns, spacing: PPTokens.Spacing.s15) {
                ForEach(0 ..< leadingBlanks, id: \.self) { _ in
                    Color.clear.frame(height: 43)
                }
                ForEach(days, id: \.self, content: cell)
            }
            .padding(.top, PPTokens.Spacing.s8)
        }
        .padding(.horizontal, PPTokens.Spacing.screenHorizontal)
    }

    private var header: some View {
        HStack(spacing: 0) {
            arrow("chevron.left", label: "이전 달", by: -1)
            Spacer()
            text(Self.title.string(from: selection), weight: .medium, size: PPTokens.FontSize.title3)
                .padding(.vertical, PPTokens.FontSize.title3 * (PPTokens.lineHeightRatio - 1) / 2)
                .foregroundStyle(PPTokens.Role.textPrimary)
                .accessibilityAddTraits(.isHeader)
            Spacer()
            arrow("chevron.right", label: "다음 달", by: 1)
        }
    }

    private func arrow(_ symbol: String, label: String, by value: Int) -> some View {
        Button { move(by: value) } label: {
            Image(systemName: symbol)
                .font(.system(size: PPTokens.Spacing.s20))
                .foregroundStyle(PPTokens.Role.textPrimary)
        }
        .buttonStyle(.plain)
        .accessibilityLabel(label)
    }

    private func cell(_ date: Date) -> some View {
        let isSelected = calendar.isDate(date, inSameDayAs: selection)
        let day = calendar.component(.day, from: date)
        let count = counts[date] ?? 0
        return Button { selection = date } label: {
            VStack(spacing: PPTokens.Spacing.s5) {
                text("\(day)", weight: .bold, size: PPTokens.FontSize.body4)
                    .foregroundStyle(isSelected ? PPTokens.Role.textOnBrand : PPTokens.Role.textPrimary)
                    .frame(width: 28, height: 28)
                    .background(isSelected ? PPTokens.Role.brand : .clear, in: Circle())
                text(count > 0 ? "+\(count)건" : "", weight: .medium, size: 8)
                    .foregroundStyle(PPTokens.Role.brand)
                    .fixedSize()
                    .frame(height: PPTokens.Spacing.s10)
            }
            .frame(maxWidth: .infinity)
            .frame(height: 43)
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .accessibilityLabel("\(calendar.component(.month, from: date))월 \(day)일" + (count > 0 ? ", \(count)건" : ""))
        .accessibilityAddTraits(isSelected ? .isSelected : [])
    }

    private func text(_ string: String, weight: PPTokens.FontWeight, size: CGFloat) -> some View {
        Text(string)
            .font(.custom(weight.postScriptName, size: size))
            .tracking(size * PPTokens.letterSpacingRatio)
    }

    private var columns: [GridItem] { Array(repeating: GridItem(.flexible(), spacing: 0), count: 7) }

    /// 고른 날짜가 속한 달의 첫날이에요.
    private var firstDay: Date { calendar.dateInterval(of: .month, for: selection)?.start ?? selection }

    private var leadingBlanks: Int { calendar.component(.weekday, from: firstDay) - 1 }

    private var days: [Date] {
        (calendar.range(of: .day, in: .month, for: firstDay) ?? 1 ..< 2).compactMap { calendar.date(byAdding: .day, value: $0 - 1, to: firstDay) }
    }

    /// 보이는 달에서 `value`만큼 옮긴 달의 오늘과 같은 날을 골라요. 그날이 없으면 그 달의 마지막 날이에요.
    private func move(by value: Int) {
        let today = calendar.startOfDay(for: .now)
        guard let thisMonth = calendar.dateInterval(of: .month, for: today)?.start else { return }
        let offset = calendar.dateComponents([.month], from: thisMonth, to: firstDay).month ?? 0
        selection = calendar.date(byAdding: .month, value: offset + value, to: today) ?? today
    }

    private static let title: DateFormatter = {
        let formatter = DateFormatter()
        formatter.locale = Locale(identifier: "ko_KR")
        formatter.dateFormat = "yyyy년 M월"
        return formatter
    }()
}
