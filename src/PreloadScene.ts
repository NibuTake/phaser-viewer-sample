import * as Phaser from 'phaser';
import goldImage from './img/gold.png';

export class PreloadScene extends Phaser.Scene {
  constructor() {
    super({ key: 'PreloadScene' });
  }

  preload() {
    this.load.image('gold', goldImage);
  }

  create() {
    console.log('✅ Assets loaded successfully');
  }
}