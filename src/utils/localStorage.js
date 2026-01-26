// LocalStorage utilities for persisting game data

const STORAGE_KEY = 'blockBlastGameData';

// Default retention data structures
const getDefaultPlayerStats = () => ({
  totalScore: 0,
  totalLinesCleared: 0,
  bestCombo: 0,
  perfectClears: 0,
  playerLevel: 1,
  playerXP: 0,
  joinDate: null,
});

const getDefaultDailyRewards = () => ({
  lastClaimDate: null,      // "YYYY-MM-DD"
  currentStreak: 0,         // 1-7, resets after 7
  claimedToday: false,
});

const getDefaultAchievements = () => ({
  firstGame: { unlocked: false, progress: 0, unlockedAt: null },
  tenGames: { unlocked: false, progress: 0, unlockedAt: null },
  fiftyGames: { unlocked: false, progress: 0, unlockedAt: null },
  score1k: { unlocked: false, progress: 0, unlockedAt: null },
  score5k: { unlocked: false, progress: 0, unlockedAt: null },
  score10k: { unlocked: false, progress: 0, unlockedAt: null },
  score25k: { unlocked: false, progress: 0, unlockedAt: null },
  combo3: { unlocked: false, progress: 0, unlockedAt: null },
  combo5: { unlocked: false, progress: 0, unlockedAt: null },
  combo10: { unlocked: false, progress: 0, unlockedAt: null },
  perfectClear1: { unlocked: false, progress: 0, unlockedAt: null },
  perfectClear5: { unlocked: false, progress: 0, unlockedAt: null },
  dailyStreak3: { unlocked: false, progress: 0, unlockedAt: null },
  dailyStreak7: { unlocked: false, progress: 0, unlockedAt: null },
  dailyStreak14: { unlocked: false, progress: 0, unlockedAt: null },
});

const getDefaultDailyChallenge = () => ({
  challengeDate: null,
  completed: false,
  progress: 0,
});

const getDefaultData = () => ({
  highScores: {
    classic: 0,
    hard: 0,
  },
  gamesPlayed: 0,
  storyProgress: {
    currentLevel: 1,
    completedLevels: [],
    levelScores: {},
  },
  playerStats: getDefaultPlayerStats(),
  dailyRewards: getDefaultDailyRewards(),
  achievements: getDefaultAchievements(),
  dailyChallenge: getDefaultDailyChallenge(),
});

// Get saved data from localStorage
export const loadGameData = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) {
      const parsed = JSON.parse(data);
      // Migrate old single highScore to new format
      if (parsed.highScore !== undefined && !parsed.highScores) {
        parsed.highScores = {
          classic: parsed.highScore,
          hard: 0,
        };
      }
      // Migrate: add retention data if missing
      if (!parsed.playerStats) {
        parsed.playerStats = getDefaultPlayerStats();
        // Set join date to now for existing users
        parsed.playerStats.joinDate = new Date().toISOString();
      }
      if (!parsed.dailyRewards) {
        parsed.dailyRewards = getDefaultDailyRewards();
      }
      if (!parsed.achievements) {
        parsed.achievements = getDefaultAchievements();
      }
      if (!parsed.dailyChallenge) {
        parsed.dailyChallenge = getDefaultDailyChallenge();
      }
      return parsed;
    }
  } catch (error) {
    console.error('Error loading game data:', error);
  }
  const defaultData = getDefaultData();
  // Set join date for new users
  defaultData.playerStats.joinDate = new Date().toISOString();
  return defaultData;
};

// Save game data to localStorage
export const saveGameData = (data) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Error saving game data:', error);
  }
};

// Update high score if current score is higher (mode-specific)
export const updateHighScore = (currentScore, gameMode = 'classic') => {
  const data = loadGameData();

  // Ensure highScores object exists
  if (!data.highScores) {
    data.highScores = { classic: 0, hard: 0 };
  }

  // Use 'classic' for any non-hard mode
  const mode = gameMode === 'hard' ? 'hard' : 'classic';

  if (currentScore > (data.highScores[mode] || 0)) {
    data.highScores[mode] = currentScore;
    saveGameData(data);
    return true; // New high score!
  }
  return false;
};

// Get high score (mode-specific)
export const getHighScore = (gameMode = 'classic') => {
  const data = loadGameData();

  // Use 'classic' for any non-hard mode
  const mode = gameMode === 'hard' ? 'hard' : 'classic';

  return data.highScores?.[mode] || 0;
};

// Clear all saved data
export const clearGameData = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Error clearing game data:', error);
  }
};

// Increment games played counter
export const incrementGamesPlayed = () => {
  const data = loadGameData();
  data.gamesPlayed = (data.gamesPlayed || 0) + 1;
  saveGameData(data);
  return data.gamesPlayed;
};

