// Grid component - 8x8 game board

import React, { useContext, useCallback, useRef, useEffect } from 'react';
import { GameContext } from '../../context/GameContext';
import { canPlacePiece } from '../../utils/gameLogic';
import Cell from './Cell';
import styles from './Grid.module.css';

const SNAP_THRESHOLD = 0.4; // 40% of cell size - more forgiving snap threshold

const Grid = () => {
  const { state, placePiece, updateDragState } = useContext(GameContext);
  const { grid, currentPieces, dragState, nearMissLines } = state;
  const gridRef = useRef(null);
  const lastValidCell = useRef(null);

  // Prevent page scrolling when dragging a piece
  useEffect(() => {
    const preventScroll = (e) => {
      if (dragState.isDragging) {
        e.preventDefault();
      }
    };

    // Add non-passive listeners to allow preventDefault
    document.addEventListener('touchmove', preventScroll, { passive: false });
    document.body.style.overflow = dragState.isDragging ? 'hidden' : '';
    document.body.style.touchAction = dragState.isDragging ? 'none' : '';

    return () => {
      document.removeEventListener('touchmove', preventScroll);
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
    };
  }, [dragState.isDragging]);

  // Calculate which cell from client coordinates with snap threshold
  const getCellFromPosition = useCallback((clientX, clientY, useSnap = false) => {
    if (!gridRef.current) return null;

    // Get fresh bounding rect (accounts for scroll position)
    const rect = gridRef.current.getBoundingClientRect();

    // Calculate position relative to grid, accounting for scroll
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    // Check if touch is within grid bounds
    if (x < 0 || y < 0 || x > rect.width || y > rect.height) {
      return null;
    }

    const computedStyle = getComputedStyle(gridRef.current);
    const gap = parseFloat(computedStyle.gap) || 2;

    // Get actual cell size from the grid's children
    const firstCell = gridRef.current.querySelector('[class*="cell"]');
    let cellSize;
    if (firstCell) {
      const cellRect = firstCell.getBoundingClientRect();
      cellSize = cellRect.width;
    } else {
      const cellSizeStr = getComputedStyle(document.documentElement).getPropertyValue('--cell-size').trim();
      cellSize = parseFloat(cellSizeStr) || 40;
    }

    const paddingLeft = parseFloat(computedStyle.paddingLeft) || 0;
    const paddingTop = parseFloat(computedStyle.paddingTop) || 0;

    const adjustedX = x - paddingLeft;
    const adjustedY = y - paddingTop;

    if (adjustedX < 0 || adjustedY < 0) return null;

    const cellPlusGap = cellSize + gap;

    // Calculate exact position within the cell
    const exactCol = adjustedX / cellPlusGap;
    const exactRow = adjustedY / cellPlusGap;

    let col = Math.floor(exactCol);
    let row = Math.floor(exactRow);

    // Apply snap threshold if requested - helps with jittery touch input
    if (useSnap && lastValidCell.current) {
      const colFraction = exactCol - col;
      const rowFraction = exactRow - row;

      // Calculate distance from cell center (0.5 is center)
      const colDistance = Math.abs(colFraction - 0.5);
      const rowDistance = Math.abs(rowFraction - 0.5);

      // Only snap to last valid if we're near the edge of a cell (between cells)
      // This prevents jumping when user is clearly pointing at a new cell
      if (colDistance > SNAP_THRESHOLD && rowDistance > SNAP_THRESHOLD) {
        return lastValidCell.current;
      }
    }

    col = Math.max(0, Math.min(7, col));
    row = Math.max(0, Math.min(7, row));

    const result = { row, col };
    lastValidCell.current = result;
    return result;
  }, []);

  // Calculate which cell the mouse is over based on position
  const getCellFromMousePosition = useCallback((e) => {
    return getCellFromPosition(e.clientX, e.clientY);
  }, [getCellFromPosition]);

  // Handle drag over the entire grid
  const handleGridDragOver = useCallback(
    (e) => {
      e.preventDefault();
      e.stopPropagation();

      if (!dragState.isDragging || !dragState.pieceId) return;

      const cellPos = getCellFromMousePosition(e);
      if (!cellPos) return;

      // Find the piece being dragged
      const piece = currentPieces.find((p) => p.id === dragState.pieceId);
      if (!piece) return;

      // Adjust for drag anchor
      const anchorRow = dragState.dragAnchor?.row || 0;
      const anchorCol = dragState.dragAnchor?.col || 0;

      const row = cellPos.row - anchorRow;
      const col = cellPos.col - anchorCol;

      // Check if piece can be placed at this position
      const isValid = canPlacePiece(grid, piece, row, col);

      // Only update if position changed
      if (!dragState.previewPosition ||
          dragState.previewPosition.row !== row ||
          dragState.previewPosition.col !== col) {
        updateDragState({
          previewPosition: { row, col },
          isValidPlacement: isValid,
        });
      }
    },
    [dragState.isDragging, dragState.pieceId, dragState.dragAnchor, dragState.previewPosition, currentPieces, grid, updateDragState, getCellFromMousePosition]
  );

  // Handle drop on the grid
  const handleGridDrop = useCallback(
    (e) => {
      e.preventDefault();
      e.stopPropagation();

      if (!dragState.isDragging || !dragState.pieceId) return;

      const cellPos = getCellFromMousePosition(e);
      if (!cellPos) return;

      // Find the piece being dragged
      const piece = currentPieces.find((p) => p.id === dragState.pieceId);
      if (!piece) return;

      // Adjust for drag anchor
      const anchorRow = dragState.dragAnchor?.row || 0;
      const anchorCol = dragState.dragAnchor?.col || 0;

      const row = cellPos.row - anchorRow;
      const col = cellPos.col - anchorCol;

      // Check if placement is valid
      if (canPlacePiece(grid, piece, row, col)) {
        placePiece(piece, row, col);
      }
    },
    [dragState, currentPieces, grid, placePiece, getCellFromMousePosition]
  );

  // Handle drag leave
  const handleDragLeave = useCallback((e) => {
    if (!gridRef.current) return;
    const rect = gridRef.current.getBoundingClientRect();
    if (e.clientX < rect.left || e.clientX > rect.right ||
        e.clientY < rect.top || e.clientY > rect.bottom) {
      updateDragState({
        previewPosition: null,
        isValidPlacement: false,
      });
    }
  }, [updateDragState]);

  // Handle touch start on grid
  const handleTouchStart = useCallback((e) => {
    // Prevent default to stop scrolling
    if (dragState.isDragging) {
      e.preventDefault();
    }

    // Reset last valid cell
    lastValidCell.current = null;

    // If a piece is selected, show preview at touch position
    if (dragState.isDragging && dragState.pieceId) {
      const touch = e.touches[0];
      const cellPos = getCellFromPosition(touch.clientX, touch.clientY, false);
      if (!cellPos) return;

      const piece = currentPieces.find((p) => p.id === dragState.pieceId);
      if (!piece) return;

      const anchorRow = dragState.dragAnchor?.row || 0;
      const anchorCol = dragState.dragAnchor?.col || 0;

      const row = cellPos.row - anchorRow;
      const col = cellPos.col - anchorCol;

      const isValid = canPlacePiece(grid, piece, row, col);

      updateDragState({
        previewPosition: { row, col },
        isValidPlacement: isValid,
      });
    }
  }, [dragState, currentPieces, grid, updateDragState, getCellFromPosition]);

  // Handle touch move on grid - update preview with snap threshold
  const handleTouchMove = useCallback((e) => {
    // Prevent scrolling while dragging
    if (dragState.isDragging) {
      e.preventDefault();
    }

    if (dragState.isDragging && dragState.pieceId) {
      const touch = e.touches[0];
      // Use snap threshold for smoother dragging
      const cellPos = getCellFromPosition(touch.clientX, touch.clientY, true);
      if (!cellPos) return;

      const piece = currentPieces.find((p) => p.id === dragState.pieceId);
      if (!piece) return;

      const anchorRow = dragState.dragAnchor?.row || 0;
      const anchorCol = dragState.dragAnchor?.col || 0;

      const row = cellPos.row - anchorRow;
      const col = cellPos.col - anchorCol;

      const isValid = canPlacePiece(grid, piece, row, col);

      if (!dragState.previewPosition ||
          dragState.previewPosition.row !== row ||
          dragState.previewPosition.col !== col) {
        updateDragState({
          previewPosition: { row, col },
          isValidPlacement: isValid,
        });
      }
    }
  }, [dragState, currentPieces, grid, updateDragState, getCellFromPosition]);

  // Handle touch end on grid - place piece at last valid position
  const handleTouchEnd = useCallback((e) => {
    if (!dragState.isDragging || !dragState.pieceId) return;
    e.preventDefault();

    const piece = currentPieces.find((p) => p.id === dragState.pieceId);
    if (!piece) return;

    // Use preview position if available (most accurate)
    let row, col;
    if (dragState.previewPosition) {
      row = dragState.previewPosition.row;
      col = dragState.previewPosition.col;
    } else {
      // Fallback to touch position
      const touch = e.changedTouches[0];
      const cellPos = getCellFromPosition(touch.clientX, touch.clientY, false);
      if (!cellPos) return;

      const anchorRow = dragState.dragAnchor?.row || 0;
      const anchorCol = dragState.dragAnchor?.col || 0;

      row = cellPos.row - anchorRow;
      col = cellPos.col - anchorCol;
    }

    if (canPlacePiece(grid, piece, row, col)) {
      placePiece(piece, row, col);
    }

    // Always clear selection after touch end
    updateDragState({
      isDragging: false,
      pieceId: null,
      dragAnchor: null,
      previewPosition: null,
      isValidPlacement: false,
    });

    // Reset last valid cell
    lastValidCell.current = null;
  }, [dragState, currentPieces, grid, placePiece, updateDragState, getCellFromPosition]);

  // Handle click on grid (desktop fallback for tap-to-place)
  const handleClick = useCallback((e) => {
    if (!dragState.isDragging || !dragState.pieceId) return;

    const cellPos = getCellFromMousePosition(e);
    if (!cellPos) return;

    const piece = currentPieces.find((p) => p.id === dragState.pieceId);
    if (!piece) return;

    const anchorRow = dragState.dragAnchor?.row || 0;
    const anchorCol = dragState.dragAnchor?.col || 0;

    const row = cellPos.row - anchorRow;
    const col = cellPos.col - anchorCol;

    if (canPlacePiece(grid, piece, row, col)) {
      placePiece(piece, row, col);
      updateDragState({
        isDragging: false,
        pieceId: null,
        dragAnchor: null,
        previewPosition: null,
        isValidPlacement: false,
      });
    }
  }, [dragState, currentPieces, grid, placePiece, updateDragState, getCellFromMousePosition]);

  // Handle mouse move for preview when piece is selected
  const handleMouseMove = useCallback((e) => {
    if (!dragState.isDragging || !dragState.pieceId) return;

    const cellPos = getCellFromMousePosition(e);
    if (!cellPos) return;

    const piece = currentPieces.find((p) => p.id === dragState.pieceId);
    if (!piece) return;

    const anchorRow = dragState.dragAnchor?.row || 0;
    const anchorCol = dragState.dragAnchor?.col || 0;

    const row = cellPos.row - anchorRow;
    const col = cellPos.col - anchorCol;

    const isValid = canPlacePiece(grid, piece, row, col);

    if (!dragState.previewPosition ||
        dragState.previewPosition.row !== row ||
        dragState.previewPosition.col !== col) {
      updateDragState({
        previewPosition: { row, col },
        isValidPlacement: isValid,
      });
    }
  }, [dragState, currentPieces, grid, updateDragState, getCellFromMousePosition]);

  // Check if a cell is in a near-miss row or column
  const isNearMiss = (row, col) => {
    if (!nearMissLines) return false;
    return nearMissLines.rows.includes(row) || nearMissLines.cols.includes(col);
  };

  // Check if a cell should show ghost preview
  const getGhostInfo = (rowIndex, colIndex) => {
    if (!dragState.isDragging || !dragState.pieceId || !dragState.previewPosition) {
      return null;
    }

    const piece = currentPieces.find((p) => p.id === dragState.pieceId);
    if (!piece) return null;

    const { row: previewRow, col: previewCol } = dragState.previewPosition;

    // Check if this cell is part of the ghost preview
    const pieceRow = rowIndex - previewRow;
    const pieceCol = colIndex - previewCol;

    if (
      pieceRow >= 0 &&
      pieceRow < piece.shape.length &&
      pieceCol >= 0 &&
      pieceCol < piece.shape[0].length &&
      piece.shape[pieceRow][pieceCol] === 1
    ) {
      return {
        color: piece.color,
        isValid: dragState.isValidPlacement,
      };
    }

    return null;
  };

  return (
    <div className={styles.gridContainer} onDragLeave={handleDragLeave}>
      <div
        ref={gridRef}
        data-grid="game-grid"
        className={styles.grid}
        onDragOver={handleGridDragOver}
        onDrop={handleGridDrop}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onClick={handleClick}
        onMouseMove={handleMouseMove}
      >
        {grid.map((row, rowIndex) =>
          row.map((cell, colIndex) => (
            <Cell
              key={`${rowIndex}-${colIndex}`}
              cell={cell}
              isNearMiss={isNearMiss(rowIndex, colIndex)}
              ghostInfo={getGhostInfo(rowIndex, colIndex)}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default Grid;
