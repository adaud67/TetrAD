import React, { useState, useEffect } from 'react';
import styles from './SettingsModal.module.css';

const SettingsModal = ({ show, onClose }) => {
  const [soundEnabled, setSoundEnabled] = useState(() => {
    return localStorage.getItem('soundEnabled') !== 'false';
  });
  const [vibrationEnabled, setVibrationEnabled] = useState(() => {
    return localStorage.getItem('vibrationEnabled') !== 'false';
  });

  useEffect(() => {
    localStorage.setItem('soundEnabled', soundEnabled);
  }, [soundEnabled]);

  useEffect(() => {
    localStorage.setItem('vibrationEnabled', vibrationEnabled);
  }, [vibrationEnabled]);

  if (!show) return null;

  const handleClearData = () => {
    if (window.confirm('Are you sure you want to clear all game data? This will reset your high score and progress.')) {
      localStorage.clear();
      window.location.reload();
    }
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h2 className={styles.title}>Settings</h2>
          <button className={styles.closeButton} onClick={onClose}>
            ✕
          </button>
        </div>

        <div className={styles.content}>
          <div className={styles.settingRow}>
            <span className={styles.settingLabel}>Sound Effects</span>
            <button
              className={`${styles.toggle} ${soundEnabled ? styles.toggleOn : ''}`}
              onClick={() => setSoundEnabled(!soundEnabled)}
            >
              <span className={styles.toggleKnob} />
            </button>
          </div>

          <div className={styles.settingRow}>
            <span className={styles.settingLabel}>Vibration</span>
            <button
              className={`${styles.toggle} ${vibrationEnabled ? styles.toggleOn : ''}`}
              onClick={() => setVibrationEnabled(!vibrationEnabled)}
            >
              <span className={styles.toggleKnob} />
            </button>
          </div>

          <div className={styles.divider} />

          <button className={styles.dangerButton} onClick={handleClearData}>
            Clear All Data
          </button>

          <div className={styles.footer}>
            <p className={styles.version}>TetrAD v1.0.0</p>
            <p className={styles.credit}>by AD Games</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
