import * as Phaser from 'phaser';

export class GoldSprite extends Phaser.GameObjects.Sprite {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, 'gold');
    
    scene.add.existing(this);
    
    this.setInteractive();
    
    this.on('pointerdown', () => {
      this.handleClick();
    });
    
    this.on('pointerover', () => {
      this.setTint(0xffff99);
    });
    
    this.on('pointerout', () => {
      this.clearTint();
    });
  }
  
  private handleClick(): void {
    this.scene.tweens.add({
      targets: this,
      rotation: this.rotation + Math.PI * 2,
      duration: 500,
      ease: 'Power2'
    });
    
    this.emit('goldClick');
  }
  
  public spin(): void {
    this.scene.tweens.add({
      targets: this,
      rotation: this.rotation + Math.PI * 4,
      duration: 1000,
      ease: 'Bounce.easeOut'
    });
  }
}