// StreakIndicator component - floating multiplier popup at combo location

import React, { useState, useEffect, useCallback } from 'react';
import ReactDOM from 'react-dom';
import { getStreakMessage } from '../../utils/feedbackTriggers';
import styles from './StreakIndicator.module.css';

const StreakIndicator = ({ streak, comboInfo, gridRef }) => {
  const [position, setPosition] = useState(null);
  const [visible, setVisible] = useState(false);
  const [key, setKey] = useState(0);

  // Calculate position based on combo info
  const calculatePosition = useCallback(() => {
    if (!gridRef?.current || !comboInfo) return null;

    const gridRect = gridRef.current.getBoundingClientRect();
    const gridElement = document.querySelector('[data-grid="game-grid"]');
    if (!gridElement) return null;

    const computedStyle = getComputedStyle(gridElement);
    const gap = parseFloat(computedStyle.gap) || 2;
    const paddingLeft = parseFloat(computedStyle.paddingLeft) || 0;
    const paddingTop = parseFloat(computedStyle.paddingTop) || 0;

    const firstCell = gridElement.querySelector('[class*="cell"]');
    const cellSize = firstCell ? firstCell.getBoundingClientRect().width : 40;
    const cellPlusGap = cellSize + gap;

    // Find center of cleared area
    let centerX, centerY;

    if (comboInfo.rows && comboInfo.rows.length > 0) {
      // Average row position
      const avgRow = comboInfo.rows.reduce((a, b) => a + b, 0) / comboInfo.rows.length;
      centerY = gridRect.top + paddingTop + (avgRow * cellPlusGap) + (cellSize / 2);
      centerX = gridRect.left + gridRect.width / 2;
    } else if (comboInfo.cols && comboInfo.cols.length > 0) {
      // Average column position
      const avgCol = comboInfo.cols.reduce((a, b) => a + b, 0) / comboInfo.cols.length;
      centerX = gridRect.left + paddingLeft + (avgCol * cellPlusGap) + (cellSize / 2);
      centerY = gridRect.top + gridRect.height / 2;
    } else {
      // Fallback to grid center
      centerX = gridRect.left + gridRect.width / 2;
      centerY = gridRect.top + gridRect.height / 2;
    }

    return { x: centerX, y: centerY };
  }, [gridRef, comboInfo]);

  // Update position and visibility when combo occurs
  useEffect(() => {
    if (streak > 0 && comboInfo?.timestamp) {
      const pos = calculatePosition();
      if (pos) {
        setPosition(pos);
        setVisible(true);
        setKey(comboInfo.timestamp);

        // Auto-hide after animation
        const timer = setTimeout(() => {
          setVisible(false);
        }, 1500);

        return () => clearTimeout(timer);
      }
    }
  }, [streak, comboInfo, calculatePosition]);

  if (!visible || streak === 0 || !position) return null;

  const streakInfo = getStreakMessage(streak);
  if (!streakInfo) return null;

  // Different colors based on streak level
  let colorClass = styles.level1;
  if (streak >= 5) colorClass = styles.level5;
  else if (streak >= 4) colorClass = styles.level4;
  else if (streak >= 3) colorClass = styles.level3;
  else if (streak >= 2) colorClass = styles.level2;

  return ReactDOM.createPortal(
    <div
      key={key}
      className={`${styles.streakIndicator} ${colorClass}`}
      style={{
        left: position.x,
        top: position.y,
      }}
    >
      <span className={styles.multiplier}>{streakInfo.multiplier}</span>
    </div>,
    document.body
  );
};

export default StreakIndicator;
