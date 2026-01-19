// Game reducer for state management

import {
  createEmptyGrid,
  createGridWithPresetBlocks,
  placePieceOnGrid,
  findCompletedLines,
  clearLines,
  calculateScore,
  isGameOver,
  shouldLevelUp,
  countPieceCells,
  applyGravity,
  hasReachedTop,
  isPerfectClear,
  findNearMissLines,
} from '../utils/gameLogic';
import { triggerFeedback, triggerPerfectClear, triggerStreakMilestone } from '../utils/feedbackTriggers';
import { generatePieceQueue } from '../utils/pieceShapes';
import { shouldAddPresetBlocks, incrementGamesPlayed, completeStoryLevel } from '../utils/localStorage';
import { createLevelGrid, getLevel, isLevelComplete } from '../utils/storyLevels';

// Action types
export const PLACE_PIECE = 'PLACE_PIECE';
export const UPDATE_DRAG_STATE = 'UPDATE_DRAG_STATE';
export const RESET_GAME = 'RESET_GAME';
export const LOAD_HIGH_SCORE = 'LOAD_HIGH_SCORE';
export const SET_GAME_MODE = 'SET_GAME_MODE';
export const START_GAME = 'START_GAME';
export const START_STORY_LEVEL = 'START_STORY_LEVEL';
export const COMPLETE_LEVEL = 'COMPLETE_LEVEL';
export const CONTINUE_GAME = 'CONTINUE_GAME';

// Initial state factory
export const createInitialState = (highScore = 0, gameMode = 'classic', storyLevel = null) => {
  // Increment games played counter (not for story mode)
  if (gameMode !== 'story') {
    incrementGamesPlayed();
  }

  let grid;
  let targetScore = null;
  let levelInfo = null;
  let usePresetBlocks = false;

  // Story mode uses level-specific grids
  if (gameMode === 'story' && storyLevel) {
    grid = createLevelGrid(storyLevel);
    levelInfo = getLevel(storyLevel);
    targetScore = levelInfo.targetScore;
  } else if (gameMode === 'hard') {
    // Hard mode always has preset blocks
    usePresetBlocks = true;
    grid = createGridWithPresetBlocks();
  } else {
    // Classic mode - always empty grid
    grid = createEmptyGrid();
  }

  return {
    grid,
    currentPieces: generatePieceQueue(1, gameMode, grid, 0, 0), // Pass initial grid, piecesPlaced, and score
    score: 0,
    highScore,
    level: 1,
    piecesPlaced: 0,
    combo: 0,
    streak: 0, // NEW: Track consecutive turns with line clears
    lastComboInfo: null, // {linesCleared, points, combo} for animation
    nearMissLines: { rows: [], cols: [] }, // NEW: Track near-miss rows/cols (7/8 full)
    gameStatus: 'playing', // 'playing', 'gameOver', 'levelComplete'
    gameMode, // 'classic', 'gravity', or 'story'
    hasPresetBlocks: usePresetBlocks || gameMode === 'story', // Track if this game has preset blocks
    storyLevel: gameMode === 'story' ? storyLevel : null, // Current story level number
    targetScore, // Target score for story mode
    levelInfo, // Level metadata for story mode
    hasContinued: false, // Track if player has used continue (watch ad) this game
    dragState: {
      isDragging: false,
      pieceId: null,
      dragAnchor: null,
      previewPosition: null,
      isValidPlacement: false,
    },
  };
};

