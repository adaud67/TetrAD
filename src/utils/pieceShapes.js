// Piece shape definitions for Block Blast game
// Each shape is a 2D array where 1 = filled cell, 0 = empty cell

// Neon Candy Color Palette - Bright, Glowing Colors
export const NEON_COLORS = {
  CYAN: '#00FFFF',      // Bright Neon Cyan (1x1 pieces)
  YELLOW: '#FFFF00',    // Bright Neon Yellow (2x2 squares)
  MAGENTA: '#FF00FF',   // Bright Magenta/Pink (long bars)
  LIME: '#00FF00',      // Bright Lime Green (L-shapes)
  ORANGE: '#FF6600',    // Bright Orange (T-shapes)
  PINK: '#FF1493',      // Hot Pink (Z-shapes)
  BLUE: '#00BFFF',      // Bright Blue (Plus shapes)
  VIOLET: '#9D00FF',    // Bright Violet (other)
};

// Legacy color array for compatibility
export const PIECE_COLORS = [
  NEON_COLORS.CYAN,
  NEON_COLORS.YELLOW,
  NEON_COLORS.MAGENTA,
  NEON_COLORS.LIME,
  NEON_COLORS.ORANGE,
  NEON_COLORS.PINK,
  NEON_COLORS.BLUE,
  NEON_COLORS.VIOLET,
];

// Get color based on piece shape/size (Neon Candy rules)
export const getColorForPiece = (pieceName) => {
  // 1x1 pieces: Bright Neon Cyan
  if (pieceName === 'SINGLE') {
    return NEON_COLORS.CYAN;
  }

  // 2x2 squares: Bright Neon Yellow
  if (pieceName === 'SQUARE_2') {
    return NEON_COLORS.YELLOW;
  }

  // 3x3 squares: Bright Orange
  if (pieceName === 'SQUARE_3') {
    return NEON_COLORS.ORANGE;
  }

  // Long bars (1x3, 1x4, 1x5): Bright Magenta/Pink
  if (pieceName.includes('DOT_3') || pieceName.includes('DOT_4') || pieceName.includes('DOT_5')) {
    return NEON_COLORS.MAGENTA;
  }

  // L-shapes: Bright Lime Green
  if (pieceName.includes('L_')) {
    return NEON_COLORS.LIME;
  }

  // T-shapes: Bright Orange
  if (pieceName.includes('T_')) {
    return NEON_COLORS.ORANGE;
  }

  // Z-shapes: Hot Pink
  if (pieceName.includes('Z_')) {
    return NEON_COLORS.PINK;
  }

  // Plus: Bright Blue
  if (pieceName === 'PLUS') {
    return NEON_COLORS.BLUE;
  }

  // Rectangles: Violet
  if (pieceName.includes('RECT_')) {
    return NEON_COLORS.VIOLET;
  }

  // 2-cell pieces: Cyan
  if (pieceName.includes('DOT_2')) {
    return NEON_COLORS.CYAN;
  }

  // Default fallback
  return NEON_COLORS.VIOLET;
};

// Small pieces (common at lower levels)
export const SMALL_PIECES = [
  {
    name: 'SINGLE',
    shape: [[1]],
  },
  {
    name: 'DOT_2_H',
    shape: [[1, 1]],
  },
  {
    name: 'DOT_2_V',
    shape: [[1], [1]],
  },
  {
    name: 'DOT_3_H',
    shape: [[1, 1, 1]],
  },
  {
    name: 'DOT_3_V',
    shape: [[1], [1], [1]],
  },
  {
    name: 'SQUARE_2',
    shape: [
      [1, 1],
      [1, 1],
    ],
  },
];

// Clean pieces - easy to stack (early game bias)
export const CLEAN_PIECES = [
  {
    name: 'SINGLE',
    shape: [[1]],
  },
  {
    name: 'DOT_2_H',
    shape: [[1, 1]],
  },
  {
    name: 'DOT_2_V',
    shape: [[1], [1]],
  },
  {
    name: 'DOT_3_H',
    shape: [[1, 1, 1]],
  },
  {
    name: 'DOT_3_V',
    shape: [[1], [1], [1]],
  },
  {
    name: 'DOT_4_H',
    shape: [[1, 1, 1, 1]],
  },
  {
    name: 'DOT_4_V',
    shape: [[1], [1], [1], [1]],
  },
  {
    name: 'SQUARE_2',
    shape: [
      [1, 1],
      [1, 1],
    ],
  },
];

