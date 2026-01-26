// AchievementToast - Portal-based notification for achievement unlocks

import React, { useEffect, useState, useCallback } from 'react';
import ReactDOM from 'react-dom';
import styles from './AchievementToast.module.css';

const AchievementToast = ({ achievements, onComplete }) => {
  const [activeToasts, setActiveToasts] = useState([]);

  useEffect(() => {
    if (achievements && achievements.length > 0) {
      // Add new achievements to the queue
      const newToasts = achievements.map(a => ({
        ...a,
        id: `${a.achievement.id}-${Date.now()}`,
        timestamp: Date.now(),
      }));

      setActiveToasts(prev => [...prev, ...newToasts]);
    }
  }, [achievements]);

  // Auto-dismiss toasts after 4 seconds
  useEffect(() => {
    if (activeToasts.length === 0) return;

    const timer = setTimeout(() => {
      setActiveToasts(prev => {
        const remaining = prev.slice(1);
        if (remaining.length === 0 && onComplete) {
          onComplete();
        }
        return remaining;
      });
    }, 4000);

    return () => clearTimeout(timer);
  }, [activeToasts, onComplete]);

  const handleDismiss = useCallback((id) => {
    setActiveToasts(prev => {
      const remaining = prev.filter(t => t.id !== id);
      if (remaining.length === 0 && onComplete) {
        onComplete();
      }
      return remaining;
    });
  }, [onComplete]);

  if (activeToasts.length === 0) return null;

  const currentToast = activeToasts[0];

  return ReactDOM.createPortal(
    <div className={styles.toastContainer}>
      <div
        className={styles.toast}
        onClick={() => handleDismiss(currentToast.id)}
      >
        {/* Shine effect */}
        <div className={styles.shine} />

        {/* Icon */}
        <div className={styles.iconContainer}>
          <div className={styles.iconGlow} />
          <span className={styles.icon}>{currentToast.achievement.icon}</span>
        </div>

        {/* Content */}
        <div className={styles.content}>
          <div className={styles.label}>Achievement Unlocked!</div>
          <div className={styles.name}>{currentToast.achievement.name}</div>
          <div className={styles.xp}>+{currentToast.xpEarned} XP</div>
        </div>

        {/* Progress bar for auto-dismiss */}
        <div className={styles.progressBar}>
          <div className={styles.progressFill} />
        </div>
      </div>

      {/* Queue indicator */}
      {activeToasts.length > 1 && (
        <div className={styles.queueIndicator}>
          +{activeToasts.length - 1} more
        </div>
      )}
    </div>,
    document.body
  );
};

export default AchievementToast;
