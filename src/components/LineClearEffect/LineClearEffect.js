// LineClearEffect - Premium line clear particle effect with dynamic anchoring

import React, { useEffect, useState, useCallback } from 'react';
import ReactDOM from 'react-dom';
import styles from './LineClearEffect.module.css';

const LineClearEffect = ({ clearInfo }) => {
  const [effects, setEffects] = useState([]);

  // Get actual pixel position from grid
  const getGridInfo = useCallback(() => {
    const gridElement = document.querySelector('[data-grid="game-grid"]');
    if (!gridElement) return null;

    const rect = gridElement.getBoundingClientRect();
    const computedStyle = getComputedStyle(gridElement);
    const gap = parseFloat(computedStyle.gap) || 2;
    const paddingLeft = parseFloat(computedStyle.paddingLeft) || 0;
    const paddingTop = parseFloat(computedStyle.paddingTop) || 0;

    const firstCell = gridElement.querySelector('[class*="cell"]');
    const cellSize = firstCell ? firstCell.getBoundingClientRect().width : 40;

    return { rect, gap, paddingLeft, paddingTop, cellSize };
  }, []);

  useEffect(() => {
    if (clearInfo && clearInfo.timestamp) {
      const { linesCleared, rows, cols, timestamp } = clearInfo;
      const gridInfo = getGridInfo();

      if (!gridInfo) return;

      const { rect, gap, paddingLeft, paddingTop, cellSize } = gridInfo;
      const cellPlusGap = cellSize + gap;

      // Generate particles along cleared rows and columns
      const particles = [];
      let particleId = 0;

      // Color based on combo level
      let colors;
      if (linesCleared >= 5) {
        colors = ['#FFD93D', '#FF6B6B', '#A78BFA', '#4ECDC4']; // Rainbow
      } else if (linesCleared >= 4) {
        colors = ['#FF4081', '#F50057', '#FF80AB']; // Pink
      } else if (linesCleared >= 3) {
        colors = ['#FF9100', '#FF6D00', '#FFAB40']; // Orange
      } else if (linesCleared >= 2) {
        colors = ['#00E676', '#00C853', '#69F0AE']; // Green
      } else {
        colors = ['#00E5FF', '#00B8D4', '#84FFFF']; // Cyan
      }

      // Add particles for cleared rows
      if (rows && rows.length > 0) {
        rows.forEach(row => {
          // Create particles across the row
          for (let col = 0; col < 8; col++) {
            const x = rect.left + paddingLeft + (col * cellPlusGap) + (cellSize / 2);
            const y = rect.top + paddingTop + (row * cellPlusGap) + (cellSize / 2);

            // Add multiple particles per cell
            for (let p = 0; p < 3; p++) {
              particles.push({
                id: particleId++,
                x,
                y,
                color: colors[Math.floor(Math.random() * colors.length)],
                size: 4 + Math.random() * 6,
                angle: Math.random() * Math.PI * 2,
                distance: 30 + Math.random() * 50,
                duration: 0.4 + Math.random() * 0.3,
                delay: Math.random() * 0.15,
              });
            }
          }
        });
      }

      // Add particles for cleared columns
      if (cols && cols.length > 0) {
        cols.forEach(col => {
          // Create particles along the column
          for (let row = 0; row < 8; row++) {
            const x = rect.left + paddingLeft + (col * cellPlusGap) + (cellSize / 2);
            const y = rect.top + paddingTop + (row * cellPlusGap) + (cellSize / 2);

            // Add multiple particles per cell
            for (let p = 0; p < 3; p++) {
              particles.push({
                id: particleId++,
                x,
                y,
                color: colors[Math.floor(Math.random() * colors.length)],
                size: 4 + Math.random() * 6,
                angle: Math.random() * Math.PI * 2,
                distance: 30 + Math.random() * 50,
                duration: 0.4 + Math.random() * 0.3,
                delay: Math.random() * 0.15,
              });
            }
          }
        });
      }

      // Create sweep effect lines
      const sweepLines = [];

      if (rows && rows.length > 0) {
        rows.forEach((row, index) => {
          const y = rect.top + paddingTop + (row * cellPlusGap) + (cellSize / 2);
          sweepLines.push({
            id: `row-${row}`,
            type: 'horizontal',
            x: rect.left + paddingLeft,
            y,
            width: 8 * cellPlusGap - gap,
            delay: index * 0.05,
            color: colors[0],
          });
        });
      }

      if (cols && cols.length > 0) {
        cols.forEach((col, index) => {
          const x = rect.left + paddingLeft + (col * cellPlusGap) + (cellSize / 2);
          sweepLines.push({
            id: `col-${col}`,
            type: 'vertical',
            x,
            y: rect.top + paddingTop,
            height: 8 * cellPlusGap - gap,
            delay: (rows?.length || 0) * 0.05 + index * 0.05,
            color: colors[0],
          });
        });
      }

      const newEffect = {
        id: timestamp,
        particles,
        sweepLines,
        linesCleared,
      };

      setEffects(prev => [...prev, newEffect]);

      // Remove effect after animation
      setTimeout(() => {
        setEffects(prev => prev.filter(e => e.id !== timestamp));
      }, 800);
    }
  }, [clearInfo, getGridInfo]);

  if (effects.length === 0) return null;

  return ReactDOM.createPortal(
    <div className={styles.effectContainer}>
      {effects.map(effect => (
        <div key={effect.id} className={styles.effect}>
          {/* Sweep lines */}
          {effect.sweepLines.map(line => (
            <div
              key={line.id}
              className={`${styles.sweepLine} ${styles[line.type]}`}
              style={{
                left: line.x,
                top: line.y,
                width: line.type === 'horizontal' ? line.width : 4,
                height: line.type === 'vertical' ? line.height : 4,
                '--delay': `${line.delay}s`,
                '--color': line.color,
              }}
            />
          ))}

          {/* Particles */}
          {effect.particles.map(particle => (
            <div
              key={particle.id}
              className={styles.particle}
              style={{
                left: particle.x,
                top: particle.y,
                '--size': `${particle.size}px`,
                '--color': particle.color,
                '--angle': `${particle.angle}rad`,
                '--distance': `${particle.distance}px`,
                '--duration': `${particle.duration}s`,
                '--delay': `${particle.delay}s`,
              }}
            />
          ))}
        </div>
      ))}
    </div>,
    document.body
  );
};

export default LineClearEffect;
