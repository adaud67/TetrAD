// Daily Challenge Generator - Deterministic challenges based on date

import { getDailyChallenge, updateDailyChallenge, completeDailyChallenge } from './localStorage';
import { getTodayString } from './retentionUtils';

// Challenge types with targets
const CHALLENGE_TYPES = [
  {
    type: 'score',
    icon: '🎯',
    targets: [3000, 5000, 8000],
    descriptions: [
      'Score {target} points in a single game',
      'Reach {target} points',
      'Hit {target} points total',
    ],
    names: ['Point Hunter', 'Score Chaser', 'Point Master'],
    xp: [100, 150, 250],
  },
  {
    type: 'lines',
    icon: '📊',
    targets: [8, 12, 15],
    descriptions: [
      'Clear {target} lines in a single game',
      'Clear {target} complete rows or columns',
      'Achieve {target} line clears',
    ],
    names: ['Line Clearer', 'Row Crusher', 'Line Master'],
    xp: [100, 150, 200],
  },
  {
    type: 'combo',
    icon: '🔥',
    targets: [3, 5, 7],
    descriptions: [
      'Reach a {target}x combo',
      'Achieve a {target}x combo chain',
      'Build up to {target}x combo',
    ],
    names: ['Combo Builder', 'Chain Reactor', 'Combo King'],
    xp: [100, 175, 250],
  },
  {
    type: 'perfectClear',
    icon: '✨',
    targets: [1],
    descriptions: [
      'Clear the entire board',
    ],
    names: ['Perfect Clear'],
    xp: [200],
  },
];

// Seeded random number generator for deterministic results
const seededRandom = (seed) => {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
};

// Get a deterministic seed from a date string
const getDateSeed = (dateString) => {
  let hash = 0;
  for (let i = 0; i < dateString.length; i++) {
    const char = dateString.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return Math.abs(hash);
};

// Generate today's challenge
export const generateDailyChallenge = () => {
  const today = getTodayString();
  const seed = getDateSeed(today);

  // Use seed to select challenge type
  const typeIndex = Math.floor(seededRandom(seed) * CHALLENGE_TYPES.length);
  const challengeType = CHALLENGE_TYPES[typeIndex];

  // Use seed to select difficulty (target) within type
  const difficultyIndex = Math.floor(seededRandom(seed + 1) * challengeType.targets.length);
  const target = challengeType.targets[difficultyIndex];
  const descIndex = Math.floor(seededRandom(seed + 2) * challengeType.descriptions.length);
  const description = challengeType.descriptions[descIndex].replace('{target}', target);
  const nameIndex = Math.min(difficultyIndex, challengeType.names.length - 1);

  return {
    date: today,
    type: challengeType.type,
    icon: challengeType.icon,
    name: challengeType.names[nameIndex],
    description,
    target,
    xp: challengeType.xp[difficultyIndex] || challengeType.xp[0],
  };
};

// Get the current daily challenge (with user progress)
export const getCurrentDailyChallenge = () => {
  const today = getTodayString();
  const savedChallenge = getDailyChallenge();
  const generatedChallenge = generateDailyChallenge();

  // If challenge date is not today, reset progress
  if (savedChallenge.challengeDate !== today) {
    updateDailyChallenge({
      challengeDate: today,
      completed: false,
      progress: 0,
    });
    return {
      ...generatedChallenge,
      progress: 0,
      completed: false,
    };
  }

  return {
    ...generatedChallenge,
    progress: savedChallenge.progress,
    completed: savedChallenge.completed,
  };
};

// Update challenge progress
// Returns { updated: boolean, completed: boolean, xpEarned: number }
export const updateChallengeProgress = (type, value) => {
  const challenge = getCurrentDailyChallenge();

  // Already completed
  if (challenge.completed) {
    return { updated: false, completed: true, xpEarned: 0 };
  }

  // Wrong type
  if (challenge.type !== type) {
    return { updated: false, completed: false, xpEarned: 0 };
  }

  // Update progress
  let newProgress = challenge.progress;

  // For score, lines, perfectClear: value should be added
  // For combo: value is the new max (take max)
  if (type === 'combo') {
    newProgress = Math.max(newProgress, value);
  } else {
    newProgress = value; // For single-game challenges, use the current value
  }

  // Check if completed
  const isCompleted = newProgress >= challenge.target;

  if (isCompleted) {
    completeDailyChallenge();
    updateDailyChallenge({ progress: challenge.target });
    return {
      updated: true,
      completed: true,
      xpEarned: challenge.xp,
    };
  }

  updateDailyChallenge({ progress: newProgress });
  return {
    updated: true,
    completed: false,
    xpEarned: 0,
  };
};

// Get time remaining until midnight (challenge reset)
export const getTimeUntilReset = () => {
  const now = new Date();
  const midnight = new Date(now);
  midnight.setHours(24, 0, 0, 0);

  const diff = midnight - now;
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

  return { hours, minutes, formatted: `${hours}h ${minutes}m` };
};
