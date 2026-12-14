import { box, bar, iron, dark, edge, paint } from "./kit.js";
const gasket = 0x121a1f,
  cast = 0x526268;
// Local u follows the sliding leaves. The platform pit at Berta has only one fixed lip.
export function sill(x, y, z, turn, scale = 1, pit = false) {
  const p = (u, h, v) => (turn ? [x + v, y + h, z + u] : [x + u, y + h, z + v]);
  const slab = (u, v, w, d, top, m, bottom = 0) =>
    box(
      ...p(u, (top + bottom) / 2, v),
      turn ? d : w,
      top - bottom,
      turn ? w : d,
      m,
    );
  const width = 2.32 * scale;
  const count = 2 * Math.round(2 * scale),
    span = width / count;
  for (const side of pit ? [1] : [-1, 1]) {
    slab(0, 0.228 * side, width, 0.456, 0.012, gasket, -0.025);
    slab(0, 0.062 * side, width, 0.031, 0.026, edge);
    slab(0, 0.102 * side, width, 0.034, 0.022, iron);
    slab(0, 0.428 * side, width, 0.047, 0.018, cast);
    for (let i = 0; i < count; i++) {
      const u = (i + 0.5 - count / 2) * span;
      slab(u, 0.266 * side, span - 0.011, 0.265, 0.021, cast);
      slab(u, 0.235 * side, span - 0.084, 0.129, 0.023, dark);
      for (let j = -3; j <= 3; j++)
        slab(
          u + (j * (span - 0.117)) / 7,
          0.235 * side,
          0.025,
          0.111,
          0.026,
          iron,
        );
      for (const a of [-1, 1]) {
        const k = u + a * (span / 2 - 0.054),
          v = 0.352 * side;
        bar(p(k, 0.02, v), p(k, 0.024, v), 0.022, gasket);
        bar(p(k, 0.024, v), p(k, 0.027, v), 0.013, edge);
      }
      if (i === 0 || i === count - 1)
        slab(u, 0.352 * side, span * 0.44, 0.023, 0.024, paint);
    }
  }
  if (!pit) {
    slab(0, 0, width, 0.056, 0.015, gasket);
    slab(0, 0, 0.208, 0.113, 0.017, iron);
    slab(0, 0, 0.137, 0.067, 0.019, gasket);
    for (const u of [-0.085, 0.085]) slab(u, 0, 0.016, 0.074, 0.021, edge);
  }
}
