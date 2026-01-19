import React, { useEffect, useState } from 'react';
import styles from './ScorePopup.module.css';

export default function ScorePopup({ score, position }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  if (!visible || !score) return null;

  return (
    <div
      className={styles.scorePopup}
      style={{
        left: `${position?.col * 12.5 + 6.25}%`,
        top: `${position?.row * 12.5 + 6.25}%`,
      }}
    >
      +{score.toLocaleString()}
    </div>
  );
}
