import { defineMeta, Demo, delay, expect } from 'phaser-viewer';
import { GoldSprite } from './GoldSprite';
import { PreloadScene } from './PreloadScene';

const meta = defineMeta({
  component: GoldSprite,
  title: 'Sprites/GoldSprite',
  description: 'Gold sprite with interactive features',
  preloadScene: PreloadScene
});

interface GoldSpriteArgs {
  x: number;
  y: number;
}

export const BasicGoldSprite: Demo<typeof meta, GoldSpriteArgs> = {
  name: 'Basic Gold Sprite',
  args: { 
    x: 400, 
    y: 200
  },
  create: (scene, args) => new GoldSprite(scene, args.x, args.y),
  play: async (_scene, component) => {
    await expect(component.input, 'Gold sprite should be interactive').toBeTruthy();
    
    component.emit('pointerdown');
    await delay(200);
  }
};

export default meta;