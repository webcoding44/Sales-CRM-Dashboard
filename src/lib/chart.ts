export interface Point {
  x: number;
  y: number;
}

/** Map a numeric series into x/y coordinates inside a padded box. */
export function toPoints(
  values: number[],
  width: number,
  height: number,
  padding: { top?: number; right?: number; bottom?: number; left?: number } = {},
  domain?: { min: number; max: number },
): Point[] {
  const { top = 0, right = 0, bottom = 0, left = 0 } = padding;
  const min = domain?.min ?? Math.min(...values);
  const max = domain?.max ?? Math.max(...values);
  const range = max - min || 1;
  const innerW = width - left - right;
  const innerH = height - top - bottom;

  return values.map((value, index) => ({
    x: left + (values.length === 1 ? 0 : (index / (values.length - 1)) * innerW),
    y: top + innerH - ((value - min) / range) * innerH,
  }));
}

/** Smooth line path (Catmull-Rom converted to cubic Béziers). */
export function linePath(points: Point[]): string {
  if (points.length < 2) return "";
  let d = `M${points[0].x.toFixed(2)},${points[0].y.toFixed(2)}`;

  for (let i = 0; i < points.length - 1; i += 1) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;

    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;

    d += ` C${c1x.toFixed(2)},${c1y.toFixed(2)} ${c2x.toFixed(2)},${c2y.toFixed(2)} ${p2.x.toFixed(2)},${p2.y.toFixed(2)}`;
  }
  return d;
}

/** Closed area path below a smooth line. */
export function areaPath(points: Point[], baseY: number): string {
  if (points.length < 2) return "";
  const first = points[0];
  const last = points[points.length - 1];
  return `${linePath(points)} L${last.x.toFixed(2)},${baseY} L${first.x.toFixed(2)},${baseY} Z`;
}
