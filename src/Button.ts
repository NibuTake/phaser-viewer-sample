import * as Phaser from 'phaser';

export class Button extends Phaser.GameObjects.Container {
  private background: Phaser.GameObjects.Rectangle;
  private label: Phaser.GameObjects.Text;
  private _text: string;

  constructor(scene: Phaser.Scene, x: number, y: number, text: string) {
    super(scene, x, y);

    this._text = text;

    this.background = scene.add.rectangle(0, 0, 200, 60, 0x4CAF50);
    this.background.setStrokeStyle(2, 0x45A049);

    this.label = scene.add.text(0, 0, text, {
      fontSize: '18px',
      color: '#FFFFFF',
      fontFamily: 'Arial',
    });
    this.label.setOrigin(0.5, 0.5);

    this.add([this.background, this.label]);

    this.setInteractive();
    this.on('pointerdown', () => this.onPress());

    scene.add.existing(this);
  }

  private onPress(): void {
    this.background.setFillStyle(0xFF5722);
    this.setText('Clicked!');
  }

  public getText(): string {
    return this._text
  }

  public setText(text: string): void {
    this._text = text;
    this.label.setText(text);
  }
}