// Complex pieces - harder to place (mid/late game)
export const COMPLEX_PIECES = [
  {
    name: 'L_SMALL_1',
    shape: [
      [1, 0],
      [1, 1],
    ],
  },
  {
    name: 'L_SMALL_2',
    shape: [
      [0, 1],
      [1, 1],
    ],
  },
  {
    name: 'L_SMALL_3',
    shape: [
      [1, 1],
      [1, 0],
    ],
  },
  {
    name: 'L_SMALL_4',
    shape: [
      [1, 1],
      [0, 1],
    ],
  },
  {
    name: 'L_MEDIUM_1',
    shape: [
      [1, 0, 0],
      [1, 1, 1],
    ],
  },
  {
    name: 'L_MEDIUM_2',
    shape: [
      [0, 0, 1],
      [1, 1, 1],
    ],
  },
  {
    name: 'L_MEDIUM_3',
    shape: [
      [1, 1, 1],
      [1, 0, 0],
    ],
  },
  {
    name: 'L_MEDIUM_4',
    shape: [
      [1, 1, 1],
      [0, 0, 1],
    ],
  },
  {
    name: 'T_SMALL',
    shape: [
      [1, 1, 1],
      [0, 1, 0],
    ],
  },
  {
    name: 'SQUARE_3',
    shape: [
      [1, 1, 1],
      [1, 1, 1],
      [1, 1, 1],
    ],
  },
  {
    name: 'Z_SHAPE_1',
    shape: [
      [1, 1, 0],
      [0, 1, 1],
    ],
  },
  {
    name: 'Z_SHAPE_2',
    shape: [
      [0, 1, 1],
      [1, 1, 0],
    ],
  },
  {
    name: 'PLUS',
    shape: [
      [0, 1, 0],
      [1, 1, 1],
      [0, 1, 0],
    ],
  },
  {
    name: 'T_LARGE',
    shape: [
      [1, 1, 1],
      [0, 1, 0],
      [0, 1, 0],
    ],
  },
];

// Panic pieces - small pieces for recovery (80%+ full board)
export const PANIC_PIECES = [
  {
    name: 'SINGLE',
    shape: [[1]],
  },
  {
    name: 'DOT_2_H',
    shape: [[1, 1]],
  },
  {
    name: 'DOT_2_V',
    shape: [[1], [1]],
  },
];

// Medium pieces (for backward compatibility)
export const MEDIUM_PIECES = [
  {
    name: 'DOT_4_H',
    shape: [[1, 1, 1, 1]],
  },
  {
    name: 'DOT_4_V',
    shape: [[1], [1], [1], [1]],
  },
  {
    name: 'L_SMALL_1',
    shape: [
      [1, 0],
      [1, 1],
    ],
  },
  {
    name: 'L_SMALL_2',
    shape: [
      [0, 1],
      [1, 1],
    ],
  },
  {
    name: 'L_SMALL_3',
    shape: [
      [1, 1],
      [1, 0],
    ],
  },
  {
    name: 'L_SMALL_4',
    shape: [
      [1, 1],
      [0, 1],
    ],
  },
  {
    name: 'L_MEDIUM_1',
    shape: [
      [1, 0, 0],
      [1, 1, 1],
    ],
  },
  {
    name: 'L_MEDIUM_2',
    shape: [
      [0, 0, 1],
      [1, 1, 1],
    ],
  },
  {
    name: 'L_MEDIUM_3',
    shape: [
      [1, 1, 1],
      [1, 0, 0],
    ],
  },
  {
    name: 'L_MEDIUM_4',
    shape: [
      [1, 1, 1],
      [0, 0, 1],
    ],
  },
  {
    name: 'T_SMALL',
    shape: [
      [1, 1, 1],
      [0, 1, 0],
    ],
  },
  {
    name: 'SQUARE_3',
    shape: [
      [1, 1, 1],
      [1, 1, 1],
      [1, 1, 1],
    ],
  },
];

