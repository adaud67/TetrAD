import Foundation
import MultipeerConnectivity
import Combine
import UIKit
import Network

// MARK: - BattlePacket Protocol
enum BattleAction: Codable, Equatable {
    case attack(lines: Int)
    case gameOver
    case rematch
    case ready
    case start

    private enum CodingKeys: String, CodingKey {
        case type, lines
    }

    init(from decoder: Decoder) throws {
        let container = try decoder.container(keyedBy: CodingKeys.self)
        let type = try container.decode(String.self, forKey: .type)

        switch type {
        case "attack":
            let lines = try container.decode(Int.self, forKey: .lines)
            self = .attack(lines: lines)
        case "gameOver":
            self = .gameOver
        case "rematch":
            self = .rematch
        case "ready":
            self = .ready
        case "start":
            self = .start
        default:
            throw DecodingError.dataCorruptedError(forKey: .type, in: container, debugDescription: "Unknown action type")
        }
    }

    func encode(to encoder: Encoder) throws {
        var container = encoder.container(keyedBy: CodingKeys.self)

        switch self {
        case .attack(let lines):
            try container.encode("attack", forKey: .type)
            try container.encode(lines, forKey: .lines)
        case .gameOver:
            try container.encode("gameOver", forKey: .type)
        case .rematch:
            try container.encode("rematch", forKey: .type)
        case .ready:
            try container.encode("ready", forKey: .type)
        case .start:
            try container.encode("start", forKey: .type)
        }
    }
}

struct BattlePacket: Codable {
    let action: BattleAction
    let timestamp: TimeInterval
    let senderName: String

    init(action: BattleAction, senderName: String = UIDevice.current.name) {
        self.action = action
        self.timestamp = Date().timeIntervalSince1970
        self.senderName = senderName
    }
}

// MARK: - Connection State
enum ConnectionState: String {
    case notConnected = "notConnected"
    case connecting = "connecting"
    case connected = "connected"
    case browsing = "browsing"
    case advertising = "advertising"
}

// MARK: - MultipeerSessionManager Singleton
@MainActor
class MultipeerSessionManager: NSObject, ObservableObject {

    // Singleton
    static let shared = MultipeerSessionManager()

    // HARDCODED Service type - lowercase, no special characters, short
    private let serviceType = "tetrad-v1"

    // Multipeer Connectivity objects
    private var peerID: MCPeerID!
    private var session: MCSession!
    private var advertiser: MCNearbyServiceAdvertiser?
    private var browser: MCNearbyServiceBrowser?

    // Published properties for SwiftUI/Combine observation
    @Published var connectionState: ConnectionState = .notConnected
    @Published var connectedPeers: [MCPeerID] = []
    @Published var incomingPacket: BattlePacket?
    @Published var opponentName: String?
    @Published var isHost: Bool = false
    @Published var discoveredPeers: [MCPeerID] = []

    // DEBUG LOGS - for diagnosing connection failures
    @Published var debugLogs: [String] = []

    // Callback for Capacitor plugin
    var onPacketReceived: ((BattlePacket) -> Void)?
    var onConnectionChanged: ((ConnectionState, String?) -> Void)?
    var onPeerDiscovered: ((String) -> Void)?

    private override init() {
        super.init()
        setupSession()
        log("MultipeerSessionManager initialized")
        log("Service Type: \(serviceType)")
        log("Device Name: \(UIDevice.current.name)")
        checkPermissions()
    }

    // MARK: - Debug Logging
    private func log(_ message: String) {
        let timestamp = DateFormatter.localizedString(from: Date(), dateStyle: .none, timeStyle: .medium)
        let logEntry = "[\(timestamp)] \(message)"
        print("[Multipeer] \(message)")
        debugLogs.append(logEntry)

        // Keep only last 100 logs to prevent memory issues
        if debugLogs.count > 100 {
            debugLogs.removeFirst()
        }
    }

    // MARK: - Permission Check
    func checkPermissions() {
        log("Checking network permissions...")

        // Check if Local Network permission has been requested
        // Note: There's no direct API to check Local Network authorization status
        // The permission is requested automatically when you start advertising/browsing

        // Log device info
        log("iOS Version: \(UIDevice.current.systemVersion)")
        log("Device Model: \(UIDevice.current.model)")

        // Check WiFi status using NWPathMonitor
        let monitor = NWPathMonitor()
        monitor.pathUpdateHandler = { [weak self] path in
            Task { @MainActor in
                if path.status == .satisfied {
                    self?.log("Network Status: Connected")
                    if path.usesInterfaceType(.wifi) {
                        self?.log("Interface: WiFi")
                    }
                    if path.usesInterfaceType(.cellular) {
                        self?.log("Interface: Cellular")
                    }
                } else {
                    self?.log("Network Status: Not Connected")
                }
                monitor.cancel()
            }
        }
        let queue = DispatchQueue(label: "NetworkMonitor")
        monitor.start(queue: queue)

        log("Local Network permission will be requested when advertising/browsing starts")
    }

