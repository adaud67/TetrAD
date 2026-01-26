// DailyStreakBadge - Streak indicator for WelcomeScreen

import React, { useState, useEffect } from 'react';
import styles from './DailyStreakBadge.module.css';
import { getDailyRewards } from '../../utils/localStorage';
import { shouldShowDailyReward } from '../../utils/retentionUtils';

const DailyStreakBadge = ({ onClick }) => {
  const [streak, setStreak] = useState(0);
  const [canClaim, setCanClaim] = useState(false);

  useEffect(() => {
    const rewards = getDailyRewards();
    setStreak(rewards.currentStreak || 0);
    setCanClaim(shouldShowDailyReward());
  }, []);

  return (
    <button className={styles.badge} onClick={onClick}>
      <span className={styles.fireIcon}>🔥</span>
      <span className={styles.streakNumber}>{streak}</span>
      {canClaim && (
        <div className={styles.claimIndicator}>
          <span className={styles.claimDot} />
        </div>
      )}
    </button>
  );
};

export default DailyStreakBadge;
