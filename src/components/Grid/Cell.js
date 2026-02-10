// Cell component - individual grid cell

import React from 'react';
import styles from './Cell.module.css';

const Cell = ({ cell, isNearMiss, ghostInfo }) => {
  const isEmpty = cell === null;
  const hasGhost = ghostInfo && isEmpty;

  return (
    <div
      className={`${styles.cell} ${isEmpty ? styles.empty : styles.filled} ${
        isNearMiss && isEmpty && !hasGhost ? styles.nearMiss : ''
      } ${hasGhost ? (ghostInfo.isValid ? styles.ghostValid : styles.ghostInvalid) : ''}`}
      style={{
        backgroundColor: isEmpty
          ? hasGhost
            ? ghostInfo.color
            : undefined
          : cell.color,
      }}
    />
  );
};

export default React.memo(Cell);
