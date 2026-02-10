/**
 * PIECE GENERATOR - Single Source of Truth
 *
 * A clean, modular piece generation system with explicit priority ordering.
 * This replaces all legacy piece generation logic.
 *
 * PRIORITY ORDER (evaluated in sequence):
 * 1. LINE_COMPLETION - Pieces that complete almost-full rows/columns
 * 2. BOARD_CLEAR - Pieces that can empty the board completely
 * 3. GAP_FILL - Pieces that fit structural holes
 * 4. VARIETY - L-shapes, diagonals for variety
 * 5. FALLBACK - Any valid placeable piece
 */

// ============================================================================
// PIECE DEFINITIONS (Single Source of Truth)
// ============================================================================

const PIECES = {
  // Singles and lines
  SINGLE: { name: 'SINGLE', shape: [[1]], cells: 1 },
  DOT_2_H: { name: 'DOT_2_H', shape: [[1, 1]], cells: 2 },
  DOT_2_V: { name: 'DOT_2_V', shape: [[1], [1]], cells: 2 },
  DOT_3_H: { name: 'DOT_3_H', shape: [[1, 1, 1]], cells: 3 },
  DOT_3_V: { name: 'DOT_3_V', shape: [[1], [1], [1]], cells: 3 },
  DOT_4_H: { name: 'DOT_4_H', shape: [[1, 1, 1, 1]], cells: 4 },
  DOT_4_V: { name: 'DOT_4_V', shape: [[1], [1], [1], [1]], cells: 4 },
  DOT_5_H: { name: 'DOT_5_H', shape: [[1, 1, 1, 1, 1]], cells: 5 },
  DOT_5_V: { name: 'DOT_5_V', shape: [[1], [1], [1], [1], [1]], cells: 5 },

  // Squares and rectangles
  SQUARE_2: { name: 'SQUARE_2', shape: [[1, 1], [1, 1]], cells: 4 },
  SQUARE_3: { name: 'SQUARE_3', shape: [[1, 1, 1], [1, 1, 1], [1, 1, 1]], cells: 9 },
  RECT_2x3: { name: 'RECT_2x3', shape: [[1, 1, 1], [1, 1, 1]], cells: 6 },
  RECT_3x2: { name: 'RECT_3x2', shape: [[1, 1], [1, 1], [1, 1]], cells: 6 },
  RECT_2x4: { name: 'RECT_2x4', shape: [[1, 1, 1, 1], [1, 1, 1, 1]], cells: 8 },
  RECT_4x2: { name: 'RECT_4x2', shape: [[1, 1], [1, 1], [1, 1], [1, 1]], cells: 8 },

  // L-shapes
  L_SMALL_1: { name: 'L_SMALL_1', shape: [[1, 0], [1, 1]], cells: 3 },
  L_SMALL_2: { name: 'L_SMALL_2', shape: [[0, 1], [1, 1]], cells: 3 },
  L_SMALL_3: { name: 'L_SMALL_3', shape: [[1, 1], [1, 0]], cells: 3 },
  L_SMALL_4: { name: 'L_SMALL_4', shape: [[1, 1], [0, 1]], cells: 3 },
  L_MEDIUM_1: { name: 'L_MEDIUM_1', shape: [[1, 0, 0], [1, 1, 1]], cells: 4 },
  L_MEDIUM_2: { name: 'L_MEDIUM_2', shape: [[0, 0, 1], [1, 1, 1]], cells: 4 },
  L_MEDIUM_3: { name: 'L_MEDIUM_3', shape: [[1, 1, 1], [1, 0, 0]], cells: 4 },
  L_MEDIUM_4: { name: 'L_MEDIUM_4', shape: [[1, 1, 1], [0, 0, 1]], cells: 4 },

  // T and Z shapes
  T_SMALL: { name: 'T_SMALL', shape: [[1, 1, 1], [0, 1, 0]], cells: 4 },
  Z_SHAPE_1: { name: 'Z_SHAPE_1', shape: [[1, 1, 0], [0, 1, 1]], cells: 4 },
  Z_SHAPE_2: { name: 'Z_SHAPE_2', shape: [[0, 1, 1], [1, 1, 0]], cells: 4 },
  PLUS: { name: 'PLUS', shape: [[0, 1, 0], [1, 1, 1], [0, 1, 0]], cells: 5 },

  // Big L pieces (5 cells) - longer L shapes (removed 4-tall versions)
  L_BIG_1: { name: 'L_BIG_1', shape: [[1, 0, 0], [1, 0, 0], [1, 1, 1]], cells: 5 },  // Tall L, bottom-right
  L_BIG_2: { name: 'L_BIG_2', shape: [[0, 0, 1], [0, 0, 1], [1, 1, 1]], cells: 5 },  // Tall L, bottom-left
  L_BIG_3: { name: 'L_BIG_3', shape: [[1, 1, 1], [1, 0, 0], [1, 0, 0]], cells: 5 },  // Tall L, top-right
  L_BIG_4: { name: 'L_BIG_4', shape: [[1, 1, 1], [0, 0, 1], [0, 0, 1]], cells: 5 },  // Tall L, top-left
  L_BIG_7: { name: 'L_BIG_7', shape: [[1, 1, 1, 1], [1, 0, 0, 0]], cells: 5 },       // Wide L, bottom
  L_BIG_8: { name: 'L_BIG_8', shape: [[1, 0, 0, 0], [1, 1, 1, 1]], cells: 5 },       // Wide L, top

  // Diagonal pieces (2 blocks)
  DIAG_2_1: { name: 'DIAG_2_1', shape: [[1, 0], [0, 1]], cells: 2 },  // Diagonal down-right
  DIAG_2_2: { name: 'DIAG_2_2', shape: [[0, 1], [1, 0]], cells: 2 },  // Diagonal down-left

  // Diagonal pieces (3 blocks)
  DIAG_3_1: { name: 'DIAG_3_1', shape: [[1, 0, 0], [0, 1, 0], [0, 0, 1]], cells: 3 },  // Diagonal down-right
  DIAG_3_2: { name: 'DIAG_3_2', shape: [[0, 0, 1], [0, 1, 0], [1, 0, 0]], cells: 3 },  // Diagonal down-left
};

