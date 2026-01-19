// LocalStorage utilities for persisting game data

const STORAGE_KEY = 'blockBlastGameData';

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
      return parsed;
    }
  } catch (error) {
    console.error('Error loading game data:', error);
  }
  return {
    highScores: {
      classic: 0,
      hard: 0,
    },
    gamesPlayed: 0,
    storyProgress: {
      currentLevel: 1,
      completedLevels: [],
      levelScores: {}, // Best score for each level
    },
  };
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
