import React, { useState, useEffect } from 'react';
import { GameProvider } from './context/GameProvider';
import GameBoard from './components/GameBoard/GameBoard';
import SplashScreen from './components/SplashScreen/SplashScreen';
import ErrorBoundary from './components/ErrorBoundary/ErrorBoundary';

const SPLASH_SHOWN_KEY = 'adGamingSplashShown';

function App() {
  const [showSplash, setShowSplash] = useState(() => {
    // Only show splash if it hasn't been shown this session
    return !sessionStorage.getItem(SPLASH_SHOWN_KEY);
  });

  useEffect(() => {
    if (showSplash) {
      // Mark splash as shown for this session
      sessionStorage.setItem(SPLASH_SHOWN_KEY, 'true');

      // Hide splash after 2 seconds
      const timer = setTimeout(() => {
        setShowSplash(false);
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [showSplash]);

  return (
    <ErrorBoundary>
      <GameProvider>
        {showSplash && <SplashScreen />}
        <GameBoard />
      </GameProvider>
    </ErrorBoundary>
  );
}

export default App;