// Color mapping
const COLORS = {
  CYAN: '#00FFFF',
  YELLOW: '#FFFF00',
  MAGENTA: '#FF00FF',
  LIME: '#00FF00',
  ORANGE: '#FF6600',
  PINK: '#FF1493',
  BLUE: '#00BFFF',
  VIOLET: '#9D00FF',
  GOLD: '#FFD700',
  CORAL: '#FF7F50',
};

const getColor = (name) => {
  if (name === 'SINGLE') return COLORS.CYAN;
  if (name.includes('SQUARE')) return COLORS.YELLOW;
  if (name.includes('RECT')) return COLORS.ORANGE;
  if (name.includes('DOT')) return COLORS.MAGENTA;
  if (name.includes('L_BIG')) return COLORS.GOLD;  // Big L pieces are gold
  if (name.includes('L_')) return COLORS.LIME;
  if (name.includes('DIAG')) return COLORS.CORAL;  // Diagonal pieces are coral
  if (name.includes('T_') || name === 'PLUS') return COLORS.BLUE;
  if (name.includes('Z_')) return COLORS.PINK;
  return COLORS.VIOLET;
};

// ============================================================================
// BOARD ANALYSIS (Pure Functions)
// ============================================================================

const GRID_SIZE = 8;

/**
 * Analyze board state - returns everything we need to know
 */
const analyzeBoard = (grid) => {
  if (!grid) {
    return {
      isEmpty: true,
      filledCells: 0,
      emptyCells: 64,
      nearCompleteRows: [],
      nearCompleteCols: [],
    };
  }

  let filledCells = 0;
  const rowCounts = Array(GRID_SIZE).fill(0);
  const colCounts = Array(GRID_SIZE).fill(0);
  const rowGaps = Array(GRID_SIZE).fill(null).map(() => []);
  const colGaps = Array(GRID_SIZE).fill(null).map(() => []);

  // Single pass through grid
  for (let r = 0; r < GRID_SIZE; r++) {
    for (let c = 0; c < GRID_SIZE; c++) {
      if (grid[r][c] !== null) {
        filledCells++;
        rowCounts[r]++;
        colCounts[c]++;
      } else {
        rowGaps[r].push(c);
        colGaps[c].push(r);
      }
    }
  }

  // Find near-complete rows (3+ cells filled, gaps of 5 or less can be filled)
  const nearCompleteRows = [];
  for (let r = 0; r < GRID_SIZE; r++) {
    if (rowCounts[r] >= 3 && rowCounts[r] < 8) {
      const gaps = rowGaps[r];
      const gapsNeeded = 8 - rowCounts[r];
      // Check if gaps are consecutive (can be filled with a single piece)
      const consecutive = gaps.length <= 5 &&
        (gaps.length <= 1 || gaps[gaps.length - 1] - gaps[0] === gaps.length - 1);

      nearCompleteRows.push({
        row: r,
        filled: rowCounts[r],
        gapsNeeded,
        gaps,
        consecutive,
      });
    }
  }

  // Find near-complete columns
  const nearCompleteCols = [];
  for (let c = 0; c < GRID_SIZE; c++) {
    if (colCounts[c] >= 3 && colCounts[c] < 8) {
      const gaps = colGaps[c];
      const gapsNeeded = 8 - colCounts[c];
      const consecutive = gaps.length <= 5 &&
        (gaps.length <= 1 || gaps[gaps.length - 1] - gaps[0] === gaps.length - 1);

      nearCompleteCols.push({
        col: c,
        filled: colCounts[c],
        gapsNeeded,
        gaps,
        consecutive,
      });
    }
  }

  // Sort by most filled (closest to complete)
  nearCompleteRows.sort((a, b) => b.filled - a.filled);
  nearCompleteCols.sort((a, b) => b.filled - a.filled);

  return {
    isEmpty: filledCells === 0,
    filledCells,
    emptyCells: 64 - filledCells,
    nearCompleteRows,
    nearCompleteCols,
  };
};

