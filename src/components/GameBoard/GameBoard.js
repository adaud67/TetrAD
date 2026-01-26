// GameBoard component - main game container

import React, { useState, useContext, useEffect, useRef } from 'react';
import { GameContext } from '../../context/GameContext';
import Header from '../Header/Header';
import Grid from '../Grid/Grid';
import PieceQueue from '../PieceQueue/PieceQueue';
import GameOverModal from '../GameOverModal/GameOverModal';
import WelcomeScreen from '../WelcomeScreen/WelcomeScreen';
import LevelSelector from '../LevelSelector/LevelSelector';
import LevelCompleteModal from '../LevelCompleteModal/LevelCompleteModal';
import ComboNotification from '../ComboNotification/ComboNotification';
import LevelUpNotification from '../LevelUpNotification/LevelUpNotification';
import LineClearEffect from '../LineClearEffect/LineClearEffect';
import StreakIndicator from '../StreakIndicator/StreakIndicator';
import AdBanner from '../AdBanner/AdBanner';
import InterstitialAd from '../AdBanner/InterstitialAd';
import ProfileScreen from '../ProfileScreen/ProfileScreen';
import DailyRewardModal from '../DailyRewardModal/DailyRewardModal';
import AchievementToast from '../AchievementToast/AchievementToast';
import styles from './GameBoard.module.css';
import { START_GAME, START_STORY_LEVEL, CLEAR_UNLOCKED_ACHIEVEMENTS } from '../../context/gameReducer';
import { useScreenShake, getShakeTransform } from '../../hooks/useScreenShake';
import { shouldShowDailyReward } from '../../utils/retentionUtils';

// Vibrant solid color backgrounds for each level
const levelColors = [
  '#667eea', // Level 1 - Soft purple
  '#4ECDC4', // Level 2 - Teal
  '#FF6B6B', // Level 3 - Coral
  '#45B7D1', // Level 4 - Sky blue
  '#96CEB4', // Level 5 - Sage green
  '#FFEAA7', // Level 6 - Warm yellow
  '#DDA0DD', // Level 7 - Plum
  '#98D8C8', // Level 8 - Mint
  '#F7DC6F', // Level 9 - Gold
  '#BB8FCE', // Level 10 - Lavender
  '#85C1E9', // Level 11 - Light blue
  '#F8B500', // Level 12 - Amber
  '#00CEC9', // Level 13 - Cyan
  '#E17055', // Level 14 - Burnt orange
  '#00B894', // Level 15 - Emerald
];

// Combo flash colors (more intense)
const comboColors = [
  '#22c55e', // 2 lines - Green
  '#f97316', // 3 lines - Orange
  '#a855f7', // 4 lines - Purple
  '#eab308', // 5+ lines - Gold
];

const getLevelBackground = (level) => {
  return levelColors[(level - 1) % levelColors.length];
};

