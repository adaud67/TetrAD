// Header component - displays game stats and controls

import React, { useContext } from 'react';
import { GameContext } from '../../context/GameContext';
import styles from './Header.module.css';

const Header = ({ onGoHome, onOpenSettings }) => {
  const { state, resetGame } = useContext(GameContext);
  const { score, highScore, level, gameStatus, gameMode, targetScore, storyLevel } = state;

  return (
    <header className={styles.header}>
      <button className={styles.homeButton} onClick={onGoHome} title="Go to Home Screen">
        🏠
      </button>

      <div className={styles.centerSection}>
        <h1 className={styles.title}>
          <span className={styles.titleText}>Tetr</span>
          <span className={styles.titleAccent}>AD</span>
        </h1>
      </div>

      <div className={styles.rightButtons}>
        <button className={styles.resetButton} onClick={resetGame}>
          ↻
        </button>
        <button className={styles.settingsButton} onClick={onOpenSettings} title="Settings">
          ⚙️
        </button>
      </div>
    </header>
  );
};

export default React.memo(Header);
