import UIKit
import Capacitor

class MainViewController: CAPBridgeViewController {

    override func capacitorDidLoad() {
        // Register the Multipeer plugin with the bridge
        bridge?.registerPluginInstance(MultipeerPlugin())
        print("[MainViewController] Registered MultipeerPlugin with Capacitor bridge")
    }
}
