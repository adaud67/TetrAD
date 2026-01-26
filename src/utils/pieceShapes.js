// Flow State Piece Generation System v3.0 - DOPAMINE-FIRST Edition
// Gap-Dependent generation with Tension Cycle, No-Triples, Flow Smoothing, and Combo Momentum

// ============================================================================
// COLOR DEFINITIONS
// ============================================================================

export const NEON_COLORS = {
  CYAN: '#00FFFF',
  YELLOW: '#FFFF00',
  MAGENTA: '#FF00FF',
  LIME: '#00FF00',
  ORANGE: '#FF6600',
  PINK: '#FF1493',
  BLUE: '#00BFFF',
  VIOLET: '#9D00FF',
  GOLD: '#FFD700',
  WHITE: '#FFFFFF',
  CORAL: '#FF7F50',
  TEAL: '#20B2AA',
};

export const PIECE_COLORS = Object.values(NEON_COLORS);

export const getColorForPiece = (pieceName) => {
  if (pieceName === 'SINGLE') return NEON_COLORS.CYAN;
  if (pieceName === 'SQUARE_2') return NEON_COLORS.YELLOW;
  if (pieceName === 'SQUARE_3') return NEON_COLORS.ORANGE;
  if (pieceName === 'RECT_2x3' || pieceName === 'RECT_3x2') return NEON_COLORS.CORAL;
  if (pieceName === 'RECT_2x4' || pieceName === 'RECT_4x2') return NEON_COLORS.GOLD;
  if (pieceName.includes('DOT_3') || pieceName.includes('DOT_4') || pieceName.includes('DOT_5')) return NEON_COLORS.MAGENTA;
  if (pieceName.includes('L_')) return NEON_COLORS.LIME;
  if (pieceName.includes('T_')) return NEON_COLORS.ORANGE;
  if (pieceName.includes('Z_')) return NEON_COLORS.PINK;
  if (pieceName === 'PLUS') return NEON_COLORS.BLUE;
  if (pieceName.includes('RECT_')) return NEON_COLORS.VIOLET;
  if (pieceName.includes('DOT_2')) return NEON_COLORS.CYAN;
  return NEON_COLORS.VIOLET;
};

// ============================================================================
// PIECE SHAPE DEFINITIONS - DOPAMINE-FIRST (No Giant Blocks)
// ============================================================================

// SIMPLE ANCHOR Pieces - Always safe, prevent cheap losses
export const SIMPLE_ANCHOR_PIECES = {
  SINGLE: { name: 'SINGLE', shape: [[1]] },
  DOT_2_H: { name: 'DOT_2_H', shape: [[1, 1]] },
  DOT_2_V: { name: 'DOT_2_V', shape: [[1], [1]] },
};

// Key Pieces - Perfect for filling gaps and completing lines
export const KEY_PIECES = {
  SINGLE: { name: 'SINGLE', shape: [[1]] },
  DOT_2_H: { name: 'DOT_2_H', shape: [[1, 1]] },
  DOT_2_V: { name: 'DOT_2_V', shape: [[1], [1]] },
  DOT_3_H: { name: 'DOT_3_H', shape: [[1, 1, 1]] },
  DOT_3_V: { name: 'DOT_3_V', shape: [[1], [1], [1]] },
  DOT_4_H: { name: 'DOT_4_H', shape: [[1, 1, 1, 1]] },
  DOT_4_V: { name: 'DOT_4_V', shape: [[1], [1], [1], [1]] },
  DOT_5_H: { name: 'DOT_5_H', shape: [[1, 1, 1, 1, 1]] },
  DOT_5_V: { name: 'DOT_5_V', shape: [[1], [1], [1], [1], [1]] },
  SQUARE_2: { name: 'SQUARE_2', shape: [[1, 1], [1, 1]] },
  SQUARE_3: { name: 'SQUARE_3', shape: [[1, 1, 1], [1, 1, 1], [1, 1, 1]] },
  // NEW: Rectangular pieces for board clearing
  RECT_2x3: { name: 'RECT_2x3', shape: [[1, 1, 1], [1, 1, 1]] },           // 2 rows x 3 cols = 6 cells
  RECT_3x2: { name: 'RECT_3x2', shape: [[1, 1], [1, 1], [1, 1]] },         // 3 rows x 2 cols = 6 cells
  RECT_2x4: { name: 'RECT_2x4', shape: [[1, 1, 1, 1], [1, 1, 1, 1]] },     // 2 rows x 4 cols = 8 cells
  RECT_4x2: { name: 'RECT_4x2', shape: [[1, 1], [1, 1], [1, 1], [1, 1]] }, // 4 rows x 2 cols = 8 cells
};

// HIGH-UTILITY Pieces - Used in Scripted Power Start (max 3x3, no giants)
export const HIGH_UTILITY_PIECES = {
  DOT_4_H: { name: 'DOT_4_H', shape: [[1, 1, 1, 1]] },
  DOT_4_V: { name: 'DOT_4_V', shape: [[1], [1], [1], [1]] },
  DOT_5_H: { name: 'DOT_5_H', shape: [[1, 1, 1, 1, 1]] },
  DOT_5_V: { name: 'DOT_5_V', shape: [[1], [1], [1], [1], [1]] },
  SQUARE_3: { name: 'SQUARE_3', shape: [[1, 1, 1], [1, 1, 1], [1, 1, 1]] },
  SQUARE_2: { name: 'SQUARE_2', shape: [[1, 1], [1, 1]] },
  RECT_2x3: { name: 'RECT_2x3', shape: [[1, 1, 1], [1, 1, 1]] },
  RECT_3x2: { name: 'RECT_3x2', shape: [[1, 1], [1, 1], [1, 1]] },
  RECT_2x4: { name: 'RECT_2x4', shape: [[1, 1, 1, 1], [1, 1, 1, 1]] },
  RECT_4x2: { name: 'RECT_4x2', shape: [[1, 1], [1, 1], [1, 1], [1, 1]] },
  DOT_3_H: { name: 'DOT_3_H', shape: [[1, 1, 1]] },
  DOT_3_V: { name: 'DOT_3_V', shape: [[1], [1], [1]] },
  PLUS: { name: 'PLUS', shape: [[0, 1, 0], [1, 1, 1], [0, 1, 0]] },
  T_SMALL: { name: 'T_SMALL', shape: [[1, 1, 1], [0, 1, 0]] },
};

// BOARD-CLEARING Pieces - Large pieces that enable Perfect Clears
export const BOARD_CLEAR_PIECES = {
  SQUARE_3: { name: 'SQUARE_3', shape: [[1, 1, 1], [1, 1, 1], [1, 1, 1]] },
  RECT_2x3: { name: 'RECT_2x3', shape: [[1, 1, 1], [1, 1, 1]] },
  RECT_3x2: { name: 'RECT_3x2', shape: [[1, 1], [1, 1], [1, 1]] },
  RECT_2x4: { name: 'RECT_2x4', shape: [[1, 1, 1, 1], [1, 1, 1, 1]] },
  RECT_4x2: { name: 'RECT_4x2', shape: [[1, 1], [1, 1], [1, 1], [1, 1]] },
  DOT_5_H: { name: 'DOT_5_H', shape: [[1, 1, 1, 1, 1]] },
  DOT_5_V: { name: 'DOT_5_V', shape: [[1], [1], [1], [1], [1]] },
  SQUARE_2: { name: 'SQUARE_2', shape: [[1, 1], [1, 1]] },
};

// DIAGONAL/STAIRCASE PIECES REMOVED - User requested removal

// COMPLEX Pieces - Z-blocks, diagonals, L-shapes (Flow Smoothing limits these)
export const COMPLEX_PIECES = {
  L_SMALL_1: { name: 'L_SMALL_1', shape: [[1, 0], [1, 1]] },
  L_SMALL_2: { name: 'L_SMALL_2', shape: [[0, 1], [1, 1]] },
  L_SMALL_3: { name: 'L_SMALL_3', shape: [[1, 1], [1, 0]] },
  L_SMALL_4: { name: 'L_SMALL_4', shape: [[1, 1], [0, 1]] },
  L_MEDIUM_1: { name: 'L_MEDIUM_1', shape: [[1, 0, 0], [1, 1, 1]] },
  L_MEDIUM_2: { name: 'L_MEDIUM_2', shape: [[0, 0, 1], [1, 1, 1]] },
  L_MEDIUM_3: { name: 'L_MEDIUM_3', shape: [[1, 1, 1], [1, 0, 0]] },
  L_MEDIUM_4: { name: 'L_MEDIUM_4', shape: [[1, 1, 1], [0, 0, 1]] },
  L_LARGE_1: { name: 'L_LARGE_1', shape: [[1, 0], [1, 0], [1, 1]] },
  L_LARGE_2: { name: 'L_LARGE_2', shape: [[0, 1], [0, 1], [1, 1]] },
  L_LARGE_3: { name: 'L_LARGE_3', shape: [[1, 1], [1, 0], [1, 0]] },
  L_LARGE_4: { name: 'L_LARGE_4', shape: [[1, 1], [0, 1], [0, 1]] },
  T_SMALL: { name: 'T_SMALL', shape: [[1, 1, 1], [0, 1, 0]] },
  T_LARGE: { name: 'T_LARGE', shape: [[1, 1, 1], [0, 1, 0], [0, 1, 0]] },
  Z_SHAPE_1: { name: 'Z_SHAPE_1', shape: [[1, 1, 0], [0, 1, 1]] },
  Z_SHAPE_2: { name: 'Z_SHAPE_2', shape: [[0, 1, 1], [1, 1, 0]] },
  PLUS: { name: 'PLUS', shape: [[0, 1, 0], [1, 1, 1], [0, 1, 0]] },
};

// Savior Pieces - Small pieces that save the player at critical moments
export const SAVIOR_PIECES = {
  SINGLE: { name: 'SINGLE', shape: [[1]] },
  DOT_2_H: { name: 'DOT_2_H', shape: [[1, 1]] },
  DOT_2_V: { name: 'DOT_2_V', shape: [[1], [1]] },
  DOT_3_H: { name: 'DOT_3_H', shape: [[1, 1, 1]] },
  DOT_3_V: { name: 'DOT_3_V', shape: [[1], [1], [1]] },
};

// All usable pieces (NO GIANTS - nothing larger than 3x3 or 5x1, NO STAIRS)
export const ALL_PIECES = {
  ...KEY_PIECES,
  ...COMPLEX_PIECES,
};

// Legacy exports for compatibility
export const SMALL_PIECES = Object.values(SIMPLE_ANCHOR_PIECES);
export const MEDIUM_PIECES = [
  KEY_PIECES.DOT_3_H, KEY_PIECES.DOT_3_V, KEY_PIECES.DOT_4_H, KEY_PIECES.DOT_4_V,
  KEY_PIECES.SQUARE_2,
];
export const LARGE_PIECES = [
  KEY_PIECES.DOT_5_H, KEY_PIECES.DOT_5_V, KEY_PIECES.SQUARE_3,
  COMPLEX_PIECES.PLUS, COMPLEX_PIECES.T_LARGE,
];
export const OBSTRUCTION_PIECES = COMPLEX_PIECES;
export const CLEAN_PIECES = Object.values(KEY_PIECES);
export const PANIC_PIECES = Object.values(SAVIOR_PIECES);
export const HEAVY_START_PIECES = Object.values(HIGH_UTILITY_PIECES);
export const POWER_START_PIECES = HIGH_UTILITY_PIECES;
export const DIAGONAL_PIECES = {}; // Empty - stairs removed

// ============================================================================
// FLOW STATE ENGINE - Core Algorithm
// ============================================================================

const GRID_SIZE = 8;
let pieceIdCounter = 1;

// Tension Cycle State
let tensionState = {
  currentTension: 0,
  tensionDirection: 1,
  lastScoreMilestone: 0,
  consecutiveClears: 0,
  turnsWithoutClear: 0,
  saviorCooldown: 0,
  comboSetupActive: false,
};

// No-Triples Tracking
let currentQueuePieces = [];

// Combo Momentum State - tracks recent clears for perfect fit rewards
let comboMomentumState = {
  lastClearCount: 0,
  consecutiveClears: 0,
  rewardPerfectFit: false,
};

