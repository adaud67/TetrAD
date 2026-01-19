import React from 'react';
import { STORY_LEVELS } from '../../utils/storyLevels';
import { getStoryProgress, isLevelUnlocked, getLevelBestScore } from '../../utils/localStorage';
import styles from './LevelSelector.module.css';

export default function LevelSelector({ onSelectLevel, onBack }) {
  const progress = getStoryProgress();

  const handleLevelClick = (levelNumber) => {
    if (isLevelUnlocked(levelNumber)) {
      onSelectLevel(levelNumber);
    }
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.container}>
        <div className={styles.header}>
          <button className={styles.backButton} onClick={onBack}>
            ← Back
          </button>
          <h1 className={styles.title}>Story Mode</h1>
          <div className={styles.progress}>
            Level {progress.currentLevel}/{STORY_LEVELS.length}
          </div>
        </div>

        <div className={styles.levelsGrid}>
          {STORY_LEVELS.map((level) => {
            const unlocked = isLevelUnlocked(level.level);
            const completed = progress.completedLevels.includes(level.level);
            const bestScore = getLevelBestScore(level.level);

            return (
              <button
                key={level.level}
                className={`${styles.levelCard} ${
                  !unlocked ? styles.locked : ''
                } ${completed ? styles.completed : ''}`}
                onClick={() => handleLevelClick(level.level)}
                disabled={!unlocked}
              >
                <div className={styles.levelNumber}>{level.level}</div>
                <div className={styles.levelName}>{level.name}</div>
                <div className={styles.targetScore}>
                  Target: {level.targetScore.toLocaleString()}
                </div>
                {completed && bestScore > 0 && (
                  <div className={styles.bestScore}>
                    ⭐ {bestScore.toLocaleString()}
                  </div>
                )}
                {!unlocked && <div className={styles.lockIcon}>🔒</div>}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