// Large pieces (more common at higher levels)
export const LARGE_PIECES = [
  {
    name: 'DOT_5_H',
    shape: [[1, 1, 1, 1, 1]],
  },
  {
    name: 'DOT_5_V',
    shape: [[1], [1], [1], [1], [1]],
  },
  {
    name: 'L_LARGE_1',
    shape: [
      [1, 0],
      [1, 0],
      [1, 1],
    ],
  },
  {
    name: 'L_LARGE_2',
    shape: [
      [0, 1],
      [0, 1],
      [1, 1],
    ],
  },
  {
    name: 'L_LARGE_3',
    shape: [
      [1, 1],
      [1, 0],
      [1, 0],
    ],
  },
  {
    name: 'L_LARGE_4',
    shape: [
      [1, 1],
      [0, 1],
      [0, 1],
    ],
  },
  {
    name: 'Z_SHAPE_1',
    shape: [
      [1, 1, 0],
      [0, 1, 1],
    ],
  },
  {
    name: 'Z_SHAPE_2',
    shape: [
      [0, 1, 1],
      [1, 1, 0],
    ],
  },
  {
    name: 'PLUS',
    shape: [
      [0, 1, 0],
      [1, 1, 1],
      [0, 1, 0],
    ],
  },
  {
    name: 'T_LARGE',
    shape: [
      [1, 1, 1],
      [0, 1, 0],
      [0, 1, 0],
    ],
  },
];

// Heavy Start pieces - prioritized during warm-up phase
export const HEAVY_START_PIECES = [
  {
    name: 'SQUARE_3',
    shape: [
      [1, 1, 1],
      [1, 1, 1],
      [1, 1, 1],
    ],
  },
  {
    name: 'RECT_3x2',
    shape: [
      [1, 1, 1],
      [1, 1, 1],
    ],
  },
  {
    name: 'RECT_2x3',
    shape: [
      [1, 1],
      [1, 1],
      [1, 1],
    ],
  },
  {
    name: 'SQUARE_2',
    shape: [
      [1, 1],
      [1, 1],
    ],
  },
  {
    name: 'DOT_4_H',
    shape: [[1, 1, 1, 1]],
  },
  {
    name: 'DOT_4_V',
    shape: [[1], [1], [1], [1]],
  },
];

// Level configuration for piece distribution
export const LEVEL_CONFIG = {
  1: { small: 70, medium: 25, large: 5 },
  2: { small: 60, medium: 30, large: 10 },
  3: { small: 50, medium: 35, large: 15 },
  4: { small: 45, medium: 35, large: 20 },
  5: { small: 40, medium: 40, large: 20 },
  6: { small: 35, medium: 40, large: 25 },
  7: { small: 30, medium: 40, large: 30 },
  8: { small: 25, medium: 40, large: 35 },
  9: { small: 20, medium: 40, large: 40 },
  10: { small: 15, medium: 40, large: 45 },
};

// Gravity mode level configuration - Much harder distribution
export const GRAVITY_LEVEL_CONFIG = {
  1: { small: 40, medium: 35, large: 25 },
  2: { small: 35, medium: 35, large: 30 },
  3: { small: 30, medium: 35, large: 35 },
  4: { small: 25, medium: 35, large: 40 },
  5: { small: 20, medium: 35, large: 45 },
  6: { small: 15, medium: 35, large: 50 },
  7: { small: 10, medium: 35, large: 55 },
  8: { small: 10, medium: 30, large: 60 },
  9: { small: 5, medium: 30, large: 65 },
  10: { small: 5, medium: 25, large: 70 },
};

// Get piece distribution based on level and game mode
export const getPiecesByDifficulty = (level, gameMode = 'classic') => {
  const configSource = gameMode === 'gravity' ? GRAVITY_LEVEL_CONFIG : LEVEL_CONFIG;
  const config = configSource[Math.min(level, 10)] || configSource[10];
  return config;
};

// Generate a random piece based on level and game mode
let pieceIdCounter = 1;

// Bag system - tracks piece history for variety
let pieceBag = [];
let recentPieces = []; // Track last 2 pieces to prevent streaks

// Helper: Calculate grid fullness (0-1)
const calculateGridFullness = (grid) => {
  if (!grid) return 0;
  let filledCells = 0;
  const totalCells = grid.length * grid[0].length;

  for (let row = 0; row < grid.length; row++) {
    for (let col = 0; col < grid[row].length; col++) {
      if (grid[row][col] !== null) {
        filledCells++;
      }
    }
  }

  return filledCells / totalCells;
};

