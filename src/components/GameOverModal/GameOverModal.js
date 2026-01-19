// GameOverModal component - displayed when game ends

import React, { useContext, useState } from 'react';
import { GameContext } from '../../context/GameContext';
import { CONTINUE_GAME } from '../../context/gameReducer';
import styles from './GameOverModal.module.css';

const GameOverModal = () => {
  const { state, resetGame, dispatch } = useContext(GameContext);
  const { gameStatus, score, highScore, hasContinued, gameMode } = state;
  const [isWatchingAd, setIsWatchingAd] = useState(false);

  if (gameStatus !== 'gameOver') return null;

  const isNewHighScore = score === highScore && score > 0;
  const canContinue = !hasContinued && gameMode !== 'story';

  const handleWatchAd = () => {
    setIsWatchingAd(true);
    // Simulate ad watching (replace with real ad SDK integration)
    setTimeout(() => {
      setIsWatchingAd(false);
      dispatch({ type: CONTINUE_GAME });
    }, 2000); // 2 second simulated ad
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <h2 className={styles.title}>Game Over!</h2>

        {isNewHighScore && (
          <div className={styles.newHighScore}>
            <span className={styles.trophy}>🏆</span>
            <p>New High Score!</p>
          </div>
        )}

        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statLabel}>Final Score</span>
            <span className={styles.statValue}>{score.toLocaleString()}</span>
          </div>

          <div className={styles.stat}>
            <span className={styles.statLabel}>High Score</span>
            <span className={`${styles.statValue} ${styles.highScore}`}>
              {highScore.toLocaleString()}
            </span>
          </div>
        </div>

        {canContinue && !isWatchingAd && (
          <div className={styles.continueSection}>
            <p className={styles.continueText}>Want to keep playing?</p>
            <button className={styles.watchAdButton} onClick={handleWatchAd}>
              <span className={styles.adIcon}>▶</span>
              Watch Ad to Continue
              <span className={styles.rewardText}>+3 Blocks</span>
            </button>
          </div>
        )}

        {isWatchingAd && (
          <div className={styles.adPlaying}>
            <div className={styles.adSpinner}></div>
            <p>Loading reward...</p>
          </div>
        )}

        {!canContinue && !isWatchingAd && (
          <p className={styles.message}>
            No more moves available. Try again to beat your high score!
          </p>
        )}

        {!isWatchingAd && (
          <button className={styles.playAgainButton} onClick={resetGame}>
            Play Again
          </button>
        )}
      </div>
    </div>
  );
};

export default GameOverModal;
