// WelcomeScreen component - Premium iOS mobile game aesthetic

import React from 'react';
import styles from './WelcomeScreen.module.css';
import ProfileButton from '../ProfileButton/ProfileButton';
import DailyStreakBadge from '../DailyStreakBadge/DailyStreakBadge';
import DailyChallenge from '../DailyChallenge/DailyChallenge';

// Floating geometric shapes for animated background
const FloatingShapes = () => {
  const shapes = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    size: 20 + Math.random() * 40,
    left: Math.random() * 100,
    delay: Math.random() * 20,
    duration: 15 + Math.random() * 20,
    rotation: Math.random() * 360,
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
          }}
        />
      ))}
    </div>
  );
};

const WelcomeScreen = ({ onStartGame, onStoryMode, onOpenProfile, onOpenDailyReward }) => {
  return (
    <div className={styles.overlay}>
      <FloatingShapes />
      <div className={styles.vignette} />

      {/* Top bar with streak and profile */}
      <div className={styles.topBar}>
        <DailyStreakBadge onClick={onOpenDailyReward} />
        <ProfileButton onClick={onOpenProfile} />
      </div>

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
            {/* Classic Mode Card */}
            <button
              className={`${styles.modeButton} ${styles.classicMode}`}
              onClick={() => onStartGame('classic')}
            >
              <div className={styles.buttonShine} />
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
              <div className={styles.playButton}>
                <span className={styles.playIcon}>▶</span>
              </div>
            </button>

            {/* Hard Mode Card */}
            <button
              className={`${styles.modeButton} ${styles.hardMode}`}
              onClick={() => onStartGame('hard')}
            >
              <div className={styles.buttonShine} />
              <div className={styles.modeIconArea}>
                <div className={styles.iconGlow} />
                <span className={styles.modeIcon}>🔥</span>
              </div>
              <div className={styles.modeContent}>
                <div className={styles.modeName}>Hard</div>
                <div className={styles.modeDescription}>
                  Pre-filled challenge
                </div>
                <div className={`${styles.modeBadge} ${styles.badgeHard}`}>
                  <span className={styles.badgeStar}>⚡</span> Challenge
                </div>
              </div>
              <div className={styles.playButton}>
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
                <div className={styles.modeDescription}>
                  Complete all levels
                </div>
                <div className={`${styles.modeBadge} ${styles.badgeStory}`}>
                  <span className={styles.badgeStar}>🎯</span> Adventure
                </div>
              </div>
              <div className={styles.playButton}>
                <span className={styles.playIcon}>▶</span>
              </div>
            </button>
          </div>
        </div>

        {/* Daily Challenge Card */}
        <div className={styles.challengeSection}>
          <DailyChallenge onStartGame={onStartGame} />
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