// ============================================================================
// HOT STREAK SYSTEM - Reward players who are doing well
// ============================================================================
let hotStreakState = {
  streak: 0,              // Consecutive hands with line clears
  totalLinesThisStreak: 0, // Total lines cleared during streak
  isHot: false,           // Currently on a hot streak (3+ consecutive)
  isFire: false,          // On fire (5+ consecutive)
  lastRewardHand: 0,      // Hand number of last reward
};

/**
 * Update hot streak after a placement
 */
export const updateHotStreak = (linesCleared, handsPlayed) => {
  if (linesCleared > 0) {
    hotStreakState.streak++;
    hotStreakState.totalLinesThisStreak += linesCleared;

    // Check streak milestones
    if (hotStreakState.streak >= 5) {
      hotStreakState.isFire = true;
      hotStreakState.isHot = true;
      console.log(`🔥🔥🔥 ON FIRE! ${hotStreakState.streak} streak, ${hotStreakState.totalLinesThisStreak} lines!`);
    } else if (hotStreakState.streak >= 3) {
      hotStreakState.isHot = true;
      console.log(`🔥 HOT STREAK! ${hotStreakState.streak} consecutive clears!`);
    }
  } else {
    // Reset streak on no clear
    if (hotStreakState.streak >= 3) {
      console.log(`❄️ Streak ended at ${hotStreakState.streak}`);
    }
    hotStreakState.streak = 0;
    hotStreakState.totalLinesThisStreak = 0;
    hotStreakState.isHot = false;
    hotStreakState.isFire = false;
  }
};

// ============================================================================
// PIECE VARIETY TRACKING - Prevent repetitive pieces
// ============================================================================
let recentPieces = [];  // Last 9 pieces (3 hands)
const MAX_RECENT_PIECES = 9;

/**
 * Track a piece for variety checking
 */
const trackRecentPiece = (pieceName) => {
  recentPieces.push(pieceName);
  if (recentPieces.length > MAX_RECENT_PIECES) {
    recentPieces.shift();
  }
};

/**
 * Check if a piece has been used too recently
 */
const isPieceTooRecent = (pieceName) => {
  const recentCount = recentPieces.filter(p => p === pieceName).length;
  // Allow max 2 of same piece in last 9
  return recentCount >= 2;
};

/**
 * Get variety score for a piece (lower = used more recently)
 */
const getPieceVarietyScore = (pieceName) => {
  const count = recentPieces.filter(p => p === pieceName).length;
  return Math.max(0, 3 - count); // 3 = fresh, 0 = overused
};

// ============================================================================
// PERFECT CLEAR SYSTEM - Enable complete board clears
// ============================================================================

// Piece cell counts for perfect clear calculation
const PIECE_CELL_COUNTS = {
  SINGLE: 1,
  DOT_2_H: 2, DOT_2_V: 2,
  DOT_3_H: 3, DOT_3_V: 3,
  DOT_4_H: 4, DOT_4_V: 4,
  DOT_5_H: 5, DOT_5_V: 5,
  SQUARE_2: 4,
  SQUARE_3: 9,
  RECT_2x3: 6, RECT_3x2: 6,
  RECT_2x4: 8, RECT_4x2: 8,
  L_SMALL_1: 3, L_SMALL_2: 3, L_SMALL_3: 3, L_SMALL_4: 3,
  L_MEDIUM_1: 4, L_MEDIUM_2: 4, L_MEDIUM_3: 4, L_MEDIUM_4: 4,
  PLUS: 5,
  T_SMALL: 4, T_LARGE: 5,
};

/**
 * Count remaining empty cells on the board
 */
const countEmptyCells = (grid) => {
  if (!grid) return 64;
  let empty = 0;
  for (let r = 0; r < GRID_SIZE; r++) {
    for (let c = 0; c < GRID_SIZE; c++) {
      if (grid[r][c] === null) empty++;
    }
  }
  return empty;
};

/**
 * Find pieces that can exactly fill the remaining cells (Perfect Clear)
 */
const findPerfectClearPieces = (grid, emptyCells) => {
  const solutions = [];

  // Single piece perfect clears
  const allPieces = [...Object.values(KEY_PIECES), ...Object.values(COMPLEX_PIECES)];
  for (const piece of allPieces) {
    const cellCount = PIECE_CELL_COUNTS[piece.name] || 0;
    if (cellCount === emptyCells && isPiecePlaceable(grid, piece)) {
      solutions.push({ pieces: [piece], total: cellCount, type: 'single' });
    }
  }

  // Two piece combinations for small remaining spaces
  if (emptyCells <= 18 && emptyCells >= 2) {
    for (const p1 of allPieces) {
      const c1 = PIECE_CELL_COUNTS[p1.name] || 0;
      if (c1 >= emptyCells) continue;

      for (const p2 of allPieces) {
        const c2 = PIECE_CELL_COUNTS[p2.name] || 0;
        if (c1 + c2 === emptyCells) {
          if (isPiecePlaceable(grid, p1)) {
            solutions.push({ pieces: [p1, p2], total: emptyCells, type: 'double' });
          }
        }
      }
    }
  }

  // Three piece combinations (for a hand)
  if (emptyCells <= 27 && emptyCells >= 3) {
    // Common perfect clear totals: 9+9+6=24, 9+8+6=23, 8+8+6=22, 9+9+4=22, etc.
    const goodCombos = [
      [KEY_PIECES.SQUARE_3, KEY_PIECES.SQUARE_3, KEY_PIECES.RECT_2x3],      // 24
      [KEY_PIECES.SQUARE_3, KEY_PIECES.RECT_2x4, KEY_PIECES.RECT_3x2],      // 23
      [KEY_PIECES.RECT_2x4, KEY_PIECES.RECT_4x2, KEY_PIECES.RECT_2x3],      // 22
      [KEY_PIECES.SQUARE_3, KEY_PIECES.SQUARE_3, KEY_PIECES.SQUARE_2],      // 22
      [KEY_PIECES.SQUARE_3, KEY_PIECES.RECT_2x3, KEY_PIECES.RECT_3x2],      // 21
      [KEY_PIECES.RECT_2x4, KEY_PIECES.RECT_4x2, KEY_PIECES.SQUARE_2],      // 20
      [KEY_PIECES.SQUARE_3, KEY_PIECES.DOT_5_H, KEY_PIECES.DOT_5_V],        // 19
      [KEY_PIECES.RECT_2x4, KEY_PIECES.RECT_2x3, KEY_PIECES.SQUARE_2],      // 18
      [KEY_PIECES.SQUARE_3, KEY_PIECES.SQUARE_3, KEY_PIECES.SINGLE],        // 19
      [KEY_PIECES.SQUARE_3, KEY_PIECES.RECT_2x3, KEY_PIECES.SQUARE_2],      // 19
    ];

    for (const combo of goodCombos) {
      const total = combo.reduce((sum, p) => sum + (PIECE_CELL_COUNTS[p.name] || 0), 0);
      if (total === emptyCells) {
        const allPlaceable = combo.every(p => isPiecePlaceable(grid, p));
        if (allPlaceable) {
          solutions.push({ pieces: combo, total, type: 'hand' });
        }
      }
    }
  }

  return solutions;
};

/**
 * Check if we're close to a perfect clear opportunity
 */
const detectPerfectClearOpportunity = (grid) => {
  const emptyCells = countEmptyCells(grid);

  // Perfect clear is achievable with 1-3 pieces (1-27 cells)
  if (emptyCells > 0 && emptyCells <= 27) {
    const solutions = findPerfectClearPieces(grid, emptyCells);
    if (solutions.length > 0) {
      return {
        possible: true,
        emptyCells,
        solutions,
        bestSolution: solutions[0],
      };
    }
  }

  return { possible: false, emptyCells, solutions: [] };
};

// ============================================================================
// PERFECT CLEAR FINISHER SYSTEM - Give exact pieces to clear the board
// ============================================================================

/**
 * Find pieces that sum to exactly the target cell count
 */
const findExactSumPieces = (targetCells, maxPieces = 3) => {
  const allPieces = [
    ...Object.values(KEY_PIECES),
    ...Object.values(BOARD_CLEAR_PIECES),
    ...Object.values(HIGH_UTILITY_PIECES),
  ];

  const solutions = [];

  // Single piece solutions
  for (const p1 of allPieces) {
    const c1 = PIECE_CELL_COUNTS[p1.name] || 0;
    if (c1 === targetCells) {
      solutions.push([p1]);
    }
  }

  // Two piece solutions
  if (maxPieces >= 2) {
    for (const p1 of allPieces) {
      const c1 = PIECE_CELL_COUNTS[p1.name] || 0;
      if (c1 >= targetCells) continue;

      for (const p2 of allPieces) {
        const c2 = PIECE_CELL_COUNTS[p2.name] || 0;
        if (c1 + c2 === targetCells) {
          solutions.push([p1, p2]);
        }
      }
    }
  }

  // Three piece solutions (most common for a full hand)
  if (maxPieces >= 3) {
    for (const p1 of allPieces) {
      const c1 = PIECE_CELL_COUNTS[p1.name] || 0;
      if (c1 >= targetCells) continue;

      for (const p2 of allPieces) {
        const c2 = PIECE_CELL_COUNTS[p2.name] || 0;
        if (c1 + c2 >= targetCells) continue;

        for (const p3 of allPieces) {
          const c3 = PIECE_CELL_COUNTS[p3.name] || 0;
          if (c1 + c2 + c3 === targetCells) {
            solutions.push([p1, p2, p3]);
          }
        }
      }
    }
  }

  return solutions;
};

/**
 * Generate a hand that exactly fills remaining cells for a Perfect Clear
 */
const generatePerfectClearHand = (grid, targetCells) => {
  const solutions = findExactSumPieces(targetCells, 3);

  // Filter to solutions where all pieces are placeable
  const placeableSolutions = solutions.filter(pieces =>
    pieces.every(p => isPiecePlaceable(grid, p))
  );

  if (placeableSolutions.length === 0) return null;

  // Prefer solutions with larger pieces (more satisfying clears)
  placeableSolutions.sort((a, b) => {
    const avgA = a.reduce((sum, p) => sum + (PIECE_CELL_COUNTS[p.name] || 0), 0) / a.length;
    const avgB = b.reduce((sum, p) => sum + (PIECE_CELL_COUNTS[p.name] || 0), 0) / b.length;
    return avgB - avgA;
  });

  const chosen = placeableSolutions[0];
  console.log(`✨ PERFECT CLEAR HAND: ${chosen.map(p => p.name).join(' + ')} = ${targetCells} cells!`);

  return chosen.map(p => createPieceFromTemplate(p));
};

/**
 * Pre-computed Perfect Clear hand templates for common cell counts
 * These are mathematically designed to sum to exact totals
 */
