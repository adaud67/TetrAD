// ProfileScreen - Full stats dashboard with achievements

import React, { useState, useEffect } from 'react';
import styles from './ProfileScreen.module.css';
import { getPlayerStats, getDailyRewards, getGamesPlayed, getHighScore } from '../../utils/localStorage';
import { getLevelProgress, formatNumber, DAILY_REWARDS } from '../../utils/retentionUtils';
import { getAllAchievementsWithProgress, getAchievementStats, ACHIEVEMENT_CATEGORIES } from '../../utils/achievementDefinitions';
import AchievementBadge from '../AchievementBadge/AchievementBadge';

const ProfileScreen = ({ onBack, onOpenDailyReward }) => {
  const [playerStats, setPlayerStats] = useState(null);
  const [levelProgress, setLevelProgress] = useState(null);
  const [achievements, setAchievements] = useState([]);
  const [achievementStats, setAchievementStats] = useState(null);
  const [dailyRewards, setDailyRewards] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);

  useEffect(() => {
    // Load all data
    const stats = getPlayerStats();
    const gamesPlayed = getGamesPlayed();
    const highScoreClassic = getHighScore('classic');
    const highScoreHard = getHighScore('hard');

    setPlayerStats({
      ...stats,
      gamesPlayed,
      highScoreClassic,
      highScoreHard,
    });

    setLevelProgress(getLevelProgress());
    setAchievements(getAllAchievementsWithProgress());
    setAchievementStats(getAchievementStats());
    setDailyRewards(getDailyRewards());
  }, []);

  if (!playerStats || !levelProgress) {
    return null;
  }

  const progressPercent = (levelProgress.currentLevelXP / levelProgress.xpForNextLevel) * 100;

  // Get streak display info
  const streakDays = dailyRewards?.currentStreak || 0;

  return (
    <div className={styles.overlay}>
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <button className={styles.backButton} onClick={onBack}>
            <span className={styles.backIcon}>←</span>
          </button>
          <h1 className={styles.title}>PROFILE</h1>
          <div className={styles.headerSpacer} />
        </div>

        {/* Level Section */}
        <div className={styles.levelSection}>
          <div className={styles.levelBadge}>
            <span className={styles.levelNumber}>{levelProgress.level}</span>
            <span className={styles.levelLabel}>Level</span>
          </div>
          <div className={styles.xpBarContainer}>
            <div className={styles.xpBar}>
              <div
                className={styles.xpFill}
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <div className={styles.xpText}>
              {formatNumber(levelProgress.currentLevelXP)} / {formatNumber(levelProgress.xpForNextLevel)} XP
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className={styles.statsGrid}>
          <div className={styles.statCard}>
            <span className={styles.statValue}>{playerStats.gamesPlayed}</span>
            <span className={styles.statLabel}>Games</span>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statValue}>{formatNumber(playerStats.totalScore)}</span>
            <span className={styles.statLabel}>Total Score</span>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statValue}>{playerStats.bestCombo}x</span>
            <span className={styles.statLabel}>Best Combo</span>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statValue}>{formatNumber(playerStats.totalLinesCleared)}</span>
            <span className={styles.statLabel}>Lines</span>
          </div>
        </div>

        {/* Daily Streak Section */}
        <div className={styles.streakSection} onClick={onOpenDailyReward}>
          <div className={styles.streakHeader}>
            <span className={styles.fireIcon}>🔥</span>
            <span className={styles.streakTitle}>Daily Streak: {streakDays} Days</span>
            <span className={styles.tapHint}>Tap to claim</span>
          </div>
          <div className={styles.streakDots}>
            {DAILY_REWARDS.map((_, index) => (
              <div
                key={index}
                className={`${styles.streakDot} ${index < streakDays ? styles.filled : ''}`}
              />
            ))}
          </div>
        </div>

        {/* Achievements Section */}
        <div className={styles.achievementsSection}>
          <div className={styles.achievementsHeader}>
            <span className={styles.achievementsTitle}>
              ACHIEVEMENTS ({achievementStats?.unlocked}/{achievementStats?.total})
            </span>
          </div>

          {/* Category Pills */}
          <div className={styles.categoryPills}>
            <button
              className={`${styles.categoryPill} ${selectedCategory === null ? styles.active : ''}`}
              onClick={() => setSelectedCategory(null)}
            >
              All
            </button>
            {ACHIEVEMENT_CATEGORIES.map(cat => (
              <button
                key={cat.id}
                className={`${styles.categoryPill} ${selectedCategory === cat.id ? styles.active : ''}`}
                onClick={() => setSelectedCategory(cat.id)}
              >
                {cat.icon} {cat.name}
              </button>
            ))}
          </div>

          {/* Achievement Badges */}
          <div className={styles.achievementsGrid}>
            {achievements
              .filter(a => selectedCategory === null || a.category === selectedCategory)
              .map(achievement => (
                <AchievementBadge
                  key={achievement.id}
                  achievement={achievement}
                />
              ))}
          </div>
        </div>

        {/* High Scores */}
        <div className={styles.highScoresSection}>
          <div className={styles.highScoreCard}>
            <span className={styles.highScoreMode}>Classic</span>
            <span className={styles.highScoreValue}>{formatNumber(playerStats.highScoreClassic)}</span>
          </div>
          <div className={styles.highScoreCard}>
            <span className={styles.highScoreMode}>Hard</span>
            <span className={styles.highScoreValue}>{formatNumber(playerStats.highScoreHard)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileScreen;
