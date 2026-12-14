import { device } from "./plant.js";
import {
  box,
  bar,
  pi,
  iron,
  dark,
  paint,
  oxide,
  edge,
  stencil,
} from "./kit.js";
import { white, amber, led } from "./furnish.js";
import { recipeBook, sides, hash } from "./schedule.mjs";
const glass = 0x254951,
  ink = 0x10191c,
  ivory = 0xaca991,
  red = 0x923928;
export function divide({ x, z, w, a, seed, kind }) {
  const post = x - w * a * 0.478;
  const blind = kind === "bunk" || kind === "med";
  const h = blind ? 2.62 : 1.52 + (seed % 3) * 0.43;
  const base = kind === "med" ? ivory : kind === "bunk" ? 0x37535a : iron;
  box(x, h + 0.093, z, w, 0.104, 0.139, ink);
  for (const b of sides)
    box(x + w * 0.477 * b, h * 0.51, z, 0.085, h, 0.122, edge);
  if (blind) {
    const n = kind === "med" ? 12 : 18;
    const open = 0.29 + 0.19 * (seed % 4);
    for (let j = 0; j < n; j++) {
      const u = x + a * w * (0.46 - (open * j) / n);
      box(
        u,
        h / 2 + 0.12,
        z + (j % 2) * 0.032,
        (w * open) / n + 0.009,
        h - 0.26,
        0.032,
        j % 2 ? base : kind === "med" ? 0x739798 : 0x273b46,
      );
      box(
        u,
        1.47,
        z + (j % 2) * 0.032,
        (w * open) / n + 0.009,
        0.061,
        0.043,
        kind === "med" ? glass : edge,
      );
    }
  } else {
    box(x, h * 0.314, z, w, h * 0.552, 0.081, base);
    if (seed % 2) {
      for (let j = 0; j < 7; j++)
        box(x, h * (0.631 + 0.052 * j), z, w, 0.042, 0.079, dark);
    } else {
      box(x, h * 0.64, z, w, 0.053, 0.124, edge);
      box(x, h * 0.79, z, 0.083, h * 0.4, 0.089, iron);
    }
    box(x, 0.201, z, w, 0.097, 0.117, paint);
  }
  for (const a of sides) {
    const u = x + w * 0.477 * a;
    box(u, 0.038, z, 0.182, 0.066, 0.265, dark);
    box(u, 0.078, z, 0.151, 0.025, 0.223, edge);
    for (const q of sides)
      bar([u, 0.09, z + q * 0.085], [u, 0.106, z + q * 0.085], 0.017, iron);
  }
  box(post, 1.36, z, 0.147, 0.361, 0.189, dark);
  box(post, 1.426, z, 0.16, 0.057, 0.203, kind === "med" ? led : paint);
}
function sling(x, z, len, y, r, c, drop, axis = false) {
  const p = (i) =>
    axis
      ? [x + (len * i) / 12, y - drop * Math.sin((i * pi) / 12), z]
      : [x, y - drop * Math.sin((i * pi) / 12), z + (len * i) / 12];
  for (const end of [0, 12]) {
    const [X, Y, Z] = p(end);
    box(X, Y, Z, 0.116, 0.121, 0.122, iron);
    bar([X, Y, Z], [X, axis ? 4.53 : 4.48, Z], 0.033, dark);
    box(X, axis ? 4.53 : 4.475, Z, 0.157, 0.062, 0.154, edge);
  }
  for (let i = 0; i < 12; i++) bar(p(i), p(i + 1), r, c);
}
export function services(r) {
  const { x, s, kits, kind, lane } = r;
  const warm = ["bunk", "rest", "meal", "cook", "brief"].includes(kind);
  const tall = [
    "bunk",
    "pump",
    "wash",
    "store",
    "aid",
    "gear",
    "power",
    "data",
    "shower",
  ].includes(kind);
  const ceiling = [0, -1, 0];
  for (const [b, a] of sides.entries()) {
    // Cove skirting meets the return wall and backs each run of machines.
    box(x + 5.326 * a, 0.159, s * 9, 0.154, 0.318, 13.72, dark);
    box(x + 5.252 * a, 0.302, s * 9, 0.051, 0.043, 13.71, edge);
    box(x + 5.187 * a, 0.035, s * 9, 0.212, 0.069, 13.72, iron);
    // Fan housings feed continuous supply/return ducts, one on each side of the room.
    box(x + a * 2.28, 3.805, s * 9, 0.87, 0.57, 13.84, iron);
    box(x + a * 2.28, 3.526, s * 9, 0.723, 0.075, 13.81, ink);
    for (let j = 0; j < 6; j++) {
      const z = s * (3.32 + j * 2.228),
        y = tall ? 3.019 : 2.351 + ((j + lane) % 3) * 0.31;
      const spec = kits[j + 6 * b];
      box(x + 5.265 * a, y, z, 0.275, 1.096, 1.896, iron);
      box(x + 5.162 * a, y, z, 0.241, 1.01, 1.81, ink);
      for (const h of [-0.437, 0.437])
        for (const side of sides) {
          const v = z + side * 0.84;
          bar(
            [x + a * 5.051, y + h, v],
            [x + a * 5.017, y + h, v],
            0.034,
            edge,
          );
        }

      device(spec, x + 5.041 * a, y, z, [-a, 0, 0], tall ? 0.865 : 1.108);
      box(x + a * 2.28, 3.789, z, 0.93, 0.63, 0.125, dark);
      if (j % 2 === 0) box(x + 3.68 * a, 3.612, z, 2.31, 0.319, 0.439, iron);
      if (!tall && j % 2 === 0)
        bar(
          [x + 5.032 * a, y + 0.33, z],
          [x + 5.032 * a, 3.698, z],
          0.065,
          oxide,
        );
    }
    for (let j = 0; j < 4; j++) {
      const z = s * (4.52 + j * 2.83);
      device(kits[24 + b * 4 + j], x + 2.28 * a, 3.482, z, ceiling, 0.917);
      if ((j + b + lane) % 2 === 0)
        for (let q = 0; q < 3; q++)
          sling(
            x + (2.873 + 0.087 * q) * a,
            z - 1.26,
            2.54,
            3.823,
            0.036,
            q === 0 ? oxide : ink,
            0.56 + q * 0.083,
          );
    }
    // Each side of the pressure door has recessed panels.
    for (let j = 0; j < 2; j++) {
      // Keep the equipment clear of the sliding cassette, which projects 45 cm.
      if (j === 0) continue;
      const u = x + a * 4.291;
      for (const q of sides)
        box(u, 1.491, s * (2 + q * 0.123), 1.52, 1.207, 0.069, iron);
      box(u, 2.89, s * 2.121, 1.53, 1.16, 0.062, dark);
      device(kits[16 + b * 2 + j], u, 2.893, s * 2.14, [0, 0, s], 0.833);
      device(
        kits[20 + b * 2 + j],
        u,
        j ? 1.475 : 2.296,
        s * 1.853,
        [0, 0, -s],
        0.839,
      );
    }
  }
  for (let j = 0; j < 4; j++) {
    const u = x - 3.723 + j * 2.482;
    if (r.annex && Math.abs(u - x) < 2) continue;
    device(kits[12 + j], u, 3.287, 15.846 * s, [0, 0, -s], 1.184);
    box(u, 3.91, 15.651 * s, 1.925, 0.061, 0.183, dark);
  }
  // Task-specific light shapes: pendant cages, surgical arms, split tubes or recessed battens.
  for (let j = 0; j < 5; j++) {
    const z = s * (3.23 + j * 2.79);
    const y = warm ? 3.046 : kind === "med" ? 3.21 : 3.52;
    const col = warm ? (j % 3 === 0 ? white : amber) : white;
    for (const a of sides)
      bar([x + a * 0.642, 4.13, z], [x + a * 0.642, y, z], 0.032, edge);
    if (warm) {
      box(x, y + 0.093, z, 1.7, 0.173, 0.425, ink);
      box(x, y, z, 1.513, 0.115, 0.341, col);
      for (let k = 0; k < 6; k++)
        box(x - 0.721 + k * 0.288, y, z, 0.027, 0.224, 0.418, iron);
    } else if (kind === "med" || kind === "lab") {
      for (let a of sides) {
        bar([x + 0.64 * a, y, z], [x + 1.95 * a, 2.891, z], 0.047, edge);
        bar([x + 1.95 * a, 2.87, z], [x + 1.95 * a, 2.978, z], 0.405, iron);
        bar([x + 1.95 * a, 2.831, z], [x + 1.95 * a, 2.877, z], 0.34, col);
      }
    } else if (lane % 2) {
      box(x, y + 0.12, z, 1.773, 0.229, 0.623, dark);
      for (const a of sides)
        box(
          x,
          y - 0.033,
          z + a * 0.184,
          1.667,
          0.08,
          0.081,
          j === 2 ? amber : white,
        );
    } else {
      box(x, y, z, 2.36, 0.174, 0.319, iron);
      box(x, y - 0.1, z, 1.868, 0.076, 0.213, j % 3 ? white : amber);
    }
  }
}
// Service points in the original transfer halls and the old suit and inspection bays.
export function existing() {
  const next = recipeBook();
  for (const [x, z, s, kind] of [
    [83.2, 9.72, -1, "shop"],
    [83, -9.73, 1, "power"],
    [87.8, 21.8, -1, "gear"],
    [70, 12.82, -1, "rov"],
    [72, -6.81, 1, "med"],
    [-4, -72.78, 1, "lab"],
    [-65, -9.77, 1, "gear"],
    [-60, 21.8, -1, "rest"],
    [5, -62.78, 1, "desk"],
    [-5, -62.78, 1, "desk"],
  ]) {
    const kits = next(kind, x + ":" + z);
    const n = x === 72 || x === -4 ? 4 : 5;
    for (let j = 0; j < n; j++) {
      const u = x + (j - (n - 1) / 2) * 1.68;
      device(kits[j], u, 3.309, z, [0, 0, s], 0.918);
      box(u, 3.989, z + s * 0.98, 1.75, 0.453, 0.731, iron);
      device(kits[24 + j], u, 3.754, z + s * 0.98, [0, -1, 0], 0.792);
      bar([u, 3.658, z], [u, 3.83, z + s * 0.93], 0.084, dark);
    }
  }
  for (const a of sides) {
    for (let j = 0; j < 4; j++) {
      const x = 78.6 + j * 4.05;
      box(x, 3.91, 2.38 * a, 4.058, 0.449, 0.657, iron);
      for (let i = 0; i < 4; i++)
        sling(
          x - 1.97,
          a * (1.69 + 0.083 * i),
          3.94,
          3.865,
          0.031,
          i === 1 ? oxide : dark,
          0.56 + 0.078 * i,
          true,
        );
      for (let i = 0; i < 9; i++)
        box(x - 0.79 + 0.2 * i, 3.669, 2.38 * a, 0.082, 0.085, 0.49, dark);
    }
  }
}