const PERFECT_CLEAR_TEMPLATES = {
  // Low cell counts (1-10)
  3: [[KEY_PIECES.DOT_3_H], [KEY_PIECES.DOT_3_V]],
  4: [[KEY_PIECES.SQUARE_2], [KEY_PIECES.DOT_4_H]],
  5: [[KEY_PIECES.DOT_5_H], [KEY_PIECES.DOT_5_V]],
  6: [[BOARD_CLEAR_PIECES.RECT_2x3], [BOARD_CLEAR_PIECES.RECT_3x2]],
  7: [[KEY_PIECES.DOT_5_H, KEY_PIECES.DOT_2_H]],
  8: [[BOARD_CLEAR_PIECES.RECT_2x4], [BOARD_CLEAR_PIECES.RECT_4x2], [KEY_PIECES.SQUARE_2, KEY_PIECES.SQUARE_2]],
  9: [[KEY_PIECES.SQUARE_3]],
  10: [[KEY_PIECES.SQUARE_3, KEY_PIECES.SINGLE], [KEY_PIECES.DOT_5_H, KEY_PIECES.DOT_5_V]],

  // Medium cell counts (11-20)
  11: [[KEY_PIECES.SQUARE_3, KEY_PIECES.DOT_2_H]],
  12: [[KEY_PIECES.SQUARE_3, KEY_PIECES.DOT_3_H], [BOARD_CLEAR_PIECES.RECT_2x3, BOARD_CLEAR_PIECES.RECT_3x2]],
  13: [[KEY_PIECES.SQUARE_3, KEY_PIECES.SQUARE_2]],
  14: [[KEY_PIECES.SQUARE_3, KEY_PIECES.DOT_5_H], [BOARD_CLEAR_PIECES.RECT_2x3, BOARD_CLEAR_PIECES.RECT_2x4]],
  15: [[KEY_PIECES.SQUARE_3, BOARD_CLEAR_PIECES.RECT_2x3], [KEY_PIECES.SQUARE_3, BOARD_CLEAR_PIECES.RECT_3x2]],
  16: [[BOARD_CLEAR_PIECES.RECT_2x4, BOARD_CLEAR_PIECES.RECT_4x2]],
  17: [[KEY_PIECES.SQUARE_3, BOARD_CLEAR_PIECES.RECT_2x4], [KEY_PIECES.SQUARE_3, BOARD_CLEAR_PIECES.RECT_4x2]],
  18: [[KEY_PIECES.SQUARE_3, KEY_PIECES.SQUARE_3]],
  19: [[KEY_PIECES.SQUARE_3, KEY_PIECES.SQUARE_3, KEY_PIECES.SINGLE]],
  20: [[KEY_PIECES.SQUARE_3, KEY_PIECES.SQUARE_3, KEY_PIECES.DOT_2_H]],

  // Higher cell counts (21-27) - full 3-piece hands
  21: [[KEY_PIECES.SQUARE_3, KEY_PIECES.SQUARE_3, KEY_PIECES.DOT_3_H], [KEY_PIECES.SQUARE_3, BOARD_CLEAR_PIECES.RECT_2x3, BOARD_CLEAR_PIECES.RECT_3x2]],
  22: [[KEY_PIECES.SQUARE_3, KEY_PIECES.SQUARE_3, KEY_PIECES.SQUARE_2], [BOARD_CLEAR_PIECES.RECT_2x4, BOARD_CLEAR_PIECES.RECT_4x2, BOARD_CLEAR_PIECES.RECT_2x3]],
  23: [[KEY_PIECES.SQUARE_3, BOARD_CLEAR_PIECES.RECT_2x4, BOARD_CLEAR_PIECES.RECT_3x2], [KEY_PIECES.SQUARE_3, KEY_PIECES.SQUARE_3, KEY_PIECES.DOT_5_H]],
  24: [[KEY_PIECES.SQUARE_3, KEY_PIECES.SQUARE_3, BOARD_CLEAR_PIECES.RECT_2x3], [KEY_PIECES.SQUARE_3, KEY_PIECES.SQUARE_3, BOARD_CLEAR_PIECES.RECT_3x2]],
  25: [[KEY_PIECES.SQUARE_3, BOARD_CLEAR_PIECES.RECT_2x4, BOARD_CLEAR_PIECES.RECT_4x2]],
  26: [[KEY_PIECES.SQUARE_3, KEY_PIECES.SQUARE_3, BOARD_CLEAR_PIECES.RECT_2x4]],
  27: [[KEY_PIECES.SQUARE_3, KEY_PIECES.SQUARE_3, KEY_PIECES.SQUARE_3]],
};

/**
 * Get a Perfect Clear hand from templates
 */
const getPerfectClearFromTemplate = (grid, emptyCells) => {
  const templates = PERFECT_CLEAR_TEMPLATES[emptyCells];
  if (!templates) return null;

  // Shuffle templates and find first that's all placeable
  const shuffled = [...templates].sort(() => Math.random() - 0.5);

  for (const template of shuffled) {
    const allPlaceable = template.every(p => isPiecePlaceable(grid, p));
    if (allPlaceable) {
      console.log(`🎯 PERFECT CLEAR TEMPLATE: ${template.map(p => p.name).join(' + ')} = ${emptyCells} cells!`);
      return template.map(p => createPieceFromTemplate(p));
    }
  }

  return null;
};

// ============================================================================
// VARIABLE DIFFICULTY SYSTEM - Each game feels different
// ============================================================================
let gameDifficulty = {
  // Randomly set at game start (0.3 = easy, 0.5 = medium, 0.7 = hard)
  level: 0.5,
  // Smart assist probability (how often we give exact matching pieces)
  assistRate: 0.65,
  // Large piece frequency (how often big pieces spawn)
  largePieceRate: 0.5,
  // Opening style (randomized each game)
  openingStyle: 'mixed',
};

// Opening styles - randomly selected each game for variety
const OPENING_STYLES = ['aggressive', 'balanced', 'strategic', 'mixed', 'challenge'];

/**
 * Initialize game difficulty - called at game start for variety
 */
const initializeGameDifficulty = () => {
  // Random difficulty between 0.3 (easy) and 0.7 (hard)
  const difficultyRoll = Math.random();

  if (difficultyRoll < 0.25) {
    // 25% chance: Easy game - more assists, more large pieces
    gameDifficulty.level = 0.3 + Math.random() * 0.15;
    gameDifficulty.assistRate = 0.70 + Math.random() * 0.15; // 70-85%
    gameDifficulty.largePieceRate = 0.55 + Math.random() * 0.15;
  } else if (difficultyRoll < 0.65) {
    // 40% chance: Medium game - balanced
    gameDifficulty.level = 0.45 + Math.random() * 0.15;
    gameDifficulty.assistRate = 0.55 + Math.random() * 0.15; // 55-70%
    gameDifficulty.largePieceRate = 0.40 + Math.random() * 0.15;
  } else {
    // 35% chance: Hard game - fewer assists, more challenge
    gameDifficulty.level = 0.6 + Math.random() * 0.15;
    gameDifficulty.assistRate = 0.40 + Math.random() * 0.15; // 40-55%
    gameDifficulty.largePieceRate = 0.30 + Math.random() * 0.15;
  }

  // Random opening style
  gameDifficulty.openingStyle = OPENING_STYLES[Math.floor(Math.random() * OPENING_STYLES.length)];

  console.log(`🎲 GAME DIFFICULTY: ${gameDifficulty.level < 0.45 ? 'EASY' : gameDifficulty.level < 0.6 ? 'MEDIUM' : 'HARD'}`);
  console.log(`   Assist Rate: ${Math.round(gameDifficulty.assistRate * 100)}%, Opening: ${gameDifficulty.openingStyle}`);
};

// ============================================================================
// SCRIPTED POWER OPENING - High-Utility Only (No Giants)
// Guaranteed Perfect Clear using only 3x3 max, 4-bars, 5-bars, and diagonals
// ============================================================================

// ============================================================================
// RANDOMIZED OPENING SYSTEM - Different start every game
// ============================================================================

// Opening piece pools by style
const OPENING_POOLS = {
  // Aggressive: Heavy on large pieces
  aggressive: {
    primary: [KEY_PIECES.SQUARE_3, KEY_PIECES.RECT_2x4, KEY_PIECES.RECT_4x2],
    secondary: [KEY_PIECES.RECT_2x3, KEY_PIECES.RECT_3x2, KEY_PIECES.DOT_5_H, KEY_PIECES.DOT_5_V],
    filler: [KEY_PIECES.SQUARE_2, KEY_PIECES.DOT_4_H, KEY_PIECES.DOT_4_V],
  },
  // Balanced: Mix of sizes
  balanced: {
    primary: [KEY_PIECES.SQUARE_3, KEY_PIECES.RECT_2x3, KEY_PIECES.RECT_3x2],
    secondary: [KEY_PIECES.DOT_5_H, KEY_PIECES.DOT_5_V, KEY_PIECES.DOT_4_H, KEY_PIECES.DOT_4_V],
    filler: [KEY_PIECES.SQUARE_2, KEY_PIECES.DOT_3_H, KEY_PIECES.DOT_3_V],
  },
  // Strategic: Line-focused pieces
  strategic: {
    primary: [KEY_PIECES.DOT_5_H, KEY_PIECES.DOT_5_V, KEY_PIECES.DOT_4_H, KEY_PIECES.DOT_4_V],
    secondary: [KEY_PIECES.SQUARE_3, KEY_PIECES.RECT_2x4, KEY_PIECES.RECT_4x2],
    filler: [KEY_PIECES.DOT_3_H, KEY_PIECES.DOT_3_V, KEY_PIECES.SQUARE_2],
  },
  // Mixed: Random variety
  mixed: {
    primary: [KEY_PIECES.SQUARE_3, KEY_PIECES.DOT_5_H, KEY_PIECES.RECT_2x4],
    secondary: [KEY_PIECES.RECT_3x2, KEY_PIECES.DOT_4_V, KEY_PIECES.SQUARE_2],
    filler: [KEY_PIECES.DOT_3_H, KEY_PIECES.DOT_3_V, KEY_PIECES.DOT_4_H],
  },
  // Challenge: Smaller pieces, harder start
  challenge: {
    primary: [KEY_PIECES.DOT_4_H, KEY_PIECES.DOT_4_V, KEY_PIECES.SQUARE_2],
    secondary: [KEY_PIECES.DOT_3_H, KEY_PIECES.DOT_3_V, KEY_PIECES.RECT_2x3],
    filler: [KEY_PIECES.DOT_2_H, KEY_PIECES.DOT_2_V, COMPLEX_PIECES.L_SMALL_1],
  },
};

/**
 * Generate a randomized opening hand based on game's opening style
 */
const generateOpeningHand = (handNumber, grid) => {
  const style = gameDifficulty.openingStyle;
  const pool = OPENING_POOLS[style] || OPENING_POOLS.mixed;

  const hand = [];

  // First piece: Primary pool (large)
  const primary = pool.primary.filter(p => !grid || isPiecePlaceable(grid, p));
  if (primary.length > 0) {
    hand.push(primary[Math.floor(Math.random() * primary.length)]);
  }

  // Second piece: Mix of primary and secondary
  const combined = [...pool.primary, ...pool.secondary].filter(p =>
    (!grid || isPiecePlaceable(grid, p)) && (!hand[0] || p.name !== hand[0].name)
  );
  if (combined.length > 0) {
    hand.push(combined[Math.floor(Math.random() * combined.length)]);
  }

  // Third piece: Secondary or filler
  const third = [...pool.secondary, ...pool.filler].filter(p =>
    (!grid || isPiecePlaceable(grid, p)) &&
    hand.filter(h => h.name === p.name).length < 2
  );
  if (third.length > 0) {
    hand.push(third[Math.floor(Math.random() * third.length)]);
  }

  // Fill any remaining slots
  while (hand.length < 3) {
    hand.push(KEY_PIECES.DOT_3_H);
  }

  console.log(`🎲 OPENING (${style}): ${hand.map(p => p.name).join(', ')}`);

  return hand.map(template => ({
    id: pieceIdCounter++,
    name: template.name,
    shape: template.shape,
    color: getColorForPiece(template.name),
  }));
};

// Only use randomized opening for first 2-3 hands based on difficulty
const isOpeningPhase = (handsPlayed) => {
  const maxOpeningHands = gameDifficulty.level < 0.45 ? 3 : gameDifficulty.level < 0.6 ? 2 : 1;
  return handsPlayed < maxOpeningHands;
};

// ============================================================================
// FLOW SMOOTHING - Prevent 3 complex shapes, ensure Simple Anchor
// ============================================================================

/**
 * Check if a piece is considered "complex" (Z-blocks, L-shapes)
 */
const isComplexPiece = (pieceName) => {
  return pieceName.includes('Z_') ||
         pieceName.includes('L_') ||
         pieceName === 'PLUS' ||
         pieceName.includes('T_');
};

/**
 * Check if a piece is a Simple Anchor (1x1 or 2-unit bar)
 */
const isSimpleAnchor = (pieceName) => {
  return pieceName === 'SINGLE' ||
         pieceName === 'DOT_2_H' ||
         pieceName === 'DOT_2_V';
};

/**
 * Apply Flow Smoothing to a queue
 * - Never allow 3 complex shapes
 * - Always include at least one Simple Anchor
 */
const applyFlowSmoothing = (queue, grid) => {
  const complexCount = queue.filter(p => isComplexPiece(p.name)).length;
  const hasAnchor = queue.some(p => isSimpleAnchor(p.name));

  // If 3 complex pieces, replace one with an anchor
  if (complexCount >= 3) {
    console.log('🌊 FLOW SMOOTHING: Too many complex pieces, adding anchor');
    const anchorOptions = Object.values(SIMPLE_ANCHOR_PIECES);
    const anchor = anchorOptions[Math.floor(Math.random() * anchorOptions.length)];
    queue[2] = {
      id: pieceIdCounter++,
      name: anchor.name,
      shape: anchor.shape,
      color: getColorForPiece(anchor.name),
    };
  }

  // If no anchor and board is >60% full, force one
  const gridFullness = calculateGridFullness(grid);
  if (!hasAnchor && gridFullness > 0.6) {
    console.log('🌊 FLOW SMOOTHING: No anchor on crowded board, adding one');
    const anchorOptions = Object.values(SIMPLE_ANCHOR_PIECES);
    const anchor = anchorOptions[Math.floor(Math.random() * anchorOptions.length)];
    queue[0] = {
      id: pieceIdCounter++,
      name: anchor.name,
      shape: anchor.shape,
      color: getColorForPiece(anchor.name),
    };
  }

  return queue;
};

