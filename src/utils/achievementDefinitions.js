// Achievement definitions and checking logic

import { getAchievements, unlockAchievement, updateAchievementProgress, getPlayerStats } from './localStorage';
import { addXP } from './retentionUtils';

// All achievements with their metadata
export const ACHIEVEMENTS = {
  // Game count achievements
  firstGame: {
    id: 'firstGame',
    name: 'First Steps',
    description: 'Play your first game',
    icon: '🎮',
    target: 1,
    xp: 50,
    category: 'games',
  },
  tenGames: {
    id: 'tenGames',
    name: 'Getting Started',
    description: 'Play 10 games',
    icon: '🕹️',
    target: 10,
    xp: 100,
    category: 'games',
  },
  fiftyGames: {
    id: 'fiftyGames',
    name: 'Dedicated Player',
    description: 'Play 50 games',
    icon: '🏅',
    target: 50,
    xp: 300,
    category: 'games',
  },

  // Score achievements
  score1k: {
    id: 'score1k',
    name: 'Point Getter',
    description: 'Score 1,000 points in a single game',
    icon: '⭐',
    target: 1000,
    xp: 50,
    category: 'score',
  },
  score5k: {
    id: 'score5k',
    name: 'High Scorer',
    description: 'Score 5,000 points in a single game',
    icon: '🌟',
    target: 5000,
    xp: 100,
    category: 'score',
  },
  score10k: {
    id: 'score10k',
    name: 'Score Master',
    description: 'Score 10,000 points in a single game',
    icon: '💫',
    target: 10000,
    xp: 200,
    category: 'score',
  },
  score25k: {
    id: 'score25k',
    name: 'Point Champion',
    description: 'Score 25,000 points in a single game',
    icon: '👑',
    target: 25000,
    xp: 500,
    category: 'score',
  },

  // Combo achievements
  combo3: {
    id: 'combo3',
    name: 'Combo Starter',
    description: 'Achieve a 3x combo',
    icon: '🔥',
    target: 3,
    xp: 75,
    category: 'combo',
  },
  combo5: {
    id: 'combo5',
    name: 'Combo King',
    description: 'Achieve a 5x combo',
    icon: '💥',
    target: 5,
    xp: 150,
    category: 'combo',
  },
  combo10: {
    id: 'combo10',
    name: 'Combo Legend',
    description: 'Achieve a 10x combo',
    icon: '⚡',
    target: 10,
    xp: 400,
    category: 'combo',
  },

  // Perfect clear achievements
  perfectClear1: {
    id: 'perfectClear1',
    name: 'Clean Slate',
    description: 'Clear the entire board',
    icon: '✨',
    target: 1,
    xp: 100,
    category: 'perfectClear',
  },
  perfectClear5: {
    id: 'perfectClear5',
    name: 'Perfectionist',
    description: 'Clear the entire board 5 times',
    icon: '💎',
    target: 5,
    xp: 300,
    category: 'perfectClear',
  },

  // Daily streak achievements
  dailyStreak3: {
    id: 'dailyStreak3',
    name: 'Regular',
    description: 'Maintain a 3-day login streak',
    icon: '📅',
    target: 3,
    xp: 100,
    category: 'streak',
  },
  dailyStreak7: {
    id: 'dailyStreak7',
    name: 'Committed',
    description: 'Maintain a 7-day login streak',
    icon: '🗓️',
    target: 7,
    xp: 250,
    category: 'streak',
  },
  dailyStreak14: {
    id: 'dailyStreak14',
    name: 'Super Fan',
    description: 'Maintain a 14-day login streak',
    icon: '🎯',
    target: 14,
    xp: 500,
    category: 'streak',
  },
};

// Get achievement by ID with current progress
export const getAchievementWithProgress = (achievementId) => {
  const achievement = ACHIEVEMENTS[achievementId];
  if (!achievement) return null;

  const userAchievements = getAchievements();
  const userProgress = userAchievements[achievementId] || { unlocked: false, progress: 0, unlockedAt: null };

  return {
    ...achievement,
    unlocked: userProgress.unlocked,
    progress: userProgress.progress,
    unlockedAt: userProgress.unlockedAt,
    progressPercent: Math.min(100, (userProgress.progress / achievement.target) * 100),
  };
};

// Get all achievements with progress
export const getAllAchievementsWithProgress = () => {
  return Object.keys(ACHIEVEMENTS).map(id => getAchievementWithProgress(id));
};

// Get achievements by category
export const getAchievementsByCategory = (category) => {
  return getAllAchievementsWithProgress().filter(a => a.category === category);
};

// Get achievement stats
export const getAchievementStats = () => {
  const all = getAllAchievementsWithProgress();
  const unlocked = all.filter(a => a.unlocked);
  return {
    total: all.length,
    unlocked: unlocked.length,
    locked: all.length - unlocked.length,
    percentComplete: Math.round((unlocked.length / all.length) * 100),
  };
};

