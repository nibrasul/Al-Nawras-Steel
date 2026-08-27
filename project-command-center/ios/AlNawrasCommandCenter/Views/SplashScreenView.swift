import SwiftUI

public struct SplashScreenView: View {
    @Binding var isShowingSplash: Bool

    @State private var logoScale: CGFloat = 0.6
    @State private var logoOpacity: Double = 0.0
    @State private var textOffset: CGFloat = 20
    @State private var ringScale: CGFloat = 0.8
    @State private var ringOpacity: Double = 0.3

    public init(isShowingSplash: Binding<Bool>) {
        self._isShowingSplash = isShowingSplash
    }

    public var body: some View {
        ZStack {
            // Dark Metallic Steel Radial Gradient Background
            LinearGradient(
                gradient: Gradient(colors: [
                    Color(red: 0.10, green: 0.12, blue: 0.16),
                    Color(red: 0.04, green: 0.05, blue: 0.07)
                ]),
                startPoint: .topLeading,
                endPoint: .bottomTrailing
            )
            .ignoresSafeArea()

            VStack(spacing: 28) {
                ZStack {
                    // Pulsing Glowing Steel Ring
                    Circle()
                        .stroke(
                            LinearGradient(
                                colors: [.red, .orange, .red],
                                startPoint: .topLeading,
                                endPoint: .bottomTrailing
                            ),
                            lineWidth: 3
                        )
                        .frame(width: 170, height: 170)
                        .scaleEffect(ringScale)
                        .opacity(ringOpacity)

                    // Metallic Steel Logo Badge Icon
                    ZStack {
                        if let uiImg = UIImage(contentsOfFile: Bundle.main.path(forResource: "app_logo", ofType: "png") ?? "") {
                            Image(uiImage: uiImg)
                                .resizable()
                                .aspectRatio(contentMode: .fit)
                                .frame(width: 140, height: 140)
                                .clipShape(RoundedRectangle(cornerRadius: 28, style: .continuous))
                                .shadow(color: Color.red.opacity(0.6), radius: 20, x: 0, y: 8)
                        } else {
                            // Fallback to Image Asset
                            Image("AppLogo")
                                .resizable()
                                .aspectRatio(contentMode: .fit)
                                .frame(width: 140, height: 140)
                                .clipShape(RoundedRectangle(cornerRadius: 28, style: .continuous))
                                .shadow(color: Color.red.opacity(0.6), radius: 20, x: 0, y: 8)
                        }
                    }
                    .scaleEffect(logoScale)
                    .opacity(logoOpacity)
                }

                // App Title & Subtitle with Animation
                VStack(spacing: 6) {
                    Text("AL NAWRAS STEEL")
                        .font(.system(size: 26, weight: .black, design: .rounded))
                        .foregroundColor(.white)
                        .tracking(1.5)

                    Text("PROJECT COMMAND CENTER")
                        .font(.system(size: 11, weight: .bold, design: .monospaced))
                        .foregroundColor(Color.red)
                        .tracking(3)

                    HStack(spacing: 6) {
                        Circle()
                            .fill(Color.green)
                            .frame(width: 7, height: 7)
                        Text("NEON POSTGRESQL AI ENGINE")
                            .font(.system(size: 9, weight: .bold))
                            .foregroundColor(.gray)
                    }
                    .padding(.top, 4)
                }
                .offset(y: textOffset)
                .opacity(logoOpacity)
            }
        }
        .onAppear {
            // Entrance Animation Sequence
            withAnimation(.spring(response: 0.7, dampingFraction: 0.6, blendDuration: 0)) {
                logoScale = 1.0
                logoOpacity = 1.0
                textOffset = 0
            }

            withAnimation(.easeInOut(duration: 1.2).repeatForever(autoreverses: true)) {
                ringScale = 1.15
                ringOpacity = 0.8
            }

            // Dismiss Splash after 1.8 seconds
            DispatchQueue.main.asyncAfter(deadline: .now() + 1.8) {
                withAnimation(.easeOut(duration: 0.4)) {
                    isShowingSplash = false
                }
            }
        }
    }
}