const GameBoard = () => {
  const [screen, setScreen] = useState('welcome'); // 'welcome', 'levelSelect', 'game', 'profile'
  const [levelUpTimestamp, setLevelUpTimestamp] = useState(null);
  const [showInterstitial, setShowInterstitial] = useState(false);
  const [gamesPlayed, setGamesPlayed] = useState(0);
  const [currentBgColor, setCurrentBgColor] = useState(null); // Current background color
  const [lineClearInfo, setLineClearInfo] = useState(null); // For line clear particles
  const [showDailyReward, setShowDailyReward] = useState(false); // Daily reward modal
  const [pendingAchievements, setPendingAchievements] = useState([]); // Achievement toast queue
  const { state, dispatch } = useContext(GameContext);
  const prevLevel = useRef(state.level);
  const prevGameStatus = useRef(state.gameStatus);
  const prevComboInfo = useRef(state.lastComboInfo);
  const { isShaking, shakeOffset, triggerShake } = useScreenShake();

  // Check for unclaimed daily reward on mount
  useEffect(() => {
    if (shouldShowDailyReward()) {
      // Small delay to let the welcome screen render first
      const timer = setTimeout(() => {
        setShowDailyReward(true);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, []);

  // Watch for achievements from game state
  useEffect(() => {
    if (state.pendingAchievements && state.pendingAchievements.length > 0) {
      setPendingAchievements(prev => [...prev, ...state.pendingAchievements]);
      // Clear achievements from game state after adding to local state
      dispatch({ type: CLEAR_UNLOCKED_ACHIEVEMENTS });
    }
  }, [state.pendingAchievements, dispatch]);

  const handleStartGame = (mode) => {
    dispatch({ type: START_GAME, payload: mode });
    setScreen('game');
  };

  const handleStoryMode = () => {
    setScreen('levelSelect');
  };

  const handleSelectLevel = (levelNumber) => {
    dispatch({ type: START_STORY_LEVEL, payload: levelNumber });
    setScreen('game');
  };

  const handleGoHome = () => {
    setScreen('welcome');
  };

  const handleBackToLevelSelect = () => {
    setScreen('levelSelect');
  };

  const handleNextLevel = () => {
    const nextLevel = state.storyLevel + 1;
    dispatch({ type: START_STORY_LEVEL, payload: nextLevel });
    // Game automatically resets with new level
  };

  // Track level changes for notification and background color
  useEffect(() => {
    if (state.level > prevLevel.current && state.gameMode !== 'story') {
      setLevelUpTimestamp(Date.now());
      // Flash to new level color
      setCurrentBgColor(getLevelBackground(state.level));
      prevLevel.current = state.level;
    }
  }, [state.level, state.gameMode]);

  // Set initial background color when game starts
  useEffect(() => {
    if (screen === 'game') {
      setCurrentBgColor(getLevelBackground(state.level));
    }
  }, [screen, state.level]);

  // Track combos for background flash, screen shake, and line clear particles
  useEffect(() => {
    if (state.lastComboInfo && state.lastComboInfo !== prevComboInfo.current) {
      const { linesCleared, rows, cols, timestamp } = state.lastComboInfo;

      // Trigger screen shake (intensity based on lines cleared)
      triggerShake(linesCleared);

      // Trigger line clear particle effect
      setLineClearInfo({
        linesCleared,
        rows,
        cols,
        timestamp,
      });

      // Flash background color on good combos (2+ lines)
      if (linesCleared >= 2) {
        let flashColor;
        if (linesCleared >= 5) {
          flashColor = comboColors[3]; // Gold
        } else if (linesCleared >= 4) {
          flashColor = comboColors[2]; // Purple
        } else if (linesCleared >= 3) {
          flashColor = comboColors[1]; // Orange
        } else {
          flashColor = comboColors[0]; // Green
        }

        // Flash to combo color
        setCurrentBgColor(flashColor);

        // Return to level color after flash
        setTimeout(() => {
          setCurrentBgColor(getLevelBackground(state.level));
        }, 400);
      }

      prevComboInfo.current = state.lastComboInfo;
    }
  }, [state.lastComboInfo, triggerShake, state.level]);

  // Track game overs and show interstitial ads every 3 games
  useEffect(() => {
    if (
      prevGameStatus.current === 'playing' &&
      state.gameStatus === 'gameOver' &&
      state.gameMode !== 'story'
    ) {
      const newCount = gamesPlayed + 1;
      setGamesPlayed(newCount);

      // Show ad every 3 games
      if (newCount % 3 === 0) {
        setShowInterstitial(true);
      }
    }
    prevGameStatus.current = state.gameStatus;
  }, [state.gameStatus, state.gameMode, gamesPlayed]);

  const handleCloseInterstitial = () => {
    setShowInterstitial(false);
  };

  const handleOpenProfile = () => {
    setScreen('profile');
  };

  const handleOpenDailyReward = () => {
    setShowDailyReward(true);
  };

  const handleCloseDailyReward = () => {
    setShowDailyReward(false);
  };

  const handleAchievementUnlocked = (achievement) => {
    setPendingAchievements(prev => [...prev, achievement]);
  };

  const handleAchievementComplete = () => {
    setPendingAchievements([]);
  };

  return (
    <div
      className={styles.gameBoardContainer}
      style={{
        backgroundColor: screen === 'game' ? (currentBgColor || getLevelBackground(state.level)) : '#1a1a2e',
        transition: 'background-color 0.3s ease'
      }}
    >
      {screen === 'welcome' && (
        <WelcomeScreen
          onStartGame={handleStartGame}
          onStoryMode={handleStoryMode}
          onOpenProfile={handleOpenProfile}
          onOpenDailyReward={handleOpenDailyReward}
        />
      )}

      {screen === 'profile' && (
        <ProfileScreen
          onBack={handleGoHome}
          onOpenDailyReward={handleOpenDailyReward}
        />
      )}

      {screen === 'levelSelect' && (
        <LevelSelector
          onSelectLevel={handleSelectLevel}
          onBack={handleGoHome}
        />
      )}

      {screen === 'game' && (
        <>
          <Header onGoHome={handleGoHome} />

          <div
            className={styles.gameContent}
            style={{
              transform: getShakeTransform(shakeOffset),
              transition: isShaking ? 'none' : 'transform 0.1s ease-out',
            }}
          >
            <div className={styles.statsRow}>
              <div className={styles.stat}>
                <span className={styles.statValue}>
                  {state.gameMode === 'story' ? state.storyLevel : state.level}
                </span>
                <span className={styles.statLabel}>
                  {state.gameMode === 'story' ? 'Level' : 'Lvl'}
                </span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statValue}>
                  {state.gameMode === 'story'
                    ? state.targetScore?.toLocaleString() || 0
                    : state.highScore.toLocaleString()}
                </span>
                <span className={styles.statLabel}>
                  {state.gameMode === 'story' ? 'Goal' : 'Best'}
                </span>
              </div>
            </div>
            <div className={styles.scoreDisplay}>
              {state.score.toLocaleString()}
            </div>
            <Grid />
            <PieceQueue />
            <ComboNotification comboInfo={state.lastComboInfo} />
            <LineClearEffect clearInfo={lineClearInfo} />
          </div>

          {/* Banner Ad at bottom of game */}
          <div className={styles.adSection}>
            <AdBanner slot="game-banner" format="horizontal" />
          </div>

          <GameOverModal />

          {state.gameStatus === 'levelComplete' && state.levelInfo && (
            <LevelCompleteModal
              levelNumber={state.storyLevel}
              score={state.score}
              targetScore={state.targetScore}
              levelName={state.levelInfo.name}
              onNextLevel={handleNextLevel}
              onBackToLevels={handleBackToLevelSelect}
            />
          )}

          <LevelUpNotification level={state.level} timestamp={levelUpTimestamp} />

          {/* Streak Indicator */}
          <StreakIndicator streak={state.streak} />

          {/* Interstitial Ad - shows every 3 games */}
          <InterstitialAd
            show={showInterstitial}
            onClose={handleCloseInterstitial}
            gamesPlayed={gamesPlayed}
          />
        </>
      )}

      {/* Daily Reward Modal - can appear on any screen */}
      <DailyRewardModal
        isOpen={showDailyReward}
        onClose={handleCloseDailyReward}
        onAchievementUnlocked={handleAchievementUnlocked}
      />

      {/* Achievement Toast - can appear on any screen */}
      <AchievementToast
        achievements={pendingAchievements}
        onComplete={handleAchievementComplete}
      />
    </div>
  );
};

export default GameBoard;
