#import <Foundation/Foundation.h>
#import <Capacitor/Capacitor.h>

CAP_PLUGIN(MultipeerPlugin, "Multipeer",
    CAP_PLUGIN_METHOD(startAdvertising, CAPPluginReturnPromise);
    CAP_PLUGIN_METHOD(startBrowsing, CAPPluginReturnPromise);
    CAP_PLUGIN_METHOD(stopAll, CAPPluginReturnPromise);
    CAP_PLUGIN_METHOD(disconnect, CAPPluginReturnPromise);
    CAP_PLUGIN_METHOD(invitePeer, CAPPluginReturnPromise);
    CAP_PLUGIN_METHOD(sendAttack, CAPPluginReturnPromise);
    CAP_PLUGIN_METHOD(sendGameOver, CAPPluginReturnPromise);
    CAP_PLUGIN_METHOD(sendRematch, CAPPluginReturnPromise);
    CAP_PLUGIN_METHOD(sendReady, CAPPluginReturnPromise);
    CAP_PLUGIN_METHOD(sendStart, CAPPluginReturnPromise);
    CAP_PLUGIN_METHOD(getConnectionState, CAPPluginReturnPromise);
    CAP_PLUGIN_METHOD(getDiscoveredPeers, CAPPluginReturnPromise);
    CAP_PLUGIN_METHOD(getLocalPeerName, CAPPluginReturnPromise);
    CAP_PLUGIN_METHOD(getDebugLogs, CAPPluginReturnPromise);
    CAP_PLUGIN_METHOD(clearDebugLogs, CAPPluginReturnPromise);
)
