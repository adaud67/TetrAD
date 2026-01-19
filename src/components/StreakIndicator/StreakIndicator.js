// StreakIndicator component - displays current streak and multiplier

import React from 'react';
import { getStreakMessage } from '../../utils/feedbackTriggers';
import styles from './StreakIndicator.module.css';

const StreakIndicator = ({ streak }) => {
  if (streak === 0) return null;

  const streakInfo = getStreakMessage(streak);
  if (!streakInfo) return null;

  // Different colors based on streak level
  let colorClass = styles.level1;
  if (streak >= 5) colorClass = styles.level5;
  else if (streak >= 4) colorClass = styles.level4;
  else if (streak >= 3) colorClass = styles.level3;
  else if (streak >= 2) colorClass = styles.level2;

  return (
    <div className={`${styles.streakIndicator} ${colorClass}`}>
      <div className={styles.icon}>🔥</div>
      <div className={styles.content}>
        <div className={styles.text}>{streakInfo.text}</div>
        <div className={styles.multiplier}>{streakInfo.multiplier} Multiplier</div>
        <div className={styles.count}>{streak} Streak</div>
      </div>
    </div>
  );
};

export default StreakIndicator;
