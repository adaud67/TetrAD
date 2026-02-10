/**
 * Battle Mode Game Logic
 * Handles attacks, garbage blocks, and multiplayer game state
 */

import multipeerService, { calculateGarbageToSend } from './multipeerPlugin';

// Garbage block color (grey, indestructible until row is cleared)
export const GARBAGE_COLOR = '#4A4A4A';

/**
 * Process an incoming attack - adds garbage rows to the bottom of the grid
 * @param {Array} grid - Current game grid
 * @param {number} lines - Number of garbage lines to add
 * @returns {Array} New grid with garbage rows added
 */
export const processAttack = (grid, lines) => {
  if (!grid || lines <= 0) return grid;

  const GRID_SIZE = 8;

  // Create new grid
  const newGrid = [];

  // Shift existing rows up by 'lines' amount
  for (let r = 0; r < GRID_SIZE; r++) {
    if (r < GRID_SIZE - lines) {
      // Copy existing row shifted up
      newGrid[r] = [...grid[r + lines]];
    } else {
      // Create garbage row at bottom
      // Leave one random gap so it's clearable
      const gapPosition = Math.floor(Math.random() * GRID_SIZE);
      const garbageRow = [];
      for (let c = 0; c < GRID_SIZE; c++) {
        if (c === gapPosition) {
          garbageRow[c] = null; // Gap
        } else {
          garbageRow[c] = GARBAGE_COLOR; // Garbage block
        }
      }
      newGrid[r] = garbageRow;
    }
  }

  return newGrid;
};

/**
 * Check if any blocks were pushed above the grid (game over condition)
 * @param {Array} grid - Current game grid
 * @param {number} linesAdded - Number of lines that were just added
 * @returns {boolean} True if blocks were pushed out
 */
export const checkPushedOut = (grid, linesAdded) => {
  if (!grid || linesAdded <= 0) return false;

  // Check if any of the top 'linesAdded' rows had blocks before the shift
  // This is checked after the shift, so we look at what would have been pushed out
  // Since we already shifted, if the original top rows had blocks, they're gone
  // We can't check this after the fact, so this should be called BEFORE processAttack

  // Actually, let's check if there are blocks in the area that will be overwritten
  const GRID_SIZE = 8;
  for (let r = 0; r < linesAdded && r < GRID_SIZE; r++) {
    for (let c = 0; c < GRID_SIZE; c++) {
      if (grid[r] && grid[r][c] !== null) {
        return true; // Block would be pushed out
      }
    }
  }
  return false;
};

/**
 * Calculate and send attack to opponent when lines are cleared
 * @param {number} linesCleared - Number of lines cleared in this move
 */
export const sendAttackForClear = async (linesCleared) => {
  const garbageToSend = calculateGarbageToSend(linesCleared);

  if (garbageToSend > 0) {
    console.log(`[Battle] Sending ${garbageToSend} garbage lines to opponent`);
    await multipeerService.sendAttack(garbageToSend);
  }
};

/**
 * Send game over notification to opponent
 */
export const sendBattleGameOver = async () => {
  console.log('[Battle] Sending game over to opponent');
  await multipeerService.sendGameOver();
};

/**
 * Send rematch request to opponent
 */
export const sendBattleRematch = async () => {
  console.log('[Battle] Sending rematch request');
  await multipeerService.sendRematch();
};

/**
 * Battle Mode reducer action types
 */
export const BATTLE_ACTIONS = {
  START_BATTLE: 'START_BATTLE',
  RECEIVE_ATTACK: 'RECEIVE_ATTACK',
  PROCESS_ATTACK: 'PROCESS_ATTACK',
  OPPONENT_GAME_OVER: 'OPPONENT_GAME_OVER',
  OPPONENT_REMATCH: 'OPPONENT_REMATCH',
  END_BATTLE: 'END_BATTLE',
};

/**
 * Create a battle-ready initial state extension
 */
export const createBattleState = () => ({
  isBattleMode: false,
  isHost: false,
  opponentName: '',
  pendingAttack: 0,
  attackWarning: false,
  opponentGameOver: false,
  battleResult: null, // 'win' | 'lose' | null
});

/**
 * Handle battle-specific reducer actions
 * @param {Object} state - Current game state
 * @param {Object} action - Action object
 * @returns {Object|null} New state or null if action not handled
 */
export const handleBattleAction = (state, action) => {
  switch (action.type) {
    case BATTLE_ACTIONS.START_BATTLE:
      return {
        ...state,
        isBattleMode: true,
        isHost: action.payload.isHost,
        opponentName: action.payload.opponentName,
        pendingAttack: 0,
        attackWarning: false,
        opponentGameOver: false,
        battleResult: null,
        gameStatus: 'playing',
        score: 0,
        level: 1,
      };

    case BATTLE_ACTIONS.RECEIVE_ATTACK:
      // Set warning state and queue attack
      return {
        ...state,
        pendingAttack: state.pendingAttack + action.payload.lines,
        attackWarning: true,
      };

    case BATTLE_ACTIONS.PROCESS_ATTACK:
      // Actually apply the attack after warning delay
      if (state.pendingAttack <= 0) {
        return { ...state, attackWarning: false };
      }

      const newGrid = processAttack(state.grid, state.pendingAttack);

      // Check if game over from attack
      const topRowHasBlocks = newGrid[0].some(cell => cell !== null);

      return {
        ...state,
        grid: newGrid,
        pendingAttack: 0,
        attackWarning: false,
        gameStatus: topRowHasBlocks ? 'gameOver' : state.gameStatus,
        battleResult: topRowHasBlocks ? 'lose' : state.battleResult,
      };

    case BATTLE_ACTIONS.OPPONENT_GAME_OVER:
      return {
        ...state,
        opponentGameOver: true,
        battleResult: 'win',
        gameStatus: 'gameOver',
      };

    case BATTLE_ACTIONS.OPPONENT_REMATCH:
      // Opponent wants a rematch - could show UI
      return state;

    case BATTLE_ACTIONS.END_BATTLE:
      return {
        ...state,
        isBattleMode: false,
        isHost: false,
        opponentName: '',
        pendingAttack: 0,
        attackWarning: false,
        opponentGameOver: false,
        battleResult: null,
      };

    default:
      return null; // Not a battle action
  }
};
