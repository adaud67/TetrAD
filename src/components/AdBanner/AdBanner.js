import React, { useEffect, useState } from 'react';
import { showBannerAd, hideBannerAd } from '../../services/admob';
import styles from './AdBanner.module.css';

export default function AdBanner({ format = 'horizontal' }) {
  const [adLoaded, setAdLoaded] = useState(false);

  useEffect(() => {
    const loadAd = async () => {
      try {
        await showBannerAd();
        setAdLoaded(true);
      } catch (error) {
        console.log('Banner ad failed to load, showing placeholder');
      }
    };

    loadAd();

    return () => {
      hideBannerAd();
    };
  }, []);

  // Show placeholder if ad hasn't loaded (for web/development)
  if (!adLoaded) {
    return (
      <div className={`${styles.adContainer} ${styles[format]}`}>
        <div className={styles.adPlaceholder}>
          <span className={styles.adLabel}>Ad</span>
          <span className={styles.adText}>Your Ad Here</span>
        </div>
      </div>
    );
  }

  // When ad is loaded, AdMob handles the rendering natively
  // Just reserve the space
  return <div className={styles.adSpace} />;
}
