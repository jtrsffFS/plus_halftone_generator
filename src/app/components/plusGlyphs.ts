export type PlusPolygonOptions = {
  x: number;
  y: number;

  unitSize: number;
  factor: number;
  density: number;
  plusWidth: number;

  scale?: number;

  // NEW: force the polygon bbox to fill this footprint size (in px)
  footprintSize?: number;
};

/**
 * Processing-like map()
 */
function mapRange(
  value: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number,
) {
  const t = (value - inMin) / (inMax - inMin);
  return outMin + t * (outMax - outMin);
}

/**
 * Returns an SVG polygon path string for the Processing "plus()" shape.
 * This is a 1:1 port of plus_shape.pde.
 */
export function plusPolygonPath(opts: PlusPolygonOptions) {
  const { x, y, unitSize, density, plusWidth } = opts;

  // factor is capped at 25 in Processing
  let factor = opts.factor;
  if (factor > 25) factor = 25;

  // unit = unitSize / (36 * density)
  const unit = unitSize / (36 * Math.max(0.0001, density));

  // Processing shape is drawn relative to (xPos, yPos) = top-left.
  // Your generator uses centers, so we offset to top-left first.
  const xPos = x - unitSize / 2;
  const yPos = y - unitSize / 2;

  // vertex 1
  const v1x = mapRange(factor, 25, 0.5, 0, 17.5);
  const v1y = mapRange(factor, 25, 0.5, 0, plusWidth);

  // vertex 2
  const v2x = mapRange(factor, 25, 0.5, 36, 18.5);
  const v2y = mapRange(factor, 25, 0.5, 0, plusWidth);

  // vertex 3
  const v3x = mapRange(factor, 25, 0.5, 36, 18.5);
  const v3y = mapRange(factor, 25, 0.5, 0, 17.5);

  // vertex 4
  const v4x = mapRange(factor, 25, 0.5, 36, 36 - plusWidth);
  const v4y = mapRange(factor, 25, 0.5, 0, 17.5);

  // vertex 5
  const v5x = mapRange(factor, 25, 0.5, 36, 36 - plusWidth);
  const v5y = mapRange(factor, 25, 0.5, 36, 18.5);

  // vertex 6
  const v6x = mapRange(factor, 25, 0.5, 36, 18.5);
  const v6y = mapRange(factor, 25, 0.5, 36, 18.5);

  // vertex 7
  const v7x = mapRange(factor, 25, 0.5, 36, 18.5);
  const v7y = mapRange(factor, 25, 0.5, 36, 36 - plusWidth);

  // vertex 8
  const v8x = mapRange(factor, 25, 0.5, 0, 17.5);
  const v8y = mapRange(factor, 25, 0.5, 36, 36 - plusWidth);

  // vertex 9
  const v9x = mapRange(factor, 25, 0.5, 0, 17.5);
  const v9y = mapRange(factor, 25, 0.5, 36, 18.5);

  // vertex 10
  const v10x = mapRange(factor, 25, 0.5, 0, plusWidth);
  const v10y = mapRange(factor, 25, 0.5, 36, 18.5);

  // vertex 11
  const v11x = mapRange(factor, 25, 0.5, 0, plusWidth);
  const v11y = mapRange(factor, 25, 0.5, 0, 17.5);

  // vertex 12
  const v12x = mapRange(factor, 25, 0.5, 0, 17.5);
  const v12y = mapRange(factor, 25, 0.5, 0, 17.5);

  // vertex 13
  const v13x = mapRange(factor, 25, 0.5, 0, 17.5);
  const v13y = mapRange(factor, 25, 0.5, 0, plusWidth);

  // Convert Processing (0..36 grid) into pixels using unit.
  const pts = [
    [v1x * unit, v1y * unit],
    [v2x * unit, v2y * unit],
    [v3x * unit, v3y * unit],
    [v4x * unit, v4y * unit],
    [v5x * unit, v5y * unit],
    [v6x * unit, v6y * unit],
    [v7x * unit, v7y * unit],
    [v8x * unit, v8y * unit],
    [v9x * unit, v9y * unit],
    [v10x * unit, v10y * unit],
    [v11x * unit, v11y * unit],
    [v12x * unit, v12y * unit],
    [v13x * unit, v13y * unit],
  ];

  // Convert to absolute coords (translate)
  const abs = pts.map(([px, py]) => [xPos + px, yPos + py]);

  // Start with absolute points
  let ptsOut = abs;

  // --- FOOTPRINT NORMALIZATION (baseline) ---
  if (opts.footprintSize && opts.footprintSize > 0) {
    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;

    for (const [px, py] of ptsOut) {
      if (px < minX) minX = px;
      if (px > maxX) maxX = px;
      if (py < minY) minY = py;
      if (py > maxY) maxY = py;
    }

    const bboxW = Math.max(0.0001, maxX - minX);
    const bboxH = Math.max(0.0001, maxY - minY);

    const target = opts.footprintSize;
    const normScale = target / Math.max(bboxW, bboxH);

    ptsOut = ptsOut.map(([px, py]) => {
      const dx = px - x;
      const dy = py - y;
      return [x + dx * normScale, y + dy * normScale];
    });
  }

  // --- FINAL SCALE (minWidth shrink) ---
  const s = opts.scale ?? 1;
  if (s !== 1) {
    ptsOut = ptsOut.map(([px, py]) => {
      const dx = px - x;
      const dy = py - y;
      return [x + dx * s, y + dy * s];
    });
  }

  // Build SVG path
  const [sx, sy] = ptsOut[0];
  let d = `M ${sx.toFixed(2)} ${sy.toFixed(2)}`;
  for (let i = 1; i < ptsOut.length; i++) {
    const [ax, ay] = ptsOut[i];
    d += ` L ${ax.toFixed(2)} ${ay.toFixed(2)}`;
  }
  d += " Z";

  return d;
}