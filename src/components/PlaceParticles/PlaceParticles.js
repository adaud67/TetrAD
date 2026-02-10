// PlaceParticles - Spark/dust particles when a block is placed

import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom';
import styles from './PlaceParticles.module.css';

const PlaceParticles = ({ trigger, gridRef }) => {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    if (!trigger || !gridRef?.current) return;

    const gridRect = gridRef.current.getBoundingClientRect();
    const centerX = gridRect.left + gridRect.width / 2;
    const centerY = gridRect.top + gridRect.height / 2;

    // Create particles (minimal for performance)
    const newParticles = Array.from({ length: 4 }, (_, i) => ({
      id: `${Date.now()}-${i}`,
      x: centerX + (Math.random() - 0.5) * 80,
      y: centerY + (Math.random() - 0.5) * 80,
      size: 4 + Math.random() * 4,
      angle: Math.random() * 360,
      speed: 40 + Math.random() * 60,
      color: ['#FFD700', '#00D9FF', '#00E676'][Math.floor(Math.random() * 3)],
      delay: 0,
    }));

    setParticles(prev => [...prev, ...newParticles]);

    // Clean up particles after animation
    const cleanup = setTimeout(() => {
      setParticles(prev => prev.filter(p => !newParticles.find(np => np.id === p.id)));
    }, 800);

    return () => clearTimeout(cleanup);
  }, [trigger, gridRef]);

  if (particles.length === 0) return null;

  return ReactDOM.createPortal(
    <div className={styles.particleContainer}>
      {particles.map(particle => (
        <div
          key={particle.id}
          className={styles.particle}
          style={{
            left: particle.x,
            top: particle.y,
            width: particle.size,
            height: particle.size,
            backgroundColor: particle.color,
            '--angle': `${particle.angle}deg`,
            '--speed': `${particle.speed}px`,
            animationDelay: `${particle.delay}s`,
          }}
        />
      ))}
    </div>,
    document.body
  );
};

export default PlaceParticles;