// ============================================================================
// COMBO MOMENTUM - Perfect fit hands after successful clears
// ============================================================================

/**
 * Update combo momentum after a placement
 */
export const updateComboMomentum = (linesCleared) => {
  if (linesCleared > 0) {
    comboMomentumState.consecutiveClears++;
    comboMomentumState.lastClearCount = linesCleared;
    // Reward perfect fit hand after 2+ consecutive clears
    comboMomentumState.rewardPerfectFit = comboMomentumState.consecutiveClears >= 2;
    console.log(`🔥 COMBO MOMENTUM: ${comboMomentumState.consecutiveClears} consecutive clears!`);
  } else {
    comboMomentumState.consecutiveClears = 0;
    comboMomentumState.rewardPerfectFit = false;
  }
};

/**
 * Select a "perfect fit" hand based on current gaps
 */
const selectPerfectFitPiece = (grid, opportunities, queueSoFar) => {
  console.log('✨ COMBO MOMENTUM: Rewarding with perfect fit piece!');

  // Priority: Give exact piece to complete a near-full line
  if (opportunities.perfectSetups.length > 0) {
    const setup = opportunities.perfectSetups[0];
    return findPieceForGap([setup.intersection], 'combo');
  }

  const criticalLines = [
    ...opportunities.rows.filter(r => r.priority === 'critical'),
    ...opportunities.cols.filter(c => c.priority === 'critical')
  ];

  if (criticalLines.length > 0) {
    const target = criticalLines[0];
    return findPieceForGap(target.gaps, 'line');
  }

  // Otherwise give a high-utility piece
  const utilityPieces = Object.values(HIGH_UTILITY_PIECES).filter(p =>
    isPiecePlaceable(grid, p) && !wouldViolateNoTriples(p.name, queueSoFar)
  );

  if (utilityPieces.length > 0) {
    return utilityPieces[Math.floor(Math.random() * utilityPieces.length)];
  }

  return KEY_PIECES.DOT_3_H;
};

// ============================================================================
// NO-TRIPLES CONSTRAINT SYSTEM (Diversity Check)
// ============================================================================

const wouldViolateNoTriples = (pieceName, queueSoFar) => {
  const countInQueue = queueSoFar.filter(p => p.name === pieceName).length;
  return countInQueue >= 2;
};

const resetQueueTracking = () => {
  currentQueuePieces = [];
};

const trackPieceInQueue = (piece) => {
  currentQueuePieces.push(piece);
};

// ============================================================================
// GAP-MATCHING ENGINE v4.0 - Smart-Assist Combo-Feeding System
// Detects specific empty structures and force-spawns exact matching pieces
// ============================================================================

const calculateGridFullness = (grid) => {
  if (!grid) return 0;
  let filled = 0;
  for (let r = 0; r < GRID_SIZE; r++) {
    for (let c = 0; c < GRID_SIZE; c++) {
      if (grid[r][c] !== null) filled++;
    }
  }
  return filled / (GRID_SIZE * GRID_SIZE);
};

/**
 * GAP-MATCHING ENGINE - Core Structure Detection
 * Scans the entire grid for specific empty patterns and returns matching pieces
 */
const gapMatchingEngine = (grid) => {
  if (!grid) return { matches: [], priority: null };

  const matches = [];

  // ========== DETECT 3x3 SQUARE HOLES ==========
  const square3Holes = detect3x3SquareHoles(grid);
  for (const hole of square3Holes) {
    matches.push({
      type: 'SQUARE_3',
      piece: KEY_PIECES.SQUARE_3,
      position: hole,
      priority: 100, // Maximum priority - instant payoff
      linesCleared: hole.potentialClears || 0,
    });
  }

  // ========== DETECT 2x2 SQUARE HOLES ==========
  const square2Holes = detect2x2SquareHoles(grid);
  for (const hole of square2Holes) {
    matches.push({
      type: 'SQUARE_2',
      piece: KEY_PIECES.SQUARE_2,
      position: hole,
      priority: 90,
      linesCleared: hole.potentialClears || 0,
    });
  }

  // ========== DETECT 2x3 RECTANGULAR HOLES ==========
  const rect2x3Holes = detectRectangularHoles(grid, 2, 3);
  for (const hole of rect2x3Holes) {
    matches.push({
      type: 'RECT_2x3',
      piece: KEY_PIECES.RECT_2x3,
      position: hole,
      priority: 92, // High priority - 6 cells
      linesCleared: hole.potentialClears || 0,
    });
  }

  // ========== DETECT 3x2 RECTANGULAR HOLES ==========
  const rect3x2Holes = detectRectangularHoles(grid, 3, 2);
  for (const hole of rect3x2Holes) {
    matches.push({
      type: 'RECT_3x2',
      piece: KEY_PIECES.RECT_3x2,
      position: hole,
      priority: 92,
      linesCleared: hole.potentialClears || 0,
    });
  }

  // ========== DETECT 2x4 RECTANGULAR HOLES ==========
  const rect2x4Holes = detectRectangularHoles(grid, 2, 4);
  for (const hole of rect2x4Holes) {
    matches.push({
      type: 'RECT_2x4',
      piece: KEY_PIECES.RECT_2x4,
      position: hole,
      priority: 94, // Very high - 8 cells, can clear 2 rows
      linesCleared: hole.potentialClears || 0,
    });
  }

  // ========== DETECT 4x2 RECTANGULAR HOLES ==========
  const rect4x2Holes = detectRectangularHoles(grid, 4, 2);
  for (const hole of rect4x2Holes) {
    matches.push({
      type: 'RECT_4x2',
      piece: KEY_PIECES.RECT_4x2,
      position: hole,
      priority: 94,
      linesCleared: hole.potentialClears || 0,
    });
  }

  // ========== DETECT 5-UNIT HORIZONTAL WELLS ==========
  const h5Wells = detectHorizontalWells(grid, 5);
  for (const well of h5Wells) {
    matches.push({
      type: 'DOT_5_H',
      piece: KEY_PIECES.DOT_5_H,
      position: well,
      priority: 95, // Very high - completes full row
      linesCleared: 1,
    });
  }

  // ========== DETECT 5-UNIT VERTICAL WELLS ==========
  const v5Wells = detectVerticalWells(grid, 5);
  for (const well of v5Wells) {
    matches.push({
      type: 'DOT_5_V',
      piece: KEY_PIECES.DOT_5_V,
      position: well,
      priority: 95,
      linesCleared: 1,
    });
  }

  // ========== DETECT 4-UNIT HORIZONTAL WELLS ==========
  const h4Wells = detectHorizontalWells(grid, 4);
  for (const well of h4Wells) {
    matches.push({
      type: 'DOT_4_H',
      piece: KEY_PIECES.DOT_4_H,
      position: well,
      priority: 85,
      linesCleared: well.completesLine ? 1 : 0,
    });
  }

  // ========== DETECT 4-UNIT VERTICAL WELLS ==========
  const v4Wells = detectVerticalWells(grid, 4);
  for (const well of v4Wells) {
    matches.push({
      type: 'DOT_4_V',
      piece: KEY_PIECES.DOT_4_V,
      position: well,
      priority: 85,
      linesCleared: well.completesLine ? 1 : 0,
    });
  }

  // ========== DETECT 3-UNIT HORIZONTAL GAPS ==========
  const h3Gaps = detectHorizontalWells(grid, 3);
  for (const gap of h3Gaps) {
    matches.push({
      type: 'DOT_3_H',
      piece: KEY_PIECES.DOT_3_H,
      position: gap,
      priority: 75,
      linesCleared: gap.completesLine ? 1 : 0,
    });
  }

  // ========== DETECT 3-UNIT VERTICAL GAPS ==========
  const v3Gaps = detectVerticalWells(grid, 3);
  for (const gap of v3Gaps) {
    matches.push({
      type: 'DOT_3_V',
      piece: KEY_PIECES.DOT_3_V,
      position: gap,
      priority: 75,
      linesCleared: gap.completesLine ? 1 : 0,
    });
  }

  // ========== DETECT L-SHAPED GAPS ==========
  const lGaps = detectLShapedGaps(grid);
  for (const gap of lGaps) {
    matches.push({
      type: gap.variant,
      piece: COMPLEX_PIECES[gap.variant] || COMPLEX_PIECES.L_SMALL_1,
      position: gap,
      priority: 70,
      linesCleared: gap.potentialClears || 0,
    });
  }

  // ========== DETECT PLUS-SHAPED GAPS ==========
  const plusGaps = detectPlusShapedGaps(grid);
  for (const gap of plusGaps) {
    matches.push({
      type: 'PLUS',
      piece: COMPLEX_PIECES.PLUS,
      position: gap,
      priority: 80, // High priority - clears 2 lines
      linesCleared: 2,
    });
  }

  // Sort by priority (highest first) then by lines cleared
  matches.sort((a, b) => {
    if (b.priority !== a.priority) return b.priority - a.priority;
    return b.linesCleared - a.linesCleared;
  });

  return {
    matches,
    priority: matches.length > 0 ? matches[0] : null,
  };
};

/**
 * Detect 3x3 square holes in the grid
 */
const detect3x3SquareHoles = (grid) => {
  const holes = [];

  for (let r = 0; r <= GRID_SIZE - 3; r++) {
    for (let c = 0; c <= GRID_SIZE - 3; c++) {
      let isEmpty = true;
      for (let dr = 0; dr < 3 && isEmpty; dr++) {
        for (let dc = 0; dc < 3 && isEmpty; dc++) {
          if (grid[r + dr][c + dc] !== null) isEmpty = false;
        }
      }

      if (isEmpty) {
        // Check if placing here would complete any lines
        let potentialClears = 0;

        // Check rows
        for (let dr = 0; dr < 3; dr++) {
          let rowFilled = 0;
          for (let col = 0; col < GRID_SIZE; col++) {
            if (col >= c && col < c + 3) rowFilled++; // The piece fills this
            else if (grid[r + dr][col] !== null) rowFilled++;
          }
          if (rowFilled === GRID_SIZE) potentialClears++;
        }

        // Check cols
        for (let dc = 0; dc < 3; dc++) {
          let colFilled = 0;
          for (let row = 0; row < GRID_SIZE; row++) {
            if (row >= r && row < r + 3) colFilled++;
            else if (grid[row][c + dc] !== null) colFilled++;
          }
          if (colFilled === GRID_SIZE) potentialClears++;
        }

        holes.push({ row: r, col: c, potentialClears });
      }
    }
  }

  return holes;
};

/**
 * Detect 2x2 square holes in the grid
 */
const detect2x2SquareHoles = (grid) => {
  const holes = [];

  for (let r = 0; r <= GRID_SIZE - 2; r++) {
    for (let c = 0; c <= GRID_SIZE - 2; c++) {
      if (grid[r][c] === null && grid[r][c+1] === null &&
          grid[r+1][c] === null && grid[r+1][c+1] === null) {

        let potentialClears = 0;

        // Check if placing completes rows
        for (let dr = 0; dr < 2; dr++) {
          let rowFilled = 0;
          for (let col = 0; col < GRID_SIZE; col++) {
            if (col >= c && col < c + 2) rowFilled++;
            else if (grid[r + dr][col] !== null) rowFilled++;
          }
          if (rowFilled === GRID_SIZE) potentialClears++;
        }

        // Check cols
        for (let dc = 0; dc < 2; dc++) {
          let colFilled = 0;
          for (let row = 0; row < GRID_SIZE; row++) {
            if (row >= r && row < r + 2) colFilled++;
            else if (grid[row][c + dc] !== null) colFilled++;
          }
          if (colFilled === GRID_SIZE) potentialClears++;
        }

        holes.push({ row: r, col: c, potentialClears });
      }
    }
  }

  return holes;
};

/**
 * Detect rectangular holes of any size (rows x cols) in the grid
 */