/**
 * Check if a piece can be placed anywhere on the grid
 */
const canPlacePiece = (grid, piece) => {
  if (!grid || !piece || !piece.shape) return true;

  const shape = piece.shape;
  const rows = shape.length;
  const cols = shape[0].length;

  for (let startR = 0; startR <= GRID_SIZE - rows; startR++) {
    for (let startC = 0; startC <= GRID_SIZE - cols; startC++) {
      let canPlace = true;

      for (let r = 0; r < rows && canPlace; r++) {
        for (let c = 0; c < cols && canPlace; c++) {
          if (shape[r][c] === 1 && grid[startR + r][startC + c] !== null) {
            canPlace = false;
          }
        }
      }

      if (canPlace) return true;
    }
  }

  return false;
};

// ============================================================================
// PIECE SELECTION (Priority-Based)
// ============================================================================

/**
 * Get piece needed to complete a row
 */
const getPieceForRowCompletion = (rowInfo) => {
  if (!rowInfo.consecutive) return null;

  const gapsNeeded = rowInfo.gapsNeeded;

  if (gapsNeeded === 1) return PIECES.SINGLE;
  if (gapsNeeded === 2) return PIECES.DOT_2_H;
  if (gapsNeeded === 3) return PIECES.DOT_3_H;
  if (gapsNeeded === 4) return PIECES.DOT_4_H;
  if (gapsNeeded === 5) return PIECES.DOT_5_H;

  return null;
};

/**
 * Get piece needed to complete a column
 */
const getPieceForColCompletion = (colInfo) => {
  if (!colInfo.consecutive) return null;

  const gapsNeeded = colInfo.gapsNeeded;

  if (gapsNeeded === 1) return PIECES.SINGLE;
  if (gapsNeeded === 2) return PIECES.DOT_2_V;
  if (gapsNeeded === 3) return PIECES.DOT_3_V;
  if (gapsNeeded === 4) return PIECES.DOT_4_V;
  if (gapsNeeded === 5) return PIECES.DOT_5_V;

  return null;
};

/**
 * PRIORITY 1: Line Completion Pieces
 * Returns pieces that will complete almost-full rows/columns
 */
const selectLineCompletionPieces = (analysis, grid, maxPieces) => {
  const pieces = [];

  // First, get pieces for rows (7/8 first, then 6/8, etc.)
  for (const rowInfo of analysis.nearCompleteRows) {
    if (pieces.length >= maxPieces) break;

    const piece = getPieceForRowCompletion(rowInfo);
    if (piece && canPlacePiece(grid, piece)) {
      // Allow max 2 of same piece
      const count = pieces.filter(p => p.name === piece.name).length;
      if (count < 2) {
        pieces.push(piece);
      }
    }
  }

  // Then columns
  for (const colInfo of analysis.nearCompleteCols) {
    if (pieces.length >= maxPieces) break;

    const piece = getPieceForColCompletion(colInfo);
    if (piece && canPlacePiece(grid, piece)) {
      const count = pieces.filter(p => p.name === piece.name).length;
      if (count < 2) {
        pieces.push(piece);
      }
    }
  }

  return pieces;
};

/**
 * PRIORITY 2: Board Clear Pieces
 * Returns large pieces that help clear the board completely
 * AGGRESSIVE - always tries to push toward a complete clear
 */
