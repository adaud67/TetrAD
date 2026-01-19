// Simple Electron launcher for production mode
const { app, BrowserWindow } = require('electron');
const path = require('path');

let mainWindow;

function createWindow() {
  console.log('Creating window...');
  console.log('Build path:', path.join(__dirname, 'build/index.html'));

  mainWindow = new BrowserWindow({
    width: 1200,
    height: 900,
    minWidth: 800,
    minHeight: 600,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      devTools: true,
    },
    backgroundColor: '#1a1a2e',
    title: 'CrunchCube - AD Games',
    show: true, // Show immediately for debugging
  });

  // Load the built app
  const indexPath = path.join(__dirname, 'build/index.html');
  console.log('Loading file:', indexPath);
  mainWindow.loadFile(indexPath);

  // Open DevTools to see errors
  mainWindow.webContents.openDevTools();

  // Log when page finishes loading
  mainWindow.webContents.on('did-finish-load', () => {
    console.log('Page loaded successfully');
  });

  // Log errors
  mainWindow.webContents.on('did-fail-load', (event, errorCode, errorDescription) => {
    console.error('Failed to load:', errorCode, errorDescription);
  });

  // Log console messages from renderer
  mainWindow.webContents.on('console-message', (event, level, message, line, sourceId) => {
    console.log('Renderer console:', message);
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });

  // Keep menu bar for now to access DevTools
  // mainWindow.setMenuBarVisibility(false);
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});
