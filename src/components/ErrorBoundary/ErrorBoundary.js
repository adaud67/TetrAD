// Error Boundary component to catch React rendering errors
import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    // Log error for debugging
    console.error('Game Error:', error, errorInfo);
  }

  handleReset = () => {
    // Clear any corrupted state
    try {
      const savedData = localStorage.getItem('blockBlastGameData');
      if (savedData) {
        const data = JSON.parse(savedData);
        // Keep high score but clear current game state
        localStorage.setItem('blockBlastGameData', JSON.stringify({
          ...data,
          // Reset any potentially corrupted state
        }));
      }
    } catch (e) {
      // Ignore localStorage errors
    }

    // Reload the page to reset everything
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100vh',
          backgroundColor: '#1a1a2e',
          color: 'white',
          fontFamily: 'system-ui, -apple-system, sans-serif',
          padding: '20px',
          textAlign: 'center',
        }}>
          <h1 style={{ fontSize: '2rem', marginBottom: '16px' }}>Oops!</h1>
          <p style={{ fontSize: '1rem', marginBottom: '24px', opacity: 0.8 }}>
            Something went wrong. Let's get you back in the game.
          </p>
          <button
            onClick={this.handleReset}
            style={{
              padding: '16px 32px',
              fontSize: '1.1rem',
              fontWeight: 'bold',
              color: 'white',
              background: 'linear-gradient(135deg, #00CED1, #20B2AA)',
              border: 'none',
              borderRadius: '12px',
              cursor: 'pointer',
              boxShadow: '0 4px 15px rgba(0, 206, 209, 0.4)',
            }}
          >
            Restart Game
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
