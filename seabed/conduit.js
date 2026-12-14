import { box, bar, dark, iron, edge, oxide, paint, pi } from "./kit.js";
const seal = 0x10181a;
// Local run, elevation, offset. Flanges sit proud of the bulkhead on both faces.
export function conduit(x, z, length, turn, half, stops, constricted = false) {
  const p = (u, y, v) => (turn ? [x + v, y, z + u] : [x + u, y, z + v]);
  const b = (u, y, v, w, h, d, c) =>
    box(...p(u, y, v), turn ? d : w, h, turn ? w : d, c);
  const pipe = (u, a, y, v, r, c) => bar(p(u, y, v), p(a, y, v), r, c);
  const tight = half <= 2;
  for (const side of [-1, 1]) {
    const y = tight ? 3.61 : 3.91,
      v = side * (tight ? 1.26 : 1.07);
    for (let i = 0; i < 3; i++) {
      const off = v + side * (i - 1) * 0.24,
        h = y + (i === 1 ? 0.062 : 0),
        radius = i === 1 ? 0.124 : 0.082;
      pipe(0, length, h, off, radius, i === 1 ? iron : i === 2 ? oxide : seal);
      for (let q = 1.2; q < length - 0.3; q += 3) {
        pipe(q - 0.055, q + 0.055, h, off, radius + 0.021, edge);
        pipe(q - 0.022, q + 0.022, h, off, radius + 0.026, dark);
      }
    }
    const lane = side * (tight ? 0.86 : 2.1);
    for (let i = 0; i < 4; i++)
      pipe(
        0,
        length,
        3.9,
        lane + side * (i - 1.5) * 0.073,
        0.031,
        i === 0 ? paint : seal,
      );
    for (let q = 0.85; q < length; q += 2.8) {
      b(q, y - 0.156, v, 0.082, 0.063, 0.818, dark);
      for (const i of [-1, 1])
        bar(
          p(q, y - 0.18, v + i * 0.386),
          p(q, 4.57, v + i * 0.386),
          0.027,
          edge,
        );
      b(q, 3.9, lane, 0.109, 0.119, 0.369, iron);
      b(q, 4.206, lane, 0.071, 0.598, 0.047, iron);
    }
    for (const stop of stops) {
      for (const sign of [-1, 1]) {
        const u = stop + sign * (tight ? 0.17 : 0.335);
        if (u < 0 || u > length) continue;
        b(u, y, v, 0.082, 0.55, 0.932, dark);
        b(u, 3.9, lane, 0.139, 0.272, 0.49, iron);
        for (let i = 0; i < 3; i++) {
          const off = v + side * (i - 1) * 0.24,
            h = y + (i === 1 ? 0.062 : 0),
            r = i === 1 ? 0.124 : 0.082;
          pipe(u, u + sign * 0.115, h, off, r + 0.037, edge);
          pipe(u + sign * 0.115, u + sign * 0.161, h, off, r + 0.016, seal);
        }
        for (const a of [-1, 1])
          for (const j of [-1, 1])
            pipe(u, u + sign * 0.073, y + 0.22 * a, v + j * 0.398, 0.026, edge);
        if (!tight && !constricted) {
          const offset = side * (half - 0.3);
          for (const h of [0.38, 0.86, 3.5, 3.96]) {
            const r = h === 0.86 ? 0.18 : 0.11;
            pipe(u, u + sign * 0.075, h, offset, r + 0.085, dark);
            pipe(u + sign * 0.075, u + sign * 0.143, h, offset, r + 0.04, edge);
          }
          const k = side * 1.676;
          b(u, 3.61, k, 0.146, 1.035, 0.535, dark);
          for (let i = 0; i < 5; i++) {
            const pos = side * (1.5 + i * 0.088);
            const f = (((stop % 8) + 8) % 8) / 8;
            pipe(
              u,
              u + 0.135 * sign,
              3.87 - (0.47 + 0.063 * i) * Math.sin(pi * f),
              pos,
              0.042,
              edge,
            );
          }
        }
      }
    }
  }
  for (let q = 2.65; q < length - 0.6; q += 5.6) {
    if (stops.some((d) => Math.abs(d - q) < 0.87)) continue;
    b(q, 4.245, 0, 1.24, 0.41, 0.702, iron);
    b(q, 4.026, 0, 1.145, 0.052, 0.63, seal);
    for (let j = -5; j <= 5; j++)
      b(q + 0.094 * j, 3.991, 0, 0.034, 0.044, 0.57, edge);
  }
}
