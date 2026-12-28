/**
 * Shirley Cosmetic — shared lotus + water-ripple geometry.
 *
 * One source of truth for both the inline-SVG <BrandLogo /> and the
 * CanvasTexture label drawn onto the 3D serum bottle, so the emblem is
 * pixel-identical in the header, the footer, the drawer and on the bottle.
 *
 * Coordinate space: 200 × 150 viewBox. Lotus base at (100, 98).
 */

/** Tight viewBox around the artwork: x 24..176, y 0..136 (aspect ≈ 1.118). */
export const MARK_VIEWBOX = { x: 24, y: 0, width: 152, height: 136 };
/** Visual centre of the viewBox — used to position the emblem on the bottle label. */
export const MARK_CENTER = { x: 100, y: 68 };
export const LOTUS_BASE = { x: 100, y: 98 };

/** Unit petal — base at (0, 0), sharp tip at (0, -100). */
export const PETAL_PATH =
  'M0 0C-16-16-27-42-22-62C-18-79-8-91 0-100C8-91 18-79 22-62C27-42 16-16 0 0Z';

export type PetalDef = { angle: number; scale: number };

/** Outer lotus crown — 7 pointed petals, listed in paint order (back to front). */
export const OUTER_PETALS: ReadonlyArray<PetalDef> = [
  { angle: -66, scale: 0.55 },
  { angle: 66, scale: 0.55 },
  { angle: -45, scale: 0.67 },
  { angle: 45, scale: 0.67 },
  { angle: -23, scale: 0.78 },
  { angle: 23, scale: 0.78 },
  { angle: 0, scale: 0.86 },
];

/** Inner lotus heart — 5 frosted petals nested at the base of the crown. */
export const INNER_PETALS: ReadonlyArray<PetalDef> = [
  { angle: -52, scale: 0.4 },
  { angle: 52, scale: 0.4 },
  { angle: -27, scale: 0.5 },
  { angle: 27, scale: 0.5 },
  { angle: 0, scale: 0.6 },
];

/** Two smooth, tapered open water-ripple crescents (never closed behind the flower). */
export const RIPPLE_INNER =
  'M46 103.5C62 117.5 138 117.5 154 103.5C138 110 62 110 46 103.5Z';
export const RIPPLE_OUTER =
  'M28 107.5C54 130 146 130 172 107.5C146 121 54 121 28 107.5Z';

export const COLORS = {
  teal: '#17A2A8',
  aqua: '#4EC3C8',
  ice: '#F0F9FA',
  mist: '#D9F0F2',
  charcoal: '#1C1917',
  slate: '#525860',
  white: '#FFFFFF',
} as const;

type Ctx2D = CanvasRenderingContext2D;

/**
 * Draw the emblem in 200 × 150 space assuming the caller already applied
 * translate / scale. Used by the bottle label canvas texture.
 */
export function paintLotusEmblem(ctx: Ctx2D) {
  const bx = LOTUS_BASE.x;
  const by = LOTUS_BASE.y;

  // Outer crown — teal gradient depth from aqua tip to logo teal at the base.
  OUTER_PETALS.forEach((petal) => {
    ctx.save();
    ctx.translate(bx, by);
    ctx.rotate((petal.angle * Math.PI) / 180);
    ctx.scale(petal.scale, petal.scale);
    const grad = ctx.createLinearGradient(0, -100, 0, 0);
    grad.addColorStop(0, COLORS.aqua);
    grad.addColorStop(0.55, COLORS.teal);
    grad.addColorStop(1, COLORS.teal);
    ctx.fillStyle = grad;
    ctx.fill(new Path2D(PETAL_PATH));
    ctx.restore();
  });

  // Inner heart — frosted ice-aqua petals with a crisp teal hairline.
  INNER_PETALS.forEach((petal) => {
    ctx.save();
    ctx.translate(bx, by);
    ctx.rotate((petal.angle * Math.PI) / 180);
    ctx.scale(petal.scale, petal.scale);
    ctx.fillStyle = COLORS.mist;
    ctx.strokeStyle = COLORS.teal;
    ctx.lineWidth = 1.35 / petal.scale;
    ctx.lineJoin = 'round';
    const path = new Path2D(PETAL_PATH);
    ctx.fill(path);
    ctx.stroke(path);
    ctx.restore();
  });

  // Open water ripples — tapered horizontal aqua gradients.
  const drawRipple = (d: string, alpha: number) => {
    const grad = ctx.createLinearGradient(20, 0, 180, 0);
    grad.addColorStop(0, `rgba(78, 195, 200, ${alpha * 0.3})`);
    grad.addColorStop(0.5, `rgba(78, 195, 200, ${alpha})`);
    grad.addColorStop(1, `rgba(78, 195, 200, ${alpha * 0.3})`);
    ctx.fillStyle = grad;
    ctx.fill(new Path2D(d));
  };
  drawRipple(RIPPLE_INNER, 1);
  drawRipple(RIPPLE_OUTER, 0.55);
}

/**
 * Draw the full emblem centred on (cx, cy). `scale` maps viewBox units
 * (152 × 136) to canvas pixels.
 */
export function drawLotusEmblem(ctx: Ctx2D, cx: number, cy: number, scale: number) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.translate(-MARK_CENTER.x, -MARK_CENTER.y);
  paintLotusEmblem(ctx);
  ctx.restore();
}
