// SplashScreen component - Shows on first app open

import React from 'react';
import styles from './SplashScreen.module.css';

const SplashScreen = () => {
  return (
    <div className={styles.splashOverlay}>
      <div className={styles.content}>
        <div className={styles.logo}>
          <span className={styles.logoAD}>AD</span>
        </div>
        <h1 className={styles.studioName}>Gaming Studio</h1>
      </div>
    </div>
  );
};

export default SplashScreen;
