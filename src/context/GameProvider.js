// Game Provider component

import React, { useReducer, useEffect, useCallback, useRef } from 'react';
import { GameContext } from './GameContext';
import {
  gameReducer,
  createInitialState,
  PLACE_PIECE,
  UPDATE_DRAG_STATE,
  RESET_GAME,
  LOAD_HIGH_SCORE,
  SET_GAME_MODE,
} from './gameReducer';
import { getHighScore, updateHighScore } from '../utils/localStorage';

export const GameProvider = ({ children }) => {
  const [state, dispatch] = useReducer(
    gameReducer,
    createInitialState(getHighScore('classic'))
  );

  const prevGameMode = useRef(state.gameMode);

  // Load high score from localStorage on mount and when game mode changes
  useEffect(() => {
    const savedHighScore = getHighScore(state.gameMode);
    dispatch({ type: LOAD_HIGH_SCORE, payload: savedHighScore });
    prevGameMode.current = state.gameMode;
  }, [state.gameMode]);

  // Save high score whenever score changes (mode-specific)
  useEffect(() => {
    if (state.score > 0 && state.gameMode !== 'story') {
      updateHighScore(state.score, state.gameMode);
    }
  }, [state.score, state.gameMode]);

  // Action: Place a piece on the grid
  const placePiece = useCallback((piece, row, col) => {
    dispatch({
      type: PLACE_PIECE,
      payload: { piece, row, col },
    });
  }, []);

  // Action: Update drag state
  const updateDragState = useCallback((dragState) => {
    dispatch({
      type: UPDATE_DRAG_STATE,
      payload: dragState,
    });
  }, []);

  // Action: Reset game
  const resetGame = useCallback(() => {
    dispatch({ type: RESET_GAME });
  }, []);

  // Action: Set game mode
  const setGameMode = useCallback((mode) => {
    dispatch({ type: SET_GAME_MODE, payload: mode });
  }, []);

  const value = {
    state,
    dispatch,
    placePiece,
    updateDragState,
    resetGame,
    setGameMode,
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
};