// Game reducer
export const gameReducer = (state, action) => {
  switch (action.type) {
    case PLACE_PIECE: {
      const { piece, row, col } = action.payload;

      // Place piece on grid
      let newGrid = placePieceOnGrid(state.grid, piece, row, col);

      // Award points for placing the piece (25 points per cell)
      const pieceCells = countPieceCells(piece.shape);
      let newScore = state.score + (pieceCells * 25);

      // Check for completed lines
      const completedLines = findCompletedLines(newGrid);
      const hasCompletedLines =
        completedLines.rows.length > 0 || completedLines.cols.length > 0;

      let newCombo = state.combo;
      let newStreak = state.streak;
      let comboInfo = null;
      let perfectClearBonus = 0;

      // Update streak: increment if lines cleared, reset if not
      if (hasCompletedLines) {
        newStreak = state.streak + 1;
        triggerStreakMilestone(newStreak);
      } else {
        newStreak = 0;
      }

      // Clear completed lines and calculate score
      if (hasCompletedLines) {
        const { newGrid: clearedGrid, linesCleared } = clearLines(
          newGrid,
          completedLines
        );
        newGrid = clearedGrid;

        // Apply gravity in gravity mode (only when rows are cleared)
        if (state.gameMode === 'gravity' && completedLines.rows.length > 0) {
          newGrid = applyGravity(newGrid);

          // Check if blocks reached the top after gravity
          if (hasReachedTop(newGrid)) {
            // Game over - blocks reached the top
            return {
              ...state,
              grid: newGrid,
              score: newScore,
              highScore: Math.max(state.highScore, newScore),
              gameStatus: 'gameOver',
              dragState: {
                isDragging: false,
                pieceId: null,
                dragAnchor: null,
                previewPosition: null,
                isValidPlacement: false,
              },
            };
          }
        }

        newCombo = state.combo + 1;

        // Calculate score with streak multiplier
        const points = calculateScore(linesCleared, newCombo, state.level, newStreak);
        newScore = newScore + points;

        // Trigger visual feedback
        triggerFeedback(linesCleared);

        // Check for Perfect Clear (entire board empty after clearing)
        if (isPerfectClear(newGrid)) {
          const perfectClearInfo = triggerPerfectClear();
          perfectClearBonus = perfectClearInfo.bonus;
          newScore += perfectClearBonus;
        }

        // Calculate the center position of cleared lines for animation
        const { rows, cols } = completedLines;
        let centerRow = 3.5; // Default to middle of 8x8 grid
        let centerCol = 3.5;

        if (rows.length > 0 && cols.length > 0) {
          // Both rows and columns cleared - use average of both
          centerRow = rows.reduce((sum, r) => sum + r, 0) / rows.length;
          centerCol = cols.reduce((sum, c) => sum + c, 0) / cols.length;
        } else if (rows.length > 0) {
          // Only rows cleared - center horizontally, use row average
          centerRow = rows.reduce((sum, r) => sum + r, 0) / rows.length;
          centerCol = 3.5;
        } else if (cols.length > 0) {
          // Only columns cleared - center vertically, use column average
          centerRow = 3.5;
          centerCol = cols.reduce((sum, c) => sum + c, 0) / cols.length;
        }

        // Store combo info for animation
        comboInfo = {
          linesCleared,
          points,
          combo: newCombo,
          streak: newStreak,
          perfectClearBonus,
          timestamp: Date.now(),
          position: { row: centerRow, col: centerCol },
          rows: completedLines.rows, // For line clear particles
          cols: completedLines.cols, // For line clear particles
        };
      } else {
        // Reset combo if no lines cleared
        newCombo = 0;
      }

      // Detect near-miss lines (7/8 full) for hints
      const nearMissLines = findNearMissLines(newGrid);

      // Remove placed piece from queue
      const newPieces = state.currentPieces.filter((p) => p.id !== piece.id);

      // Check for level up and update pieces placed
      const newPiecesPlaced = state.piecesPlaced + 1;
      const newLevel = shouldLevelUp(newPiecesPlaced, state.level)
        ? state.level + 1
        : state.level;

      // Generate new pieces if queue is empty (pass grid, piecesPlaced, and score for smart generation)
      const finalPieces =
        newPieces.length === 0
          ? generatePieceQueue(state.level, state.gameMode, newGrid, newPiecesPlaced, newScore)
          : newPieces;

      // If leveled up, generate pieces with new level (pass grid, piecesPlaced, and score for smart generation)
      const queueSize = state.gameMode === 'gravity' ? 2 : 3;
      const finalPiecesWithLevel =
        newLevel > state.level && finalPieces.length === queueSize
          ? generatePieceQueue(newLevel, state.gameMode, newGrid, newPiecesPlaced, newScore)
          : finalPieces;

      // Check if game is over
      const gameOver = isGameOver(newGrid, finalPiecesWithLevel);

      // Update high score if needed
      const newHighScore = Math.max(state.highScore, newScore);

      // Check if story level is complete
      let gameStatus = 'playing';
      if (state.gameMode === 'story' && isLevelComplete(newScore, state.storyLevel)) {
        gameStatus = 'levelComplete';
        // Save progress
        completeStoryLevel(state.storyLevel, newScore);
      } else if (gameOver) {
        gameStatus = 'gameOver';
      }

      return {
        ...state,
        grid: newGrid,
        currentPieces: finalPiecesWithLevel,
        score: newScore,
        highScore: newHighScore,
        level: newLevel,
        piecesPlaced: newPiecesPlaced,
        combo: newCombo,
        streak: newStreak,
        lastComboInfo: comboInfo,
        nearMissLines,
        gameStatus,
        dragState: {
          isDragging: false,
          pieceId: null,
          dragAnchor: null,
          previewPosition: null,
          isValidPlacement: false,
        },
      };
    }

    case UPDATE_DRAG_STATE: {
      return {
        ...state,
        dragState: {
          ...state.dragState,
          ...action.payload,
        },
      };
    }

    case RESET_GAME: {
      return {
        ...createInitialState(state.highScore, state.gameMode, state.storyLevel),
      };
    }

    case LOAD_HIGH_SCORE: {
      return {
        ...state,
        highScore: action.payload,
      };
    }

    case SET_GAME_MODE: {
      // Regenerate pieces with the new game mode (pass grid, piecesPlaced, and score for smart generation)
      const newGameMode = action.payload;
      return {
        ...state,
        gameMode: newGameMode,
        currentPieces: generatePieceQueue(state.level, newGameMode, state.grid, state.piecesPlaced, state.score),
      };
    }

    case START_GAME: {
      const gameMode = action.payload;
      return {
        ...createInitialState(state.highScore, gameMode, null),
      };
    }

    case START_STORY_LEVEL: {
      const levelNumber = action.payload;
      return {
        ...createInitialState(state.highScore, 'story', levelNumber),
      };
    }

    case CONTINUE_GAME: {
      // Generate 3 small 1x1 blocks for the player to continue
      const smallPieces = [
        {
          id: Date.now(),
          name: 'SINGLE',
          shape: [[1]],
          color: '#00FFFF', // Cyan
        },
        {
          id: Date.now() + 1,
          name: 'SINGLE',
          shape: [[1]],
          color: '#00FFFF',
        },
        {
          id: Date.now() + 2,
          name: 'SINGLE',
          shape: [[1]],
          color: '#00FFFF',
        },
      ];

      return {
        ...state,
        gameStatus: 'playing',
        currentPieces: smallPieces,
        hasContinued: true,
        combo: 0,
        streak: 0,
      };
    }

    default:
      return state;
  }
};
