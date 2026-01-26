// ProfileButton - Circular avatar button for WelcomeScreen

import React, { useState, useEffect } from 'react';
import styles from './ProfileButton.module.css';
import { getLevelProgress, shouldShowDailyReward } from '../../utils/retentionUtils';

const ProfileButton = ({ onClick }) => {
  const [level, setLevel] = useState(1);
  const [hasNotification, setHasNotification] = useState(false);

  useEffect(() => {
    const progress = getLevelProgress();
    setLevel(progress.level);
    setHasNotification(shouldShowDailyReward());
  }, []);

  return (
    <button className={styles.profileButton} onClick={onClick}>
      <div className={styles.avatarCircle}>
        <span className={styles.levelText}>{level}</span>
      </div>
      {hasNotification && (
        <div className={styles.notificationDot}>
          <span className={styles.dotPing} />
        </div>
      )}
    </button>
  );
};

export default ProfileButton;
