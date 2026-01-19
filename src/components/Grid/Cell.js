// Cell component - individual grid cell

import React from 'react';
import styles from './Cell.module.css';

const Cell = ({ cell, isNearMiss }) => {
  const isEmpty = cell === null;

  return (
    <div
      className={`${styles.cell} ${isEmpty ? styles.empty : styles.filled} ${
        isNearMiss && isEmpty ? styles.nearMiss : ''
      }`}
      style={{
        backgroundColor: isEmpty ? undefined : cell.color,
      }}
    />
  );
};

export default React.memo(Cell);
