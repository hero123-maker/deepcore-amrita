import { pointingDevice } from "./specialty.js";
import { soft } from "./upholstery.js";
import { fascia } from "./outfit.js";
import {
  box,
  bar,
  pi,
  tau,
  iron,
  dark,
  edge,
  paint,
  oxide,
  stencil,
  panel,
} from "./kit.js";
import { white, amber, led } from "./furnish.js";
import { code } from "./decks.mjs";
import { cabins, racks } from "./wing.mjs";
const ink = 0x10181f,
  linen = 0xb4b4a6,
  blue = 0x294856,
  sea = 0x326057;
const B = (x, y, z, ...rest) => box(x - 28, y, z + 16, ...rest);
const L = (x, y, z, X, Y, Z, r, c) =>
  bar([x - 28, y, z + 16], [X - 28, Y, Z + 16], r, c);
const V = (x, y, z, h, r, c) => L(x, y, z, x, y + h, z, r, c);
function slab(w, start, end, h) {
  B(0, -0.18, (start + end) / 2, w, 0.32, end - start, dark);
  B(0, h + 0.12, (start + end) / 2, w, 0.24, end - start, ink);
  for (let u = -w / 2 + 1; u < w / 2; u += 2)
    for (let v = start + 1; v < end; v += 2)
      B(u, -0.044, v, 1.982, 0.088, 1.985, iron);
}
export function buildWing(site, k, gate, links) {
  const id = site.id + code(k),
    ai = site.id === "A";
  function hatch(x, z, turn, front, back, span, key, scale = 1.3) {
    gate(
      x - 28,
      z + 16,
      0,
      turn,
      front,
      back,
      span,
      id,
      links.find((e) => e.id === id + "-" + key),
      scale,
    );
  }
  hatch(
    0,
    0,
    false,
    "TRANSFER",
    ai ? "DATABANK" : "RESIDENCE",
    5.5,
    "INNER",
    1.42,
  );
  if (ai) {
    slab(44, 0, 38, 17);
    for (const s of [-1, 1]) {
      B(s * 5.5, 2.4, 2, 0.26, 4.8, 4, iron);
      B(s * 12, 2.4, 4, 19.1, 4.8, 0.27, dark);
    }
    B(0, 10.9, 4, 44, 12.2, 0.31, dark);
    hatch(0, 4, false, "BUFFER", "AEGIS", 2.5, "VAULT", 1.6);
    archive();
    return;
  }
  slab(20, 0, 36, 4.54);
  for (const s of [-1, 1]) {
    B(s * 7.65, 2.25, 0, 4.72, 4.5, 0.26, dark);
    B(s * 10, 2.25, 18, 0.24, 4.5, 36, iron);
    B(s * 7.25, 2.25, 36, 9.52, 4.5, 0.24, iron);
    B(s * 1.77, 0.01, 18, 0.054, 0.021, 36, paint);
    for (let j = 0; j < 3; j++)
      L(
        s * (1.52 + j * 0.21),
        4,
        0,
        s * (1.52 + j * 0.21),
        4,
        36,
        0.084,
        j === 1 ? oxide : iron,
      );
  }
  for (const { s, z, i } of cabins) {
    const label = "P " + String(i + 1).padStart(2, "0");
    hatch(
      s * 2.5,
      z,
      true,
      s < 0 ? label : "RETURN",
      s > 0 ? label : "RETURN",
      3.01,
      "SUITE" + i,
      1,
    );
    B(s * 6.25, 2.25, z + 3, 7.5, 4.51, 0.17, dark);
    if (s === 1) {
      B(0, 3.98, z, 2.71, 0.25, 0.54, ink);
      B(0, 3.84, z, 2.37, 0.04, 0.28, amber);
    }
    cabin(s, z, i + Math.abs(k + 3) * 13);
  }
  for (let j = 0; j < 3; j++)
    hatch(
      0,
      12 * (j + 1),
      false,
      "RETURN",
      j === 2 ? "LOUNGE" : "P " + (j * 4 + 5) + " – " + (j * 4 + 8),
      2.52,
      "CUT" + j,
    );
  slab(24, 36, 50, 4.55);
  for (const s of [-1, 1]) {
    for (let j = 0; j < 5; j++) {
      const z = 37.5 + j * 2.76;
      B(s * 11.87, 2.16, z, 0.16, 4.33, 2.68, blue);
      B(s * 11.73, 2.16, z - 1.35, 0.17, 4.33, 0.132, iron);
      B(s * 11.7, 2.45, z, 0.113, 1.27, 2.21, ink);
      for (let t = 0; t < 9; t++)
        B(s * 11.61, 1.94 + t * 0.12, z, 0.09, 0.046, 2, iron);
    }
    for (let j = 0; j < 3; j++)
      L(
        s * (1.65 + j * 0.38),
        3.88,
        36,
        s * (1.65 + j * 0.38),
        3.88,
        50,
        0.117,
        j === 1 ? oxide : dark,
      );
    for (let j = 0; j < 6; j++) {
      const x = s * (5.96 + j * 0.98);
      B(x, 2.21, 49.73, 0.935, 4.32, 0.31, dark);
      for (let i = 0; i < 5; i++)
        B(x, 1.48 + i * 0.34, 49.49, 0.87, 0.07, 0.26, iron);
      B(x, 3.22, 49.42, 0.74, 0.043, 0.16, amber);
    }
    for (const a of [-1, 1]) {
      V(s * 6 + a * 1.9, 3.45, 43, 1.1, 0.021, edge);
      for (let j = 0; j < 5; j++) {
        const x = s * 6 + (j - 2) * 0.82;
        B(x, 0.644, 43 + a * 1.39, 0.801, 0.09, 0.61, j % 2 ? sea : blue);
        V(x + 0.22, 0.8, 43 + a * 0.25, 0.167, 0.079, j % 2 ? linen : dark);
      }
    }
  }
  B(0, 2.3, 50, 24, 4.6, 0.22, iron);
  for (const s of [-1, 1]) {
    B(12 * s, 2.3, 43, 0.25, 4.6, 14, iron);
    B(6 * s, 0.75, 43, 3.86, 0.1, 1.4, oxide);
    for (const a of [-1, 1]) {
      B(6 * s, 0.42, 43 + a * 1.39, 4.15, 0.39, 0.72, blue);
      B(6 * s, 0.8, 43 + a * 1.69, 4.15, 0.81, 0.18, sea);
      V(6 * s + a * 1.25, 0, 43, 0.71, 0.13, iron);
      for (let i = -2; i <= 2; i++)
        V(6 * s + i * 0.65, 0.8, 43 + a * 0.42, 0.06, 0.198, linen);
    }
    B(6 * s, 3.4, 43, 4.8, 0.15, 0.73, dark);
    B(6 * s, 3.3, 43, 4.41, 0.06, 0.45, amber);
    for (let q = 0; q < 4; q++)
      B(6 * s, 4.11, 37 + q * 4, 11.81, 0.8, 0.24, iron);
  }
  B(0, 0.49, 49.24, 10, 0.98, 1.16, dark);
  B(0, 1, 49.24, 10.2, 0.09, 1.25, edge);
  for (let i = -12; i <= 12; i++)
    V(
      i * 0.38,
      1.045,
      49.26,
      0.21 + ((i * i) % 5) * 0.07,
      0.124,
      [sea, oxide, linen][Math.abs(i) % 3],
    );
  stencil(-28, 2.65, 65.84, "DELTRA   /   CLUB", 3.6, pi, id);
}
function cabin(s, z, n) {
  const b = (u, y, v, ...args) => B(s * u, y, z + v, ...args);
  const tint = [blue, sea, oxide, 0x694756, 0x575846][n % 5];
  // Ribbed liner, cable chase and bedside storage.
  for (const side of [-1, 1]) {
    b(6.25, 0.103, side * 2.854, 7.31, 0.206, 0.135, ink);
    b(6.25, 0.209, side * 2.81, 7.29, 0.045, 0.083, edge);
    b(9.72, 1.56, side * 2.806, 0.213, 3.11, 0.179, dark);
  }
  for (const y of [0.14, 3.12, 3.58]) {
    b(9.78, y, 0, 0.22, 0.12, 5.94, iron);
    b(6.2, y, -2.79, 7.36, 0.11, 0.11, dark);
  }
  for (const j of [-1, 1]) {
    b(9.71, 2.15, j * 2.77, 0.29, 4.27, 0.21, iron);
    b(6.23, 3.98, j * 2.58, 7.3, 0.49, 0.23, dark);
  }
  b(9.74, 2.66, 0, 0.25, 0.68, 1.79, ink);
  for (let i = 0; i < 7; i++)
    b(9.55, 2.41 + i * 0.082, 0, 0.14, 0.028, 1.66, iron);
  b(9.14, 0.34, -0.37, 1.12, 0.68, 0.71, iron);
  for (let j = 0; j < 3; j++) {
    b(8.56, 0.13 + j * 0.213, -0.37, 0.058, 0.193, 0.64, blue);
    b(8.51, 0.158 + j * 0.213, -0.37, 0.04, 0.031, 0.25, edge);
  }
  V(s * 9.17, 0.68, z - 0.33, 0.24, 0.092, ink);
  V(s * 9.17, 0.92, z - 0.33, 0.042, 0.096, edge);
  const pt = (u, y, v) => [s * u - 28, y, z + 16 + v];
  // Reading alcove and stitched runner
  b(7.94, 1.72, -2.858, 2.94, 1.86, 0.112, tint);
  for (const y of [0.819, 2.635]) b(7.94, y, -2.78, 2.97, 0.066, 0.12, iron);
  b(7.94, 2.55, -2.7, 2.68, 0.087, 0.29, ink);
  b(7.94, 2.498, -2.64, 2.51, 0.029, 0.13, amber);
  for (let i = 0; i < 8; i++) {
    const u = 6.71 + i * 0.35;
    b(u, 1.66, -2.791, 0.331, 1.5, 0.028, i % 2 ? 0x76543d : 0x674936);
  }
  b(5.96, 0.012, -0.57, 1.18, 0.028, 3.19, tint);
  for (const sign of [-1, 1]) {
    b(5.96 + sign * 0.51, 0.028, -0.57, 0.025, 0.005, 3.16, linen);
    for (let j = 0; j < 3; j++)
      b(
        5.96,
        0.028,
        -0.57 + sign * (1.34 + 0.067 * j),
        1.16,
        0.006,
        0.031,
        j === 1 ? oxide : linen,
      );
  }
  for (let j = 0; j < 3; j++) {
    b(7.345 + j * 0.816, 0.27, -0.83, 0.782, 0.366, 0.041, tint);
    b(7.345 + j * 0.816, 0.322, -0.799, 0.3, 0.051, 0.033, edge);
  }
  for (const side of [-1, 1])
    b(7.82, 0.59, -1.61 + side * 0.765, 1.81, 0.34, 0.039, tint);

  b(5.29, 3.04, 2.3, 1.48, 0.08, 1.13, edge);
  b(5.29, 3.28, 2.36, 1.3, 0.396, 0.81, tint);
  for (const u of [4.89, 5.69]) b(u, 3.28, 2.36, 0.067, 0.413, 0.844, ink);
  b(8.17, 0.27, -1.61, 2.51, 0.51, 1.54, ink);
  b(8.17, 0.61, -1.61, 2.46, 0.19, 1.52, linen);
  soft(pt(7.82, 0.767, -1.61), 1.81, 0.178, 1.55, tint, true);
  soft(pt(9.04, 0.804, -1.61), 0.54, 0.21, 0.96, linen, true);
  b(9.53, 1.17, -1.56, 0.19, 1.97, 2.15, dark);
  b(9.38, 1.74, -1.56, 0.16, 0.047, 1.31, amber);
  soft(pt(9.18, 0.8, 1.77), 1.18, 0.1, 2.11, edge);
  const padZ = s > 0 ? 2.16 : 1.128;
  soft(pt(8.9, 0.857, padZ), 0.348, 0.012, 0.217, blue);
  pointingDevice(pt(8.9, 0.871, padZ), true);
  soft(pt(9.24, 0.452, 2.401), 0.632, 0.599, 0.283, dark);
  for (let j = 0; j < 8; j++)
    b(8.918, 0.317 + j * 0.028, 2.4, 0.019, 0.012, 0.184, ink);
  b(8.919, 0.649, 2.4, 0.025, 0.014, 0.056, led);
  if (s > 0) {
    soft(pt(8.893, 0.871, 0.96), 0.347, 0.037, 0.243, ink);
    b(8.89, 0.892, 0.96, 0.305, 0.012, 0.207, blue);
    for (let i = 0; i < 6; i++)
      b(
        8.8 + i * 0.039,
        0.902,
        0.96,
        0.01,
        0.008,
        i % 3 ? 0.154 : 0.081,
        i === 0 ? led : linen,
      );
  }
  for (const a of [-1, 1])
    b(9.18, 0.38, 1.77 + a * 0.91, 0.96, 0.76, 0.07, iron);
  b(9.691, 1.31, 1.64, 0.375, 0.218, 0.464, dark);
  b(9.47, 1.31, 1.64, 0.115, 0.76, 1.34, ink);
  b(9.39, 1.31, 1.64, 0.05, 0.67, 1.23, blue);
  fascia(...pt(9.36, 1.31, 1.64), 1.143, 1, "CABIN", n).rotation.y =
    (-s * pi) / 2;
  for (let i = 0; i < 4; i++)
    for (let j = -5; j <= 5; j++)
      b(
        8.8 + i * 0.059,
        0.924,
        1.61 + j * 0.061,
        0.05,
        0.018,
        0.054,
        j === 5 ? oxide : iron,
      );
  soft(pt(8.89, 0.887, 1.61), 0.28, 0.059, 0.72, ink);
  // Insulated cup, lid, drinking slot and D handle.
  V(s * 8.88, 0.85, z + 2.49, 0.012, 0.083, ink);
  V(s * 8.88, 0.862, z + 2.49, 0.145, 0.067, tint);
  V(s * 8.88, 1.007, z + 2.49, 0.016, 0.072, edge);
  V(s * 8.88, 1.023, z + 2.49, 0.008, 0.064, ink);
  b(8.848, 1.033, 2.49, 0.018, 0.006, 0.049, iron);
  for (let j = 0; j < 10; j++) {
    const arc = (k) => [
      s * 8.88,
      0.938 + 0.054 * Math.cos((k * pi) / 10),
      z + 2.431 - 0.049 * Math.sin((k * pi) / 10),
    ];
    L(...arc(j), ...arc(j + 1), 0.009, edge);
  }
  for (const d of [-1, 1]) {
    const v = 1.77 + d * 0.91;
    b(9.18, 0.028, v, 1.002, 0.056, 0.105, ink);
    b(9.18, 0.714, v, 0.972, 0.068, 0.128, dark);
    L(
      s * 8.44,
      0.432,
      z + 1.67 + d * 0.228,
      s * 8.167,
      0.836,
      z + 1.67 + d * 0.228,
      0.023,
      iron,
    );
  }
  V(s * 8.41, 0, z + 1.67, 0.45, 0.085, edge);
  soft(pt(8.41, 0.49, 1.67), 0.59, 0.14, 0.61, dark);
  soft(pt(8.15, 0.79, 1.67), 0.134, 0.73, 0.617, tint, true);
  V(s * 8.41, 0.012, z + 1.67, 0.052, 0.265, ink);
  b(5.31, 1.27, 2.37, 1.24, 2.54, 0.86, dark);
  for (const a of [-1, 1]) {
    b(5.31 + a * 0.304, 1.26, 1.91, 0.583, 2.38, 0.067, iron);
    b(5.31 + a * 0.105, 1.22, 1.85, 0.043, 0.238, 0.058, edge);
  }
  for (let j = 0; j < 3; j++) {
    const h = 2.17 + j * 0.52;
    b(8.91, h, 2.707, 1.76, 0.056, 0.417, iron);
    for (const u of [8.171, 9.559]) {
      b(u, h - 0.133, 2.879, 0.077, 0.294, 0.083, edge);
      L(s * u, h - 0.245, z + 2.866, s * u, h - 0.031, z + 2.567, 0.021, iron);
    }
    b(8.91, h + 0.03, 2.506, 1.76, 0.033, 0.019, edge);

    for (let i = 0; i < 5 + ((n + j) % 6); i++) {
      const u = 8.19 + i * 0.123,
        y = 2.198 + j * 0.52,
        h = 0.238 + 0.024 * ((i * n + j) % 6);
      b(u, y + h / 2, 2.69, 0.112, h, 0.299, linen);
      b(
        u,
        y + h / 2,
        2.535,
        0.118,
        h + 0.006,
        0.019,
        [oxide, tint, blue, ink][(j + i + n) % 4],
      );
      for (const f of [0.21, 0.74, 0.82])
        b(u, y + h * f, 2.523, 0.076, 0.009, 0.006, linen);
    }
  }
  b(5.8, 4.19, 0, 2.22, 0.16, 0.63, iron);
  b(5.8, 4.09, 0, 2, 0.05, 0.41, n % 2 ? white : amber);
  b(5.61, 1.72, -2.88, 1.44, 1.32, 0.08, ink);
  panel(
    s * 5.61 - 28,
    1.72,
    z + 13.17,
    1.34,
    1.19,
    0,
    (g, w, h) => {
      g.fillStyle = ["#643e37", "#1e3a49", "#36565c"][n % 3];
      g.fillRect(0, 0, w, h);
      g.fillStyle = "#e4c19b";
      g.beginPath();
      g.arc(213 + n * 7, 187, 111, 0, tau);
      g.fill();
      for (let j = 0; j < 4; j++) {
        g.fillStyle = ["#7b7571", "#505864", "#283743", "#18252d"][j];
        for (let i = 0; i < w; i++)
          g.fillRect(
            i,
            275 +
              j * 86 +
              73 * Math.sin(i * 0.008 + j + n) +
              24 * Math.cos(i * 0.026 + n),
            1,
            h,
          );
      }
    },
    256 * 4,
  );
}
function archive() {
  B(0, 8.5, 38, 44, 17, 0.37, iron);
  for (const s of [-1, 1]) {
    B(s * 22, 8.5, 19, 0.36, 17, 38, iron);
    B(s * 3.46, 0.012, 9, 0.073, 0.024, 10, paint);
    for (let j = 0; j < 7; j++) {
      const z = 4 + j * 5.5;
      B(s * 21, 8.5, z, 1.43, 17, 0.83, iron);
      B(s * 20.21, 8.7, z, 0.14, 12, 0.26, led);
      B(s * 11, 15.93, z, 22, 1.29, 0.7, iron);
      L(s * 21, 10, z, s * 15, 16, z, 0.29, edge);
      B(s * 11, 15.22, z, 6, 0.1, 0.24, white);
    }
    for (let j = 0; j < 5; j++)
      L(
        s * (6.72 + j * 0.51),
        10.55,
        4,
        s * (6.72 + j * 0.51),
        10.55,
        38,
        0.22,
        j % 2 ? oxide : iron,
      );
  }
  for (const { x, z } of racks) {
    B(x, 3.92, z, 1.58, 7.84, 3.92, ink);
    for (const s of [-1, 1]) {
      for (const end of [-1, 1]) {
        B(x + 0.832 * s, 3.92, z + end * 1.87, 0.108, 7.79, 0.085, edge);
        for (let i = 0; i < 6; i++)
          B(
            x + 0.898 * s,
            0.63 + 1.31 * i,
            z + end * 1.87,
            0.057,
            0.134,
            0.11,
            paint,
          );
      }
      for (let j = 0; j < 18; j++) {
        for (let k = -2; k <= 2; k++) {
          B(
            x + 0.867 * s,
            0.35 + j * 0.416,
            z + k * 0.52 - 0.19,
            0.024,
            0.228,
            0.482,
            ink,
          );
          B(
            x + 0.885 * s,
            0.35 + j * 0.416,
            z + k * 0.52 - 0.37,
            0.026,
            0.139,
            0.037,
            iron,
          );
        }

        B(x + 0.788 * s, 0.35 + j * 0.416, z, 0.092, 0.359, 3.69, iron);
        B(x + 0.844 * s, 0.35 + j * 0.416, z, 0.027, 0.259, 3.42, dark);
        B(
          x + 0.862 * s,
          0.35 + j * 0.416,
          z + 1.44,
          0.024,
          0.059,
          0.19,
          j % 7 ? led : amber,
        );
      }
      if (s === 1) {
        L(x, 7.84, z, x, 10.48, z, 0.182, oxide);
        B(x, 10.44, z, 1.29, 0.42, 6, iron);
      }
    }
  }
  const ring = (r, h, w, c) => {
    for (let j = 0; j < 56; j++) {
      const p = (i) => [
        r * Math.sin((tau * i) / 56),
        h,
        19 + r * Math.cos((tau * i) / 56),
      ];
      L(...p(j), ...p(j + 1), w, c);
    }
  };
  V(0, 0, 19, 17, 2.76, ink);
  for (let i = 0; i < 36; i++) {
    const a = (i * tau) / 36,
      x = Math.sin(a),
      z = Math.cos(a);
    V(x * 3, 0, 19 + z * 3, 17, 0.236, iron);
    for (let k = 0; k < 4; k++) {
      B(x * 3.32, 2.12 + k * 4, 19 + z * 3.32, 0.461, 3.36, 0.19, blue, a);
      B(
        x * 3.45,
        2.12 + k * 4,
        19 + z * 3.45,
        0.054,
        2.68,
        0.05,
        (i + k) % 6 ? led : amber,
        a,
      );
    }
    if (i % 3 === 0) {
      V(x * 4.26, 0, 19 + z * 4.26, 17, 0.261, dark);
      L(x * 4.26, 10, 19 + z * 4.26, x * 7.3, 15.4, 19 + z * 7.3, 0.194, oxide);
    }
  }
  for (const h of [0.35, 4, 8, 12, 16]) {
    ring(4, h, 0.432, dark);
    ring(4.38, h, 0.118, edge);
    ring(4.42, h + 0.22, 0.048, led);
  }
  ring(4.8, 1.07, 0.052, paint);
  ring(4.8, 0.52, 0.034, iron);
  for (let i = 0; i < 28; i++)
    V(
      4.8 * Math.sin((tau * i) / 28),
      0,
      19 + 4.8 * Math.cos((tau * i) / 28),
      1.08,
      0.045,
      iron,
    );
  stencil(-28, 3.14, 30.48, "AEGIS   /   CORE", 4.4, pi, "A03");
  B(0, 3.13, 14.61, 4.58, 1.22, 0.21, ink);
}
