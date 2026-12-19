import PopPangDesignComponents
import SwiftUI

struct CalendarPreviewExample: View {
    @State private var date = Date.now

    var body: some View {
        PopPangCalendar(selection: $date, counts: [Calendar.current.startOfDay(for: .now): 7])
    }
}
