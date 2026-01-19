import React from 'react';
import styles from './AdBanner.module.css';

export default function AdBanner({ format = 'horizontal' }) {
  // Placeholder ad banner - replace with real AdSense when you have publisher ID
  return (
    <div className={`${styles.adContainer} ${styles[format]}`}>
      <div className={styles.adPlaceholder}>
        <span className={styles.adLabel}>Ad</span>
        <span className={styles.adText}>Your Ad Here</span>
      </div>
    </div>
  );
}
