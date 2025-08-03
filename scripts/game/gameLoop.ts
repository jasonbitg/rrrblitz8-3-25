import { GameRenderer } from '../core/renderer';

export function initGame() {
  console.log('Game initialized: Arcade Blitz');
  const canvas = document.getElementById('game-canvas') as HTMLCanvasElement;
  if (!canvas) {
    console.error('Canvas element not found!');
    return;
  }
  const renderer = new GameRenderer(canvas);
  renderer.startRenderLoop();
}