const selectBoardClearPieces = (analysis, grid, maxPieces) => {
  const pieces = [];

  // If board has blocks that can be cleared with one hand, give exact-fit pieces
  if (analysis.filledCells > 0 && analysis.filledCells <= 40) {
    const templates = getBoardClearTemplate(analysis.filledCells);
    if (templates) {
      for (const piece of templates) {
        if (pieces.length >= maxPieces) break;
        if (canPlacePiece(grid, piece)) {
          pieces.push(piece);
        }
      }
      // If we got all template pieces, return immediately - this is a board clear opportunity!
      if (pieces.length >= maxPieces) {
        return pieces;
      }
    }
  }

  // Give large pieces to accelerate clearing - bigger blocks preferred
  const largePieces = [
    PIECES.SQUARE_3, PIECES.SQUARE_3,  // Double chance for 3x3
    PIECES.SQUARE_2, PIECES.SQUARE_2, PIECES.SQUARE_2,  // Triple chance for 2x2
    PIECES.RECT_2x4, PIECES.RECT_4x2,
    PIECES.RECT_2x3, PIECES.RECT_3x2,
    PIECES.L_BIG_1, PIECES.L_BIG_2, PIECES.L_BIG_3, PIECES.L_BIG_4,
    PIECES.L_BIG_7, PIECES.L_BIG_8,
    PIECES.DOT_5_H, PIECES.DOT_5_V,
    PIECES.DOT_4_H, PIECES.DOT_4_V,
    PIECES.DIAG_3_1, PIECES.DIAG_3_2,  // Diagonals
  ];

  const shuffled = [...largePieces].sort(() => Math.random() - 0.5);

  for (const piece of shuffled) {
    if (pieces.length >= maxPieces) break;
    if (canPlacePiece(grid, piece)) {
      const count = pieces.filter(p => p.name === piece.name).length;
      if (count < 2) {
        pieces.push(piece);
      }
    }
  }

  return pieces;
};

/**
 * Get template for exact board clear
 * Creative combinations that sum to exact cell counts
 */
const getBoardClearTemplate = (filledCells) => {
  const templates = {
    // Small clears (1-10 cells) - use diagonals and 2x2 where possible
    1: [PIECES.SINGLE],
    2: [PIECES.DIAG_2_1],  // Diagonal instead of line
    3: [PIECES.DIAG_3_1],  // 3-block diagonal
    4: [PIECES.SQUARE_2],  // 2x2!
    5: [PIECES.L_BIG_1],
    6: [PIECES.RECT_2x3],
    7: [PIECES.SQUARE_2, PIECES.DIAG_3_1],  // 2x2 + diagonal
    8: [PIECES.SQUARE_2, PIECES.SQUARE_2],  // Two 2x2s!
    9: [PIECES.SQUARE_3],
    10: [PIECES.SQUARE_2, PIECES.RECT_2x3],  // 2x2 + 2x3

    // Medium clears (11-20 cells) - bigger blocks
    11: [PIECES.SQUARE_3, PIECES.DIAG_2_1],
    12: [PIECES.SQUARE_2, PIECES.RECT_2x4],  // 2x2 + 2x4
    13: [PIECES.SQUARE_3, PIECES.SQUARE_2],
    14: [PIECES.SQUARE_3, PIECES.L_BIG_1],
    15: [PIECES.SQUARE_3, PIECES.RECT_2x3],
    16: [PIECES.SQUARE_2, PIECES.SQUARE_2, PIECES.RECT_2x4],  // Two 2x2 + 2x4
    17: [PIECES.SQUARE_3, PIECES.RECT_2x4],
    18: [PIECES.SQUARE_3, PIECES.SQUARE_3],  // Two 3x3s!
    19: [PIECES.SQUARE_3, PIECES.SQUARE_2, PIECES.L_BIG_1],  // No singles!
    20: [PIECES.SQUARE_2, PIECES.SQUARE_2, PIECES.RECT_2x3, PIECES.RECT_2x3],  // Creative mix

    // Large clears (21-30 cells) - satisfying big blocks
    21: [PIECES.SQUARE_3, PIECES.SQUARE_3, PIECES.DIAG_3_1],
    22: [PIECES.SQUARE_3, PIECES.SQUARE_3, PIECES.SQUARE_2],
    23: [PIECES.SQUARE_3, PIECES.SQUARE_3, PIECES.L_BIG_1],
    24: [PIECES.SQUARE_3, PIECES.SQUARE_3, PIECES.RECT_2x3],
    25: [PIECES.SQUARE_3, PIECES.RECT_2x4, PIECES.RECT_2x4],
    26: [PIECES.SQUARE_3, PIECES.SQUARE_3, PIECES.RECT_2x4],
    27: [PIECES.SQUARE_3, PIECES.SQUARE_3, PIECES.SQUARE_3],  // Three 3x3s!
    28: [PIECES.SQUARE_3, PIECES.SQUARE_3, PIECES.SQUARE_2, PIECES.RECT_2x3],
    29: [PIECES.SQUARE_3, PIECES.SQUARE_3, PIECES.SQUARE_3, PIECES.DIAG_2_1],
    30: [PIECES.SQUARE_3, PIECES.SQUARE_3, PIECES.RECT_2x3, PIECES.RECT_2x3],

    // Extra large clears (31-40 cells)
    31: [PIECES.SQUARE_3, PIECES.SQUARE_3, PIECES.SQUARE_3, PIECES.SQUARE_2],
    32: [PIECES.SQUARE_2, PIECES.SQUARE_2, PIECES.SQUARE_2, PIECES.SQUARE_2, PIECES.RECT_2x4, PIECES.RECT_2x4],
    33: [PIECES.SQUARE_3, PIECES.SQUARE_3, PIECES.SQUARE_3, PIECES.RECT_2x3],
    34: [PIECES.SQUARE_3, PIECES.SQUARE_3, PIECES.RECT_2x4, PIECES.RECT_2x4],
    35: [PIECES.SQUARE_3, PIECES.SQUARE_3, PIECES.SQUARE_3, PIECES.RECT_2x4],
    36: [PIECES.SQUARE_3, PIECES.SQUARE_3, PIECES.SQUARE_3, PIECES.SQUARE_3],  // Four 3x3s!
    37: [PIECES.SQUARE_3, PIECES.SQUARE_3, PIECES.SQUARE_3, PIECES.SQUARE_2, PIECES.L_BIG_1],
    38: [PIECES.SQUARE_3, PIECES.SQUARE_3, PIECES.SQUARE_2, PIECES.SQUARE_2, PIECES.RECT_2x4],
    39: [PIECES.SQUARE_3, PIECES.SQUARE_3, PIECES.SQUARE_3, PIECES.RECT_2x3, PIECES.RECT_2x3],
    40: [PIECES.SQUARE_3, PIECES.SQUARE_3, PIECES.SQUARE_3, PIECES.SQUARE_3, PIECES.SQUARE_2],
  };

  return templates[filledCells] || null;
};