const detectRectangularHoles = (grid, rows, cols) => {
  const holes = [];

  for (let r = 0; r <= GRID_SIZE - rows; r++) {
    for (let c = 0; c <= GRID_SIZE - cols; c++) {
      let isEmpty = true;

      // Check if entire rectangle is empty
      for (let dr = 0; dr < rows && isEmpty; dr++) {
        for (let dc = 0; dc < cols && isEmpty; dc++) {
          if (grid[r + dr][c + dc] !== null) isEmpty = false;
        }
      }

      if (isEmpty) {
        let potentialClears = 0;

        // Check if placing completes rows
        for (let dr = 0; dr < rows; dr++) {
          let rowFilled = 0;
          for (let col = 0; col < GRID_SIZE; col++) {
            if (col >= c && col < c + cols) rowFilled++;
            else if (grid[r + dr][col] !== null) rowFilled++;
          }
          if (rowFilled === GRID_SIZE) potentialClears++;
        }

        // Check if placing completes cols
        for (let dc = 0; dc < cols; dc++) {
          let colFilled = 0;
          for (let row = 0; row < GRID_SIZE; row++) {
            if (row >= r && row < r + rows) colFilled++;
            else if (grid[row][c + dc] !== null) colFilled++;
          }
          if (colFilled === GRID_SIZE) potentialClears++;
        }

        holes.push({ row: r, col: c, rows, cols, potentialClears });
      }
    }
  }

  return holes;
};

/**
 * Detect horizontal wells (consecutive empty cells in a row)
 */
const detectHorizontalWells = (grid, length) => {
  const wells = [];

  for (let r = 0; r < GRID_SIZE; r++) {
    for (let c = 0; c <= GRID_SIZE - length; c++) {
      let isWell = true;
      for (let i = 0; i < length && isWell; i++) {
        if (grid[r][c + i] !== null) isWell = false;
      }

      if (isWell) {
        // Check if this well is bounded (has walls on sides) - higher priority
        const leftBounded = c === 0 || grid[r][c - 1] !== null;
        const rightBounded = c + length === GRID_SIZE || grid[r][c + length] !== null;

        // Check if completing this row
        let rowFilled = length;
        for (let col = 0; col < GRID_SIZE; col++) {
          if (col < c || col >= c + length) {
            if (grid[r][col] !== null) rowFilled++;
          }
        }
        const completesLine = rowFilled === GRID_SIZE;

        wells.push({
          row: r, col: c, length,
          bounded: leftBounded && rightBounded,
          completesLine,
        });
      }
    }
  }

  // Prioritize bounded wells (surrounded by blocks)
  wells.sort((a, b) => {
    if (a.completesLine !== b.completesLine) return b.completesLine - a.completesLine;
    return (b.bounded ? 1 : 0) - (a.bounded ? 1 : 0);
  });

  return wells;
};

/**
 * Detect vertical wells (consecutive empty cells in a column)
 */
const detectVerticalWells = (grid, length) => {
  const wells = [];

  for (let c = 0; c < GRID_SIZE; c++) {
    for (let r = 0; r <= GRID_SIZE - length; r++) {
      let isWell = true;
      for (let i = 0; i < length && isWell; i++) {
        if (grid[r + i][c] !== null) isWell = false;
      }

      if (isWell) {
        const topBounded = r === 0 || grid[r - 1][c] !== null;
        const bottomBounded = r + length === GRID_SIZE || grid[r + length][c] !== null;

        // Check if completing this column
        let colFilled = length;
        for (let row = 0; row < GRID_SIZE; row++) {
          if (row < r || row >= r + length) {
            if (grid[row][c] !== null) colFilled++;
          }
        }
        const completesLine = colFilled === GRID_SIZE;

        wells.push({
          row: r, col: c, length,
          bounded: topBounded && bottomBounded,
          completesLine,
        });
      }
    }
  }

  wells.sort((a, b) => {
    if (a.completesLine !== b.completesLine) return b.completesLine - a.completesLine;
    return (b.bounded ? 1 : 0) - (a.bounded ? 1 : 0);
  });

  return wells;
};

/**
 * Detect L-shaped gaps in the grid
 */
const detectLShapedGaps = (grid) => {
  const gaps = [];

  // L_SMALL patterns (2x2 with one corner filled)
  const lSmallPatterns = [
    { variant: 'L_SMALL_1', offsets: [[0,0], [1,0], [1,1]] },
    { variant: 'L_SMALL_2', offsets: [[0,1], [1,0], [1,1]] },
    { variant: 'L_SMALL_3', offsets: [[0,0], [0,1], [1,0]] },
    { variant: 'L_SMALL_4', offsets: [[0,0], [0,1], [1,1]] },
  ];

  for (let r = 0; r <= GRID_SIZE - 2; r++) {
    for (let c = 0; c <= GRID_SIZE - 2; c++) {
      for (const pattern of lSmallPatterns) {
        let matches = true;
        for (const [dr, dc] of pattern.offsets) {
          if (grid[r + dr][c + dc] !== null) {
            matches = false;
            break;
          }
        }
        if (matches) {
          gaps.push({ row: r, col: c, variant: pattern.variant, potentialClears: 0 });
        }
      }
    }
  }

  // L_MEDIUM patterns (3x2)
  const lMediumPatterns = [
    { variant: 'L_MEDIUM_1', offsets: [[0,0], [1,0], [1,1], [1,2]] },
    { variant: 'L_MEDIUM_2', offsets: [[0,2], [1,0], [1,1], [1,2]] },
    { variant: 'L_MEDIUM_3', offsets: [[0,0], [0,1], [0,2], [1,0]] },
    { variant: 'L_MEDIUM_4', offsets: [[0,0], [0,1], [0,2], [1,2]] },
  ];

  for (let r = 0; r <= GRID_SIZE - 2; r++) {
    for (let c = 0; c <= GRID_SIZE - 3; c++) {
      for (const pattern of lMediumPatterns) {
        let matches = true;
        for (const [dr, dc] of pattern.offsets) {
          if (grid[r + dr][c + dc] !== null) {
            matches = false;
            break;
          }
        }
        if (matches) {
          gaps.push({ row: r, col: c, variant: pattern.variant, potentialClears: 0 });
        }
      }
    }
  }

  return gaps;
};

/**
 * Detect Plus-shaped gaps in the grid
 */
const detectPlusShapedGaps = (grid) => {
  const gaps = [];
  const plusOffsets = [[0,1], [1,0], [1,1], [1,2], [2,1]];

  for (let r = 0; r <= GRID_SIZE - 3; r++) {
    for (let c = 0; c <= GRID_SIZE - 3; c++) {
      let matches = true;
      for (const [dr, dc] of plusOffsets) {
        if (grid[r + dr][c + dc] !== null) {
          matches = false;
          break;
        }
      }
      // Also check that the corners are filled (true plus shape hole)
      const cornersOccupied = grid[r][c] !== null && grid[r][c+2] !== null &&
                             grid[r+2][c] !== null && grid[r+2][c+2] !== null;

      if (matches && cornersOccupied) {
        gaps.push({ row: r, col: c });
      }
    }
  }

  return gaps;
};

/**
 * SMART ROW/COLUMN COMPLETION SCANNER
 * Detects near-complete rows/cols and returns exact pieces needed
 */
const scanForSmartCompletion = (grid) => {
  if (!grid) return { completions: [], bestPiece: null };

  const completions = [];

  // Scan rows for near-completion (6/8, 7/8 filled)
  for (let r = 0; r < GRID_SIZE; r++) {
    let filled = 0;
    const gaps = [];
    for (let c = 0; c < GRID_SIZE; c++) {
      if (grid[r][c] !== null) filled++;
      else gaps.push({ row: r, col: c });
    }

    // 7/8 filled = 1 gap = needs SINGLE
    if (filled === 7 && gaps.length === 1) {
      completions.push({
        type: 'row',
        index: r,
        gapsNeeded: 1,
        piece: KEY_PIECES.SINGLE,
        priority: 100, // Highest - instant clear
        gaps,
      });
    }
    // 6/8 filled = 2 gaps = needs DOT_2
    else if (filled === 6 && gaps.length === 2) {
      // Check if gaps are consecutive
      const consecutive = Math.abs(gaps[0].col - gaps[1].col) === 1;
      if (consecutive) {
        completions.push({
          type: 'row',
          index: r,
          gapsNeeded: 2,
          piece: KEY_PIECES.DOT_2_H,
          priority: 95,
          gaps,
        });
      }
    }
    // 5/8 filled = 3 gaps = needs DOT_3
    else if (filled === 5 && gaps.length === 3) {
      const sorted = gaps.sort((a, b) => a.col - b.col);
      const consecutive = sorted[2].col - sorted[0].col === 2;
      if (consecutive) {
        completions.push({
          type: 'row',
          index: r,
          gapsNeeded: 3,
          piece: KEY_PIECES.DOT_3_H,
          priority: 85,
          gaps,
        });
      }
    }
    // 4/8 filled = 4 gaps = needs DOT_4
    else if (filled === 4 && gaps.length === 4) {
      const sorted = gaps.sort((a, b) => a.col - b.col);
      const consecutive = sorted[3].col - sorted[0].col === 3;
      if (consecutive) {
        completions.push({
          type: 'row',
          index: r,
          gapsNeeded: 4,
          piece: KEY_PIECES.DOT_4_H,
          priority: 75,
          gaps,
        });
      }
    }
  }

  // Scan columns for near-completion
  for (let c = 0; c < GRID_SIZE; c++) {
    let filled = 0;
    const gaps = [];
    for (let r = 0; r < GRID_SIZE; r++) {
      if (grid[r][c] !== null) filled++;
      else gaps.push({ row: r, col: c });
    }

    if (filled === 7 && gaps.length === 1) {
      completions.push({
        type: 'col',
        index: c,
        gapsNeeded: 1,
        piece: KEY_PIECES.SINGLE,
        priority: 100,
        gaps,
      });
    }
    else if (filled === 6 && gaps.length === 2) {
      const consecutive = Math.abs(gaps[0].row - gaps[1].row) === 1;
      if (consecutive) {
        completions.push({
          type: 'col',
          index: c,
          gapsNeeded: 2,
          piece: KEY_PIECES.DOT_2_V,
          priority: 95,
          gaps,
        });
      }
    }
    else if (filled === 5 && gaps.length === 3) {
      const sorted = gaps.sort((a, b) => a.row - b.row);
      const consecutive = sorted[2].row - sorted[0].row === 2;
      if (consecutive) {
        completions.push({
          type: 'col',
          index: c,
          gapsNeeded: 3,
          piece: KEY_PIECES.DOT_3_V,
          priority: 85,
          gaps,
        });
      }
    }
    else if (filled === 4 && gaps.length === 4) {
      const sorted = gaps.sort((a, b) => a.row - b.row);
      const consecutive = sorted[3].row - sorted[0].row === 3;
      if (consecutive) {
        completions.push({
          type: 'col',
          index: c,
          gapsNeeded: 4,
          piece: KEY_PIECES.DOT_4_V,
          priority: 75,
          gaps,
        });
      }
    }
  }

  // Sort by priority
  completions.sort((a, b) => b.priority - a.priority);

  return {
    completions,
    bestPiece: completions.length > 0 ? completions[0].piece : null,
  };
};

/**
 * Legacy opportunity scanner (kept for compatibility)
 */
const scanForClearOpportunities = (grid) => {
  if (!grid) return { rows: [], cols: [], perfectSetups: [] };

  const opportunities = { rows: [], cols: [], perfectSetups: [] };

  for (let r = 0; r < GRID_SIZE; r++) {
    let filled = 0;
    const gaps = [];
    for (let c = 0; c < GRID_SIZE; c++) {
      if (grid[r][c] !== null) filled++;
      else gaps.push({ row: r, col: c });
    }
    if (filled >= 5 && filled < 8) {
      opportunities.rows.push({
        index: r, filled, gaps,
        priority: filled >= 7 ? 'critical' : filled >= 6 ? 'high' : 'medium'
      });
    }
  }

  for (let c = 0; c < GRID_SIZE; c++) {
    let filled = 0;
    const gaps = [];
    for (let r = 0; r < GRID_SIZE; r++) {
      if (grid[r][c] !== null) filled++;
      else gaps.push({ row: r, col: c });
    }
    if (filled >= 5 && filled < 8) {
      opportunities.cols.push({
        index: c, filled, gaps,
        priority: filled >= 7 ? 'critical' : filled >= 6 ? 'high' : 'medium'
      });
    }
  }

  for (const row of opportunities.rows) {
    for (const col of opportunities.cols) {
      const intersection = row.gaps.find(g =>
        col.gaps.some(cg => cg.row === g.row && cg.col === g.col)
      );
      if (intersection) {
        opportunities.perfectSetups.push({
          row: row.index, col: col.index, intersection, potentialLinesCleared: 2
        });
      }
    }
  }

  return opportunities;
};

