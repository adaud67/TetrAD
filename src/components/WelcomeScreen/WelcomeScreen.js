// WelcomeScreen component - Premium iOS mobile game aesthetic

import React from 'react';
import styles from './WelcomeScreen.module.css';
import ProfileButton from '../ProfileButton/ProfileButton';
import DailyStreakBadge from '../DailyStreakBadge/DailyStreakBadge';
import DailyChallenge from '../DailyChallenge/DailyChallenge';
import { getStoryProgress } from '../../utils/localStorage';

// Floating geometric shapes for animated background
const FloatingShapes = () => {
  const shapes = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    size: 15 + Math.random() * 45,
    left: Math.random() * 100,
    delay: Math.random() * 25,
    duration: 12 + Math.random() * 18,
    rotation: Math.random() * 360,
    opacity: 0.3 + Math.random() * 0.4,
  }));

  return (
    <div className={styles.floatingShapes}>
      {shapes.map((shape) => (
        <div
          key={shape.id}
          className={styles.floatingCube}
          style={{
            width: shape.size,
            height: shape.size,
            left: `${shape.left}%`,
            animationDelay: `${shape.delay}s`,
            animationDuration: `${shape.duration}s`,
            transform: `rotate(${shape.rotation}deg)`,
            opacity: shape.opacity,
          }}
        />
      ))}
    </div>
  );
};

const WelcomeScreen = ({ onStartGame, onStoryMode, onBattleMode, onOpenProfile, onOpenDailyReward }) => {
  // Get story progress for the progress bar
  const storyProgress = getStoryProgress();
  const currentLevel = storyProgress.currentLevel || 1;
  const totalLevels = 30;
  const storyPercent = Math.min(100, ((currentLevel - 1) / totalLevels) * 100);
  return (
    <div className={styles.overlay}>
      <FloatingShapes />
      <div className={styles.vignette} />

      <div className={styles.welcomeContainer}>
        <div className={styles.logoSection}>
          <h1 className={styles.gameName}>
            <span className={`${styles.letter} ${styles.letter1}`}>T</span>
            <span className={`${styles.letter} ${styles.letter2}`}>e</span>
            <span className={`${styles.letter} ${styles.letter3}`}>t</span>
            <span className={`${styles.letter} ${styles.letter4}`}>r</span>
            <span className={`${styles.letter} ${styles.logoAccent} ${styles.letter5}`}>A</span>
            <span className={`${styles.letter} ${styles.logoAccent} ${styles.letter6}`}>D</span>
          </h1>
          <div className={styles.taglineWrapper}>
            <p className={styles.tagline}>Block Puzzle Master</p>
          </div>
        </div>

        <div className={styles.gameModes}>
          <div className={styles.modeGrid}>
            {/* Daily Challenge Card - Above game modes */}
            <div className={styles.challengeWrapper}>
              <DailyChallenge onStartGame={onStartGame} />
            </div>

            {/* Classic Mode Card */}
            <button
              className={`${styles.modeButton} ${styles.classicMode}`}
              onClick={() => onStartGame('classic')}
            >
              <div className={styles.buttonShine} />
              <div className={styles.shimmerOverlay} />
              <div className={styles.modeIconArea}>
                <div className={styles.iconGlow} />
                <span className={styles.modeIcon}>🧩</span>
              </div>
              <div className={styles.modeContent}>
                <div className={styles.modeName}>Classic</div>
                <div className={styles.modeDescription}>
                  Endless puzzle fun
                </div>
                <div className={styles.modeBadge}>
                  <span className={styles.badgeStar}>★</span> Popular
                </div>
              </div>
              <div className={`${styles.playButton} ${styles.playPulse}`}>
                <span className={styles.playIcon}>▶</span>
              </div>
            </button>

            {/* Hard Mode Card */}
            <button
              className={`${styles.modeButton} ${styles.hardMode}`}
              onClick={() => onStartGame('hard')}
            >
              <div className={styles.buttonShine} />
              <div className={styles.shimmerOverlay} />
              <div className={styles.modeIconArea}>
                <div className={styles.iconGlow} />
                <span className={styles.modeIcon}>🔥</span>
              </div>
              <div className={styles.modeContent}>
                <div className={styles.modeName}>Hard</div>
                <div className={styles.modeDescription}>
                  Pre-filled challenge
                </div>
                <div className={`${styles.modeBadge} ${styles.badgeNew}`}>
                  <span className={styles.badgeStar}>✨</span> New
                </div>
              </div>
              <div className={`${styles.playButton} ${styles.playPulse}`}>
                <span className={styles.playIcon}>▶</span>
              </div>
            </button>

            {/* Story Mode Card */}
            <button
              className={`${styles.modeButton} ${styles.storyMode}`}
              onClick={onStoryMode}
            >
              <div className={styles.buttonShine} />
              <div className={styles.modeIconArea}>
                <div className={styles.iconGlow} />
                <span className={styles.modeIcon}>🏆</span>
              </div>
              <div className={styles.modeContent}>
                <div className={styles.modeName}>Story</div>
                {/* Progress bar instead of description */}
                <div className={styles.storyProgress}>
                  <div className={styles.storyProgressBar}>
                    <div
                      className={styles.storyProgressFill}
                      style={{ width: `${storyPercent}%` }}
                    />
                  </div>
                  <span className={styles.storyProgressText}>
                    Level {currentLevel}/{totalLevels}
                  </span>
                </div>
                <div className={`${styles.modeBadge} ${styles.badgeStory}`}>
                  <span className={styles.badgeStar}>🎯</span> Adventure
                </div>
              </div>
              <div className={styles.playButton}>
                <span className={styles.playIcon}>▶</span>
              </div>
            </button>

            {/* Battle Mode Card */}
            <button
              className={`${styles.modeButton} ${styles.battleMode}`}
              onClick={onBattleMode}
            >
              <div className={styles.buttonShine} />
              <div className={styles.shimmerOverlay} />
              <div className={styles.modeIconArea}>
                <div className={styles.iconGlow} />
                <span className={styles.modeIcon}>⚔️</span>
              </div>
              <div className={styles.modeContent}>
                <div className={styles.modeName}>Battle</div>
                <div className={styles.modeDescription}>
                  Local multiplayer
                </div>
                <div className={`${styles.modeBadge} ${styles.badgeBattle}`}>
                  <span className={styles.badgeStar}>📡</span> Bluetooth
                </div>
              </div>
              <div className={`${styles.playButton} ${styles.playPulse}`}>
                <span className={styles.playIcon}>▶</span>
              </div>
            </button>

            {/* Streak and Profile buttons side by side */}
            <div className={styles.bottomBar}>
              <DailyStreakBadge onClick={onOpenDailyReward} />
              <ProfileButton onClick={onOpenProfile} />
            </div>
          </div>
        </div>

        <div className={styles.credits}>
          <p className={styles.builtBy}>
            Built by <span className={styles.adGames}>AD Games</span>
          </p>
          <p className={styles.version}>v1.0.0</p>
        </div>
      </div>
    </div>
  );
};

export default WelcomeScreen;
