# Block Blast - Desktop Puzzle Game

A fun Block Blast-style puzzle game packaged as a desktop application! Drag and place pieces on an 8x8 grid to clear complete rows and columns.

## Features

- **Drag & Place Gameplay**: Intuitive drag-and-drop mechanics
- **Scoring System**: Earn points with combo multipliers
- **Level Progression**: Increasing difficulty as you play
- **High Score Tracking**: Your best score is saved locally
- **Desktop Application**: Native app for Mac, Windows, and Linux

## Getting Started

### Running in Development Mode

To run the desktop application in development mode with hot reloading:

```bash
npm install
npm run electron:dev
```

This will:
1. Start the React development server
2. Launch the Electron desktop window
3. Enable hot reloading for live updates

### Building for Production

To create a distributable desktop application:

```bash
# Build for your current platform
npm run electron:build

# Platform-specific builds
npm run electron:build-mac      # macOS (.dmg, .zip)
npm run electron:build-win      # Windows (.exe installer, portable)
npm run electron:build-linux    # Linux (AppImage, .deb)
```

Built applications will be in the `dist/` directory.

## How to Play

1. **Drag** a piece from the queue at the bottom
2. **Drop** it on the grid (green = valid placement, red = invalid)
3. **Clear lines** by filling complete rows or columns
4. **Score points** - More lines cleared at once = higher multiplier!
5. **Level up** as you place more pieces
6. Game ends when no pieces can fit anywhere on the grid

## Project Structure

```
├── public/
│   └── electron.js          # Electron main process
├── src/
│   ├── components/          # React components
│   ├── context/             # State management
│   ├── utils/               # Game logic
│   └── styles/              # CSS styles
├── package.json             # Dependencies and scripts
└── CLAUDE.md               # Developer documentation
```

## Technologies Used

- **React 19.2.3** - UI framework
- **Electron 39** - Desktop application framework
- **Electron Builder** - Packaging tool
- **Create React App** - Build tooling

## Development

### Available Scripts

- `npm start` - Run web version at http://localhost:3000
- `npm run electron:dev` - Run desktop app in development mode
- `npm run electron:build` - Build desktop app for distribution
- `npm test` - Run tests
- `npm run build` - Build web version for production

## Distribution

After building, you'll find:

- **macOS**: `.dmg` installer and `.zip` archive in `dist/`
- **Windows**: `.exe` installer and portable `.exe` in `dist/`
- **Linux**: `.AppImage` and `.deb` package in `dist/`

You can distribute these files to users who can install and run the game without any dependencies.

## Game Controls

- **Mouse**: Drag pieces with mouse
- **Keyboard**:
  - `R` or click "Reset" - Start new game
  - `Esc` - Close application

## Tips for High Scores

- Plan ahead - Look at all available pieces before placing
- Clear multiple lines at once for combo bonuses
- Try to clear both a row AND column simultaneously for maximum points
- Keep the center of the grid clear for flexibility

## License

This project is open source and available for personal use.

## Credits

Built with Claude Code - An AI-powered development assistant.
