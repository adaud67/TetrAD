# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## CrunchCube - Desktop Puzzle Game

CrunchCube is a drag-and-drop puzzle game by AD Games, packaged as a desktop application using Electron. Players drag and place pieces on an 8x8 grid to clear complete rows and columns.

## Development Commands

### Running as Web Application
```bash
npm start
```
Starts the development server at http://localhost:3000 with hot reloading enabled.

### Running as Desktop Application (Recommended)
```bash
npm run electron:dev
```
Launches the desktop application in development mode with hot reloading. This starts both the React dev server and the Electron window.

### Building Desktop Application
```bash
npm run electron:build
```
Creates a production desktop build for your current platform (Mac/Windows/Linux).

Platform-specific builds:
```bash
npm run electron:build-mac      # macOS (.dmg, .zip)
npm run electron:build-win      # Windows (.exe installer, portable)
npm run electron:build-linux    # Linux (AppImage, .deb)
```

Built applications will be in the `dist/` directory.

### Building Web Version
```bash
npm run build
```
Creates an optimized production build in the `build/` directory for web deployment.

### Running Tests
```bash
npm test
```
Launches the test runner in interactive watch mode.

```bash
npm test -- --coverage
```
Runs tests with coverage reporting.

## Project Architecture

### Technology Stack
- **React 19.2.3**: UI library with functional components and hooks
- **Electron 39**: Desktop application framework
- **Electron Builder**: Packaging and distribution tool
- **Create React App**: Build tooling and development environment
- **React Scripts 5.0.1**: Underlying webpack configuration and build scripts

### Directory Structure
```
src/
  ├── components/           # React components
  │   ├── GameBoard/       # Main game container
  │   ├── Grid/            # Game grid and cells
  │   ├── Header/          # Score and stats display
  │   ├── PieceQueue/      # Available pieces display
  │   └── GameOverModal/   # End game modal
  ├── context/             # React Context for state management
  │   ├── GameContext.js   # Context definition
  │   ├── GameProvider.js  # Provider component
  │   └── gameReducer.js   # State reducer logic
  ├── utils/               # Game logic utilities
  │   ├── gameLogic.js     # Core game mechanics
  │   ├── pieceShapes.js   # Piece definitions
  │   └── localStorage.js  # Persistent storage
  ├── styles/              # Global styles
  │   ├── variables.css    # CSS custom properties
  │   └── global.css       # Base styles
  ├── App.js               # Root component
  └── index.js             # Application entry point

public/
  ├── electron.js          # Electron main process
  ├── index.html           # HTML template
  └── favicon.ico          # Application icon
```

### Game Architecture
- **State Management**: useReducer + Context API for centralized game state
- **Drag & Drop**: HTML5 Drag and Drop API for piece placement
- **Component Structure**: Functional components with React hooks
- **Styling**: CSS Modules for component-scoped styles
- **Persistence**: localStorage for high score tracking

### Component Hierarchy
```
App (GameProvider wraps)
└── GameBoard
    ├── Header (score, level, high score)
    ├── Grid (8x8 game board)
    │   └── Cell (individual cells)
    ├── PieceQueue (available pieces)
    │   └── PiecePreview (draggable pieces)
    └── GameOverModal (end game screen)
```

### Electron Architecture
- **Main Process**: `public/electron.js` handles window creation and app lifecycle
- **Renderer Process**: React app runs in the Electron window
- **Development**: Uses localhost:3000 with hot reload
- **Production**: Loads from built static files
- **Platform Support**: macOS, Windows, and Linux

### Build System
- **Development**: React dev server + Electron in development mode
- **Production**: React build → Electron packaging with electron-builder
- Webpack-based (via react-scripts) with automatic code splitting
- Hot module replacement enabled in development
- ESLint configured with `react-app` preset
- Supports JSX, ES6+, and modern JavaScript features out of the box
