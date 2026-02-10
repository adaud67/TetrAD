import SwiftUI

/// Debug view to diagnose Multipeer Connectivity failures
/// Displays all debug logs from MultipeerSessionManager in a scrolling list
struct DebugConnectionView: View {
    @ObservedObject var manager = MultipeerSessionManager.shared
    @State private var autoScroll = true

    var body: some View {
        NavigationView {
            VStack(spacing: 0) {
                // Status Header
                VStack(spacing: 8) {
                    HStack {
                        Circle()
                            .fill(statusColor)
                            .frame(width: 12, height: 12)
                        Text(manager.connectionState.rawValue.uppercased())
                            .font(.system(size: 14, weight: .bold, design: .monospaced))
                            .foregroundColor(.white)
                        Spacer()
                        Text("\(manager.debugLogs.count) logs")
                            .font(.system(size: 12, design: .monospaced))
                            .foregroundColor(.gray)
                    }

                    if let opponent = manager.opponentName {
                        HStack {
                            Text("Connected to:")
                                .font(.system(size: 12))
                                .foregroundColor(.gray)
                            Text(opponent)
                                .font(.system(size: 12, weight: .bold))
                                .foregroundColor(.green)
                            Spacer()
                        }
                    }

                    if !manager.discoveredPeers.isEmpty {
                        HStack {
                            Text("Discovered:")
                                .font(.system(size: 12))
                                .foregroundColor(.gray)
                            Text(manager.discoveredPeers.map { $0.displayName }.joined(separator: ", "))
                                .font(.system(size: 12))
                                .foregroundColor(.cyan)
                            Spacer()
                        }
                    }
                }
                .padding()
                .background(Color.black.opacity(0.3))

                // Debug Logs
                ScrollViewReader { proxy in
                    ScrollView {
                        LazyVStack(alignment: .leading, spacing: 4) {
                            ForEach(Array(manager.debugLogs.enumerated()), id: \.offset) { index, log in
                                Text(log)
                                    .font(.system(size: 11, design: .monospaced))
                                    .foregroundColor(logColor(for: log))
                                    .frame(maxWidth: .infinity, alignment: .leading)
                                    .padding(.horizontal, 8)
                                    .padding(.vertical, 2)
                                    .id(index)
                            }
                        }
                        .padding(.vertical, 8)
                    }
                    .background(Color.black)
                    .onChange(of: manager.debugLogs.count) { _ in
                        if autoScroll {
                            withAnimation {
                                proxy.scrollTo(manager.debugLogs.count - 1, anchor: .bottom)
                            }
                        }
                    }
                }

                // Action Buttons
                VStack(spacing: 12) {
                    HStack(spacing: 12) {
                        Button(action: {
                            Task { @MainActor in
                                manager.startAdvertising()
                            }
                        }) {
                            Label("Host", systemImage: "antenna.radiowaves.left.and.right")
                                .font(.system(size: 14, weight: .semibold))
                                .frame(maxWidth: .infinity)
                                .padding(.vertical, 12)
                                .background(Color.orange)
                                .foregroundColor(.white)
                                .cornerRadius(8)
                        }
                        .disabled(manager.connectionState != .notConnected)

                        Button(action: {
                            Task { @MainActor in
                                manager.startBrowsing()
                            }
                        }) {
                            Label("Join", systemImage: "magnifyingglass")
                                .font(.system(size: 14, weight: .semibold))
                                .frame(maxWidth: .infinity)
                                .padding(.vertical, 12)
                                .background(Color.blue)
                                .foregroundColor(.white)
                                .cornerRadius(8)
                        }
                        .disabled(manager.connectionState != .notConnected)
                    }

                    HStack(spacing: 12) {
                        Button(action: {
                            Task { @MainActor in
                                manager.disconnect()
                            }
                        }) {
                            Label("Disconnect", systemImage: "xmark.circle")
                                .font(.system(size: 14, weight: .semibold))
                                .frame(maxWidth: .infinity)
                                .padding(.vertical, 12)
                                .background(Color.red.opacity(0.8))
                                .foregroundColor(.white)
                                .cornerRadius(8)
                        }

                        Button(action: {
                            Task { @MainActor in
                                manager.clearLogs()
                            }
                        }) {
                            Label("Clear Logs", systemImage: "trash")
                                .font(.system(size: 14, weight: .semibold))
                                .frame(maxWidth: .infinity)
                                .padding(.vertical, 12)
                                .background(Color.gray.opacity(0.5))
                                .foregroundColor(.white)
                                .cornerRadius(8)
                        }
                    }

                    Toggle("Auto-scroll", isOn: $autoScroll)
                        .font(.system(size: 12))
                        .foregroundColor(.gray)
                        .padding(.horizontal, 4)
                }
                .padding()
                .background(Color.black.opacity(0.5))
            }
            .background(Color(red: 0.1, green: 0.1, blue: 0.15))
            .navigationTitle("🔧 Debug Connection")
            .navigationBarTitleDisplayMode(.inline)
        }
    }

    private var statusColor: Color {
        switch manager.connectionState {
        case .connected: return .green
        case .connecting: return .yellow
        case .advertising: return .orange
        case .browsing: return .cyan
        case .notConnected: return .red
        }
    }

    private func logColor(for log: String) -> Color {
        if log.contains("ERROR") {
            return .red
        } else if log.contains("SUCCESS") {
            return .green
        } else if log.contains("Found peer") || log.contains("invitation") {
            return .cyan
        } else if log.contains("Started") || log.contains("stopped") {
            return .yellow
        } else {
            return .white.opacity(0.8)
        }
    }
}

// Preview
struct DebugConnectionView_Previews: PreviewProvider {
    static var previews: some View {
        DebugConnectionView()
            .preferredColorScheme(.dark)
    }
}