// Get games played count
export const getGamesPlayed = () => {
  const data = loadGameData();
  return data.gamesPlayed || 0;
};

// Check if this game should have preset blocks (every 3-4 games)
export const shouldAddPresetBlocks = () => {
  const gamesPlayed = getGamesPlayed();
  // Add preset blocks every 3 or 4 games (randomly)
  const interval = Math.random() > 0.5 ? 3 : 4;
  return gamesPlayed % interval === 0 && gamesPlayed > 0;
};

// Story Mode Progress Management

// Get story mode progress
export const getStoryProgress = () => {
  const data = loadGameData();
  return data.storyProgress || {
    currentLevel: 1,
    completedLevels: [],
    levelScores: {},
  };
};

// Complete a story level
export const completeStoryLevel = (levelNumber, score) => {
  const data = loadGameData();
  if (!data.storyProgress) {
    data.storyProgress = {
      currentLevel: 1,
      completedLevels: [],
      levelScores: {},
    };
  }

  // Mark level as completed
  if (!data.storyProgress.completedLevels.includes(levelNumber)) {
    data.storyProgress.completedLevels.push(levelNumber);
  }

  // Update best score for this level
  const currentBest = data.storyProgress.levelScores[levelNumber] || 0;
  if (score > currentBest) {
    data.storyProgress.levelScores[levelNumber] = score;
  }

  // Unlock next level
  if (levelNumber >= data.storyProgress.currentLevel) {
    data.storyProgress.currentLevel = levelNumber + 1;
  }

  saveGameData(data);
  return data.storyProgress;
};

// Get best score for a level
export const getLevelBestScore = (levelNumber) => {
  const progress = getStoryProgress();
  return progress.levelScores[levelNumber] || 0;
};

// Check if a level is unlocked
export const isLevelUnlocked = (levelNumber) => {
  const progress = getStoryProgress();
  return levelNumber <= progress.currentLevel;
};

// Reset story progress
export const resetStoryProgress = () => {
  const data = loadGameData();
  data.storyProgress = {
    currentLevel: 1,
    completedLevels: [],
    levelScores: {},
  };
  saveGameData(data);
};

// =============== RETENTION SYSTEM ===============

// Player Stats
export const getPlayerStats = () => {
  const data = loadGameData();
  return data.playerStats || getDefaultPlayerStats();
};

export const updatePlayerStats = (updates) => {
  const data = loadGameData();
  data.playerStats = { ...data.playerStats, ...updates };
  saveGameData(data);
  return data.playerStats;
};

export const addToPlayerStats = (field, amount) => {
  const data = loadGameData();
  if (data.playerStats[field] !== undefined) {
    data.playerStats[field] += amount;
    saveGameData(data);
  }
  return data.playerStats;
};

// Daily Rewards
export const getDailyRewards = () => {
  const data = loadGameData();
  return data.dailyRewards || getDefaultDailyRewards();
};

export const updateDailyRewards = (updates) => {
  const data = loadGameData();
  data.dailyRewards = { ...data.dailyRewards, ...updates };
  saveGameData(data);
  return data.dailyRewards;
};

export const claimDailyReward = (dateString, newStreak) => {
  const data = loadGameData();
  data.dailyRewards.lastClaimDate = dateString;
  data.dailyRewards.currentStreak = newStreak;
  data.dailyRewards.claimedToday = true;
  saveGameData(data);
  return data.dailyRewards;
};

// Achievements
export const getAchievements = () => {
  const data = loadGameData();
  return data.achievements || getDefaultAchievements();
};

export const unlockAchievement = (achievementId) => {
  const data = loadGameData();
  if (data.achievements[achievementId] && !data.achievements[achievementId].unlocked) {
    data.achievements[achievementId].unlocked = true;
    data.achievements[achievementId].unlockedAt = new Date().toISOString();
    saveGameData(data);
    return true; // Newly unlocked
  }
  return false; // Already unlocked or doesn't exist
};

export const updateAchievementProgress = (achievementId, progress) => {
  const data = loadGameData();
  if (data.achievements[achievementId]) {
    data.achievements[achievementId].progress = progress;
    saveGameData(data);
  }
  return data.achievements[achievementId];
};

// Daily Challenge
export const getDailyChallenge = () => {
  const data = loadGameData();
  return data.dailyChallenge || getDefaultDailyChallenge();
};

export const updateDailyChallenge = (updates) => {
  const data = loadGameData();
  data.dailyChallenge = { ...data.dailyChallenge, ...updates };
  saveGameData(data);
  return data.dailyChallenge;
};

export const completeDailyChallenge = () => {
  const data = loadGameData();
  data.dailyChallenge.completed = true;
  saveGameData(data);
  return data.dailyChallenge;
};
