// Retention utilities for daily rewards, streaks, and XP

import {
  getDailyRewards,
  claimDailyReward,
  updateDailyRewards,
  getPlayerStats,
  updatePlayerStats,
} from './localStorage';

// =============== DATE UTILITIES ===============

// Get today's date as YYYY-MM-DD string
export const getTodayString = () => {
  const now = new Date();
  return now.toISOString().split('T')[0];
};

// Check if two date strings are the same day
export const isSameDay = (date1, date2) => {
  if (!date1 || !date2) return false;
  return date1 === date2;
};

// Check if date1 is the day before date2
export const isYesterday = (date1, date2) => {
  if (!date1 || !date2) return false;
  const d1 = new Date(date1);
  const d2 = new Date(date2);
  d1.setDate(d1.getDate() + 1);
  return d1.toISOString().split('T')[0] === date2;
};

// Get number of days between two dates
export const daysBetween = (date1, date2) => {
  if (!date1 || !date2) return Infinity;
  const d1 = new Date(date1);
  const d2 = new Date(date2);
  const diffTime = Math.abs(d2 - d1);
  return Math.floor(diffTime / (1000 * 60 * 60 * 24));
};

// =============== STREAK LOGIC ===============

// Daily reward XP by day (1-7)
export const DAILY_REWARDS = [
  { day: 1, xp: 50, label: '50 XP' },
  { day: 2, xp: 100, label: '100 XP' },
  { day: 3, xp: 150, label: '150 XP' },
  { day: 4, xp: 200, label: '200 XP' },
  { day: 5, xp: 300, label: '300 XP' },
  { day: 6, xp: 500, label: '500 XP' },
  { day: 7, xp: 1000, label: '1000 XP + Bonus!' },
];

// Check and update the daily streak
// Returns { canClaim, currentStreak, nextReward, streakBroken }
export const checkDailyStreak = () => {
  const rewards = getDailyRewards();
  const today = getTodayString();
  const { lastClaimDate, currentStreak } = rewards;

  // Already claimed today
  if (isSameDay(lastClaimDate, today)) {
    return {
      canClaim: false,
      currentStreak,
      nextReward: DAILY_REWARDS[(currentStreak % 7)], // Next day's reward
      streakBroken: false,
      claimedToday: true,
    };
  }

  // Check if streak continues (claimed yesterday)
  if (isYesterday(lastClaimDate, today)) {
    // Streak continues
    const nextStreak = currentStreak >= 7 ? 1 : currentStreak + 1;
    return {
      canClaim: true,
      currentStreak: nextStreak,
      nextReward: DAILY_REWARDS[nextStreak - 1],
      streakBroken: false,
      claimedToday: false,
    };
  }

  // Streak broken or first time - start at day 1
  return {
    canClaim: true,
    currentStreak: 1,
    nextReward: DAILY_REWARDS[0],
    streakBroken: lastClaimDate !== null,
    claimedToday: false,
  };
};

// Claim the daily reward
// Returns { success, xpEarned, newStreak, leveledUp, newLevel }
export const claimDaily = () => {
  const { canClaim, currentStreak, nextReward } = checkDailyStreak();

  if (!canClaim) {
    return { success: false, xpEarned: 0, newStreak: currentStreak };
  }

  const today = getTodayString();
  claimDailyReward(today, currentStreak);

  // Add XP
  const { leveledUp, newLevel } = addXP(nextReward.xp);

  return {
    success: true,
    xpEarned: nextReward.xp,
    newStreak: currentStreak,
    leveledUp,
    newLevel,
  };
};

// Reset claimedToday flag (call at midnight or on day change)
export const resetDailyClaimFlag = () => {
  const rewards = getDailyRewards();
  const today = getTodayString();

  if (!isSameDay(rewards.lastClaimDate, today)) {
    updateDailyRewards({ claimedToday: false });
  }
};

// =============== XP & LEVEL SYSTEM ===============

// XP required for each level (increases progressively)
export const calculateXPForLevel = (level) => {
  // Level 1 = 100 XP, scales up
  // Formula: 100 * level^1.5
  return Math.floor(100 * Math.pow(level, 1.5));
};

// Get total XP needed from level 1 to target level
export const getTotalXPForLevel = (level) => {
  let total = 0;
  for (let i = 1; i < level; i++) {
    total += calculateXPForLevel(i);
  }
  return total;
};

// Calculate level from total XP
export const calculateLevelFromXP = (totalXP) => {
  let level = 1;
  let xpNeeded = 0;

  while (xpNeeded + calculateXPForLevel(level) <= totalXP) {
    xpNeeded += calculateXPForLevel(level);
    level++;
  }

  return {
    level,
    currentLevelXP: totalXP - xpNeeded,
    xpForNextLevel: calculateXPForLevel(level),
    totalXP,
  };
};

// Add XP to the player
// Returns { leveledUp, newLevel, playerStats }
export const addXP = (amount) => {
  const stats = getPlayerStats();
  const oldLevel = stats.playerLevel;
  const newTotalXP = stats.playerXP + amount;

  const { level: newLevel, currentLevelXP, xpForNextLevel } = calculateLevelFromXP(newTotalXP);

  updatePlayerStats({
    playerXP: newTotalXP,
    playerLevel: newLevel,
  });

  return {
    leveledUp: newLevel > oldLevel,
    newLevel,
    oldLevel,
    currentLevelXP,
    xpForNextLevel,
    totalXP: newTotalXP,
  };
};

// Get current level progress
export const getLevelProgress = () => {
  const stats = getPlayerStats();
  return calculateLevelFromXP(stats.playerXP);
};

// =============== HELPER FUNCTIONS ===============

// Format large numbers (1000 -> 1K, 1000000 -> 1M)
export const formatNumber = (num) => {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
  }
  return num.toString();
};

// Check if daily reward modal should show on app launch
export const shouldShowDailyReward = () => {
  const { canClaim } = checkDailyStreak();
  return canClaim;
};
