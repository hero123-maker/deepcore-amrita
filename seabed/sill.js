import { box, bar, iron, dark, edge, paint, add, pi } from "./kit.js";
import * as T from "three";
const gasket = 0x111a1e,
  cast = 0x526268;
const wedge = new T.ExtrudeGeometry(
  new T.Shape([new T.Vector2(0, 0), new T.Vector2(1, 0), new T.Vector2(0, 1)]),
  { depth: 1, bevelEnabled: false },
);
// Machined sockets run along the centreline, mirrored ramps face each compartment.
export function sill(x, y, z, turn, scale = 1, pit = false, sy = 1) {
  const p = (u, h, v) =>
    turn
      ? [x + v, y + h * sy, z - u * scale]
      : [x + u * scale, y + h * sy, z + v];
  const B = (u, h, v, w, H, d, c) =>
    box(...p(u, h, v), w * scale, H * sy, d, c, turn ? pi / 2 : 0);
  const width = 2.31;
  for (const a of [-1, 1]) {
    B(a * 0.578, 0.013, 0, 1.156, 0.052, 0.16, gasket);
    for (const [left, right] of [
      [0, 0.155],
      [0.315, 0.82],
      [0.98, 1.155],
    ]) {
      B((a * (left + right)) / 2, 0.066, 0, right - left, 0.083, 0.156, cast);
    }
    for (const u of [0.235, 0.9]) {
      for (const side of [-1, 1])
        B(a * u, 0.069, side * 0.071, 0.16, 0.081, 0.017, edge);
      B(a * u, 0.041, 0, 0.146, 0.005, 0.117, dark);
    }
    // Recessed jamb and return flange enclosing the sliding track.
    for (const v of [-1, 1]) {
      B(a * 1.285, 1.2, v * 0.389, 0.265, 2.4, 0.052, dark);
      B(a * 1.212, 1.2, v * 0.42, 0.103, 2.4, 0.039, edge);
      B(a * 1.172, 1.2, v * 0.449, 0.047, 2.4, 0.032, gasket);
      for (const h of [0.21, 0.68, 1.72, 2.21]) {
        B(a * 1.263, h, v * 0.449, 0.19, 0.112, 0.067, iron);
        for (const u of [1.215, 1.315])
          bar(p(a * u, h, v * 0.478), p(a * u, h, v * 0.494), 0.022, edge);
      }
    }
  }
  // Flush side cassettes let the full width of each leaf disappear behind the wall.
  for (const side of [-1, 1]) {
    B(0, 2.381, side * 0.386, 2.34, 0.077, 0.063, gasket);
    B(0, 2.451, side * 0.432, 2.82, 0.096, 0.088, iron);
    for (const a of [-1, 1]) {
      const v = side * 0.409;
      B(a * 1.916, 1.2, v, 0.975, 2.41, 0.035, dark);
      B(a * 1.916, 1.235, side * 0.435, 0.924, 2.236, 0.022, cast);
      B(a * 1.916, 0.102, side * 0.449, 0.945, 0.162, 0.049, gasket);
      for (const h of [0.248, 2.204]) {
        B(a * 1.92, h, side * 0.454, 0.825, 0.136, 0.027, iron);
        for (const u of [1.57, 2.26])
          bar(
            p(a * u, h, side * 0.462),
            p(a * u, h, side * 0.481),
            0.025,
            edge,
          );
      }
      for (const u of [1.526, 2.332])
        B(a * u, 1.227, side * 0.455, 0.039, 1.81, 0.025, dark);
      // Splayed corners, with an inset sealing lip.
      for (const top of [false, true]) {
        const h = top ? 2.35 : 0.095,
          dh = top ? -0.256 : 0.235;
        bar(
          p(a * 0.932, h, side * 0.406),
          p(a * 1.193, h + dh, side * 0.406),
          0.089,
          iron,
          true,
        );
        bar(
          p(a * 0.929, h, side * 0.456),
          p(a * 1.19, h + dh, side * 0.456),
          0.022,
          edge,
        );
      }
    }
  }
  for (const side of pit ? [1] : [-1, 1]) {
    B(0, 0.059, side * 0.132, width, 0.105, 0.103, dark);
    B(0, 0.111, side * 0.145, width, 0.008, 0.037, gasket);
    B(0, 0.05, side * 0.221, width, 0.104, 0.073, edge);
    B(0, 0.04, side * 0.354, width, 0.079, 0.19, dark);
    B(0, 0.043, side * 0.443, width, 0.082, 0.023, edge);
    for (let i = 0; i < 6; i++) {
      const u = ((i - 2.5) * width) / 6;
      B(u, 0.083, side * 0.346, width / 6 - 0.008, 0.018, 0.162, cast);
      for (let j = -2; j <= 2; j++)
        B(u + j * 0.044, 0.094, side * 0.346, 0.021, 0.006, 0.121, gasket);
      for (const sign of [-1, 1])
        bar(
          p(u + sign * 0.15, 0.092, side * 0.34),
          p(u + sign * 0.15, 0.099, side * 0.34),
          0.018,
          edge,
        );
      if (i === 0 || i === 5)
        B(u, 0.104, side * 0.221, 0.219, 0.005, 0.037, paint);
    }
    // Short traction bars follow the incline of the toe ramp.
    for (let j = 1; j <= 4; j++) {
      const f = j / 5;
      for (const sign of [-1, 1])
        B(
          sign * 0.57,
          0.084 * (1 - f) + 0.002,
          side * (0.454 + 0.263 * f),
          1.072,
          0.009,
          0.016,
          j === 4 ? edge : gasket,
        );
    }
    add(
      wedge,
      p((side * width) / 2, 0, side * 0.454),
      [0.263, 0.084 * sy, width * scale],
      iron,
      (turn ? pi / 2 : 0) - (side * pi) / 2,
    );
  }
}