const canPlacePieceAt = (grid, piece, startRow, startCol) => {
  const shape = piece.shape;
  for (let r = 0; r < shape.length; r++) {
    for (let c = 0; c < shape[r].length; c++) {
      if (shape[r][c] === 1) {
        const gr = startRow + r;
        const gc = startCol + c;
        if (gr < 0 || gr >= GRID_SIZE || gc < 0 || gc >= GRID_SIZE) return false;
        if (grid[gr][gc] !== null) return false;
      }
    }
  }
  return true;
};

const findValidPlacements = (grid, piece) => {
  if (!grid) return [{ row: 0, col: 0 }];
  const placements = [];
  for (let r = 0; r < GRID_SIZE; r++) {
    for (let c = 0; c < GRID_SIZE; c++) {
      if (canPlacePieceAt(grid, piece, r, c)) {
        placements.push({ row: r, col: c });
      }
    }
  }
  return placements;
};

const isPiecePlaceable = (grid, piece) => {
  return findValidPlacements(grid, piece).length > 0;
};

const simulatePlacement = (grid, piece, row, col) => {
  const tempGrid = grid.map(r => [...r]);
  const shape = piece.shape;

  for (let r = 0; r < shape.length; r++) {
    for (let c = 0; c < shape[r].length; c++) {
      if (shape[r][c] === 1) {
        tempGrid[row + r][col + c] = { color: piece.color };
      }
    }
  }

  let rowsCleared = 0;
  let colsCleared = 0;

  for (let r = 0; r < GRID_SIZE; r++) {
    if (tempGrid[r].every(cell => cell !== null)) rowsCleared++;
  }

  for (let c = 0; c < GRID_SIZE; c++) {
    let complete = true;
    for (let r = 0; r < GRID_SIZE; r++) {
      if (tempGrid[r][c] === null) { complete = false; break; }
    }
    if (complete) colsCleared++;
  }

  return { rowsCleared, colsCleared, total: rowsCleared + colsCleared };
};

// ============================================================================
// TENSION CYCLE - Oscillation Between Stress and Relief
// ============================================================================

const updateTensionCycle = (score, gridFullness, linesCleared = 0) => {
  const state = tensionState;

  if (state.saviorCooldown > 0) state.saviorCooldown--;

  if (linesCleared > 0) {
    state.consecutiveClears++;
    state.turnsWithoutClear = 0;
  } else {
    state.turnsWithoutClear++;
    if (state.turnsWithoutClear > 3) state.consecutiveClears = 0;
  }

  const scoreMilestones = [500, 1000, 2000, 3500, 5000, 7500, 10000, 15000, 20000];
  for (const milestone of scoreMilestones) {
    if (score >= milestone && state.lastScoreMilestone < milestone) {
      state.lastScoreMilestone = milestone;
      state.tensionDirection *= -1;
    }
  }

  const tensionDelta = 0.08 * state.tensionDirection;
  state.currentTension = Math.max(0, Math.min(1, state.currentTension + tensionDelta));

  if (gridFullness > 0.75) {
    state.currentTension = Math.max(0, state.currentTension - 0.15);
  } else if (gridFullness < 0.3 && state.consecutiveClears > 2) {
    state.currentTension = Math.min(1, state.currentTension + 0.1);
  }

  return state;
};

const getGamePhase = (score, gridFullness, validMoveCount, piecesPlaced, grid) => {
  // PERFECT CLEAR - Highest priority when achievable
  if (grid) {
    const pcOpportunity = detectPerfectClearOpportunity(grid);
    if (pcOpportunity.possible && pcOpportunity.emptyCells <= 27) {
      return 'PERFECT_CLEAR';
    }
  }

  // HOT STREAK REWARD - When player is on fire, reward them!
  if (hotStreakState.isFire) {
    return 'HOT_STREAK_FIRE';
  }
  if (hotStreakState.isHot) {
    return 'HOT_STREAK';
  }

  // Combo Momentum reward
  if (comboMomentumState.rewardPerfectFit) {
    return 'COMBO_REWARD';
  }

  const tension = tensionState.currentTension;

  // SAVIOR - Emergency rescue when nearly stuck
  if (gridFullness > 0.85 || validMoveCount <= 1) {
    if (tensionState.saviorCooldown === 0) return 'SAVIOR';
  }

  // BOARD_CLEAR - Only on easy difficulty and very empty board
  if (gridFullness < 0.15 && gameDifficulty.level < 0.5) {
    return 'BOARD_CLEAR';
  }

  // SMART_DIRECTOR - Gap analysis when board is getting full
  if (gridFullness > 0.55) {
    return 'SMART_DIRECTOR';
  }

  // DIRECTOR - Setup combos when board has space
  if (gridFullness < 0.45 && gridFullness > 0.15) {
    return 'DIRECTOR';
  }

  // Tension-based phases
  if (tension > 0.6 && gameDifficulty.level > 0.4) return 'OBSTRUCTION';
  if (tension < 0.3) return 'ASSISTANCE';

  return 'BALANCED';
};

// ============================================================================
// PIECE SELECTION - Smart Director AI with Gap Analysis
// ============================================================================

// BOARD-CLEARING PIECES pool - Maximum coverage for Perfect Clears
const BOARD_CLEAR_POOL = [
  KEY_PIECES.SQUARE_3,     // 9 cells
  KEY_PIECES.RECT_2x4,     // 8 cells
  KEY_PIECES.RECT_4x2,     // 8 cells
  KEY_PIECES.RECT_2x3,     // 6 cells
  KEY_PIECES.RECT_3x2,     // 6 cells
  KEY_PIECES.DOT_5_H,      // 5 cells
  KEY_PIECES.DOT_5_V,      // 5 cells
];

// LARGE PIECES pool - Prefer these when board has space
const LARGE_PIECE_POOL = [
  KEY_PIECES.SQUARE_3,
  KEY_PIECES.RECT_2x4, KEY_PIECES.RECT_4x2,
  KEY_PIECES.RECT_2x3, KEY_PIECES.RECT_3x2,
  KEY_PIECES.DOT_5_H, KEY_PIECES.DOT_5_V,
  KEY_PIECES.DOT_4_H, KEY_PIECES.DOT_4_V,
];

// MEDIUM PIECES pool - Good for filling
const MEDIUM_PIECE_POOL = [
  KEY_PIECES.DOT_3_H, KEY_PIECES.DOT_3_V,
  KEY_PIECES.SQUARE_2,
  KEY_PIECES.RECT_2x3, KEY_PIECES.RECT_3x2,
  COMPLEX_PIECES.PLUS, COMPLEX_PIECES.T_SMALL,
];

// SMALL PIECES pool - Use sparingly when board has space
const SMALL_PIECE_POOL = [
  KEY_PIECES.SINGLE,
  KEY_PIECES.DOT_2_H, KEY_PIECES.DOT_2_V,
];

const selectDirectorPiece = (grid, opportunities, queueSoFar = []) => {
  const gridFullness = calculateGridFullness(grid);

  if (opportunities.perfectSetups.length > 0) {
    const setup = opportunities.perfectSetups[0];
    const piece = findPieceForGap([setup.intersection], 'combo');
    if (!wouldViolateNoTriples(piece.name, queueSoFar)) return piece;
  }

  const criticalPriority = [
    ...opportunities.rows.filter(r => r.priority === 'critical'),
    ...opportunities.cols.filter(c => c.priority === 'critical')
  ];

  if (criticalPriority.length > 0) {
    const target = criticalPriority[Math.floor(Math.random() * criticalPriority.length)];
    const piece = findPieceForGap(target.gaps, 'line');
    if (!wouldViolateNoTriples(piece.name, queueSoFar)) return piece;
  }

  const highPriority = [
    ...opportunities.rows.filter(r => r.priority === 'high'),
    ...opportunities.cols.filter(c => c.priority === 'high')
  ];

  if (highPriority.length > 0) {
    const target = highPriority[Math.floor(Math.random() * highPriority.length)];
    const piece = findPieceForGap(target.gaps, 'line');
    if (!wouldViolateNoTriples(piece.name, queueSoFar)) return piece;
  }

  // Balanced piece distribution based on game difficulty
  // Harder games = more medium/small pieces, easier = more large
  const roll = Math.random();
  let piecePool;

  const largeThreshold = gameDifficulty.largePieceRate;
  const mediumThreshold = largeThreshold + 0.35;

  if (roll < largeThreshold) {
    piecePool = LARGE_PIECE_POOL;
  } else if (roll < mediumThreshold) {
    piecePool = MEDIUM_PIECE_POOL;
  } else {
    piecePool = SMALL_PIECE_POOL;
  }

  const validFromPool = piecePool.filter(p =>
    isPiecePlaceable(grid, p) && !wouldViolateNoTriples(p.name, queueSoFar)
  );

  if (validFromPool.length > 0) {
    return randomFromPool(validFromPool);
  }

  const allGoodPieces = Object.values(KEY_PIECES);
  const validPieces = allGoodPieces.filter(p =>
    isPiecePlaceable(grid, p) && !wouldViolateNoTriples(p.name, queueSoFar)
  );

  return randomFromPool(validPieces);
};

const findPieceForGap = (gaps, purpose) => {
  const gapCount = gaps.length;

  if (gapCount === 1) return KEY_PIECES.SINGLE;

  const rows = [...new Set(gaps.map(g => g.row))];
  const cols = [...new Set(gaps.map(g => g.col))];

  // For diagonal gaps, give appropriate line pieces instead
  if (rows.length === gapCount && cols.length === gapCount) {
    // Diagonal pattern - give a small L-piece or line
    if (gapCount === 2) return COMPLEX_PIECES.L_SMALL_1;
    if (gapCount === 3) return COMPLEX_PIECES.L_MEDIUM_1;
  }

  if (rows.length === 1) {
    if (gapCount === 2) return KEY_PIECES.DOT_2_H;
    if (gapCount === 3) return KEY_PIECES.DOT_3_H;
    if (gapCount === 4) return KEY_PIECES.DOT_4_H;
    if (gapCount === 5) return KEY_PIECES.DOT_5_H;
  }

  if (cols.length === 1) {
    if (gapCount === 2) return KEY_PIECES.DOT_2_V;
    if (gapCount === 3) return KEY_PIECES.DOT_3_V;
    if (gapCount === 4) return KEY_PIECES.DOT_4_V;
    if (gapCount === 5) return KEY_PIECES.DOT_5_V;
  }

  if (gapCount === 4 && rows.length === 2 && cols.length === 2) {
    return KEY_PIECES.SQUARE_2;
  }

  return gapCount >= 3 ? KEY_PIECES.DOT_3_H : KEY_PIECES.DOT_2_H;
};

const selectObstructionPiece = (grid, gridFullness, queueSoFar = []) => {
  // Use complex pieces but respect Flow Smoothing
  const obstructionPool = Object.values(COMPLEX_PIECES);
  const shuffled = [...obstructionPool].sort(() => Math.random() - 0.5);

  for (const piece of shuffled) {
    if (isPiecePlaceable(grid, piece) && !wouldViolateNoTriples(piece.name, queueSoFar)) {
      if (Math.random() < 0.3) {
        const easyPieces = Object.values(KEY_PIECES).filter(p =>
          isPiecePlaceable(grid, p) && !wouldViolateNoTriples(p.name, queueSoFar)
        );
        if (easyPieces.length > 0) return randomFromPool(easyPieces);
      }
      return piece;
    }
  }

  return randomFromPool(Object.values(KEY_PIECES).filter(p =>
    isPiecePlaceable(grid, p) && !wouldViolateNoTriples(p.name, queueSoFar)
  ));
};