// Helper: Check if a 3x3 open space exists on the grid
const has3x3OpenSpace = (grid) => {
  if (!grid) return true;
  const GRID_SIZE = 8;

  for (let row = 0; row <= GRID_SIZE - 3; row++) {
    for (let col = 0; col <= GRID_SIZE - 3; col++) {
      let isOpen = true;

      // Check 3x3 area
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          if (grid[row + r][col + c] !== null) {
            isOpen = false;
            break;
          }
        }
        if (!isOpen) break;
      }

      if (isOpen) return true;
    }
  }

  return false;
};

// Helper: Check if a piece can be placed anywhere on the grid
const isPiecePlaceable = (grid, piece) => {
  if (!grid) return true; // No grid provided, assume placeable

  // Import the function inline to avoid circular dependencies
  const GRID_SIZE = 8;

  for (let row = 0; row < GRID_SIZE; row++) {
    for (let col = 0; col < GRID_SIZE; col++) {
      // Check if piece fits at this position
      let canPlace = true;
      for (let pRow = 0; pRow < piece.shape.length; pRow++) {
        for (let pCol = 0; pCol < piece.shape[pRow].length; pCol++) {
          if (piece.shape[pRow][pCol] === 1) {
            const gridRow = row + pRow;
            const gridCol = col + pCol;

            if (
              gridRow < 0 || gridRow >= GRID_SIZE ||
              gridCol < 0 || gridCol >= GRID_SIZE ||
              grid[gridRow][gridCol] !== null
            ) {
              canPlace = false;
              break;
            }
          }
        }
        if (!canPlace) break;
      }

      if (canPlace) return true;
    }
  }

  return false;
};

// Helper: Get piece size category
const getPieceCategory = (piece) => {
  if (SMALL_PIECES.find(p => p.name === piece.name)) return 'small';
  if (MEDIUM_PIECES.find(p => p.name === piece.name)) return 'medium';
  if (LARGE_PIECES.find(p => p.name === piece.name)) return 'large';
  return 'medium';
};

// Difficulty Director - adjusts RNG based on score and board state
const getDifficultyDirectorWeights = (score, gridFullness) => {
  // PANIC MODE: Board is 80%+ full - heavily bias toward small recovery pieces
  if (gridFullness >= 0.8) {
    console.log('⚠️ PANIC MODE ACTIVATED! Board 80%+ full - spawning recovery pieces');
    return {
      panic: 70,      // 70% chance of 1x1 or 1x2 blocks
      clean: 25,      // 25% chance of clean pieces
      complex: 5,     // 5% chance of complex pieces
    };
  }

  // EARLY GAME: 0-500 points - bias toward clean, stackable shapes
  if (score < 500) {
    console.log('📚 EARLY GAME: Score < 500 - spawning clean shapes');
    return {
      panic: 0,
      clean: 75,      // 75% chance of clean, easy pieces
      complex: 25,    // 25% chance of complex pieces
    };
  }

  // MID GAME: 500-2000 points - normal distribution
  if (score < 2000) {
    console.log('⚔️ MID GAME: Score 500-2000 - normal distribution');
    return {
      panic: 0,
      clean: 50,      // 50% clean
      complex: 50,    // 50% complex
    };
  }

  // LATE GAME: 2000+ points - more challenging pieces
  console.log('🔥 LATE GAME: Score 2000+ - harder pieces');
  return {
    panic: 0,
    clean: 30,      // 30% clean
    complex: 70,    // 70% complex
  };
};

// Generate piece using Difficulty Director
const generatePieceWithDirector = (score, grid) => {
  const gridFullness = calculateGridFullness(grid);
  const weights = getDifficultyDirectorWeights(score, gridFullness);

  const total = weights.panic + weights.clean + weights.complex;
  const random = Math.random() * total;

  let category;
  if (random < weights.panic) {
    category = PANIC_PIECES;
  } else if (random < weights.panic + weights.clean) {
    category = CLEAN_PIECES;
  } else {
    category = COMPLEX_PIECES;
  }

  const pieceTemplate = category[Math.floor(Math.random() * category.length)];
  const color = getColorForPiece(pieceTemplate.name);

  return {
    id: pieceIdCounter++,
    name: pieceTemplate.name,
    shape: pieceTemplate.shape,
    color: color,
  };
};

