// PieceQueue component - displays available pieces to place

import React, { useContext } from 'react';
import { GameContext } from '../../context/GameContext';
import PiecePreview from './PiecePreview';
import styles from './PieceQueue.module.css';

const PieceQueue = () => {
  const { state } = useContext(GameContext);
  const { currentPieces } = state;

  return (
    <div className={styles.queueContainer}>
      <h3 className={styles.queueTitle}>Available Pieces</h3>
      <div className={styles.queue}>
        {currentPieces.map((piece) => (
          <PiecePreview key={piece.id} piece={piece} />
        ))}
      </div>
    </div>
  );
};

export default PieceQueue;
