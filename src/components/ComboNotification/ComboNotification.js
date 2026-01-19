// ComboNotification component - Premium iOS floating text at clear location

import React, { useEffect, useState, useCallback } from 'react';
import ReactDOM from 'react-dom';
import styles from './ComboNotification.module.css';

const ComboNotification = ({ comboInfo }) => {
  const [notifications, setNotifications] = useState([]);

  // Get actual pixel position from grid
  const getGridPosition = useCallback((row, col) => {
    const gridElement = document.querySelector('[data-grid="game-grid"]');
    if (!gridElement) return { x: window.innerWidth / 2, y: window.innerHeight / 2 };

    const rect = gridElement.getBoundingClientRect();
    const computedStyle = getComputedStyle(gridElement);
    const gap = parseFloat(computedStyle.gap) || 2;
    const paddingLeft = parseFloat(computedStyle.paddingLeft) || 0;
    const paddingTop = parseFloat(computedStyle.paddingTop) || 0;

    const firstCell = gridElement.querySelector('[class*="cell"]');
    const cellSize = firstCell ? firstCell.getBoundingClientRect().width : 40;

    const cellPlusGap = cellSize + gap;

    const x = rect.left + paddingLeft + (col * cellPlusGap) + (cellSize / 2);
    const y = rect.top + paddingTop + (row * cellPlusGap) + (cellSize / 2);

    return { x, y };
  }, []);

  useEffect(() => {
    if (comboInfo && comboInfo.timestamp) {
      const { linesCleared, points, combo, streak, position, rows, cols } = comboInfo;

      // Calculate center position of cleared lines
      let centerRow = position?.row ?? 3.5;
      let centerCol = position?.col ?? 3.5;

      // Get actual pixel coordinates
      const { x, y } = getGridPosition(centerRow, centerCol);

      // Determine combo level for styling
      let comboLevel = 'normal';
      if (linesCleared >= 5) comboLevel = 'mega';
      else if (linesCleared >= 4) comboLevel = 'super';
      else if (linesCleared >= 3) comboLevel = 'great';
      else if (linesCleared >= 2) comboLevel = 'good';

      // Generate particles
      const particleCount = Math.min(linesCleared * 8, 40);
      const particles = Array.from({ length: particleCount }, (_, i) => {
        const angle = (i / particleCount) * Math.PI * 2 + Math.random() * 0.5;
        const distance = 30 + Math.random() * (linesCleared * 25);
        return {
          id: i,
          angle,
          distance,
          size: 4 + Math.random() * 6,
          duration: 0.4 + Math.random() * 0.4,
          delay: Math.random() * 0.15,
        };
      });

      const newNotification = {
        id: comboInfo.timestamp,
        x,
        y,
        linesCleared,
        points,
        combo,
        streak,
        comboLevel,
        particles,
      };

      setNotifications(prev => [...prev, newNotification]);

      // Remove after animation
      setTimeout(() => {
        setNotifications(prev => prev.filter(n => n.id !== comboInfo.timestamp));
      }, 1200);
    }
  }, [comboInfo, getGridPosition]);

  if (notifications.length === 0) return null;

  return ReactDOM.createPortal(
    <div className={styles.notificationContainer}>
      {notifications.map(notification => (
        <div
          key={notification.id}
          className={styles.notification}
          style={{ left: notification.x, top: notification.y }}
        >
          {/* Particle burst */}
          <div className={styles.particleBurst}>
            {notification.particles.map(particle => (
              <div
                key={particle.id}
                className={`${styles.particle} ${styles[`${notification.comboLevel}Particle`]}`}
                style={{
                  '--angle': `${particle.angle}rad`,
                  '--distance': `${particle.distance}px`,
                  '--size': `${particle.size}px`,
                  '--duration': `${particle.duration}s`,
                  '--delay': `${particle.delay}s`,
                }}
              />
            ))}
          </div>

          {/* Floating text */}
          <div className={`${styles.floatingText} ${styles[notification.comboLevel]}`}>
            <div className={styles.comboLabel}>
              {notification.linesCleared >= 5 && 'INCREDIBLE!'}
              {notification.linesCleared === 4 && 'AMAZING!'}
              {notification.linesCleared === 3 && 'AWESOME!'}
              {notification.linesCleared === 2 && 'NICE!'}
              {notification.linesCleared === 1 && 'CLEAR!'}
            </div>
            <div className={styles.pointsValue}>
              +{notification.points.toLocaleString()}
            </div>
            {notification.combo > 1 && (
              <div className={styles.streakBadge}>
                {notification.combo}x COMBO
              </div>
            )}
          </div>

          {/* Shockwave ring for big combos */}
          {notification.linesCleared >= 3 && (
            <div className={`${styles.shockwave} ${styles[`${notification.comboLevel}Ring`]}`} />
          )}
        </div>
      ))}
    </div>,
    document.body
  );
};

export default ComboNotification;