const selectSaviorPiece = (grid, queueSoFar = []) => {
  tensionState.saviorCooldown = 5;

  const placeableSaviors = Object.values(SAVIOR_PIECES).filter(p =>
    isPiecePlaceable(grid, p) && !wouldViolateNoTriples(p.name, queueSoFar)
  );

  if (placeableSaviors.length === 0) return SAVIOR_PIECES.SINGLE;

  let bestPiece = placeableSaviors[0];
  let bestClears = 0;

  for (const piece of placeableSaviors) {
    const placements = findValidPlacements(grid, piece);
    for (const pos of placements) {
      const result = simulatePlacement(grid, piece, pos.row, pos.col);
      if (result.total > bestClears) {
        bestClears = result.total;
        bestPiece = piece;
      }
    }
  }

  return bestPiece;
};

/**
 * Select piece for PERFECT CLEAR opportunity
 */
const selectPerfectClearPiece = (grid, queueSoFar = []) => {
  const pcOpportunity = detectPerfectClearOpportunity(grid);

  if (pcOpportunity.possible && pcOpportunity.bestSolution) {
    const solution = pcOpportunity.bestSolution;
    console.log(`✨ PERFECT CLEAR POSSIBLE! ${pcOpportunity.emptyCells} cells remaining`);

    // Return the first piece from the solution that isn't already in queue
    for (const piece of solution.pieces) {
      if (!wouldViolateNoTriples(piece.name, queueSoFar) && isPiecePlaceable(grid, piece)) {
        console.log(`   → Giving ${piece.name} for perfect clear!`);
        return piece;
      }
    }
  }

  // Fallback to smart completion
  return null;
};

/**
 * Select piece for HOT STREAK reward (player doing well)
 */
const selectHotStreakPiece = (grid, queueSoFar = []) => {
  console.log(`🔥 HOT STREAK REWARD: Streak ${hotStreakState.streak}, giving premium piece!`);

  // Give pieces that enable more clears - high utility pieces
  const rewardPieces = [
    KEY_PIECES.SQUARE_3,
    KEY_PIECES.DOT_5_H, KEY_PIECES.DOT_5_V,
    KEY_PIECES.RECT_2x4, KEY_PIECES.RECT_4x2,
    KEY_PIECES.RECT_2x3, KEY_PIECES.RECT_3x2,
    KEY_PIECES.DOT_4_H, KEY_PIECES.DOT_4_V,
  ];

  // Filter by variety (don't repeat recent pieces)
  const freshPieces = rewardPieces.filter(p =>
    isPiecePlaceable(grid, p) &&
    !wouldViolateNoTriples(p.name, queueSoFar) &&
    !isPieceTooRecent(p.name)
  );

  if (freshPieces.length > 0) {
    // Weight by variety score
    const weighted = freshPieces.map(p => ({
      piece: p,
      score: getPieceVarietyScore(p.name),
    }));
    weighted.sort((a, b) => b.score - a.score);
    return weighted[0].piece;
  }

  // Fallback without variety check
  const valid = rewardPieces.filter(p =>
    isPiecePlaceable(grid, p) && !wouldViolateNoTriples(p.name, queueSoFar)
  );

  return valid.length > 0 ? randomFromPool(valid) : KEY_PIECES.SQUARE_3;
};

/**
 * Select piece for FIRE streak (player on fire - 5+ consecutive)
 */
const selectFireStreakPiece = (grid, queueSoFar = []) => {
  console.log(`🔥🔥🔥 FIRE STREAK REWARD: Giving BEST pieces!`);

  // On fire = guaranteed great pieces
  const firePieces = [
    KEY_PIECES.SQUARE_3,
    KEY_PIECES.RECT_2x4, KEY_PIECES.RECT_4x2,
    KEY_PIECES.DOT_5_H, KEY_PIECES.DOT_5_V,
  ];

  // Filter by variety
  const freshPieces = firePieces.filter(p =>
    isPiecePlaceable(grid, p) &&
    !wouldViolateNoTriples(p.name, queueSoFar) &&
    !isPieceTooRecent(p.name)
  );

  if (freshPieces.length > 0) {
    return freshPieces[Math.floor(Math.random() * freshPieces.length)];
  }

  const valid = firePieces.filter(p =>
    isPiecePlaceable(grid, p) && !wouldViolateNoTriples(p.name, queueSoFar)
  );

  return valid.length > 0 ? randomFromPool(valid) : KEY_PIECES.SQUARE_3;
};

/**
 * Apply variety filter to piece selection
 */
const applyVarietyFilter = (pieces, queueSoFar = []) => {
  // First, filter out pieces that violate no-triples and are too recent
  const varied = pieces.filter(p =>
    !wouldViolateNoTriples(p.name, queueSoFar) &&
    !isPieceTooRecent(p.name)
  );

  if (varied.length > 0) {
    // Sort by variety score (fresher pieces first)
    varied.sort((a, b) => getPieceVarietyScore(b.name) - getPieceVarietyScore(a.name));
    return varied;
  }

  // Fallback: just filter by no-triples
  return pieces.filter(p => !wouldViolateNoTriples(p.name, queueSoFar));
};

/**
 * Select large pieces for board-clearing opportunities
 * Prioritizes SQUARE_3, rectangles, and 5-bars for maximum coverage
 */
const selectBoardClearPiece = (grid, queueSoFar = []) => {
  // Heavily weighted towards largest pieces first
  const weightedPool = [
    // SQUARE_3 - highest priority (9 cells), add multiple times for weight
    KEY_PIECES.SQUARE_3, KEY_PIECES.SQUARE_3, KEY_PIECES.SQUARE_3,
    // Large rectangles (8 cells)
    KEY_PIECES.RECT_2x4, KEY_PIECES.RECT_2x4,
    KEY_PIECES.RECT_4x2, KEY_PIECES.RECT_4x2,
    // Medium rectangles (6 cells)
    KEY_PIECES.RECT_2x3, KEY_PIECES.RECT_3x2,
    // 5-bars (5 cells)
    KEY_PIECES.DOT_5_H, KEY_PIECES.DOT_5_V,
    // Fallbacks
    KEY_PIECES.SQUARE_2,
  ];

  const validPieces = weightedPool.filter(p =>
    isPiecePlaceable(grid, p) && !wouldViolateNoTriples(p.name, queueSoFar)
  );

  if (validPieces.length > 0) {
    return randomFromPool(validPieces);
  }

  // Fallback to any large piece
  const fallback = LARGE_PIECE_POOL.filter(p =>
    isPiecePlaceable(grid, p) && !wouldViolateNoTriples(p.name, queueSoFar)
  );

  return fallback.length > 0 ? randomFromPool(fallback) : KEY_PIECES.SQUARE_2;
};

const selectAssistancePiece = (grid, opportunities, queueSoFar = []) => {
  if (opportunities.rows.length > 0 || opportunities.cols.length > 0) {
    if (Math.random() < gameDifficulty.assistRate * 0.6) {
      return selectDirectorPiece(grid, opportunities, queueSoFar);
    }
  }

  // Balanced distribution based on difficulty
  const roll = Math.random();
  let piecePool;

  const largeThreshold = gameDifficulty.largePieceRate * 0.8;
  const mediumThreshold = largeThreshold + 0.40;

  if (roll < largeThreshold) {
    piecePool = LARGE_PIECE_POOL;
  } else if (roll < mediumThreshold) {
    piecePool = MEDIUM_PIECE_POOL;
  } else {
    piecePool = SMALL_PIECE_POOL;
  }

  const validFromPool = piecePool.filter(p =>
    isPiecePlaceable(grid, p) && !wouldViolateNoTriples(p.name, queueSoFar)
  );

  if (validFromPool.length > 0) {
    return randomFromPool(validFromPool);
  }

  // Fallback: medium-sized helpful pieces
  const helpfulPieces = [
    KEY_PIECES.DOT_3_H, KEY_PIECES.DOT_3_V,
    KEY_PIECES.DOT_4_H, KEY_PIECES.DOT_4_V,
    KEY_PIECES.SQUARE_2,
  ];

  const valid = helpfulPieces.filter(p =>
    isPiecePlaceable(grid, p) && !wouldViolateNoTriples(p.name, queueSoFar)
  );
  return randomFromPool(valid);
};

const selectBalancedPiece = (grid, queueSoFar = []) => {
  // Truly balanced distribution based on difficulty
  const roll = Math.random();
  let piecePool;

  // Balanced mode: 30% large, 45% medium, 25% small (adjusted by difficulty)
  const largeThreshold = 0.25 + (gameDifficulty.largePieceRate * 0.15);
  const mediumThreshold = largeThreshold + 0.45;

  if (roll < largeThreshold) {
    piecePool = LARGE_PIECE_POOL;
  } else if (roll < mediumThreshold) {
    piecePool = MEDIUM_PIECE_POOL;
  } else {
    piecePool = SMALL_PIECE_POOL;
  }

  const validFromPool = piecePool.filter(p =>
    isPiecePlaceable(grid, p) && !wouldViolateNoTriples(p.name, queueSoFar)
  );

  if (validFromPool.length > 0) {
    return randomFromPool(validFromPool);
  }

  // Fallback: any valid piece
  const allPieces = Object.values(KEY_PIECES);
  const placeable = allPieces.filter(p =>
    isPiecePlaceable(grid, p) && !wouldViolateNoTriples(p.name, queueSoFar)
  );

  if (placeable.length === 0) return SAVIOR_PIECES.SINGLE;
  return randomFromPool(placeable);
};

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

const randomFromPool = (pool) => {
  if (!pool || pool.length === 0) return KEY_PIECES.SINGLE;
  return pool[Math.floor(Math.random() * pool.length)];
};

const createPieceFromTemplate = (template) => {
  const piece = {
    id: pieceIdCounter++,
    name: template.name,
    shape: template.shape,
    color: getColorForPiece(template.name),
  };
  trackPieceInQueue(piece);
  trackRecentPiece(template.name); // Track for variety system
  return piece;
};

// ============================================================================
// MAIN GENERATION FUNCTION - Gap-Matching Combo-Feeding Engine v4.0
// ============================================================================

/**
 * Select piece using Smart Completion + Gap-Matching
 * Uses variable assist rate based on game difficulty
 */
const selectSmartPiece = (grid, queueSoFar = []) => {
  // PRIORITY 1: Check for near-complete rows/cols (Smart Completion)
  const { completions, bestPiece } = scanForSmartCompletion(grid);

  if (completions.length > 0 && bestPiece) {
    // Use game's assist rate to determine if we give the exact piece
    if (Math.random() < gameDifficulty.assistRate) {
      if (isPiecePlaceable(grid, bestPiece) && !wouldViolateNoTriples(bestPiece.name, queueSoFar)) {
        const completion = completions[0];
        console.log(`🎯 SMART COMPLETE: ${completion.type} ${completion.index} needs ${completion.gapsNeeded} cells → ${bestPiece.name}`);
        return bestPiece;
      }
    }
  }

  // PRIORITY 2: Gap-Matching Engine for structural gaps
  const { matches } = gapMatchingEngine(grid);
  const validMatches = matches.filter(m =>
    isPiecePlaceable(grid, m.piece) && !wouldViolateNoTriples(m.piece.name, queueSoFar)
  );

  if (validMatches.length > 0) {
    // Reduced probability based on difficulty (not always give exact match)
    const adjustedRate = gameDifficulty.assistRate * 0.85; // Slightly lower for gap matching

    if (Math.random() < adjustedRate) {
      const bestMatch = validMatches[0];
      console.log(`🎯 GAP-MATCH: Detected ${bestMatch.type} hole → ${bestMatch.piece.name}`);
      return bestMatch.piece;
    }
  }

  return null; // Let phase-based selection handle it
};

