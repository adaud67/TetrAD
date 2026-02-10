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
import { generatePieceQueue, resetTensionState, updateComboMomentum, updateHotStreak, recordPerfectClear } from '../utils/pieceGenerator';
import { shouldAddPresetBlocks, incrementGamesPlayed, completeStoryLevel, getPlayerStats, updatePlayerStats, addToPlayerStats } from '../utils/localStorage';
import { createLevelGrid, getLevel, isLevelComplete } from '../utils/storyLevels';
import { checkScoreAchievements, checkComboAchievements, checkGameCountAchievements, checkPerfectClearAchievements } from '../utils/achievementDefinitions';
import { updateChallengeProgress } from '../utils/challengeGenerator';
import { addXP } from '../utils/retentionUtils';
import { processAttack } from '../utils/battleLogic';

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
export const CLEAR_UNLOCKED_ACHIEVEMENTS = 'CLEAR_UNLOCKED_ACHIEVEMENTS';
export const RECEIVE_ATTACK = 'RECEIVE_ATTACK';

// Initial state factory
export const createInitialState = (highScore = 0, gameMode = 'classic', storyLevel = null) => {
  // Reset the Flow State tension cycle for fresh gameplay
  resetTensionState();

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
    pendingAchievements: [], // Achievements unlocked this session
    sessionLinesCleared: 0, // Lines cleared this game (for challenges)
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
  try {
    switch (action.type) {
      case PLACE_PIECE: {
        const { piece, row, col } = action.payload;

        // Safety check - ensure piece is valid
        if (!piece || !piece.shape || !Array.isArray(piece.shape)) {
          console.error('Invalid piece in PLACE_PIECE action');
          return state;
        }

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

      // Update Combo Momentum for Dopamine-First engine
      const totalLinesCleared = completedLines.rows.length + completedLines.cols.length;
      updateComboMomentum(totalLinesCleared);

      // Update Hot Streak tracking for reward system
      updateHotStreak(totalLinesCleared, state.piecesPlaced);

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
          // Record for back-to-back perfect clear system
          const handNumber = Math.floor((state.piecesPlaced + 1) / 3);
          recordPerfectClear(handNumber);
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

      // Generate new pieces if queue is empty
      let finalPieces = newPieces;
      if (newPieces.length === 0) {
        try {
          finalPieces = generatePieceQueue(state.level, state.gameMode, newGrid, newPiecesPlaced, newScore);
        } catch (e) {
          // Emergency fallback
          finalPieces = [
            { id: Date.now(), name: 'SINGLE', shape: [[1]], color: '#00FFFF' },
            { id: Date.now() + 1, name: 'SINGLE', shape: [[1]], color: '#00FFFF' },
            { id: Date.now() + 2, name: 'SINGLE', shape: [[1]], color: '#00FFFF' },
          ];
        }
      }

      // Validate pieces - ensure they all have required properties
      const queueSize = state.gameMode === 'gravity' ? 2 : 3;
      if (!finalPieces || !Array.isArray(finalPieces) || finalPieces.length === 0) {
        finalPieces = [
          { id: Date.now(), name: 'SINGLE', shape: [[1]], color: '#00FFFF' },
          { id: Date.now() + 1, name: 'SINGLE', shape: [[1]], color: '#00FFFF' },
          { id: Date.now() + 2, name: 'SINGLE', shape: [[1]], color: '#00FFFF' },
        ].slice(0, queueSize);
      }

      // If leveled up, generate pieces with new level
      let finalPiecesWithLevel = finalPieces;
      if (newLevel > state.level && finalPieces.length === queueSize) {
        try {
          finalPiecesWithLevel = generatePieceQueue(newLevel, state.gameMode, newGrid, newPiecesPlaced, newScore);
        } catch (e) {
          finalPiecesWithLevel = finalPieces;
        }
      }

      // Final validation
      if (!finalPiecesWithLevel || finalPiecesWithLevel.length === 0) {
        finalPiecesWithLevel = [
          { id: Date.now(), name: 'SINGLE', shape: [[1]], color: '#00FFFF' },
          { id: Date.now() + 1, name: 'SINGLE', shape: [[1]], color: '#00FFFF' },
          { id: Date.now() + 2, name: 'SINGLE', shape: [[1]], color: '#00FFFF' },
        ].slice(0, queueSize);
      }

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

      // ===== RETENTION TRACKING =====
      let newPendingAchievements = [...state.pendingAchievements];
      let newSessionLinesCleared = state.sessionLinesCleared;

      // Track lines cleared for this session
      if (hasCompletedLines) {
        newSessionLinesCleared += totalLinesCleared;

        // Update player stats for lines cleared
        addToPlayerStats('totalLinesCleared', totalLinesCleared);

        // Check combo achievements
        if (newCombo >= 3) {
          const comboAchievements = checkComboAchievements(newCombo);
          newPendingAchievements = [...newPendingAchievements, ...comboAchievements];

          // Update best combo if new record
          const stats = getPlayerStats();
          if (newCombo > stats.bestCombo) {
            updatePlayerStats({ bestCombo: newCombo });
          }
        }

        // Track perfect clears
        if (isPerfectClear(newGrid)) {
          addToPlayerStats('perfectClears', 1);
          const stats = getPlayerStats();
          const perfectClearAchievements = checkPerfectClearAchievements(stats.perfectClears);
          newPendingAchievements = [...newPendingAchievements, ...perfectClearAchievements];

          // Update daily challenge for perfect clear
          updateChallengeProgress('perfectClear', 1);
        }

        // Update daily challenge progress for lines
        updateChallengeProgress('lines', newSessionLinesCleared);

        // Update daily challenge progress for combos
        updateChallengeProgress('combo', newCombo);
      }

      // Update daily challenge progress for score
      updateChallengeProgress('score', newScore);

      // When game ends, update total stats and check achievements
      if (gameStatus === 'gameOver' || gameStatus === 'levelComplete') {
        // Update total score
        addToPlayerStats('totalScore', newScore);

        // Check score achievements
        const scoreAchievements = checkScoreAchievements(newScore);
        newPendingAchievements = [...newPendingAchievements, ...scoreAchievements];

        // Award XP based on score (1 XP per 100 points)
        const gameXP = Math.floor(newScore / 100);
        if (gameXP > 0) {
          addXP(gameXP);
        }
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
        pendingAchievements: newPendingAchievements,
        sessionLinesCleared: newSessionLinesCleared,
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
      const newState = createInitialState(state.highScore, gameMode, null);

      // Check game count achievements (games played was already incremented in createInitialState)
      const gamesPlayed = require('../utils/localStorage').getGamesPlayed();
      const gameAchievements = checkGameCountAchievements(gamesPlayed);

      return {
        ...newState,
        pendingAchievements: gameAchievements,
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

    case CLEAR_UNLOCKED_ACHIEVEMENTS: {
      return {
        ...state,
        pendingAchievements: [],
      };
    }

    case RECEIVE_ATTACK: {
      // Handle incoming garbage attack in battle mode
      const { lines } = action.payload;
      if (!lines || lines <= 0) return state;

      // Process the attack - adds garbage rows to bottom of grid
      const newGrid = processAttack(state.grid, lines);

      // Check if game over (top row has blocks after attack)
      const topRowHasBlocks = newGrid[0].some(cell => cell !== null);

      return {
        ...state,
        grid: newGrid,
        gameStatus: topRowHasBlocks ? 'gameOver' : state.gameStatus,
      };
    }

    default:
      return state;
    }
  } catch (error) {
    console.error('Reducer error:', error);
    // Return current state unchanged on error to prevent crash
    return state;
  }
};
