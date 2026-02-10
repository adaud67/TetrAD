// Visual Feedback Triggers for Game Juice
// These functions trigger various visual/audio effects based on game events

// Main feedback trigger based on lines cleared
export const triggerFeedback = (linesCleared, screenShakeFn = null) => {
  if (linesCleared === 0) return;

  // Console logs for debugging/tracking
  if (linesCleared >= 2) {
  }

  if (linesCleared >= 4) {
  }

  if (linesCleared >= 6) {
  }

  // Trigger screen shake if function provided
  if (screenShakeFn && typeof screenShakeFn === 'function') {
    screenShakeFn(linesCleared);
  }
};

// Trigger for perfect clear (entire board empty)
export const triggerPerfectClear = () => {
  return {
    bonus: 5000,
    message: 'PERFECT CLEAR!',
    icon: '✨',
  };
};

// Trigger for streak milestone
export const triggerStreakMilestone = (streak) => {
  if (streak === 3) {
  } else if (streak === 5) {
  } else if (streak >= 10) {
  }
};

// Get streak message for UI display
export const getStreakMessage = (streak) => {
  if (streak === 0) return null;
  if (streak === 1) return { text: 'Nice!', multiplier: '1.2x' };
  if (streak === 2) return { text: 'Great!', multiplier: '1.5x' };
  if (streak === 3) return { text: 'Fire Streak!', multiplier: '1.8x' };
  if (streak === 4) return { text: 'Unstoppable!', multiplier: '2.0x' };
  if (streak >= 5) return { text: 'GODLIKE!', multiplier: '2.5x' };
  return null;
};
