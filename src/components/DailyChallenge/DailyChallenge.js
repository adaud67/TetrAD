// DailyChallenge - Card showing daily challenge with progress
// Collapsed state when completed to prioritize game modes

import React, { useState, useEffect } from 'react';
import styles from './DailyChallenge.module.css';
import { getCurrentDailyChallenge, getTimeUntilReset } from '../../utils/challengeGenerator';

const DailyChallenge = ({ onStartGame }) => {
  const [challenge, setChallenge] = useState(null);
  const [timeRemaining, setTimeRemaining] = useState(null);

  useEffect(() => {
    setChallenge(getCurrentDailyChallenge());
    setTimeRemaining(getTimeUntilReset());

    // Update time remaining every minute
    const interval = setInterval(() => {
      setTimeRemaining(getTimeUntilReset());
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  if (!challenge) return null;

  const progressPercent = Math.min(100, (challenge.progress / challenge.target) * 100);

  // Collapsed view when completed - gold trophy instead of checkmark
  if (challenge.completed) {
    return (
      <div className={`${styles.card} ${styles.collapsed} ${styles.completedGlow}`}>
        <div className={styles.collapsedContent}>
          <span className={styles.collapsedTrophy}>🏆</span>
          <span className={styles.collapsedText}>Daily Challenge Complete!</span>
          <span className={styles.collapsedTimer}>Resets in {timeRemaining?.formatted}</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={styles.card}
      onClick={() => onStartGame?.('classic')}
    >
      <div className={styles.header}>
        <span className={styles.label}>Daily Challenge</span>
        <span className={styles.timer}>
          <span className={styles.clockIcon}>⏱️</span>
          {timeRemaining?.formatted}
        </span>
      </div>

      <div className={styles.content}>
        <div className={styles.iconContainer}>
          <span className={styles.icon}>{challenge.icon}</span>
        </div>
        <div className={styles.details}>
          <div className={styles.name}>{challenge.name}</div>
          <div className={styles.description}>{challenge.description}</div>
        </div>
      </div>

      {/* Progress bar */}
      <div className={styles.progressSection}>
        <div className={styles.progressBar}>
          <div
            className={styles.progressFill}
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <div className={styles.progressText}>
          {challenge.progress} / {challenge.target}
        </div>
      </div>

      {/* Reward preview */}
      <div className={styles.reward}>
        <span className={styles.rewardLabel}>Reward:</span>
        <span className={styles.rewardValue}>+{challenge.xp} XP</span>
      </div>

      <div className={styles.playHint}>Tap to play →</div>
    </div>
  );
};

export default DailyChallenge;