/**
 * PRIORITY 3: Gap Fill Pieces
 * Returns pieces that fit structural holes on the board
 * Favors bigger pieces - 2x2 appears multiple times for higher frequency
 */
const selectGapFillPieces = (grid, maxPieces, exclude = []) => {
  const pieces = [];
  const excludeNames = new Set(exclude.map(p => p.name));

  // Bigger pieces that fill well - 2x2 listed multiple times for higher chance
  const fillPieces = [
    PIECES.SQUARE_2, PIECES.SQUARE_2, PIECES.SQUARE_2,  // Triple 2x2 for frequency
    PIECES.RECT_2x3, PIECES.RECT_3x2,
    PIECES.RECT_2x4, PIECES.RECT_4x2,
    PIECES.SQUARE_3,
    PIECES.DOT_5_H, PIECES.DOT_5_V,
    PIECES.DOT_4_H, PIECES.DOT_4_V,
    PIECES.DOT_3_H, PIECES.DOT_3_V,
    PIECES.L_MEDIUM_1, PIECES.L_MEDIUM_2, PIECES.L_MEDIUM_3, PIECES.L_MEDIUM_4,
    PIECES.DIAG_2_1, PIECES.DIAG_2_2,  // Diagonals
    PIECES.DIAG_3_1, PIECES.DIAG_3_2,
  ];

  const shuffled = [...fillPieces].sort(() => Math.random() - 0.5);

  for (const piece of shuffled) {
    if (pieces.length >= maxPieces) break;
    if (excludeNames.has(piece.name)) continue;
    if (canPlacePiece(grid, piece)) {
      pieces.push(piece);
    }
  }

  return pieces;
};

/**
 * PRIORITY 4: Variety Pieces
 * Returns L-shapes, diagonals, and other fun shapes for variety
 */
const selectVarietyPieces = (grid, maxPieces, exclude = []) => {
  const pieces = [];
  const excludeNames = new Set(exclude.map(p => p.name));

  const varietyPieces = [
    // Diagonal pieces (new!)
    PIECES.DIAG_2_1, PIECES.DIAG_2_2,
    PIECES.DIAG_3_1, PIECES.DIAG_3_2,
    // 2x2 squares (more frequent)
    PIECES.SQUARE_2, PIECES.SQUARE_2,
    // L-shapes (small)
    PIECES.L_SMALL_1, PIECES.L_SMALL_2, PIECES.L_SMALL_3, PIECES.L_SMALL_4,
    // L-shapes (medium)
    PIECES.L_MEDIUM_1, PIECES.L_MEDIUM_2, PIECES.L_MEDIUM_3, PIECES.L_MEDIUM_4,
    // L-shapes (big - 5 cells)
    PIECES.L_BIG_1, PIECES.L_BIG_2, PIECES.L_BIG_3, PIECES.L_BIG_4,
    PIECES.L_BIG_7, PIECES.L_BIG_8,
    // T and Z shapes
    PIECES.T_SMALL, PIECES.PLUS,
    PIECES.Z_SHAPE_1, PIECES.Z_SHAPE_2,
    // Rectangles for variety
    PIECES.RECT_2x3, PIECES.RECT_3x2,
  ];

  const shuffled = [...varietyPieces].sort(() => Math.random() - 0.5);

  for (const piece of shuffled) {
    if (pieces.length >= maxPieces) break;
    if (excludeNames.has(piece.name)) continue;
    if (canPlacePiece(grid, piece)) {
      pieces.push(piece);
    }
  }

  return pieces;
};

