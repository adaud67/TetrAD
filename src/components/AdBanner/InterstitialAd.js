import React, { useEffect, useState } from 'react';
import styles from './InterstitialAd.module.css';

export default function InterstitialAd({ show, onClose, gamesPlayed }) {
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    if (show && countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [show, countdown]);

  useEffect(() => {
    if (show) {
      setCountdown(5);
    }
  }, [show]);

  if (!show) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <div className={styles.header}>
          <div className={styles.adLabel}>Advertisement</div>
          {countdown === 0 ? (
            <button className={styles.closeButton} onClick={onClose}>
              ✕ Close
            </button>
          ) : (
            <div className={styles.countdown}>
              Skip in {countdown}s
            </div>
          )}
        </div>

        <div className={styles.adContent}>
          {/* AdSense Interstitial */}
          <ins
            className="adsbygoogle"
            style={{ display: 'block' }}
            data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
            data-ad-slot="INTERSTITIAL_SLOT_ID"
            data-ad-format="auto"
            data-full-width-responsive="true"
          />

          {/* Fallback message */}
          <div className={styles.placeholder}>
            <div className={styles.placeholderIcon}>📺</div>
            <div className={styles.placeholderText}>
              Thanks for playing TetrAD!
              <br />
              <small>Ads help keep the game free</small>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
