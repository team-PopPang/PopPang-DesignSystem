import PopPangDesign
import SwiftUI

/// Poppang Design Skeleton(앱 세트). 값은 PopPang-DesignSystem `components/app/skeleton.yaml`이에요.
/// 패키지로 쓰기: SPM product `PopPangDesignComponents`를 받고 `import PopPangDesignComponents`. 직접 코딩: 이 파일을 앱에 복사하고 토큰 product `PopPangDesign`만 받아요. 한 앱에 둘을 섞지 않아요.
/// 실제 화면 배치를 따라 블록을 놓고, 묶음 전체에 `popPangSkeletonShimmer()`를 한 번 입혀요. `width`가 없으면 남은 폭을 모두 써요.
public struct PopPangSkeletonBlock: View {
    private let width: CGFloat?
    private let height: CGFloat
    private let radius: CGFloat

    public init(width: CGFloat? = nil, height: CGFloat, radius: CGFloat = PPTokens.Radius.small) {
        self.width = width
        self.height = height
        self.radius = radius
    }

    public var body: some View {
        RoundedRectangle(cornerRadius: radius)
            .fill(PPTokens.Role.divider)
            .frame(width: width, height: height)
            .frame(maxWidth: width == nil ? .infinity : nil, alignment: .leading)
    }
}

public extension View {
    /// 묶음 위로 빛을 지나가게 해요. "동작 줄이기"를 켜면 빛이 멈춰요.
    func popPangSkeletonShimmer() -> some View {
        modifier(PopPangSkeletonShimmer())
    }
}

private struct PopPangSkeletonShimmer: ViewModifier {
    @Environment(\.accessibilityReduceMotion) private var reduceMotion
    private let bandRatio: CGFloat = 0.6
    private let cycle: Double = 1.3

    func body(content: Content) -> some View {
        content.overlay {
            if !reduceMotion {
                TimelineView(.animation) { timeline in
                    let progress = timeline.date.timeIntervalSinceReferenceDate.truncatingRemainder(dividingBy: cycle) / cycle
                    GeometryReader { proxy in
                        LinearGradient(colors: [.clear, PPTokens.Role.background.opacity(0.7), .clear], startPoint: .leading, endPoint: .trailing)
                            .frame(width: proxy.size.width * bandRatio)
                            .offset(x: proxy.size.width * (CGFloat(progress) * (1 + bandRatio) - bandRatio))
                    }
                }
                .mask(content)
                .allowsHitTesting(false)
            }
        }
    }
}
