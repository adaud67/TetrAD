// LevelUpNotification - Premium iOS Level Up Celebration

import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom';
import styles from './LevelUpNotification.module.css';

export default function LevelUpNotification({ level, timestamp }) {
  const [visible, setVisible] = useState(false);
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    if (timestamp) {
      setVisible(true);

      // Generate celebration particles
      const particleCount = 50;
      const newParticles = Array.from({ length: particleCount }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: 110 + Math.random() * 20, // Start below screen
        targetY: -20 - Math.random() * 30, // End above screen
        size: 6 + Math.random() * 8,
        color: getRandomColor(),
        duration: 1.5 + Math.random() * 1,
        delay: Math.random() * 0.5,
        wobble: Math.random() * 40 - 20,
      }));
      setParticles(newParticles);

      const timer = setTimeout(() => {
        setVisible(false);
        setParticles([]);
      }, 2500);

      return () => clearTimeout(timer);
    }
  }, [timestamp]);

  if (!visible) return null;

  return ReactDOM.createPortal(
    <div className={styles.levelUpOverlay}>
      {/* Vignette dim effect */}
      <div className={styles.vignette} />

      {/* Confetti particles */}
      <div className={styles.confettiContainer}>
        {particles.map(particle => (
          <div
            key={particle.id}
            className={styles.confetti}
            style={{
              left: `${particle.x}%`,
              '--start-y': `${particle.y}vh`,
              '--end-y': `${particle.targetY}vh`,
              '--wobble': `${particle.wobble}px`,
              '--size': `${particle.size}px`,
              '--color': particle.color,
              '--duration': `${particle.duration}s`,
              '--delay': `${particle.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Main celebration content */}
      <div className={styles.celebrationContent}>
        {/* Burst rings */}
        <div className={styles.burstRing1} />
        <div className={styles.burstRing2} />
        <div className={styles.burstRing3} />

        {/* Star decorations */}
        <div className={styles.starDecoration}>
          <span className={styles.star} style={{ '--delay': '0s' }}>⭐</span>
          <span className={styles.star} style={{ '--delay': '0.1s' }}>✨</span>
          <span className={styles.star} style={{ '--delay': '0.2s' }}>⭐</span>
        </div>

        {/* Level up text */}
        <div className={styles.levelUpText}>LEVEL UP!</div>

        {/* Level number with massive pop */}
        <div className={styles.levelNumber}>
          <span className={styles.levelValue}>{level}</span>
        </div>

        {/* Bottom stars */}
        <div className={styles.starDecoration}>
          <span className={styles.star} style={{ '--delay': '0.3s' }}>✨</span>
          <span className={styles.star} style={{ '--delay': '0.4s' }}>⭐</span>
          <span className={styles.star} style={{ '--delay': '0.5s' }}>✨</span>
        </div>
      </div>
    </div>,
    document.body
  );
}

function getRandomColor() {
  const colors = [
    '#FF6B6B', '#FFD93D', '#6BCF7F', '#4ECDC4', '#A78BFA',
    '#FF9F1C', '#00E5FF', '#FF4081', '#00E676', '#FFEB3B'
  ];
  return colors[Math.floor(Math.random() * colors.length)];
}