// Generate a Heavy Start piece (warm-up phase)
const generateHeavyStartPiece = (grid) => {
  // Probability distribution for Heavy Start
  // 60% chance: 3x3 square (if space available)
  // 20% chance: 3x2 or 2x3 rectangle
  // 20% chance: 2x2 square or 4-line

  const random = Math.random();

  let pieceTemplate;

  if (random < 0.6) {
    // Try to give 3x3 square
    if (has3x3OpenSpace(grid)) {
      pieceTemplate = HEAVY_START_PIECES.find(p => p.name === 'SQUARE_3');
    } else {
      // Fallback to 3x2 rectangle
      const fallbacks = HEAVY_START_PIECES.filter(p =>
        p.name === 'RECT_3x2' || p.name === 'RECT_2x3'
      );
      pieceTemplate = fallbacks[Math.floor(Math.random() * fallbacks.length)];
    }
  } else if (random < 0.8) {
    // 3x2 or 2x3 rectangle
    const rectangles = HEAVY_START_PIECES.filter(p =>
      p.name === 'RECT_3x2' || p.name === 'RECT_2x3'
    );
    pieceTemplate = rectangles[Math.floor(Math.random() * rectangles.length)];
  } else {
    // 2x2 square or 4-line
    const smaller = HEAVY_START_PIECES.filter(p =>
      p.name === 'SQUARE_2' || p.name === 'DOT_4_H' || p.name === 'DOT_4_V'
    );
    pieceTemplate = smaller[Math.floor(Math.random() * smaller.length)];
  }

  // Verify piece can be placed (safety check)
  const color = getColorForPiece(pieceTemplate.name);
  const candidatePiece = {
    id: pieceIdCounter++,
    name: pieceTemplate.name,
    shape: pieceTemplate.shape,
    color: color,
  };

  // If grid provided and piece isn't placeable, fallback to smallest piece
  if (grid && !isPiecePlaceable(grid, candidatePiece)) {
    const smallPiece = SMALL_PIECES.find(p => p.name === 'SINGLE');
    return {
      id: pieceIdCounter++,
      name: smallPiece.name,
      shape: smallPiece.shape,
      color: getColorForPiece(smallPiece.name),
    };
  }

  return candidatePiece;
};

// Refill the bag with weighted pieces
const refillBag = (level = 1, gameMode = 'classic') => {
  const weights = getPiecesByDifficulty(level, gameMode);
  const newBag = [];

  // Add pieces based on weights (normalize to ~30 pieces per bag)
  const totalWeight = weights.small + weights.medium + weights.large;
  const bagSize = 30;

  const smallCount = Math.round((weights.small / totalWeight) * bagSize);
  const mediumCount = Math.round((weights.medium / totalWeight) * bagSize);
  const largeCount = Math.round((weights.large / totalWeight) * bagSize);

  // Add small pieces
  for (let i = 0; i < smallCount; i++) {
    newBag.push({ category: 'small', pieces: SMALL_PIECES });
  }

  // Add medium pieces
  for (let i = 0; i < mediumCount; i++) {
    newBag.push({ category: 'medium', pieces: MEDIUM_PIECES });
  }

  // Add large pieces
  for (let i = 0; i < largeCount; i++) {
    newBag.push({ category: 'large', pieces: LARGE_PIECES });
  }

  // Shuffle the bag
  for (let i = newBag.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newBag[i], newBag[j]] = [newBag[j], newBag[i]];
  }

  return newBag;
};

