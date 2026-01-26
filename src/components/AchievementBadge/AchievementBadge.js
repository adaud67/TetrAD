// AchievementBadge - Circular badge with locked/unlocked states

import React, { useState } from 'react';
import styles from './AchievementBadge.module.css';

const AchievementBadge = ({ achievement }) => {
  const [showTooltip, setShowTooltip] = useState(false);

  const {
    icon,
    name,
    description,
    unlocked,
    progress,
    target,
    progressPercent,
    xp,
  } = achievement;

  const isInProgress = !unlocked && progress > 0;

  return (
    <div
      className={`${styles.badge} ${unlocked ? styles.unlocked : styles.locked}`}
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
      onClick={() => setShowTooltip(!showTooltip)}
    >
      <div className={styles.iconContainer}>
        {unlocked && <div className={styles.glow} />}
        <span className={styles.icon}>{icon}</span>
        {!unlocked && (
          <div className={styles.lockOverlay}>
            <span className={styles.lockIcon}>🔒</span>
          </div>
        )}
      </div>

      {/* Progress ring for in-progress achievements */}
      {isInProgress && (
        <svg className={styles.progressRing} viewBox="0 0 60 60">
          <circle
            className={styles.progressBg}
            cx="30"
            cy="30"
            r="26"
          />
          <circle
            className={styles.progressFill}
            cx="30"
            cy="30"
            r="26"
            strokeDasharray={`${(progressPercent / 100) * 163.36} 163.36`}
          />
        </svg>
      )}

      {/* Tooltip */}
      {showTooltip && (
        <div className={styles.tooltip}>
          <div className={styles.tooltipName}>{name}</div>
          <div className={styles.tooltipDesc}>{description}</div>
          {!unlocked && (
            <div className={styles.tooltipProgress}>
              {progress} / {target}
            </div>
          )}
          <div className={styles.tooltipXp}>
            {unlocked ? 'Earned' : 'Reward'}: {xp} XP
          </div>
        </div>
      )}
    </div>
  );
};

export default AchievementBadge;
