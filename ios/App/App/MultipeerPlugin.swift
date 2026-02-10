import Foundation
import Capacitor
import MultipeerConnectivity

@objc(MultipeerPlugin)
public class MultipeerPlugin: CAPPlugin, CAPBridgedPlugin {

    public let identifier = "MultipeerPlugin"
    public let jsName = "Multipeer"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "startAdvertising", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "startBrowsing", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "stopAll", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "disconnect", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "invitePeer", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "sendAttack", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "sendGameOver", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "sendRematch", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "sendReady", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "sendStart", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "getConnectionState", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "getDiscoveredPeers", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "getLocalPeerName", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "getDebugLogs", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "clearDebugLogs", returnType: CAPPluginReturnPromise),
    ]

    // Access MultipeerSessionManager.shared directly inside @MainActor Task blocks

    public override func load() {
        super.load()
        setupCallbacks()
    }

    private func setupCallbacks() {
        Task { @MainActor in
            // Callback for received packets
            MultipeerSessionManager.shared.onPacketReceived = { [weak self] packet in
                self?.notifyPacketReceived(packet)
            }

            // Callback for connection state changes
            MultipeerSessionManager.shared.onConnectionChanged = { [weak self] state, peerName in
                self?.notifyConnectionChanged(state, peerName: peerName)
            }

            // Callback for peer discovery
            MultipeerSessionManager.shared.onPeerDiscovered = { [weak self] peerName in
                self?.notifyPeerDiscovered(peerName)
            }
        }
    }

    // MARK: - Notifications to JavaScript

    private func notifyPacketReceived(_ packet: BattlePacket) {
        var data: [String: Any] = [
            "timestamp": packet.timestamp,
            "senderName": packet.senderName
        ]

        switch packet.action {
        case .attack(let lines):
            data["action"] = "attack"
            data["lines"] = lines
        case .gameOver:
            data["action"] = "gameOver"
        case .rematch:
            data["action"] = "rematch"
        case .ready:
            data["action"] = "ready"
        case .start:
            data["action"] = "start"
        }

        notifyListeners("packetReceived", data: data)
    }

    private func notifyConnectionChanged(_ state: ConnectionState, peerName: String?) {
        var data: [String: Any] = [
            "state": state.rawValue
        ]
        if let name = peerName {
            data["peerName"] = name
        }
        notifyListeners("connectionChanged", data: data)
    }

    private func notifyPeerDiscovered(_ peerName: String) {
        notifyListeners("peerDiscovered", data: ["peerName": peerName])
    }

    // MARK: - Plugin Methods

    @objc func startAdvertising(_ call: CAPPluginCall) {
        Task { @MainActor in
            MultipeerSessionManager.shared.startAdvertising()
            call.resolve(["success": true])
        }
    }

    @objc func startBrowsing(_ call: CAPPluginCall) {
        Task { @MainActor in
            MultipeerSessionManager.shared.startBrowsing()
            call.resolve(["success": true])
        }
    }

    @objc func stopAll(_ call: CAPPluginCall) {
        Task { @MainActor in
            MultipeerSessionManager.shared.stopAll()
            call.resolve(["success": true])
        }
    }

    @objc func disconnect(_ call: CAPPluginCall) {
        Task { @MainActor in
            MultipeerSessionManager.shared.disconnect()
            call.resolve(["success": true])
        }
    }

    @objc func invitePeer(_ call: CAPPluginCall) {
        guard let peerName = call.getString("peerName") else {
            call.reject("Missing peerName parameter")
            return
        }

        Task { @MainActor in
            if let peer = MultipeerSessionManager.shared.discoveredPeers.first(where: { $0.displayName == peerName }) {
                MultipeerSessionManager.shared.invitePeer(peer)
                call.resolve(["success": true])
            } else {
                call.reject("Peer not found: \(peerName)")
            }
        }
    }

    @objc func sendAttack(_ call: CAPPluginCall) {
        guard let lines = call.getInt("lines") else {
            call.reject("Missing lines parameter")
            return
        }

        Task { @MainActor in
            MultipeerSessionManager.shared.sendAttack(lines: lines)
            call.resolve(["success": true])
        }
    }

    @objc func sendGameOver(_ call: CAPPluginCall) {
        Task { @MainActor in
            MultipeerSessionManager.shared.sendGameOver()
            call.resolve(["success": true])
        }
    }

    @objc func sendRematch(_ call: CAPPluginCall) {
        Task { @MainActor in
            MultipeerSessionManager.shared.sendRematch()
            call.resolve(["success": true])
        }
    }

    @objc func sendReady(_ call: CAPPluginCall) {
        Task { @MainActor in
            MultipeerSessionManager.shared.sendReady()
            call.resolve(["success": true])
        }
    }

    @objc func sendStart(_ call: CAPPluginCall) {
        Task { @MainActor in
            MultipeerSessionManager.shared.sendStart()
            call.resolve(["success": true])
        }
    }

    @objc func getConnectionState(_ call: CAPPluginCall) {
        Task { @MainActor in
            call.resolve([
                "state": MultipeerSessionManager.shared.connectionState.rawValue,
                "opponentName": MultipeerSessionManager.shared.opponentName ?? "",
                "isHost": MultipeerSessionManager.shared.isHost
            ])
        }
    }

    @objc func getDiscoveredPeers(_ call: CAPPluginCall) {
        Task { @MainActor in
            let peers = MultipeerSessionManager.shared.discoveredPeers.map { $0.displayName }
            call.resolve(["peers": peers])
        }
    }

    @objc func getLocalPeerName(_ call: CAPPluginCall) {
        Task { @MainActor in
            call.resolve(["name": MultipeerSessionManager.shared.getLocalPeerName()])
        }
    }

    @objc func getDebugLogs(_ call: CAPPluginCall) {
        Task { @MainActor in
            call.resolve(["logs": MultipeerSessionManager.shared.debugLogs])
        }
    }

    @objc func clearDebugLogs(_ call: CAPPluginCall) {
        Task { @MainActor in
            MultipeerSessionManager.shared.clearLogs()
            call.resolve(["success": true])
        }
    }
}