// Smart piece generation with bag system and anti-streak protection
export const generatePiece = (level = 1, gameMode = 'classic', grid = null, piecesPlaced = 0, score = 0) => {
  const gridFullness = calculateGridFullness(grid);

  // WARM-UP PHASE: First 10 moves OR until board is 40% full
  const isWarmUpPhase = piecesPlaced < 10 && gridFullness < 0.4;

  if (isWarmUpPhase) {
    // Heavy Start: Prioritize large blocks
    return generateHeavyStartPiece(grid);
  }

  // DIFFICULTY DIRECTOR: Adjust pieces based on score and board state
  // This overrides normal bag system for dynamic difficulty
  return generatePieceWithDirector(score, grid);

  // Note: The code below is kept for reference but won't be reached
  // The Difficulty Director now handles all post-warmup piece generation

  /* LEGACY BAG SYSTEM (replaced by Difficulty Director)
  // Refill bag if empty (normal gameplay)
  if (pieceBag.length === 0) {
    pieceBag = refillBag(level, gameMode);
  }

  const isGridCrowded = gridFullness > 0.7;

  // Check if last 2 pieces were large (prevent 3 large in a row)
  const lastTwoWereLarge = recentPieces.length >= 2 &&
    recentPieces[recentPieces.length - 1] === 'large' &&
    recentPieces[recentPieces.length - 2] === 'large';

  let selectedPiece = null;
  let attempts = 0;
  const maxAttempts = 50;

  while (attempts < maxAttempts && !selectedPiece) {
    attempts++;

    // Choose from bag
    let bagItem;

    if (isGridCrowded || lastTwoWereLarge) {
      // When grid is crowded or preventing streak, prefer small pieces
      const smallItems = pieceBag.filter(item => item.category === 'small');

      if (smallItems.length > 0) {
        const randomIndex = Math.floor(Math.random() * smallItems.length);
        bagItem = smallItems[randomIndex];
        pieceBag.splice(pieceBag.indexOf(bagItem), 1);
      } else {
        // No small pieces, try medium
        const mediumItems = pieceBag.filter(item => item.category === 'medium');

        if (mediumItems.length > 0) {
          const randomIndex = Math.floor(Math.random() * mediumItems.length);
          bagItem = mediumItems[randomIndex];
          pieceBag.splice(pieceBag.indexOf(bagItem), 1);
        } else {
          // Last resort - take any piece
          const randomIndex = Math.floor(Math.random() * pieceBag.length);
          bagItem = pieceBag.splice(randomIndex, 1)[0];
        }
      }
    } else {
      // Normal selection - pick random from bag
      const randomIndex = Math.floor(Math.random() * pieceBag.length);
      bagItem = pieceBag.splice(randomIndex, 1)[0];
    }

    // Select random piece from category
    const pieceTemplate = bagItem.pieces[Math.floor(Math.random() * bagItem.pieces.length)];
    const color = getColorForPiece(pieceTemplate.name);

    const candidatePiece = {
      id: pieceIdCounter++,
      name: pieceTemplate.name,
      shape: pieceTemplate.shape,
      color: color,
    };

    // If grid is crowded, verify piece can be placed
    if (isGridCrowded && grid) {
      if (isPiecePlaceable(grid, candidatePiece)) {
        selectedPiece = candidatePiece;
        recentPieces.push(bagItem.category);
        if (recentPieces.length > 2) recentPieces.shift();
      }
      // If not placeable, try again with different piece
    } else {
      // Not crowded, accept piece
      selectedPiece = candidatePiece;
      recentPieces.push(bagItem.category);
      if (recentPieces.length > 2) recentPieces.shift();
    }
  }

  // Fallback: if we couldn't find a good piece after max attempts, return a single block
  if (!selectedPiece) {
    selectedPiece = {
      id: pieceIdCounter++,
      name: 'SINGLE',
      shape: [[1]],
      color: getColorForPiece('SINGLE'),
    };
    recentPieces.push('small');
    if (recentPieces.length > 2) recentPieces.shift();
  }

  return selectedPiece;
  */
};

// Generate a queue of pieces (3 for classic, 2 for gravity)
// Now accepts grid parameter for smart generation, piecesPlaced for warm-up phase, and score for Difficulty Director
export const generatePieceQueue = (level = 1, gameMode = 'classic', grid = null, piecesPlaced = 0, score = 0) => {
  const queueSize = gameMode === 'gravity' ? 2 : 3;
  const queue = [];

  for (let i = 0; i < queueSize; i++) {
    // Pass piecesPlaced + i to account for pieces in current queue
    queue.push(generatePiece(level, gameMode, grid, piecesPlaced + i, score));
  }

  // Verify at least one piece is placeable when grid is provided (skip during warm-up)
  if (grid && piecesPlaced >= 10) {
    const gridFullness = calculateGridFullness(grid);
    if (gridFullness > 0.5) {
      const allUnplaceable = queue.every(piece => !isPiecePlaceable(grid, piece));

      // If all pieces are unplaceable, replace one with smallest piece
      if (allUnplaceable) {
        queue[0] = {
          id: pieceIdCounter++,
          name: 'SINGLE',
          shape: [[1]],
          color: getColorForPiece('SINGLE'),
        };
      }
    }
  }

  return queue;
};

// Reset piece ID counter (useful for testing)
export const resetPieceIdCounter = () => {
  pieceIdCounter = 1;
};
