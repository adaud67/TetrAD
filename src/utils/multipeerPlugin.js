/**
 * Multipeer Connectivity Plugin for Battle Mode
 * Bridges native iOS MultipeerConnectivity to JavaScript
 */

import { registerPlugin, Capacitor } from '@capacitor/core';

// Register the native plugin
const Multipeer = registerPlugin('Multipeer');

// Log platform info for debugging
console.log('[Multipeer] Platform:', Capacitor.getPlatform());
console.log('[Multipeer] isNativePlatform:', Capacitor.isNativePlatform());

// Connection states
export const ConnectionState = {
  NOT_CONNECTED: 'notConnected',
  CONNECTING: 'connecting',
  CONNECTED: 'connected',
  BROWSING: 'browsing',
  ADVERTISING: 'advertising',
};

// Battle actions
export const BattleAction = {
  ATTACK: 'attack',
  GAME_OVER: 'gameOver',
  REMATCH: 'rematch',
  READY: 'ready',
  START: 'start',
};

// Event listeners storage
const listeners = {
  packetReceived: [],
  connectionChanged: [],
  peerDiscovered: [],
};

// Setup native event listeners
let listenersSetup = false;

const setupListeners = async () => {
  if (listenersSetup || !Multipeer.addListener) return;
  listenersSetup = true;

  try {
    await Multipeer.addListener('packetReceived', (data) => {
      listeners.packetReceived.forEach(callback => callback(data));
    });

    await Multipeer.addListener('connectionChanged', (data) => {
      listeners.connectionChanged.forEach(callback => callback(data));
    });

    await Multipeer.addListener('peerDiscovered', (data) => {
      listeners.peerDiscovered.forEach(callback => callback(data));
    });
  } catch (error) {
    console.log('[Multipeer] Native listeners not available (web mode)');
  }
};

/**
 * MultipeerService - Singleton wrapper for the native plugin
 */
class MultipeerService {
  constructor() {
    this.isAvailable = false;
    this.checkAvailability();
  }

  async checkAvailability() {
    console.log('[Multipeer] Checking availability...');
    console.log('[Multipeer] Multipeer object:', Multipeer);
    console.log('[Multipeer] Platform:', Capacitor.getPlatform());
    console.log('[Multipeer] isNative:', Capacitor.isNativePlatform());

    // Only available on iOS native
    if (Capacitor.getPlatform() !== 'ios') {
      console.log('[Multipeer] Not iOS platform, marking unavailable');
      this.isAvailable = false;
      return false;
    }

    try {
      // Try to call a native method to verify plugin is loaded
      console.log('[Multipeer] Attempting to call getConnectionState...');
      const result = await Multipeer.getConnectionState();
      console.log('[Multipeer] getConnectionState result:', result);
      await setupListeners();
      this.isAvailable = true;
      console.log('[Multipeer] Plugin is available!');
    } catch (error) {
      console.error('[Multipeer] Plugin check failed:', error);
      console.error('[Multipeer] Error message:', error.message);
      this.isAvailable = false;
    }
    return this.isAvailable;
  }

  // Start advertising (become host)
  async startAdvertising() {
    if (!this.isAvailable) {
      console.log('[Multipeer] Not available on this platform');
      return { success: false, error: 'Not available' };
    }
    try {
      return await Multipeer.startAdvertising();
    } catch (error) {
      console.error('[Multipeer] startAdvertising error:', error);
      return { success: false, error: error.message };
    }
  }

  // Start browsing (join as guest)
  async startBrowsing() {
    if (!this.isAvailable) {
      return { success: false, error: 'Not available' };
    }
    try {
      return await Multipeer.startBrowsing();
    } catch (error) {
      console.error('[Multipeer] startBrowsing error:', error);
      return { success: false, error: error.message };
    }
  }

  // Stop advertising/browsing
  async stopAll() {
    if (!this.isAvailable) return { success: false };
    try {
      return await Multipeer.stopAll();
    } catch (error) {
      console.error('[Multipeer] stopAll error:', error);
      return { success: false, error: error.message };
    }
  }

  // Disconnect from session
  async disconnect() {
    if (!this.isAvailable) return { success: false };
    try {
      return await Multipeer.disconnect();
    } catch (error) {
      console.error('[Multipeer] disconnect error:', error);
      return { success: false, error: error.message };
    }
  }