    // MARK: - Setup
    private func setupSession() {
        peerID = MCPeerID(displayName: UIDevice.current.name)
        session = MCSession(peer: peerID, securityIdentity: nil, encryptionPreference: .required)
        session.delegate = self
        log("MCSession created with peer: \(peerID.displayName)")
    }

    // MARK: - Public Methods

    /// Start advertising this device to nearby peers
    func startAdvertising() {
        log("Starting advertising...")
        stopAll()

        advertiser = MCNearbyServiceAdvertiser(peer: peerID, discoveryInfo: nil, serviceType: serviceType)
        advertiser?.delegate = self
        advertiser?.startAdvertisingPeer()

        connectionState = .advertising
        isHost = true

        log("Advertiser started with service type: \(serviceType)")
        onConnectionChanged?(connectionState, nil)
    }

    /// Start browsing for nearby peers
    func startBrowsing() {
        log("Starting browsing...")
        stopAll()

        browser = MCNearbyServiceBrowser(peer: peerID, serviceType: serviceType)
        browser?.delegate = self
        browser?.startBrowsingForPeers()

        connectionState = .browsing
        isHost = false

        log("Browser started with service type: \(serviceType)")
        onConnectionChanged?(connectionState, nil)
    }

    /// Invite a discovered peer
    func invitePeer(_ peer: MCPeerID) {
        log("Inviting peer: \(peer.displayName)")
        browser?.invitePeer(peer, to: session, withContext: nil, timeout: 30)
        connectionState = .connecting
        onConnectionChanged?(connectionState, peer.displayName)
    }

    /// Stop all advertising and browsing
    func stopAll() {
        if advertiser != nil {
            advertiser?.stopAdvertisingPeer()
            advertiser = nil
            log("Advertiser stopped")
        }
        if browser != nil {
            browser?.stopBrowsingForPeers()
            browser = nil
            log("Browser stopped")
        }
        discoveredPeers.removeAll()
    }

    /// Disconnect from session
    func disconnect() {
        log("Disconnecting...")
        stopAll()
        session.disconnect()
        connectedPeers.removeAll()
        opponentName = nil
        connectionState = .notConnected
        log("Disconnected from session")
        onConnectionChanged?(connectionState, nil)
    }

    /// Send a battle packet to all connected peers
    func send(packet: BattlePacket) {
        guard !session.connectedPeers.isEmpty else {
            log("ERROR: No connected peers to send to")
            return
        }

        do {
            let data = try JSONEncoder().encode(packet)
            try session.send(data, toPeers: session.connectedPeers, with: .reliable)
            log("Sent packet: \(packet.action)")
        } catch {
            log("ERROR: Failed to send packet: \(error.localizedDescription)")
        }
    }

    /// Convenience method to send an attack
    func sendAttack(lines: Int) {
        let packet = BattlePacket(action: .attack(lines: lines))
        send(packet: packet)
    }

    /// Send game over notification
    func sendGameOver() {
        let packet = BattlePacket(action: .gameOver)
        send(packet: packet)
    }

    /// Send rematch request
    func sendRematch() {
        let packet = BattlePacket(action: .rematch)
        send(packet: packet)
    }

    /// Send ready signal
    func sendReady() {
        let packet = BattlePacket(action: .ready)
        send(packet: packet)
    }

    /// Send start signal (host only)
    func sendStart() {
        let packet = BattlePacket(action: .start)
        send(packet: packet)
    }

    /// Get current peer name
    func getLocalPeerName() -> String {
        return peerID.displayName
    }

    /// Clear debug logs
    func clearLogs() {
        debugLogs.removeAll()
        log("Logs cleared")
    }
}

// MARK: - MCSessionDelegate
extension MultipeerSessionManager: MCSessionDelegate {

    nonisolated func session(_ session: MCSession, peer peerID: MCPeerID, didChange state: MCSessionState) {
        Task { @MainActor in
            let stateString: String
            switch state {
            case .notConnected: stateString = "notConnected"
            case .connecting: stateString = "connecting"
            case .connected: stateString = "connected"
            @unknown default: stateString = "unknown"
            }

            self.log("Peer '\(peerID.displayName)' state changed to: \(stateString)")

            switch state {
            case .connected:
                self.connectedPeers = session.connectedPeers
                self.opponentName = peerID.displayName
                self.connectionState = .connected
                self.stopAll() // Stop advertising/browsing once connected
                self.log("SUCCESS: Connected to \(peerID.displayName)")
                self.onConnectionChanged?(self.connectionState, peerID.displayName)

            case .connecting:
                self.connectionState = .connecting
                self.log("Connecting to \(peerID.displayName)...")
                self.onConnectionChanged?(self.connectionState, peerID.displayName)

            case .notConnected:
                self.connectedPeers = session.connectedPeers
                if session.connectedPeers.isEmpty {
                    self.opponentName = nil
                    self.connectionState = .notConnected
                    self.log("Disconnected from \(peerID.displayName)")
                    self.onConnectionChanged?(self.connectionState, nil)
                }

            @unknown default:
                self.log("Unknown session state")
                break
            }
        }
    }

