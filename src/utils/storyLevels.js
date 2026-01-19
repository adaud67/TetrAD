// Story mode level configurations
// Each level has preset blocks and a target score to complete

export const STORY_LEVELS = [
  // Level 1 - Tutorial (Easy)
  {
    level: 1,
    name: "First Steps",
    targetScore: 2000,
    presetBlocks: [
      { row: 3, col: 3, color: '#808080' },
      { row: 3, col: 4, color: '#808080' },
      { row: 4, col: 3, color: '#808080' },
      { row: 4, col: 4, color: '#808080' },
    ],
    description: "Clear 2,000 points around the center block",
  },

  // Level 2 - Cross Pattern
  {
    level: 2,
    name: "The Cross",
    targetScore: 4000,
    presetBlocks: [
      { row: 0, col: 3, color: '#707070' },
      { row: 1, col: 3, color: '#707070' },
      { row: 2, col: 3, color: '#707070' },
      { row: 3, col: 0, color: '#707070' },
      { row: 3, col: 1, color: '#707070' },
      { row: 3, col: 2, color: '#707070' },
      { row: 3, col: 3, color: '#707070' },
      { row: 3, col: 4, color: '#707070' },
      { row: 3, col: 5, color: '#707070' },
      { row: 3, col: 6, color: '#707070' },
      { row: 3, col: 7, color: '#707070' },
      { row: 4, col: 3, color: '#707070' },
      { row: 5, col: 3, color: '#707070' },
      { row: 6, col: 3, color: '#707070' },
      { row: 7, col: 3, color: '#707070' },
    ],
    description: "Navigate around the cross pattern",
  },

  // Level 3 - Corners
  {
    level: 3,
    name: "Four Corners",
    targetScore: 6000,
    presetBlocks: [
      { row: 0, col: 0, color: '#606060' },
      { row: 0, col: 1, color: '#606060' },
      { row: 1, col: 0, color: '#606060' },
      { row: 1, col: 1, color: '#606060' },

      { row: 0, col: 6, color: '#606060' },
      { row: 0, col: 7, color: '#606060' },
      { row: 1, col: 6, color: '#606060' },
      { row: 1, col: 7, color: '#606060' },

      { row: 6, col: 0, color: '#606060' },
      { row: 6, col: 1, color: '#606060' },
      { row: 7, col: 0, color: '#606060' },
      { row: 7, col: 1, color: '#606060' },

      { row: 6, col: 6, color: '#606060' },
      { row: 6, col: 7, color: '#606060' },
      { row: 7, col: 6, color: '#606060' },
      { row: 7, col: 7, color: '#606060' },
    ],
    description: "Work around the corner blocks",
  },

  // Level 4 - Checkerboard
  {
    level: 4,
    name: "Checkerboard",
    targetScore: 8000,
    presetBlocks: [
      { row: 1, col: 1, color: '#505050' },
      { row: 1, col: 3, color: '#505050' },
      { row: 1, col: 5, color: '#505050' },
      { row: 1, col: 7, color: '#505050' },
      { row: 3, col: 0, color: '#505050' },
      { row: 3, col: 2, color: '#505050' },
      { row: 3, col: 4, color: '#505050' },
      { row: 3, col: 6, color: '#505050' },
      { row: 5, col: 1, color: '#505050' },
      { row: 5, col: 3, color: '#505050' },
      { row: 5, col: 5, color: '#505050' },
      { row: 5, col: 7, color: '#505050' },
      { row: 7, col: 0, color: '#505050' },
      { row: 7, col: 2, color: '#505050' },
      { row: 7, col: 4, color: '#505050' },
      { row: 7, col: 6, color: '#505050' },
    ],
    description: "Navigate the scattered pattern",
  },

  // Level 5 - Border
  {
    level: 5,
    name: "The Border",
    targetScore: 10000,
    presetBlocks: [
      // Top border
      { row: 0, col: 0, color: '#404040' },
      { row: 0, col: 1, color: '#404040' },
      { row: 0, col: 2, color: '#404040' },
      { row: 0, col: 3, color: '#404040' },
      { row: 0, col: 4, color: '#404040' },
      { row: 0, col: 5, color: '#404040' },
      { row: 0, col: 6, color: '#404040' },
      { row: 0, col: 7, color: '#404040' },
      // Left border
      { row: 1, col: 0, color: '#404040' },
      { row: 2, col: 0, color: '#404040' },
      { row: 3, col: 0, color: '#404040' },
      { row: 4, col: 0, color: '#404040' },
      { row: 5, col: 0, color: '#404040' },
      { row: 6, col: 0, color: '#404040' },
      // Right border
      { row: 1, col: 7, color: '#404040' },
      { row: 2, col: 7, color: '#404040' },
      { row: 3, col: 7, color: '#404040' },
      { row: 4, col: 7, color: '#404040' },
      { row: 5, col: 7, color: '#404040' },
      { row: 6, col: 7, color: '#404040' },
      // Bottom border
      { row: 7, col: 0, color: '#404040' },
      { row: 7, col: 1, color: '#404040' },
      { row: 7, col: 2, color: '#404040' },
      { row: 7, col: 3, color: '#404040' },
      { row: 7, col: 4, color: '#404040' },
      { row: 7, col: 5, color: '#404040' },
      { row: 7, col: 6, color: '#404040' },
      { row: 7, col: 7, color: '#404040' },
    ],
    description: "Work within the tight center space",
  },

  // Level 6 - Diagonal
  {
    level: 6,
    name: "Diagonal Path",
    targetScore: 12000,
    presetBlocks: [
      { row: 0, col: 0, color: '#303030' },
      { row: 1, col: 1, color: '#303030' },
      { row: 2, col: 2, color: '#303030' },
      { row: 3, col: 3, color: '#303030' },
      { row: 4, col: 4, color: '#303030' },
      { row: 5, col: 5, color: '#303030' },
      { row: 6, col: 6, color: '#303030' },
      { row: 7, col: 7, color: '#303030' },
      { row: 0, col: 7, color: '#303030' },
      { row: 1, col: 6, color: '#303030' },
      { row: 2, col: 5, color: '#303030' },
      { row: 3, col: 4, color: '#303030' },
      { row: 4, col: 3, color: '#303030' },
      { row: 5, col: 2, color: '#303030' },
      { row: 6, col: 1, color: '#303030' },
      { row: 7, col: 0, color: '#303030' },
    ],
    description: "Cross the diagonal barriers",
  },

  // Level 7 - Maze
  {
    level: 7,
    name: "The Maze",
    targetScore: 15000,
    presetBlocks: [
      { row: 1, col: 2, color: '#202020' },
      { row: 1, col: 3, color: '#202020' },
      { row: 1, col: 4, color: '#202020' },
      { row: 1, col: 5, color: '#202020' },
      { row: 2, col: 1, color: '#202020' },
      { row: 3, col: 1, color: '#202020' },
      { row: 3, col: 6, color: '#202020' },
      { row: 4, col: 1, color: '#202020' },
      { row: 4, col: 3, color: '#202020' },
      { row: 4, col: 4, color: '#202020' },
      { row: 4, col: 5, color: '#202020' },
      { row: 4, col: 6, color: '#202020' },
      { row: 5, col: 3, color: '#202020' },
      { row: 6, col: 2, color: '#202020' },
      { row: 6, col: 3, color: '#202020' },
      { row: 6, col: 4, color: '#202020' },
      { row: 6, col: 5, color: '#202020' },
      { row: 6, col: 6, color: '#202020' },
    ],
    description: "Navigate the complex maze",
  },

  // Level 8 - Islands
  {
    level: 8,
    name: "Islands",
    targetScore: 18000,
    presetBlocks: [
      // Island 1
      { row: 1, col: 1, color: '#101010' },
      { row: 1, col: 2, color: '#101010' },
      { row: 2, col: 1, color: '#101010' },
      { row: 2, col: 2, color: '#101010' },
      // Island 2
      { row: 1, col: 5, color: '#101010' },
      { row: 1, col: 6, color: '#101010' },
      { row: 2, col: 5, color: '#101010' },
      { row: 2, col: 6, color: '#101010' },
      // Island 3
      { row: 5, col: 1, color: '#101010' },
      { row: 5, col: 2, color: '#101010' },
      { row: 6, col: 1, color: '#101010' },
      { row: 6, col: 2, color: '#101010' },
      // Island 4
      { row: 5, col: 5, color: '#101010' },
      { row: 5, col: 6, color: '#101010' },
      { row: 6, col: 5, color: '#101010' },
      { row: 6, col: 6, color: '#101010' },
      // Center
      { row: 3, col: 3, color: '#101010' },
      { row: 3, col: 4, color: '#101010' },
      { row: 4, col: 3, color: '#101010' },
      { row: 4, col: 4, color: '#101010' },
    ],
    description: "Work around multiple island clusters",
  },

  // Level 9 - Spiral
  {
    level: 9,
    name: "The Spiral",
    targetScore: 22000,
    presetBlocks: [
      { row: 0, col: 1, color: '#050505' },
      { row: 0, col: 2, color: '#050505' },
      { row: 0, col: 3, color: '#050505' },
      { row: 0, col: 4, color: '#050505' },
      { row: 0, col: 5, color: '#050505' },
      { row: 0, col: 6, color: '#050505' },
      { row: 1, col: 6, color: '#050505' },
      { row: 2, col: 6, color: '#050505' },
      { row: 2, col: 5, color: '#050505' },
      { row: 2, col: 4, color: '#050505' },
      { row: 2, col: 3, color: '#050505' },
      { row: 2, col: 2, color: '#050505' },
      { row: 3, col: 2, color: '#050505' },
      { row: 4, col: 2, color: '#050505' },
      { row: 4, col: 3, color: '#050505' },
      { row: 4, col: 4, color: '#050505' },
      { row: 5, col: 4, color: '#050505' },
      { row: 6, col: 4, color: '#050505' },
      { row: 6, col: 5, color: '#050505' },
      { row: 6, col: 6, color: '#050505' },
      { row: 7, col: 6, color: '#050505' },
    ],
    description: "Navigate the spiral pattern",
  },

  // Level 10 - Final Challenge
  {
    level: 10,
    name: "Final Challenge",
    targetScore: 30000,
    presetBlocks: [
      // Complex pattern - mix of everything
      { row: 0, col: 0, color: '#000000' },
      { row: 0, col: 2, color: '#000000' },
      { row: 0, col: 4, color: '#000000' },
      { row: 0, col: 6, color: '#000000' },
      { row: 1, col: 1, color: '#000000' },
      { row: 1, col: 3, color: '#000000' },
      { row: 1, col: 5, color: '#000000' },
      { row: 1, col: 7, color: '#000000' },
      { row: 2, col: 2, color: '#000000' },
      { row: 2, col: 4, color: '#000000' },
      { row: 2, col: 6, color: '#000000' },
      { row: 3, col: 0, color: '#000000' },
      { row: 3, col: 3, color: '#000000' },
      { row: 3, col: 5, color: '#000000' },
      { row: 3, col: 7, color: '#000000' },
      { row: 4, col: 1, color: '#000000' },
      { row: 4, col: 2, color: '#000000' },
      { row: 4, col: 4, color: '#000000' },
      { row: 4, col: 6, color: '#000000' },
      { row: 5, col: 0, color: '#000000' },
      { row: 5, col: 3, color: '#000000' },
      { row: 5, col: 5, color: '#000000' },
      { row: 5, col: 7, color: '#000000' },
      { row: 6, col: 2, color: '#000000' },
      { row: 6, col: 4, color: '#000000' },
      { row: 6, col: 6, color: '#000000' },
      { row: 7, col: 1, color: '#000000' },
      { row: 7, col: 3, color: '#000000' },
      { row: 7, col: 5, color: '#000000' },
    ],
    description: "The ultimate test of skill!",
  },
];

// Get level configuration by level number
export const getLevel = (levelNumber) => {
  return STORY_LEVELS.find(level => level.level === levelNumber) || STORY_LEVELS[0];
};

// Create a grid with preset blocks for a level
export const createLevelGrid = (levelNumber) => {
  const level = getLevel(levelNumber);
  const grid = Array(8)
    .fill(null)
    .map(() => Array(8).fill(null));

  // Place preset blocks
  level.presetBlocks.forEach(({ row, col, color }) => {
    grid[row][col] = {
      color,
      pieceId: 'preset',
      timestamp: Date.now(),
      isPreset: true, // Mark as preset so they can't be cleared
    };
  });

  return grid;
};

// Check if level is complete
export const isLevelComplete = (score, levelNumber) => {
  const level = getLevel(levelNumber);
  return score >= level.targetScore;
};

// Get total number of levels
export const getTotalLevels = () => STORY_LEVELS.length;
