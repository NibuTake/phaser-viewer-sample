import { expect, delay, defineMeta, Demo } from 'phaser-viewer';
import { Button } from './Button';

const meta = defineMeta({
  component: Button,
  title: 'UI/Button',
  description: 'Simple button component with click color change'
});


interface ButtonArgs {
  x: number;
  y: number;
  text: string;
}

export const BasicButton: Demo<typeof meta, ButtonArgs> = {
  name: 'Basic Button',
  args: { x: 400, y: 300, text: 'Click Me!' },
  create: (scene, args) => {
    return new Button(scene, args.x, args.y, args.text);
  },
  play: async (_scene, component) => {
    await expect(component.getText(), 'Initial text').toBe('Click Me!');
    
    component.emit('pointerdown');
    
    await delay(200);
    await expect(component.getText(), 'After click').toBe('Clicked!');
  }
};

export const CustomTextButton: Demo<typeof meta, ButtonArgs> = {
  name: 'Custom Text Button',
  args: { x: 400, y: 300, text: 'Custom Button' },
  create: (scene, args) => {
    return new Button(scene, args.x, args.y, args.text);
  },
  play: async (_scene, component) => {
    component.setText('Updated Text');
    await expect(component.getText(), 'setText test').toBe('Updated Text');
  }
};