  // Invite a discovered peer
  async invitePeer(peerName) {
    if (!this.isAvailable) return { success: false };
    try {
      return await Multipeer.invitePeer({ peerName });
    } catch (error) {
      console.error('[Multipeer] invitePeer error:', error);
      return { success: false, error: error.message };
    }
  }

  // Send attack to opponent
  async sendAttack(lines) {
    if (!this.isAvailable) return { success: false };
    try {
      return await Multipeer.sendAttack({ lines });
    } catch (error) {
      console.error('[Multipeer] sendAttack error:', error);
      return { success: false, error: error.message };
    }
  }

  // Send game over notification
  async sendGameOver() {
    if (!this.isAvailable) return { success: false };
    try {
      return await Multipeer.sendGameOver();
    } catch (error) {
      console.error('[Multipeer] sendGameOver error:', error);
      return { success: false, error: error.message };
    }
  }

  // Send rematch request
  async sendRematch() {
    if (!this.isAvailable) return { success: false };
    try {
      return await Multipeer.sendRematch();
    } catch (error) {
      console.error('[Multipeer] sendRematch error:', error);
      return { success: false, error: error.message };
    }
  }

  // Send ready signal
  async sendReady() {
    if (!this.isAvailable) return { success: false };
    try {
      return await Multipeer.sendReady();
    } catch (error) {
      console.error('[Multipeer] sendReady error:', error);
      return { success: false, error: error.message };
    }
  }

  // Send start signal (host only)
  async sendStart() {
    if (!this.isAvailable) return { success: false };
    try {
      return await Multipeer.sendStart();
    } catch (error) {
      console.error('[Multipeer] sendStart error:', error);
      return { success: false, error: error.message };
    }
  }

  // Get current connection state
  async getConnectionState() {
    if (!this.isAvailable) {
      return { state: ConnectionState.NOT_CONNECTED, opponentName: '', isHost: false };
    }
    try {
      return await Multipeer.getConnectionState();
    } catch (error) {
      console.error('[Multipeer] getConnectionState error:', error);
      return { state: ConnectionState.NOT_CONNECTED, opponentName: '', isHost: false };
    }
  }

  // Get discovered peers
  async getDiscoveredPeers() {
    if (!this.isAvailable) return { peers: [] };
    try {
      return await Multipeer.getDiscoveredPeers();
    } catch (error) {
      console.error('[Multipeer] getDiscoveredPeers error:', error);
      return { peers: [] };
    }
  }

  // Get local peer name
  async getLocalPeerName() {
    if (!this.isAvailable) return { name: 'Player' };
    try {
      return await Multipeer.getLocalPeerName();
    } catch (error) {
      return { name: 'Player' };
    }
  }

  // Get debug logs for diagnosing connection issues
  async getDebugLogs() {
    if (!this.isAvailable) return { logs: ['[Web] Multipeer not available on this platform'] };
    try {
      return await Multipeer.getDebugLogs();
    } catch (error) {
      console.error('[Multipeer] getDebugLogs error:', error);
      return { logs: [`[Error] ${error.message}`] };
    }
  }

  // Clear debug logs
  async clearDebugLogs() {
    if (!this.isAvailable) return { success: false };
    try {
      return await Multipeer.clearDebugLogs();
    } catch (error) {
      console.error('[Multipeer] clearDebugLogs error:', error);
      return { success: false, error: error.message };
    }
  }

  // Add event listener
  addListener(event, callback) {
    if (listeners[event]) {
      listeners[event].push(callback);
    }
    return {
      remove: () => {
        const index = listeners[event]?.indexOf(callback);
        if (index > -1) {
          listeners[event].splice(index, 1);
        }
      }
    };
  }

  // Remove all listeners
  removeAllListeners() {
    Object.keys(listeners).forEach(key => {
      listeners[key] = [];
    });
  }
}

// Export singleton instance
export const multipeerService = new MultipeerService();

/**
 * Calculate garbage lines to send based on lines cleared
 * 2 lines = 1 garbage, 3 lines = 2 garbage, 4+ lines = 4 garbage
 */
export const calculateGarbageToSend = (linesCleared) => {
  if (linesCleared < 2) return 0;
  if (linesCleared === 2) return 1;
  if (linesCleared === 3) return 2;
  return 4; // 4 or more lines
};

export default multipeerService;
