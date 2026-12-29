import { CanvasTexture, SRGBColorSpace, type Color } from 'three';

const WIDTH = 1024;
const HEIGHT = 640;
const TRACES = 110;

/** Repeatable pseudo-random numbers, so the board is the same on every visit. */
function seeded(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
}

/** Draws the board's top face: solder mask, routed copper with 45° bends, and pads. */
export function createTraceTexture(board: Color, copper: Color): CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const context = canvas.getContext('2d');
  if (context) {
    const random = seeded(17025);
    context.fillStyle = board.getStyle();
    context.fillRect(0, 0, WIDTH, HEIGHT);
    context.strokeStyle = copper.getStyle();
    context.fillStyle = copper.getStyle();
    context.lineWidth = 2;
    for (let i = 0; i < TRACES; i += 1) {
      const x = 30 + random() * (WIDTH - 60);
      const y = 30 + random() * (HEIGHT - 60);
      const run = 40 + random() * 180;
      const bend = (random() > 0.5 ? 1 : -1) * (20 + random() * 60);
      const end = [x + run + Math.abs(bend), y + bend] as const;
      context.globalAlpha = 0.45 + random() * 0.45;
      context.beginPath();
      context.moveTo(x, y);
      context.lineTo(x + run, y);
      context.lineTo(end[0], end[1]);
      context.stroke();
      [[x, y], end].forEach(([px, py]) => {
        context.beginPath();
        context.arc(px, py, 4, 0, Math.PI * 2);
        context.fill();
      });
    }
  }
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}