/**
 * PRIORITY 5: Fallback Pieces
 * Returns any valid placeable piece - prioritizes bigger pieces over 1x1
 */
const selectFallbackPieces = (grid, maxPieces, exclude = []) => {
  const pieces = [];
  const excludeNames = new Set(exclude.map(p => p.name));

  // Prioritized list - bigger pieces first, SINGLE only as last resort
  const prioritizedPieces = [
    PIECES.SQUARE_2, PIECES.SQUARE_2,  // 2x2 high priority
    PIECES.RECT_2x3, PIECES.RECT_3x2,
    PIECES.DOT_3_H, PIECES.DOT_3_V,
    PIECES.DOT_4_H, PIECES.DOT_4_V,
    PIECES.L_SMALL_1, PIECES.L_SMALL_2, PIECES.L_SMALL_3, PIECES.L_SMALL_4,
    PIECES.L_MEDIUM_1, PIECES.L_MEDIUM_2,
    PIECES.DIAG_2_1, PIECES.DIAG_2_2,
    PIECES.DIAG_3_1, PIECES.DIAG_3_2,
    PIECES.DOT_2_H, PIECES.DOT_2_V,  // 2-blocks before 1x1
    PIECES.SINGLE,  // Only as last resort
  ];

  const shuffled = [...prioritizedPieces].sort(() => Math.random() - 0.5);

  for (const piece of shuffled) {
    if (pieces.length >= maxPieces) break;
    if (excludeNames.has(piece.name)) continue;
    if (canPlacePiece(grid, piece)) {
      pieces.push(piece);
    }
  }

  // Ultimate fallback - try 2x2 first, then 1x1
  if (pieces.length === 0) {
    if (canPlacePiece(grid, PIECES.SQUARE_2)) {
      pieces.push(PIECES.SQUARE_2);
    } else if (canPlacePiece(grid, PIECES.DOT_2_H)) {
      pieces.push(PIECES.DOT_2_H);
    } else {
      pieces.push(PIECES.SINGLE);
    }
  }

  return pieces;
};

// ============================================================================
// MAIN GENERATOR (State Machine)
// ============================================================================

let pieceIdCounter = 1;

/**
 * Create a piece instance from template (with safety check)
 */
const createPiece = (template) => {
  // Safety check - if template is invalid, use SINGLE
  if (!template || !template.name || !template.shape) {
    return {
      id: pieceIdCounter++,
      name: 'SINGLE',
      shape: [[1]],
      color: COLORS.CYAN,
    };
  }
  return {
    id: pieceIdCounter++,
    name: template.name,
    shape: template.shape,
    color: getColor(template.name),
  };
};

/**
 * MAIN ENTRY POINT: Generate piece queue
 *
 * This is the single source of truth for piece generation.
 * Execution order is explicit and guaranteed.
 *
 * @param {number} level - Current game level (unused, kept for compatibility)
 * @param {string} gameMode - Game mode ('classic', 'gravity', 'story')
 * @param {Array} grid - Current grid state
 * @param {number} piecesPlaced - Number of pieces placed (unused)
 * @param {number} score - Current score (unused)
 * @returns {Array} Queue of pieces
 */
// Board-clearing combo sets - 3 pieces that TOGETHER clear lines when all placed correctly
// These are strategic combos - player must place all 3 pieces to complete rows/columns
const CLEAR_COMBOS = [
  // COMBO 1: Row filler - DOT_5_H + DOT_3_H = 8 cells = 1 complete row!
  // Place 5H at (row,0) and 3H at (row,5) to clear that row
  [PIECES.DOT_5_H, PIECES.DOT_3_H, PIECES.DOT_5_H],  // Can clear 2 rows!

  // COMBO 2: Double row clear - Two 2x4 rects side by side fill 2 complete rows
  // Place at (0,0) and (0,4) to clear rows 0-1
  [PIECES.RECT_2x4, PIECES.RECT_2x4, PIECES.SQUARE_2],

  // COMBO 3: Column filler - DOT_5_V + DOT_3_V = 8 cells = 1 complete column!
  [PIECES.DOT_5_V, PIECES.DOT_3_V, PIECES.DOT_5_V],  // Can clear 2 columns!

  // COMBO 4: Triple 2x4 - can fill 3 sets of 2 rows = 6 rows potential!
  [PIECES.RECT_2x4, PIECES.RECT_2x4, PIECES.RECT_2x4],

  // COMBO 5: Triple 4x2 - can fill multiple column pairs
  [PIECES.RECT_4x2, PIECES.RECT_4x2, PIECES.RECT_4x2],

  // COMBO 6: Mixed row fillers
  [PIECES.DOT_5_H, PIECES.DOT_3_H, PIECES.RECT_2x4],  // 1 row + 2 rows = 3 rows!

  // COMBO 7: Mixed column fillers
  [PIECES.DOT_5_V, PIECES.DOT_3_V, PIECES.RECT_4x2],  // 1 col + 2 cols potential

  // COMBO 8: Row + Column cross clear
  [PIECES.DOT_5_H, PIECES.DOT_3_H, PIECES.DOT_5_V],  // Row clear + partial column

  // COMBO 9: Big blocks that fill together
  [PIECES.SQUARE_3, PIECES.SQUARE_3, PIECES.RECT_2x3],  // 9+9+6 = 24 cells = 3 rows

  // COMBO 10: Another row filler variation
  [PIECES.DOT_4_H, PIECES.DOT_4_H, PIECES.DOT_5_H],  // 4+4 = row, plus 5 for another

  // COMBO 11: L-shape strategic combo
  [PIECES.L_BIG_1, PIECES.DOT_5_H, PIECES.DOT_3_H],  // L fills corner, lines complete row

  // COMBO 12: Rectangle power combo
  [PIECES.RECT_2x3, PIECES.RECT_2x3, PIECES.RECT_2x4],  // 6+6+8 = 20 cells
];

