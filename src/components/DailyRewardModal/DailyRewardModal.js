// DailyRewardModal - 7-day calendar with rewards and streak tracking

import React, { useState, useEffect, useCallback } from 'react';
import ReactDOM from 'react-dom';
import styles from './DailyRewardModal.module.css';
import { checkDailyStreak, claimDaily, DAILY_REWARDS } from '../../utils/retentionUtils';
import { checkStreakAchievements } from '../../utils/achievementDefinitions';

const DailyRewardModal = ({ isOpen, onClose, onAchievementUnlocked }) => {
  const [streakInfo, setStreakInfo] = useState(null);
  const [isClaiming, setIsClaiming] = useState(false);
  const [claimResult, setClaimResult] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);

  // Check streak status on mount and when modal opens
  useEffect(() => {
    if (isOpen) {
      const info = checkDailyStreak();
      setStreakInfo(info);
      setClaimResult(null);
      setShowConfetti(false);
    }
  }, [isOpen]);

  const handleClaim = useCallback(() => {
    if (isClaiming || !streakInfo?.canClaim) return;

    setIsClaiming(true);

    // Small delay for visual feedback
    setTimeout(() => {
      const result = claimDaily();
      setClaimResult(result);

      if (result.success) {
        setShowConfetti(true);

        // Check for streak achievements
        const unlockedAchievements = checkStreakAchievements(result.newStreak);
        if (unlockedAchievements.length > 0 && onAchievementUnlocked) {
          unlockedAchievements.forEach(a => onAchievementUnlocked(a));
        }

        // Update streak info
        setStreakInfo({
          ...streakInfo,
          canClaim: false,
          claimedToday: true,
          currentStreak: result.newStreak,
        });
      }

      setIsClaiming(false);
    }, 300);
  }, [isClaiming, streakInfo, onAchievementUnlocked]);

  const handleClose = useCallback(() => {
    onClose();
  }, [onClose]);

  if (!isOpen) return null;

  // Get display streak (after claim, show new streak)
  const displayStreak = claimResult?.success ? claimResult.newStreak : (streakInfo?.currentStreak || 0);

  return ReactDOM.createPortal(
    <div className={styles.overlay} onClick={handleClose}>
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        {/* Confetti effect */}
        {showConfetti && (
          <div className={styles.confettiContainer}>
            {Array.from({ length: 30 }, (_, i) => (
              <div
                key={i}
                className={styles.confetti}
                style={{
                  '--delay': `${Math.random() * 0.5}s`,
                  '--x': `${Math.random() * 200 - 100}px`,
                  '--rotation': `${Math.random() * 720}deg`,
                  left: `${Math.random() * 100}%`,
                  backgroundColor: ['#FF6B6B', '#FFD93D', '#6BCF7F', '#4ECDC4', '#A78BFA'][Math.floor(Math.random() * 5)],
                }}
              />
            ))}
          </div>
        )}

        {/* Header */}
        <div className={styles.header}>
          <div className={styles.streakBadge}>
            <span className={styles.fireIcon}>🔥</span>
            <span className={styles.streakCount}>{displayStreak}</span>
            <span className={styles.streakLabel}>Day Streak!</span>
          </div>
          <button className={styles.closeButton} onClick={handleClose}>
            ✕
          </button>
        </div>

        <h2 className={styles.title}>Daily Rewards</h2>
        <p className={styles.subtitle}>
          {streakInfo?.canClaim
            ? 'Claim your reward!'
            : 'Come back tomorrow for more rewards!'}
        </p>

        {/* 7-day calendar */}
        <div className={styles.calendarGrid}>
          {DAILY_REWARDS.map((reward, index) => {
            const dayNumber = index + 1;
            const isCurrent = dayNumber === (streakInfo?.currentStreak || 1);
            const isClaimed = dayNumber < (streakInfo?.currentStreak || 1) ||
              (dayNumber === streakInfo?.currentStreak && streakInfo?.claimedToday);
            const isFuture = dayNumber > (streakInfo?.currentStreak || 1);
            const isClaimedNow = claimResult?.success && dayNumber === claimResult.newStreak;

            return (
              <div
                key={dayNumber}
                className={`${styles.dayCard}
                  ${isClaimed ? styles.claimed : ''}
                  ${isCurrent && !streakInfo?.claimedToday ? styles.current : ''}
                  ${isFuture ? styles.future : ''}
                  ${isClaimedNow ? styles.justClaimed : ''}`}
              >
                <div className={styles.dayNumber}>Day {dayNumber}</div>
                <div className={styles.rewardIcon}>
                  {isClaimed ? '✓' : isFuture ? '🔒' : '🎁'}
                </div>
                <div className={styles.rewardLabel}>{reward.label}</div>
                {dayNumber === 7 && <div className={styles.bonusBadge}>BONUS</div>}
              </div>
            );
          })}
        </div>

        {/* Claim result message */}
        {claimResult?.success && (
          <div className={styles.claimResult}>
            <span className={styles.xpGained}>+{claimResult.xpEarned} XP</span>
            {claimResult.leveledUp && (
              <span className={styles.levelUp}>Level Up! Lv. {claimResult.newLevel}</span>
            )}
          </div>
        )}

        {/* Claim button */}
        <button
          className={`${styles.claimButton} ${!streakInfo?.canClaim ? styles.disabled : ''} ${isClaiming ? styles.claiming : ''}`}
          onClick={handleClaim}
          disabled={!streakInfo?.canClaim || isClaiming}
        >
          <div className={styles.buttonShine} />
          {isClaiming ? 'Claiming...' : streakInfo?.canClaim ? 'Claim Reward!' : 'Claimed!'}
        </button>
      </div>
    </div>,
    document.body
  );
};

export default DailyRewardModal;
