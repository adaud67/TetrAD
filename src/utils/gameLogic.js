// Core game logic functions for Block Blast

export const GRID_SIZE = 8;

// Create an empty 8x8 grid
export const createEmptyGrid = () => {
  return Array(GRID_SIZE)
    .fill(null)
    .map(() => Array(GRID_SIZE).fill(null));
};

// Create a grid with preset blocks for increased difficulty
export const createGridWithPresetBlocks = () => {
  const grid = createEmptyGrid();
  const presetColors = ['#808080', '#A0A0A0', '#909090']; // Gray preset blocks

  // Add 8-12 random preset blocks scattered across the grid
  const blockCount = Math.floor(Math.random() * 5) + 8; // 8-12 blocks

  for (let i = 0; i < blockCount; i++) {
    let row, col;
    let attempts = 0;

    // Find an empty cell (with max attempts to avoid infinite loop)
    do {
      row = Math.floor(Math.random() * GRID_SIZE);
      col = Math.floor(Math.random() * GRID_SIZE);
      attempts++;
    } while (grid[row][col] !== null && attempts < 50);

    if (attempts < 50) {
      grid[row][col] = {
        color: presetColors[Math.floor(Math.random() * presetColors.length)],
        pieceId: 'preset',
        timestamp: Date.now(),
      };
    }
  }

  return grid;
};

// Deep clone a grid
export const cloneGrid = (grid) => {
  return grid.map((row) => [...row]);
};

// Check if a piece can be placed at the given position
export const canPlacePiece = (grid, piece, startRow, startCol) => {
  const { shape } = piece;

  for (let row = 0; row < shape.length; row++) {
    for (let col = 0; col < shape[row].length; col++) {
      if (shape[row][col] === 1) {
        const gridRow = startRow + row;
        const gridCol = startCol + col;

        // Check if out of bounds
        if (
          gridRow < 0 ||
          gridRow >= GRID_SIZE ||
          gridCol < 0 ||
          gridCol >= GRID_SIZE
        ) {
          return false;
        }

        // Check if cell is already occupied
        if (grid[gridRow][gridCol] !== null) {
          return false;
        }
      }
    }
  }

  return true;
};

// Place a piece on the grid at the given position
export const placePieceOnGrid = (grid, piece, startRow, startCol) => {
  const newGrid = cloneGrid(grid);
  const { shape, color, id } = piece;

  for (let row = 0; row < shape.length; row++) {
    for (let col = 0; col < shape[row].length; col++) {
      if (shape[row][col] === 1) {
        const gridRow = startRow + row;
        const gridCol = startCol + col;
        newGrid[gridRow][gridCol] = {
          color,
          pieceId: id,
          timestamp: Date.now(),
        };
      }
    }
  }

  return newGrid;
};

// Find all completed rows and columns
export const findCompletedLines = (grid) => {
  const completedRows = [];
  const completedCols = [];

  // Check rows
  for (let row = 0; row < GRID_SIZE; row++) {
    if (grid[row].every((cell) => cell !== null)) {
      completedRows.push(row);
    }
  }

  // Check columns
  for (let col = 0; col < GRID_SIZE; col++) {
    let isComplete = true;
    for (let row = 0; row < GRID_SIZE; row++) {
      if (grid[row][col] === null) {
        isComplete = false;
        break;
      }
    }
    if (isComplete) {
      completedCols.push(col);
    }
  }

  return { rows: completedRows, cols: completedCols };
};

// Clear completed lines from the grid
export const clearLines = (grid, lines) => {
  const newGrid = cloneGrid(grid);
  const { rows, cols } = lines;
  let clearedCount = 0;

  // Track which cells we've already cleared to avoid double counting
  const clearedCells = new Set();

  // Clear rows
  rows.forEach((rowIndex) => {
    for (let col = 0; col < GRID_SIZE; col++) {
      const key = `${rowIndex}-${col}`;
      const cell = newGrid[rowIndex][col];

      // Skip preset blocks (story mode)
      if (cell && cell.isPreset) {
        continue;
      }

      if (cell !== null && !clearedCells.has(key)) {
        clearedCells.add(key);
        clearedCount++;
      }
      newGrid[rowIndex][col] = cell && cell.isPreset ? cell : null;
    }
  });

  // Clear columns
  cols.forEach((colIndex) => {
    for (let row = 0; row < GRID_SIZE; row++) {
      const key = `${row}-${colIndex}`;
      const cell = newGrid[row][colIndex];

      // Skip preset blocks (story mode)
      if (cell && cell.isPreset) {
        continue;
      }

      if (cell !== null && !clearedCells.has(key)) {
        clearedCells.add(key);
        clearedCount++;
      }
      newGrid[row][colIndex] = cell && cell.isPreset ? cell : null;
    }
  });

  return { newGrid, clearedCount, linesCleared: rows.length + cols.length };
};

// Apply gravity to the grid - blocks fall down to fill empty spaces
export const applyGravity = (grid) => {
  const newGrid = cloneGrid(grid);

  // Process each column from bottom to top
  for (let col = 0; col < GRID_SIZE; col++) {
    // Start from the bottom and work up
    let writeRow = GRID_SIZE - 1; // Position where we'll write the next filled cell

    // Scan from bottom to top
    for (let readRow = GRID_SIZE - 1; readRow >= 0; readRow--) {
      if (newGrid[readRow][col] !== null) {
        // Found a filled cell - move it down to writeRow if needed
        if (readRow !== writeRow) {
          newGrid[writeRow][col] = newGrid[readRow][col];
          newGrid[readRow][col] = null;
        }
        writeRow--; // Move write position up
      }
    }
  }

  return newGrid;
};

