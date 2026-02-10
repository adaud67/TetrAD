// BattleLobby - Multiplayer lobby for Bluetooth Battle Mode

import React, { useState, useEffect, useCallback } from 'react';
import styles from './BattleLobby.module.css';
import multipeerService, { ConnectionState } from '../../utils/multipeerPlugin';

const BattleLobby = ({ onBack, onStartBattle }) => {
  const [connectionState, setConnectionState] = useState(ConnectionState.NOT_CONNECTED);
  const [discoveredPeers, setDiscoveredPeers] = useState([]);
  const [opponentName, setOpponentName] = useState('');
  const [localName, setLocalName] = useState('Player');
  const [isHost, setIsHost] = useState(false);
  const [opponentReady, setOpponentReady] = useState(false);
  const [selfReady, setSelfReady] = useState(false);
  const [isAvailable, setIsAvailable] = useState(false);
  const [showDebug, setShowDebug] = useState(false);
  const [debugLogs, setDebugLogs] = useState([]);
  const [testMode, setTestMode] = useState(false);

  // Check if multipeer is available
  useEffect(() => {
    const checkAvailable = async () => {
      const available = await multipeerService.checkAvailability();
      setIsAvailable(available);
      if (available) {
        const { name } = await multipeerService.getLocalPeerName();
        setLocalName(name);
      }
    };
    checkAvailable();
  }, []);

  // Setup event listeners
  useEffect(() => {
    const packetListener = multipeerService.addListener('packetReceived', (data) => {
      console.log('[BattleLobby] Packet received:', data);
      if (data.action === 'ready') {
        setOpponentReady(true);
      } else if (data.action === 'start') {
        // Opponent (host) started the game
        onStartBattle(false, opponentName);
      }
    });

    const connectionListener = multipeerService.addListener('connectionChanged', (data) => {
      console.log('[BattleLobby] Connection changed:', data);
      setConnectionState(data.state);
      if (data.peerName) {
        setOpponentName(data.peerName);
      }
      if (data.state === ConnectionState.NOT_CONNECTED) {
        setOpponentReady(false);
        setSelfReady(false);
      }
    });

    const peerListener = multipeerService.addListener('peerDiscovered', (data) => {
      console.log('[BattleLobby] Peer discovered:', data);
      setDiscoveredPeers(prev => {
        if (!prev.includes(data.peerName)) {
          return [...prev, data.peerName];
        }
        return prev;
      });
    });

    return () => {
      packetListener.remove();
      connectionListener.remove();
      peerListener.remove();
    };
  }, [onStartBattle, opponentName]);

  // Poll for discovered peers while browsing
  useEffect(() => {
    let interval;
    if (connectionState === ConnectionState.BROWSING) {
      interval = setInterval(async () => {
        const { peers } = await multipeerService.getDiscoveredPeers();
        setDiscoveredPeers(peers);
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [connectionState]);

  const handleHostGame = useCallback(async () => {
    await multipeerService.startAdvertising();
    setIsHost(true);
    setConnectionState(ConnectionState.ADVERTISING);
  }, []);

  const handleJoinGame = useCallback(async () => {
    await multipeerService.startBrowsing();
    setIsHost(false);
    setConnectionState(ConnectionState.BROWSING);
    setDiscoveredPeers([]);
  }, []);

  const handleInvitePeer = useCallback(async (peerName) => {
    await multipeerService.invitePeer(peerName);
  }, []);

  const handleReady = useCallback(async () => {
    setSelfReady(true);
    await multipeerService.sendReady();
  }, []);

  const handleStartGame = useCallback(async () => {
    if (isHost && selfReady && opponentReady) {
      await multipeerService.sendStart();
      onStartBattle(true, opponentName);
    }
  }, [isHost, selfReady, opponentReady, onStartBattle, opponentName]);

  const handleCancel = useCallback(async () => {
    await multipeerService.disconnect();
    setConnectionState(ConnectionState.NOT_CONNECTED);
    setDiscoveredPeers([]);
    setOpponentName('');
    setOpponentReady(false);
    setSelfReady(false);
  }, []);

  const handleBackPress = useCallback(async () => {
    await multipeerService.disconnect();
    onBack();
  }, [onBack]);

  // Fetch debug logs
  const fetchDebugLogs = useCallback(async () => {
    const { logs } = await multipeerService.getDebugLogs();
    setDebugLogs(logs || []);
  }, []);

  // Auto-refresh debug logs when debug panel is open
  useEffect(() => {
    let interval;
    if (showDebug) {
      fetchDebugLogs();
      interval = setInterval(fetchDebugLogs, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [showDebug, fetchDebugLogs]);

  // Start test mode with simulated opponent
  const handleTestMode = useCallback(() => {
    setTestMode(true);
    setOpponentName('🤖 Bot Player');
    setConnectionState(ConnectionState.CONNECTED);
    setIsHost(true);
    setSelfReady(true);
    setOpponentReady(true);
  }, []);

  const handleStartTestBattle = useCallback(() => {
    // Start battle in test mode - pass special flag
    onStartBattle(true, '🤖 Bot Player', true); // isHost, opponentName, isTestMode
  }, [onStartBattle]);

  // Not available on this platform
  if (!isAvailable) {
    return (
      <div className={styles.container}>
        <div className={styles.header}>
          <button className={styles.backButton} onClick={onBack}>
            <span className={styles.backArrow}>&lt;</span>
          </button>
          <h1 className={styles.title}>Battle Mode</h1>
        </div>
        <div className={styles.content}>
          <div className={styles.unavailable}>
            <span className={styles.unavailableIcon}>📱</span>
            <p>Battle Mode requires iOS device with Bluetooth.</p>
            <p className={styles.subtext}>Please run on a physical iPhone or iPad.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <button className={styles.backButton} onClick={handleBackPress}>
          <span className={styles.backArrow}>&lt;</span>
        </button>
        <h1 className={styles.title}>Battle Mode</h1>
        <button
          className={`${styles.debugButton} ${showDebug ? styles.debugActive : ''}`}
          onClick={() => setShowDebug(!showDebug)}
        >
          🔧
        </button>
      </div>

      <div className={styles.content}>
        {/* Not Connected State */}
        {connectionState === ConnectionState.NOT_CONNECTED && !testMode && (
          <div className={styles.modeSelection}>
            <p className={styles.instruction}>Challenge a nearby player!</p>
            <button className={styles.modeButton} onClick={handleHostGame}>
              <span className={styles.modeIcon}>👑</span>
              <span className={styles.modeLabel}>Host Game</span>
              <span className={styles.modeDesc}>Create a room for others to join</span>
            </button>
            <button className={styles.modeButton} onClick={handleJoinGame}>
              <span className={styles.modeIcon}>🔍</span>
              <span className={styles.modeLabel}>Join Game</span>
              <span className={styles.modeDesc}>Find nearby hosts</span>
            </button>
            <div className={styles.testModeDivider}>
              <span>or</span>
            </div>
            <button className={`${styles.modeButton} ${styles.testModeButton}`} onClick={handleTestMode}>
              <span className={styles.modeIcon}>🤖</span>
              <span className={styles.modeLabel}>Test Mode</span>
              <span className={styles.modeDesc}>Practice against a bot (single device)</span>
            </button>
          </div>
        )}

        {/* Advertising State (Host waiting) */}
        {connectionState === ConnectionState.ADVERTISING && (
          <div className={styles.waiting}>
            <div className={styles.pulseRing}>
              <span className={styles.hostIcon}>👑</span>
            </div>
            <p className={styles.waitingText}>Waiting for opponent...</p>
            <p className={styles.playerName}>{localName}</p>
            <button className={styles.cancelButton} onClick={handleCancel}>
              Cancel
            </button>
          </div>
        )}

        {/* Browsing State (Finding hosts) */}
        {connectionState === ConnectionState.BROWSING && (
          <div className={styles.browsing}>
            <div className={styles.scanningAnim}>
              <span className={styles.scanIcon}>📡</span>
            </div>
            <p className={styles.scanningText}>Searching for hosts...</p>

            {discoveredPeers.length > 0 && (
              <div className={styles.peerList}>
                <p className={styles.peerListTitle}>Nearby Players:</p>
                {discoveredPeers.map((peer) => (
                  <button
                    key={peer}
                    className={styles.peerItem}
                    onClick={() => handleInvitePeer(peer)}
                  >
                    <span className={styles.peerIcon}>👤</span>
                    <span className={styles.peerName}>{peer}</span>
                    <span className={styles.joinArrow}>→</span>
                  </button>
                ))}
              </div>
            )}

            <button className={styles.cancelButton} onClick={handleCancel}>
              Cancel
            </button>
          </div>
        )}

        {/* Connecting State */}
        {connectionState === ConnectionState.CONNECTING && (
          <div className={styles.connecting}>
            <div className={styles.loadingSpinner}></div>
            <p className={styles.connectingText}>Connecting to {opponentName}...</p>
          </div>
        )}

        {/* Connected State - Ready Room */}
        {connectionState === ConnectionState.CONNECTED && (
          <div className={styles.readyRoom}>
            <div className={styles.versus}>
              <div className={`${styles.player} ${selfReady ? styles.ready : ''}`}>
                <span className={styles.playerIcon}>{isHost ? '👑' : '⚔️'}</span>
                <span className={styles.playerLabel}>{localName}</span>
                {selfReady && <span className={styles.readyBadge}>READY</span>}
              </div>
              <div className={styles.vsText}>VS</div>
              <div className={`${styles.player} ${opponentReady ? styles.ready : ''}`}>
                <span className={styles.playerIcon}>{testMode ? '🤖' : (isHost ? '⚔️' : '👑')}</span>
                <span className={styles.playerLabel}>{opponentName}</span>
                {opponentReady && <span className={styles.readyBadge}>READY</span>}
              </div>
            </div>

            {testMode && (
              <p className={styles.testModeNotice}>Test Mode: Bot will send random attacks</p>
            )}

            <div className={styles.readyActions}>
              {testMode ? (
                <button className={styles.startButton} onClick={handleStartTestBattle}>
                  Start Test Battle!
                </button>
              ) : !selfReady ? (
                <button className={styles.readyButton} onClick={handleReady}>
                  Ready!
                </button>
              ) : isHost ? (
                <button
                  className={`${styles.startButton} ${opponentReady ? '' : styles.disabled}`}
                  onClick={handleStartGame}
                  disabled={!opponentReady}
                >
                  {opponentReady ? 'Start Battle!' : 'Waiting for opponent...'}
                </button>
              ) : (
                <p className={styles.waitingForHost}>Waiting for host to start...</p>
              )}
            </div>

            <button className={styles.disconnectButton} onClick={testMode ? () => { setTestMode(false); setConnectionState(ConnectionState.NOT_CONNECTED); } : handleCancel}>
              {testMode ? 'Cancel' : 'Leave Room'}
            </button>
          </div>
        )}
      </div>

      {/* Debug Panel */}
      {showDebug && (
        <div className={styles.debugPanel}>
          <div className={styles.debugHeader}>
            <span className={styles.debugTitle}>🔧 Debug Logs</span>
            <span className={styles.debugCount}>{debugLogs.length} entries</span>
          </div>
          <div className={styles.debugLogs}>
            {debugLogs.length === 0 ? (
              <p className={styles.debugEmpty}>No logs yet. Try Host or Join to see connection logs.</p>
            ) : (
              debugLogs.map((log, index) => (
                <div
                  key={index}
                  className={`${styles.debugLog} ${
                    log.includes('ERROR') ? styles.debugError :
                    log.includes('SUCCESS') ? styles.debugSuccess :
                    log.includes('Found peer') ? styles.debugPeer : ''
                  }`}
                >
                  {log}
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default BattleLobby;
