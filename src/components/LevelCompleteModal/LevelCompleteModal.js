import React from 'react';
import { getTotalLevels } from '../../utils/storyLevels';
import styles from './LevelCompleteModal.module.css';

export default function LevelCompleteModal({
  levelNumber,
  score,
  targetScore,
  levelName,
  onNextLevel,
  onBackToLevels
}) {
  const isLastLevel = levelNumber >= getTotalLevels();

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <div className={styles.celebration}>🎉</div>

        <h1 className={styles.title}>
          {isLastLevel ? 'All Levels Complete!' : 'Level Complete!'}
        </h1>

        <div className={styles.levelInfo}>
          <div className={styles.levelName}>{levelName}</div>
          <div className={styles.levelNumber}>Level {levelNumber}</div>
        </div>

        <div className={styles.scores}>
          <div className={styles.scoreItem}>
            <div className={styles.scoreLabel}>Your Score</div>
            <div className={styles.scoreValue}>{score.toLocaleString()}</div>
          </div>
          <div className={styles.scoreItem}>
            <div className={styles.scoreLabel}>Target</div>
            <div className={styles.scoreValue}>{targetScore.toLocaleString()}</div>
          </div>
          <div className={styles.scoreItem}>
            <div className={styles.scoreLabel}>Bonus</div>
            <div className={styles.scoreValue}>
              +{Math.max(0, score - targetScore).toLocaleString()}
            </div>
          </div>
        </div>

        <div className={styles.stars}>
          <span className={styles.star}>⭐</span>
          <span className={styles.star}>⭐</span>
          <span className={styles.star}>⭐</span>
        </div>

        <div className={styles.buttons}>
          {!isLastLevel ? (
            <button className={styles.nextButton} onClick={onNextLevel}>
              Next Level →
            </button>
          ) : (
            <button className={styles.nextButton} onClick={onBackToLevels}>
              🎊 Congratulations! 🎊
            </button>
          )}
          <button className={styles.backButton} onClick={onBackToLevels}>
            Level Select
          </button>
        </div>
      </div>
    </div>
  );
}