// Check and unlock achievement if target is met
// Returns { unlocked: boolean, achievement: object, xpEarned: number } or null if not newly unlocked
export const checkAndUnlockAchievement = (achievementId, currentProgress) => {
  const achievement = ACHIEVEMENTS[achievementId];
  if (!achievement) return null;

  const userAchievements = getAchievements();
  const userProgress = userAchievements[achievementId];

  // Already unlocked
  if (userProgress?.unlocked) return null;

  // Update progress
  updateAchievementProgress(achievementId, currentProgress);

  // Check if target met
  if (currentProgress >= achievement.target) {
    const wasUnlocked = unlockAchievement(achievementId);
    if (wasUnlocked) {
      // Award XP
      addXP(achievement.xp);
      return {
        unlocked: true,
        achievement,
        xpEarned: achievement.xp,
      };
    }
  }

  return null;
};

// Check score achievements (call after game ends with final score)
export const checkScoreAchievements = (score) => {
  const unlockedAchievements = [];

  if (score >= 1000) {
    const result = checkAndUnlockAchievement('score1k', score);
    if (result) unlockedAchievements.push(result);
  }
  if (score >= 5000) {
    const result = checkAndUnlockAchievement('score5k', score);
    if (result) unlockedAchievements.push(result);
  }
  if (score >= 10000) {
    const result = checkAndUnlockAchievement('score10k', score);
    if (result) unlockedAchievements.push(result);
  }
  if (score >= 25000) {
    const result = checkAndUnlockAchievement('score25k', score);
    if (result) unlockedAchievements.push(result);
  }

  return unlockedAchievements;
};

// Check combo achievements (call when combo happens)
export const checkComboAchievements = (combo) => {
  const unlockedAchievements = [];

  if (combo >= 3) {
    const result = checkAndUnlockAchievement('combo3', combo);
    if (result) unlockedAchievements.push(result);
  }
  if (combo >= 5) {
    const result = checkAndUnlockAchievement('combo5', combo);
    if (result) unlockedAchievements.push(result);
  }
  if (combo >= 10) {
    const result = checkAndUnlockAchievement('combo10', combo);
    if (result) unlockedAchievements.push(result);
  }

  return unlockedAchievements;
};

// Check game count achievements (call when game ends)
export const checkGameCountAchievements = (gamesPlayed) => {
  const unlockedAchievements = [];

  if (gamesPlayed >= 1) {
    const result = checkAndUnlockAchievement('firstGame', gamesPlayed);
    if (result) unlockedAchievements.push(result);
  }
  if (gamesPlayed >= 10) {
    const result = checkAndUnlockAchievement('tenGames', gamesPlayed);
    if (result) unlockedAchievements.push(result);
  }
  if (gamesPlayed >= 50) {
    const result = checkAndUnlockAchievement('fiftyGames', gamesPlayed);
    if (result) unlockedAchievements.push(result);
  }

  return unlockedAchievements;
};

// Check perfect clear achievements
export const checkPerfectClearAchievements = (totalPerfectClears) => {
  const unlockedAchievements = [];

  if (totalPerfectClears >= 1) {
    const result = checkAndUnlockAchievement('perfectClear1', totalPerfectClears);
    if (result) unlockedAchievements.push(result);
  }
  if (totalPerfectClears >= 5) {
    const result = checkAndUnlockAchievement('perfectClear5', totalPerfectClears);
    if (result) unlockedAchievements.push(result);
  }

  return unlockedAchievements;
};

// Check daily streak achievements
export const checkStreakAchievements = (currentStreak) => {
  const unlockedAchievements = [];

  if (currentStreak >= 3) {
    const result = checkAndUnlockAchievement('dailyStreak3', currentStreak);
    if (result) unlockedAchievements.push(result);
  }
  if (currentStreak >= 7) {
    const result = checkAndUnlockAchievement('dailyStreak7', currentStreak);
    if (result) unlockedAchievements.push(result);
  }
  if (currentStreak >= 14) {
    const result = checkAndUnlockAchievement('dailyStreak14', currentStreak);
    if (result) unlockedAchievements.push(result);
  }

  return unlockedAchievements;
};

// Categories for display
export const ACHIEVEMENT_CATEGORIES = [
  { id: 'games', name: 'Games Played', icon: '🎮' },
  { id: 'score', name: 'Scoring', icon: '⭐' },
  { id: 'combo', name: 'Combos', icon: '🔥' },
  { id: 'perfectClear', name: 'Perfect Clears', icon: '✨' },
  { id: 'streak', name: 'Daily Streaks', icon: '📅' },
];