export const generatePiece = (level = 1, gameMode = 'classic', grid = null, piecesPlaced = 0, score = 0) => {
  const gridFullness = calculateGridFullness(grid);
  const opportunities = scanForClearOpportunities(grid);

  const allPieces = [...Object.values(KEY_PIECES), ...Object.values(COMPLEX_PIECES)];
  const placeablePieces = grid ? allPieces.filter(p => isPiecePlaceable(grid, p)) : allPieces;

  updateTensionCycle(score, gridFullness);

  const phase = getGamePhase(score, gridFullness, placeablePieces.length, piecesPlaced, grid);

  let selectedPiece;

  // ========== PRIORITY 1: SMART PIECE SELECTION ==========
  // Uses Smart Completion + Gap-Matching with variable difficulty
  if (grid && phase !== 'BOARD_CLEAR') {
    const smartPiece = selectSmartPiece(grid, currentQueuePieces);
    if (smartPiece) {
      return createPieceFromTemplate(smartPiece);
    }
  }

  // ========== PRIORITY 2: PHASE-BASED SELECTION (Fallback) ==========
  switch (phase) {
    case 'PERFECT_CLEAR':
      selectedPiece = selectPerfectClearPiece(grid, currentQueuePieces);
      if (!selectedPiece) {
        selectedPiece = selectBoardClearPiece(grid, currentQueuePieces);
      }
      break;

    case 'HOT_STREAK_FIRE':
      selectedPiece = selectFireStreakPiece(grid, currentQueuePieces);
      break;

    case 'HOT_STREAK':
      selectedPiece = selectHotStreakPiece(grid, currentQueuePieces);
      break;

    case 'COMBO_REWARD':
      console.log('✨ COMBO MOMENTUM: Perfect fit reward!');
      selectedPiece = selectPerfectFitPiece(grid, opportunities, currentQueuePieces);
      comboMomentumState.rewardPerfectFit = false;
      break;

    case 'SAVIOR':
      console.log('🆘 SAVIOR MODE: Spawning rescue piece!');
      selectedPiece = selectSaviorPiece(grid, currentQueuePieces);
      break;

    case 'BOARD_CLEAR':
      console.log('🏆 BOARD CLEAR MODE: Giving large pieces for Perfect Clear!');
      selectedPiece = selectBoardClearPiece(grid, currentQueuePieces);
      break;

    case 'SMART_DIRECTOR':
      console.log('🧠 SMART DIRECTOR: Gap analysis active (board >50%)');
      selectedPiece = selectDirectorPiece(grid, opportunities, currentQueuePieces);
      break;

    case 'DIRECTOR':
      console.log('🎬 DIRECTOR MODE: Setting up combos...');
      selectedPiece = selectDirectorPiece(grid, opportunities, currentQueuePieces);
      break;

    case 'OBSTRUCTION':
      console.log('😈 OBSTRUCTION MODE: Building tension...');
      selectedPiece = selectObstructionPiece(grid, gridFullness, currentQueuePieces);
      break;

    case 'ASSISTANCE':
      console.log('🤝 ASSISTANCE MODE: Helping player...');
      selectedPiece = selectAssistancePiece(grid, opportunities, currentQueuePieces);
      break;

    case 'BALANCED':
    default:
      console.log('⚖️ BALANCED MODE: Fair play...');
      selectedPiece = selectBalancedPiece(grid, currentQueuePieces);
      break;
  }

  if (!selectedPiece || (grid && !isPiecePlaceable(grid, selectedPiece))) {
    selectedPiece = SAVIOR_PIECES.SINGLE;
  }

  return createPieceFromTemplate(selectedPiece);
};

// Pre-defined board-clearing hand templates
const BOARD_CLEAR_HAND_TEMPLATES = [
  // Double 3x3 + Rectangle (24 cells)
  [KEY_PIECES.SQUARE_3, KEY_PIECES.SQUARE_3, KEY_PIECES.RECT_2x3],
  [KEY_PIECES.SQUARE_3, KEY_PIECES.SQUARE_3, KEY_PIECES.RECT_3x2],
  // 3x3 + Two rectangles (21-23 cells)
  [KEY_PIECES.SQUARE_3, KEY_PIECES.RECT_2x4, KEY_PIECES.RECT_3x2],
  [KEY_PIECES.SQUARE_3, KEY_PIECES.RECT_4x2, KEY_PIECES.RECT_2x3],
  // Heavy rectangles (20-22 cells)
  [KEY_PIECES.RECT_2x4, KEY_PIECES.RECT_4x2, KEY_PIECES.RECT_2x3],
  [KEY_PIECES.RECT_2x4, KEY_PIECES.RECT_2x4, KEY_PIECES.RECT_3x2],
  // 3x3 + 5-bars (19 cells)
  [KEY_PIECES.SQUARE_3, KEY_PIECES.DOT_5_H, KEY_PIECES.DOT_5_V],
  // Mixed large (17-19 cells)
  [KEY_PIECES.SQUARE_3, KEY_PIECES.RECT_2x3, KEY_PIECES.SQUARE_2],
  [KEY_PIECES.RECT_2x4, KEY_PIECES.DOT_5_H, KEY_PIECES.RECT_3x2],
];

export const generatePieceQueue = (level = 1, gameMode = 'classic', grid = null, piecesPlaced = 0, score = 0) => {
  resetQueueTracking();

  const handNumber = Math.floor(piecesPlaced / 3);
  const gridFullness = calculateGridFullness(grid);
  const queueSize = gameMode === 'gravity' ? 2 : 3;

  // ========== RANDOMIZED OPENING PHASE ==========
  // First few hands use opening style (varies by difficulty)
  if (gameMode === 'classic' && isOpeningPhase(handNumber) && piecesPlaced % 3 === 0) {
    const openingHand = generateOpeningHand(handNumber, grid);
    if (openingHand && openingHand.length === 3) {
      openingHand.forEach(p => trackPieceInQueue(p));
      return openingHand;
    }
  }

  let queue = [];

  // ========== PERFECT CLEAR FINISHER (HIGHEST PRIORITY) ==========
  // When we have a small number of cells remaining, give pieces that EXACTLY fill them
  if (grid) {
    const emptyCells = countEmptyCells(grid);

    // FINISHER MODE: 3-27 empty cells - give exact fit pieces!
    if (emptyCells >= 3 && emptyCells <= 27) {
      // 90% chance to give perfect clear hand when possible
      if (Math.random() < 0.90) {
        // First try pre-computed templates (faster)
        const templateHand = getPerfectClearFromTemplate(grid, emptyCells);
        if (templateHand && templateHand.length > 0) {
          // Pad to queue size if needed
          while (templateHand.length < queueSize) {
            templateHand.push(createPieceFromTemplate(KEY_PIECES.SINGLE));
          }
          console.log(`✨ FINISHER MODE: ${emptyCells} cells → giving exact fit!`);
          return templateHand.slice(0, queueSize);
        }

        // Fallback: dynamically find a solution
        const dynamicHand = generatePerfectClearHand(grid, emptyCells);
        if (dynamicHand && dynamicHand.length > 0) {
          while (dynamicHand.length < queueSize) {
            dynamicHand.push(createPieceFromTemplate(KEY_PIECES.SINGLE));
          }
          return dynamicHand.slice(0, queueSize);
        }
      }
    }

    // SETUP MODE: 28-40 empty cells - give big pieces to setup for clear
    if (emptyCells >= 28 && emptyCells <= 40) {
      // 60% chance to give board-clearing setup pieces
      if (Math.random() < 0.60) {
        const setupPieces = [
          KEY_PIECES.SQUARE_3,
          BOARD_CLEAR_PIECES.RECT_2x4, BOARD_CLEAR_PIECES.RECT_4x2,
          BOARD_CLEAR_PIECES.RECT_2x3, BOARD_CLEAR_PIECES.RECT_3x2,
          KEY_PIECES.DOT_5_H, KEY_PIECES.DOT_5_V,
        ];

        const placeableSetup = setupPieces.filter(p => isPiecePlaceable(grid, p));
        if (placeableSetup.length >= 2) {
          const shuffled = [...placeableSetup].sort(() => Math.random() - 0.5);
          for (let i = 0; i < queueSize && i < shuffled.length; i++) {
            queue.push(createPieceFromTemplate(shuffled[i]));
          }
          if (queue.length === queueSize) {
            console.log(`🎯 SETUP MODE: ${emptyCells} cells → giving big pieces!`);
            return queue;
          }
          queue = []; // Reset if we couldn't fill
        }
      }
    }
  }

  // ========== BOARD CLEAR HAND (BACKUP) ==========
  // When board is relatively empty, chance for large pieces
  const boardClearChance = gameDifficulty.largePieceRate * 0.6;
  if (grid && gridFullness < 0.35 && Math.random() < boardClearChance) {
    const template = BOARD_CLEAR_HAND_TEMPLATES[Math.floor(Math.random() * BOARD_CLEAR_HAND_TEMPLATES.length)];
    const allPlaceable = template.every(p => isPiecePlaceable(grid, p));

    if (allPlaceable) {
      console.log(`🏆 BOARD CLEAR HAND: ${template.map(p => p.name).join(' + ')}`);
      for (const piece of template) {
        queue.push(createPieceFromTemplate(piece));
      }
      return queue;
    }
  }

  // ========== GAP-MATCHING COMBO-FEEDING HAND ==========
  // Check if we can build a "Combo-Feeding" hand with multiple matching pieces
  if (grid) {
    const { matches } = gapMatchingEngine(grid);
    const validMatches = matches.filter(m =>
      isPiecePlaceable(grid, m.piece)
    );

    if (validMatches.length >= 2) {
      console.log(`🔥 COMBO-FEEDING HAND: ${validMatches.length} gaps detected - building solution hand!`);

      // Build hand from gap matches (no duplicates unless different positions)
      const usedTypes = new Set();
      for (const match of validMatches) {
        if (queue.length >= queueSize) break;

        // Allow same piece type only once per hand (No-Triples)
        if (usedTypes.has(match.type)) {
          const count = queue.filter(p => p.name === match.type).length;
          if (count >= 2) continue;
        }

        usedTypes.add(match.type);
        const piece = createPieceFromTemplate(match.piece);
        queue.push(piece);
      }

      // Fill remaining slots with normal generation
      while (queue.length < queueSize) {
        queue.push(generatePiece(level, gameMode, grid, piecesPlaced + queue.length, score));
      }

      console.log(`🎯 COMBO-FEEDING: ${queue.map(p => p.name).join(', ')}`);
    }
  }

  // NORMAL GENERATION (if combo-feeding didn't fill the hand)
  if (queue.length < queueSize) {
    for (let i = queue.length; i < queueSize; i++) {
      queue.push(generatePiece(level, gameMode, grid, piecesPlaced + i, score));
    }
  }

  // DIVERSITY CHECK: No-Triples constraint
  const nameCounts = {};
  for (const piece of queue) {
    nameCounts[piece.name] = (nameCounts[piece.name] || 0) + 1;
    if (nameCounts[piece.name] >= 3) {
      console.warn('⚠️ DIVERSITY CHECK: No-Triples violation, regenerating...');
      return generatePieceQueue(level, gameMode, grid, piecesPlaced, score);
    }
  }

  // FLOW SMOOTHING: Prevent 3 complex, ensure anchor (disabled for combo-feeding hands)
  if (gridFullness > 0.6) {
    queue = applyFlowSmoothing(queue, grid);
  }

  // Ensure at least one piece is placeable
  if (grid) {
    const anyPlaceable = queue.some(piece => isPiecePlaceable(grid, piece));
    if (!anyPlaceable) {
      queue[0] = createPieceFromTemplate(SAVIOR_PIECES.SINGLE);
    }
  }

  console.log(`📦 Queue: ${queue.map(p => p.name).join(', ')}`);
  return queue;
};

export const resetTensionState = () => {
  tensionState = {
    currentTension: 0,
    tensionDirection: 1,
    lastScoreMilestone: 0,
    consecutiveClears: 0,
    turnsWithoutClear: 0,
    saviorCooldown: 0,
    comboSetupActive: false,
  };
  comboMomentumState = {
    lastClearCount: 0,
    consecutiveClears: 0,
    rewardPerfectFit: false,
  };
  // Reset Hot Streak tracking
  hotStreakState = {
    streak: 0,
    totalLinesThisStreak: 0,
    isHot: false,
    isFire: false,
    lastRewardHand: 0,
  };
  // Reset piece variety tracking
  recentPieces = [];

  resetQueueTracking();

  // Initialize variable difficulty for this game session
  initializeGameDifficulty();

  console.log('🎮 NEW GAME: Smart-Assist Engine v5.0 with Hot Streak & Variety activated!');
};

export const resetPieceIdCounter = () => {
  pieceIdCounter = 1;
};

// Legacy exports
export const LEVEL_CONFIG = {
  1: { small: 70, medium: 25, large: 5 },
  2: { small: 60, medium: 30, large: 10 },
  3: { small: 50, medium: 35, large: 15 },
  4: { small: 45, medium: 35, large: 20 },
  5: { small: 40, medium: 40, large: 20 },
};

export const GRAVITY_LEVEL_CONFIG = LEVEL_CONFIG;

export const getPiecesByDifficulty = (level, gameMode = 'classic') => {
  return LEVEL_CONFIG[Math.min(level, 5)] || LEVEL_CONFIG[5];
};