export const generatePieceQueue = (level = 1, gameMode = 'classic', grid = null, piecesPlaced = 0, score = 0) => {
  const queueSize = gameMode === 'gravity' ? 2 : 3;

  // If board is empty or null, give BOARD-CLEARING COMBOS!
  // High chance (70%) to get a perfect combo that clears when placed
  const isEmpty = !grid || grid.every(row => row.every(cell => cell === null));
  if (isEmpty) {
    // 70% chance of a clear combo, 30% chance of big pieces
    if (Math.random() < 0.70) {
      // Pick a random clear combo
      const combo = CLEAR_COMBOS[Math.floor(Math.random() * CLEAR_COMBOS.length)];
      const result = combo.slice(0, queueSize).map(template => ({
        id: pieceIdCounter++,
        name: template.name,
        shape: template.shape,
        color: getColor(template.name),
      }));
      return result;
    }

    // Fallback: big satisfying pieces
    const bigStartPieces = [
      PIECES.SQUARE_3,     // 3x3 - big and satisfying
      PIECES.SQUARE_2,     // 2x2 - great starter
      PIECES.RECT_2x4,     // 2x4 rectangle
      PIECES.RECT_4x2,     // 4x2 rectangle
      PIECES.L_BIG_1,      // Big L
      PIECES.L_BIG_2,      // Big L
      PIECES.DOT_5_H,      // 5 horizontal
      PIECES.DOT_5_V,      // 5 vertical
    ];
    const shuffled = [...bigStartPieces].sort(() => Math.random() - 0.5);
    const result = [];
    for (let i = 0; i < queueSize; i++) {
      const template = shuffled[i % shuffled.length];
      result.push({
        id: pieceIdCounter++,
        name: template.name,
        shape: template.shape,
        color: getColor(template.name),
      });
    }
    return result;
  }

  try {
    // STEP 1: Analyze board state
    const analysis = analyzeBoard(grid);

    // STEP 1.5: If board has very few pieces (<20 cells), chance for another clear combo!
    // This creates chain-clearing opportunities
    if (analysis.filledCells > 0 && analysis.filledCells <= 20) {
      // 40% chance of clear combo on sparse boards
      if (Math.random() < 0.40) {
        const combo = CLEAR_COMBOS[Math.floor(Math.random() * CLEAR_COMBOS.length)];
        // Only use pieces that can be placed
        const validPieces = combo.filter(p => canPlacePiece(grid, p));
        if (validPieces.length >= queueSize) {
          return validPieces.slice(0, queueSize).map(template => ({
            id: pieceIdCounter++,
            name: template.name,
            shape: template.shape,
            color: getColor(template.name),
          }));
        }
      }
    }

    // STEP 2: Select pieces in priority order
    let selectedPieces = [];

    // Priority 1: Line completion (always first)
    if (!analysis.isEmpty) {
      const lineCompletionPieces = selectLineCompletionPieces(analysis, grid, queueSize);
      if (lineCompletionPieces && lineCompletionPieces.length > 0) {
        selectedPieces.push(...lineCompletionPieces.filter(p => p));
      }
    }

    // Priority 2: Board clear (if board has blocks and not full yet)
    if (selectedPieces.length < queueSize && analysis.filledCells > 0) {
      const needed = queueSize - selectedPieces.length;
      const boardClearPieces = selectBoardClearPieces(analysis, grid, needed);
      if (boardClearPieces && boardClearPieces.length > 0) {
        selectedPieces.push(...boardClearPieces.filter(p => p));
      }
    }

    // Priority 3: Gap fill
    if (selectedPieces.length < queueSize) {
      const needed = queueSize - selectedPieces.length;
      const gapFillPieces = selectGapFillPieces(grid, needed, selectedPieces);
      if (gapFillPieces && gapFillPieces.length > 0) {
        selectedPieces.push(...gapFillPieces.filter(p => p));
      }
    }

    // Priority 4: Variety (30% chance to include one)
    if (selectedPieces.length > 0 && Math.random() < 0.30) {
      const varietyPieces = selectVarietyPieces(grid, 1, selectedPieces);
      if (varietyPieces && varietyPieces.length > 0 && varietyPieces[0]) {
        // Replace last piece with variety piece
        selectedPieces[selectedPieces.length - 1] = varietyPieces[0];
      }
    }

    // Priority 5: Fallback (if still not enough)
    if (selectedPieces.length < queueSize) {
      const needed = queueSize - selectedPieces.length;
      const fallbackPieces = selectFallbackPieces(grid, needed, selectedPieces);
      if (fallbackPieces && fallbackPieces.length > 0) {
        selectedPieces.push(...fallbackPieces.filter(p => p));
      }
    }

    // Filter out any undefined/null pieces
    selectedPieces = selectedPieces.filter(p => p && p.name && p.shape);

    // STEP 3: Ensure no triples and all placeable
    selectedPieces = enforceNoTriples(selectedPieces, grid);
    selectedPieces = ensureAllPlaceable(selectedPieces, grid);

    // STEP 4: Create piece instances
    const queue = selectedPieces.slice(0, queueSize).map(createPiece);

    // STEP 5: Final validation - ensure we always have enough pieces
    while (queue.length < queueSize) {
      queue.push(createPiece(PIECES.SINGLE));
    }

    return queue;
  } catch (error) {
    // Emergency fallback - return simple pieces to prevent crash
    const queueSize = gameMode === 'gravity' ? 2 : 3;
    const emergencyQueue = [];
    for (let i = 0; i < queueSize; i++) {
      emergencyQueue.push({
        id: pieceIdCounter++,
        name: 'SINGLE',
        shape: [[1]],
        color: COLORS.CYAN,
      });
    }
    return emergencyQueue;
  }
};

