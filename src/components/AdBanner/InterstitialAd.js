import React, { useEffect, useState } from 'react';
import { prepareInterstitialAd, showInterstitialAd } from '../../services/admob';
import styles from './InterstitialAd.module.css';

export default function InterstitialAd({ show, onClose, gamesPlayed }) {
  const [countdown, setCountdown] = useState(5);
  const [adShown, setAdShown] = useState(false);

  useEffect(() => {
    // Prepare the next interstitial ad
    prepareInterstitialAd();
  }, []);

  useEffect(() => {
    if (show && !adShown) {
      // Try to show the real AdMob interstitial
      const tryShowAd = async () => {
        const shown = await showInterstitialAd();
        if (shown) {
          setAdShown(true);
          // Prepare the next ad
          prepareInterstitialAd();
          onClose();
        }
      };
      tryShowAd();
    }
  }, [show, adShown, onClose]);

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
      setAdShown(false);
    }
  }, [show]);

  // If ad was shown natively, don't render anything
  if (!show || adShown) return null;

  // Fallback UI when native ad isn't available (web/development)
  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <div className={styles.header}>
          <div className={styles.adLabel}>Advertisement</div>
          {countdown === 0 ? (
            <button className={styles.closeButton} onClick={onClose}>
              Close
            </button>
          ) : (
            <div className={styles.countdown}>
              Skip in {countdown}s
            </div>
          )}
        </div>

        <div className={styles.adContent}>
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
