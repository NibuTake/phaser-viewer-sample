import { PhaserViewerConfig } from 'phaser-viewer';

const config: PhaserViewerConfig = {
  // Path pattern for demo files (relative to project root)
  filePath: './src/**/*.demo.ts',

  // Port for development server (optional)
  port: 5173,

  scene: {
    width: 1080,    // Canvas width in pixels
    height: 740,   // Canvas height in pixels
    backgroundColor: '#222222', // Background color
    displayScale: 1.0 // Display scale factor (0.1-2.0, or omit for auto)
  }
};

export default config;