    nonisolated func session(_ session: MCSession, didReceive data: Data, fromPeer peerID: MCPeerID) {
        Task { @MainActor in
            do {
                let packet = try JSONDecoder().decode(BattlePacket.self, from: data)
                self.log("Received packet: \(packet.action) from \(peerID.displayName)")

                self.incomingPacket = packet
                self.onPacketReceived?(packet)
            } catch {
                self.log("ERROR: Failed to decode packet: \(error.localizedDescription)")
            }
        }
    }

    nonisolated func session(_ session: MCSession, didReceive stream: InputStream, withName streamName: String, fromPeer peerID: MCPeerID) {
        Task { @MainActor in
            self.log("Received stream '\(streamName)' from \(peerID.displayName) (not used)")
        }
    }

    nonisolated func session(_ session: MCSession, didStartReceivingResourceWithName resourceName: String, fromPeer peerID: MCPeerID, with progress: Progress) {
        Task { @MainActor in
            self.log("Started receiving resource '\(resourceName)' from \(peerID.displayName)")
        }
    }

    nonisolated func session(_ session: MCSession, didFinishReceivingResourceWithName resourceName: String, fromPeer peerID: MCPeerID, at localURL: URL?, withError error: Error?) {
        Task { @MainActor in
            if let error = error {
                self.log("ERROR: Failed to receive resource '\(resourceName)': \(error.localizedDescription)")
            } else {
                self.log("Finished receiving resource '\(resourceName)' from \(peerID.displayName)")
            }
        }
    }
}

// MARK: - MCNearbyServiceAdvertiserDelegate
extension MultipeerSessionManager: MCNearbyServiceAdvertiserDelegate {

    nonisolated func advertiser(_ advertiser: MCNearbyServiceAdvertiser, didReceiveInvitationFromPeer peerID: MCPeerID, withContext context: Data?, invitationHandler: @escaping (Bool, MCSession?) -> Void) {
        Task { @MainActor in
            self.log("Received invitation from \(peerID.displayName)")
            // Auto-accept invitations
            invitationHandler(true, self.session)
            self.connectionState = .connecting
            self.log("Accepted invitation from \(peerID.displayName)")
            self.onConnectionChanged?(self.connectionState, peerID.displayName)
        }
    }

    nonisolated func advertiser(_ advertiser: MCNearbyServiceAdvertiser, didNotStartAdvertisingPeer error: Error) {
        Task { @MainActor in
            // CRITICAL: Log the exact error for debugging
            self.log("ERROR: Failed to start advertising!")
            self.log("ERROR DETAILS: \(error.localizedDescription)")

            // Log the full error for more details
            let nsError = error as NSError
            self.log("ERROR CODE: \(nsError.code)")
            self.log("ERROR DOMAIN: \(nsError.domain)")
            if let underlyingError = nsError.userInfo[NSUnderlyingErrorKey] as? Error {
                self.log("UNDERLYING ERROR: \(underlyingError.localizedDescription)")
            }

            self.connectionState = .notConnected
            self.onConnectionChanged?(self.connectionState, nil)
        }
    }
}

// MARK: - MCNearbyServiceBrowserDelegate
extension MultipeerSessionManager: MCNearbyServiceBrowserDelegate {

    nonisolated func browser(_ browser: MCNearbyServiceBrowser, foundPeer peerID: MCPeerID, withDiscoveryInfo info: [String : String]?) {
        Task { @MainActor in
            self.log("Found peer: \(peerID.displayName)")
            if let info = info {
                self.log("Discovery info: \(info)")
            }

            if !self.discoveredPeers.contains(where: { $0.displayName == peerID.displayName }) {
                self.discoveredPeers.append(peerID)
                self.log("Added peer to discovered list. Total: \(self.discoveredPeers.count)")
                self.onPeerDiscovered?(peerID.displayName)
            }
        }
    }

    nonisolated func browser(_ browser: MCNearbyServiceBrowser, lostPeer peerID: MCPeerID) {
        Task { @MainActor in
            self.log("Lost peer: \(peerID.displayName)")
            self.discoveredPeers.removeAll { $0.displayName == peerID.displayName }
            self.log("Removed peer. Remaining: \(self.discoveredPeers.count)")
        }
    }

    nonisolated func browser(_ browser: MCNearbyServiceBrowser, didNotStartBrowsingForPeers error: Error) {
        Task { @MainActor in
            // CRITICAL: Log the exact error for debugging
            self.log("ERROR: Failed to start browsing!")
            self.log("ERROR DETAILS: \(error.localizedDescription)")

            // Log the full error for more details
            let nsError = error as NSError
            self.log("ERROR CODE: \(nsError.code)")
            self.log("ERROR DOMAIN: \(nsError.domain)")
            if let underlyingError = nsError.userInfo[NSUnderlyingErrorKey] as? Error {
                self.log("UNDERLYING ERROR: \(underlyingError.localizedDescription)")
            }

            self.connectionState = .notConnected
            self.onConnectionChanged?(self.connectionState, nil)
        }
    }
}