/**
 * Enforce no more than 2 of the same piece
 */
const enforceNoTriples = (pieces, grid) => {
  if (!pieces || pieces.length === 0) return [];

  const counts = {};
  const result = [];

  for (const piece of pieces) {
    // Skip invalid pieces
    if (!piece || !piece.name) continue;

    counts[piece.name] = (counts[piece.name] || 0) + 1;

    if (counts[piece.name] <= 2) {
      result.push(piece);
    } else {
      // Find a replacement
      const replacement = findReplacementPiece(grid, Object.keys(counts));
      if (replacement) {
        result.push(replacement);
        counts[replacement.name] = (counts[replacement.name] || 0) + 1;
      }
    }
  }

  return result;
};

/**
 * Find a replacement piece that's not in the excluded list
 */
const findReplacementPiece = (grid, excludeNames) => {
  const excludeSet = new Set(excludeNames);
  const allPieces = Object.values(PIECES);

  for (const piece of allPieces) {
    if (!excludeSet.has(piece.name) && canPlacePiece(grid, piece)) {
      return piece;
    }
  }

  return PIECES.SINGLE;
};

/**
 * Ensure at least one piece is placeable
 */
const ensureAllPlaceable = (pieces, grid) => {
  if (!pieces || pieces.length === 0) return [PIECES.SINGLE];
  if (!grid) return pieces;

  const hasPlaceable = pieces.some(p => p && canPlacePiece(grid, p));

  if (!hasPlaceable) {
    pieces[0] = PIECES.SINGLE;
  }

  return pieces;
};

/**
 * Reset the piece ID counter (call on new game)
 */
export const resetPieceGenerator = () => {
  pieceIdCounter = 1;
};

// ============================================================================
// COMPATIBILITY EXPORTS (for legacy code)
// ============================================================================

/**
 * Reset state (no-op in new architecture, kept for compatibility)
 */
export const resetTensionState = () => {
  pieceIdCounter = 1;
};

/**
 * Update combo momentum (no-op, kept for compatibility)
 */
export const updateComboMomentum = () => {};

/**
 * Update hot streak (no-op, kept for compatibility)
 */
export const updateHotStreak = () => {};

/**
 * Record perfect clear (no-op, kept for compatibility)
 */
export const recordPerfectClear = () => {};

// ============================================================================
// EXPORTS
// ============================================================================

export { PIECES, COLORS, analyzeBoard, canPlacePiece };
