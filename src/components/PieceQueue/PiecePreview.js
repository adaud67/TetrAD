// PiecePreview component - touch drag with floating preview above finger

import React, { useContext, useCallback, useRef, useState } from 'react';
import ReactDOM from 'react-dom';
import { GameContext } from '../../context/GameContext';
import { getValidPlacements, canPlacePiece } from '../../utils/gameLogic';
import styles from './PiecePreview.module.css';

// Offset above finger so user can see the piece
const FINGER_OFFSET_Y = 80;

const PiecePreview = ({ piece }) => {
  const { state, updateDragState, placePiece } = useContext(GameContext);
  const { grid, dragState } = state;

  const [floatingPos, setFloatingPos] = useState(null);
  const touchStartPos = useRef(null);
  const isDraggingRef = useRef(false);

  const validPlacements = getValidPlacements(grid, piece);
  const canBePlaced = validPlacements.length > 0;
  const isBeingDragged = dragState.pieceId === piece.id && isDraggingRef.current;

  // Get grid info for calculations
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

  // Calculate the centroid (visual center) of filled cells in the piece
  const getPieceCentroid = useCallback(() => {
    let sumRow = 0;
    let sumCol = 0;
    let count = 0;

    for (let r = 0; r < piece.shape.length; r++) {
      for (let c = 0; c < piece.shape[r].length; c++) {
        if (piece.shape[r][c] === 1) {
          sumRow += r;
          sumCol += c;
          count++;
        }
      }
    }

    if (count === 0) return { row: 0, col: 0 };
    return {
      row: sumRow / count,
      col: sumCol / count,
    };
  }, [piece.shape]);

  // Find best valid placement near where the floating piece is
  const findBestPlacement = useCallback((clientX, clientY) => {
    const gridInfo = getGridInfo();
    if (!gridInfo) return null;

    const { rect, gap, paddingLeft, paddingTop, cellSize } = gridInfo;
    const cellPlusGap = cellSize + gap;

    // Get piece dimensions in pixels (matching the floating piece visual)
    const pieceHeight = piece.shape.length;
    const pieceWidth = piece.shape[0].length;
    const piecePixelWidth = pieceWidth * cellPlusGap - gap;
    const piecePixelHeight = pieceHeight * cellPlusGap - gap;

    // Get the centroid of filled cells for accurate positioning
    const centroid = getPieceCentroid();

    // The floating piece visual center is at (clientX, clientY - FINGER_OFFSET_Y)
    // Calculate where the top-left corner of the piece bounding box would be
    const floatingTopLeftX = clientX - piecePixelWidth / 2;
    const floatingTopLeftY = (clientY - FINGER_OFFSET_Y) - piecePixelHeight / 2;

    // Convert to grid-relative coordinates
    const x = floatingTopLeftX - rect.left - paddingLeft;
    const y = floatingTopLeftY - rect.top - paddingTop;

    // Find which cell the top-left corner falls into
    // Use floor + 0.5 offset for more stable snapping
    const rawCol = x / cellPlusGap;
    const rawRow = y / cellPlusGap;

    // Round to nearest cell, accounting for piece centroid offset
    const startCol = Math.round(rawCol);
    const startRow = Math.round(rawRow);

    // Try the exact position first
    if (canPlacePiece(grid, piece, startRow, startCol)) {
      return { row: startRow, col: startCol };
    }

    // Try nearby positions in a more thorough search pattern
    // Prioritize positions closer to the original
    const offsets = [
      [0, 1], [0, -1], [1, 0], [-1, 0],           // Adjacent
      [1, 1], [1, -1], [-1, 1], [-1, -1],         // Diagonal
      [0, 2], [0, -2], [2, 0], [-2, 0],           // 2 away cardinal
    ];

    for (const [dr, dc] of offsets) {
      const row = startRow + dr;
      const col = startCol + dc;

      if (canPlacePiece(grid, piece, row, col)) {
        return { row, col };
      }
    }

    // Return calculated position for visual feedback (invalid)
    return { row: startRow, col: startCol, invalid: true };
  }, [grid, piece, getGridInfo, getPieceCentroid]);

  // Touch start - begin drag immediately
  const handleTouchStart = useCallback((e) => {
    if (!canBePlaced) return;
    e.preventDefault();

    const touch = e.touches[0];
    touchStartPos.current = { x: touch.clientX, y: touch.clientY };
    isDraggingRef.current = true;

    // Show floating piece immediately
    setFloatingPos({ x: touch.clientX, y: touch.clientY - FINGER_OFFSET_Y });

    const placement = findBestPlacement(touch.clientX, touch.clientY);

    updateDragState({
      isDragging: true,
      pieceId: piece.id,
      dragAnchor: { row: 0, col: 0 },
      previewPosition: placement && !placement.invalid ? placement : null,
      isValidPlacement: placement && !placement.invalid,
    });
  }, [canBePlaced, piece.id, updateDragState, findBestPlacement]);

  // Touch move - update floating position and find best placement
  const handleTouchMove = useCallback((e) => {
    if (!canBePlaced || !isDraggingRef.current) return;
    e.preventDefault();

    const touch = e.touches[0];

    // Update floating piece position (above finger)
    setFloatingPos({ x: touch.clientX, y: touch.clientY - FINGER_OFFSET_Y });

    const placement = findBestPlacement(touch.clientX, touch.clientY);

    updateDragState({
      isDragging: true,
      pieceId: piece.id,
      previewPosition: placement && !placement.invalid ? placement : null,
      isValidPlacement: placement && !placement.invalid,
    });
  }, [canBePlaced, piece.id, updateDragState, findBestPlacement]);

  // Touch end - place piece if valid
  const handleTouchEnd = useCallback((e) => {
    e.preventDefault();

    if (!canBePlaced || !isDraggingRef.current) return;

    // Place if we have a valid position
    if (dragState.previewPosition && dragState.isValidPlacement) {
      placePiece(piece, dragState.previewPosition.row, dragState.previewPosition.col);
    }

    // Reset everything
    updateDragState({
      isDragging: false,
      pieceId: null,
      dragAnchor: null,
      previewPosition: null,
      isValidPlacement: false,
    });

    setFloatingPos(null);
    touchStartPos.current = null;
    isDraggingRef.current = false;
  }, [canBePlaced, dragState.previewPosition, dragState.isValidPlacement, piece, placePiece, updateDragState]);

  // Desktop drag handlers
  const handleDragStart = useCallback((e) => {
    if (!canBePlaced) return;

    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('pieceId', piece.id.toString());

    updateDragState({
      isDragging: true,
      pieceId: piece.id,
      dragAnchor: { row: 0, col: 0 },
      previewPosition: null,
      isValidPlacement: false,
    });
  }, [canBePlaced, piece.id, updateDragState]);

  const handleDragEnd = useCallback(() => {
    updateDragState({
      isDragging: false,
      pieceId: null,
      dragAnchor: null,
      previewPosition: null,
      isValidPlacement: false,
    });
  }, [updateDragState]);

  // Get cell size for floating preview
  const getCellSize = () => {
    const gridInfo = getGridInfo();
    return gridInfo ? gridInfo.cellSize : 40;
  };

  // Render floating piece that follows finger
  const renderFloatingPiece = () => {
    if (!floatingPos || !isDraggingRef.current) return null;

    const gridInfo = getGridInfo();
    const cellSize = gridInfo ? gridInfo.cellSize : 40;
    const gap = gridInfo ? gridInfo.gap : 2;
    const cellPlusGap = cellSize + gap;

    // Calculate piece dimensions matching the grid exactly
    const pieceWidthPx = piece.shape[0].length * cellPlusGap - gap;
    const pieceHeightPx = piece.shape.length * cellPlusGap - gap;

    return ReactDOM.createPortal(
      <div
        className={styles.floatingPiece}
        style={{
          left: floatingPos.x - pieceWidthPx / 2,
          top: floatingPos.y - pieceHeightPx / 2,
          opacity: dragState.isValidPlacement ? 1 : 0.5,
          gap: gap,
        }}
      >
        {piece.shape.map((row, ri) => (
          <div key={ri} className={styles.floatingRow} style={{ gap: gap }}>
            {row.map((cell, ci) => (
              <div
                key={ci}
                className={styles.floatingCell}
                style={{
                  width: cellSize,
                  height: cellSize,
                  backgroundColor: cell === 1 ? piece.color : 'transparent',
                  borderRadius: 4,
                  border: cell === 1 ? '2px solid rgba(255,255,255,0.4)' : 'none',
                }}
              />
            ))}
          </div>
        ))}
      </div>,
      document.body
    );
  };

  return (
    <>
      <div
        className={`${styles.piecePreviewContainer} ${!canBePlaced ? styles.disabled : ''} ${isBeingDragged ? styles.dragging : ''}`}
        draggable={canBePlaced}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div className={styles.piecePreview}>
          {piece.shape.map((row, ri) => (
            <div key={ri} className={styles.row}>
              {row.map((cell, ci) => (
                <div
                  key={ci}
                  className={`${styles.cell} ${cell === 1 ? styles.filled : styles.empty}`}
                  style={{ backgroundColor: cell === 1 ? piece.color : 'transparent' }}
                />
              ))}
            </div>
          ))}
        </div>
        {!canBePlaced && <div className={styles.disabledOverlay}>X</div>}
      </div>
      {renderFloatingPiece()}
    </>
  );
};

export default React.memo(PiecePreview);