// Check if blocks have reached the top row (gravity mode lose condition)
export const hasReachedTop = (grid) => {
  // Check if any cell in the top row (row 0) is filled
  return grid[0].some((cell) => cell !== null);
};

// Calculate streak multiplier based on current streak
export const getStreakMultiplier = (streak) => {
  if (streak === 0) return 1.0;
  if (streak === 1) return 1.2;
  if (streak === 2) return 1.5;
  if (streak === 3) return 1.8;
  if (streak === 4) return 2.0;
  if (streak >= 5) return 2.5;
  return 1.0;
};

// Calculate score based on lines cleared, combo, level, and streak
export const calculateScore = (linesCleared, combo, level, streak = 0) => {
  if (linesCleared === 0) return 0;

  const BASE_POINTS = 250; // Reduced to 1/4
  // Multipliers for clearing multiple lines at once
  const LINE_MULTIPLIERS = [0, 1, 3, 6, 12, 22, 38, 60, 90]; // For 0, 1, 2, 3, 4, 5, 6, 7, 8+ lines

  const multiplierIndex = Math.min(linesCleared, LINE_MULTIPLIERS.length - 1);
  const lineBonus = linesCleared * BASE_POINTS * LINE_MULTIPLIERS[multiplierIndex];

  // Combo bonus - reward consecutive clears
  const comboBonus = combo > 1 ? (combo - 1) * 1250 : 0; // Reduced to 1/4

  // Extra bonus for clearing multiple lines in a single placement
  let multiLineBonusPercent = 0;
  if (linesCleared >= 2) multiLineBonusPercent = 0.25;  // +25% for 2 lines
  if (linesCleared >= 3) multiLineBonusPercent = 0.5;   // +50% for 3 lines
  if (linesCleared >= 4) multiLineBonusPercent = 1.0;   // +100% for 4 lines
  if (linesCleared >= 5) multiLineBonusPercent = 1.5;   // +150% for 5+ lines

  const multiLineBonus = lineBonus * multiLineBonusPercent;
  const levelMultiplier = 1 + (level - 1) * 0.2;

  // Apply streak multiplier
  const streakMultiplier = getStreakMultiplier(streak);

  return Math.floor((lineBonus + multiLineBonus + comboBonus) * levelMultiplier * streakMultiplier);
};

// Get all valid positions where a piece can be placed
export const getValidPlacements = (grid, piece) => {
  const validPositions = [];

  for (let row = 0; row < GRID_SIZE; row++) {
    for (let col = 0; col < GRID_SIZE; col++) {
      if (canPlacePiece(grid, piece, row, col)) {
        validPositions.push({ row, col });
      }
    }
  }

  return validPositions;
};

// Check if any piece from the list can be placed anywhere on the grid
export const anyPieceCanBePlaced = (grid, pieces) => {
  // Safety check
  if (!pieces || !Array.isArray(pieces) || pieces.length === 0) {
    return true; // Assume game continues if no pieces to check
  }
  if (!grid) {
    return true; // Empty grid means any piece can be placed
  }

  for (const piece of pieces) {
    // Skip invalid pieces
    if (!piece || !piece.shape) continue;

    const validPlacements = getValidPlacements(grid, piece);
    if (validPlacements.length > 0) {
      return true;
    }
  }
  return false;
};

// Check if game is over (no pieces can be placed)
export const isGameOver = (grid, pieces) => {
  // Safety: if no valid pieces provided, game continues
  if (!pieces || !Array.isArray(pieces) || pieces.length === 0) {
    return false;
  }
  return !anyPieceCanBePlaced(grid, pieces);
};

// Check if grid is completely empty (Perfect Clear)
export const isPerfectClear = (grid) => {
  for (let row = 0; row < GRID_SIZE; row++) {
    for (let col = 0; col < GRID_SIZE; col++) {
      if (grid[row][col] !== null) {
        return false;
      }
    }
  }
  return true;
};

// Near-Miss Detection: Find rows/columns that are almost complete (7/8 full)
export const findNearMissLines = (grid) => {
  const nearMissRows = [];
  const nearMissCols = [];

  // Check rows
  for (let row = 0; row < GRID_SIZE; row++) {
    let filledCount = 0;
    for (let col = 0; col < GRID_SIZE; col++) {
      if (grid[row][col] !== null) {
        filledCount++;
      }
    }
    if (filledCount === 7) {
      nearMissRows.push(row);
    }
  }

  // Check columns
  for (let col = 0; col < GRID_SIZE; col++) {
    let filledCount = 0;
    for (let row = 0; row < GRID_SIZE; row++) {
      if (grid[row][col] !== null) {
        filledCount++;
      }
    }
    if (filledCount === 7) {
      nearMissCols.push(col);
    }
  }

  return { rows: nearMissRows, cols: nearMissCols };
};

// Calculate the number of pieces needed to level up (made slightly harder)
export const getPiecesForNextLevel = (level) => {
  // Reduced thresholds = faster level progression = harder difficulty
  const thresholds = [0, 15, 35, 60, 90, 125, 165, 210, 260, 315, 375];
  return thresholds[Math.min(level, thresholds.length - 1)] || 450;
};

// Check if player should level up
export const shouldLevelUp = (piecesPlaced, currentLevel) => {
  const nextThreshold = getPiecesForNextLevel(currentLevel + 1);
  return piecesPlaced >= nextThreshold;
};

// Get piece dimensions (width and height)
export const getPieceDimensions = (shape) => {
  const height = shape.length;
  const width = shape[0]?.length || 0;
  return { width, height };
};

// Count cells in a piece
export const countPieceCells = (shape) => {
  let count = 0;
  for (let row = 0; row < shape.length; row++) {
    for (let col = 0; col < shape[row].length; col++) {
      if (shape[row][col] === 1) {
        count++;
      }
    }
  }
  return count;
};
