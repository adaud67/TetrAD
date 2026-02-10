// BattleHUD - Shows battle status, opponent info, and attack warnings

import React, { useState, useEffect } from 'react';
import styles from './BattleHUD.module.css';

const BattleHUD = ({ opponentName, incomingAttack, onAttackAnimationComplete }) => {
  const [showAttackWarning, setShowAttackWarning] = useState(false);
  const [attackLines, setAttackLines] = useState(0);

  useEffect(() => {
    if (incomingAttack && incomingAttack.lines > 0) {
      setAttackLines(incomingAttack.lines);
      setShowAttackWarning(true);

      // Show warning for 1.5 seconds, then apply attack
      const timer = setTimeout(() => {
        setShowAttackWarning(false);
        if (onAttackAnimationComplete) {
          onAttackAnimationComplete(incomingAttack.lines);
        }
      }, 1500);

      return () => clearTimeout(timer);
    }
  }, [incomingAttack, onAttackAnimationComplete]);

  return (
    <div className={styles.battleHUD}>
      {/* Opponent Info */}
      <div className={styles.opponentBar}>
        <span className={styles.vsLabel}>VS</span>
        <span className={styles.opponentName}>{opponentName}</span>
      </div>

      {/* Attack Warning Overlay */}
      {showAttackWarning && (
        <div className={styles.attackWarning}>
          <div className={styles.warningContent}>
            <span className={styles.warningIcon}>⚠️</span>
            <span className={styles.warningText}>INCOMING ATTACK!</span>
            <span className={styles.warningLines}>+{attackLines} garbage {attackLines === 1 ? 'row' : 'rows'}</span>
          </div>
          <div className={styles.warningPulse} />
        </div>
      )}
    </div>
  );
};

export default BattleHUD;
