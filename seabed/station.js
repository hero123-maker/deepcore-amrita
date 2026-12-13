import {
  beam,
  box,
  bar,
  stencil,
  lamp,
  pi,
  tau,
  iron,
  dark,
  edge,
  paint,
  oxide,
} from "./kit.js";
import { rand } from "./surface.js";
function block(x, z, w, d, h, y = -4, live = true) {
  box(x, y + h / 2, z, w, h, d, dark);
  for (let s of [-1, 1]) {
    for (let j = 0; j < h - 1; j += 4) {
      box(x, y + j + 1, z + (s * d) / 2, w + 0.4, 1.86, 0.38, iron);
      box(x + (s * w) / 2, y + j + 1, z, 0.38, 1.86, d + 0.4, iron);
      for (let k = 2; k < w; k += 4) {
        box(x - w / 2 + k, y + j + 2.55, z + (s * d) / 2, 3, 0.77, 0.23, iron);
        if (live && rand() < 0.34)
          lamp(
            x - w / 2 + k,
            y + j + 2.55,
            z + s * (d / 2 + 0.17),
            2.1,
            rand() < 0.3,
            3,
          );
      }
    }
    for (let k = 0; k <= w; k += 4)
      box(x - w / 2 + k, y + h / 2, z + (s * d) / 2, 0.69, h + 0.9, 0.93, iron);
    for (let k = 0; k <= d; k += 3)
      box(x + (s * w) / 2, y + h / 2, z - d / 2 + k, 1, h + 0.5, 0.6, iron);
    for (let k of [-1, 1]) {
      let X = x + s * (w / 2 + 0.3),
        Z = z + k * (d / 2 - 0.97);
      bar([X, y, Z], [X, y + h + 1, Z], 0.45, oxide);
      for (let j = 0; j < h; j += 5)
        bar([X, y + j, Z], [X, y + j + 0.25, Z], 0.59, edge);
    }
  }
  for (let i = 0; i < 4; i++)
    box(
      x + (rand() - 0.5) * w * 0.68,
      y + h + 0.65,
      z + (rand() - 0.5) * d * 0.65,
      3,
      1.3,
      3,
      iron,
    );
}
function tank(x, z, h, r, live = true) {
  bar([x, -4, z], [x, h, z], r, iron);
  for (let y = 0; y < h; y += 4)
    bar([x, y, z], [x, y + 0.45, z], r + 0.15, dark);
  bar([x, h, z], [x, h + 0.7, z], r * 0.86, edge);
  bar([x, h, z], [x, h + 2, z], r * 0.44, dark);
  if (live) lamp(x, h + 0.35, z + r * 0.86, 0.65, true);
}
// Large volumes straddle the habitable galleries. Clear 5 m underneath.
block(94, -2, 36, 62, 14, 5);
block(103, -1, 10, 60, 10);
block(83, 20, 18, 16, 12);
block(83, -20, 12, 16, 12);
block(85, -18, 16, 23, 18, 19);
block(100, 10, 19, 27, 10, 19);
for (let z of [-51, -42, -33]) tank(107, z, 19, 3.7);
block(42, -54, 28, 34, 26, 5);
block(42, -65, 22, 12, 11);
block(42, -43, 22, 12, 11);
block(42, -53, 16, 17, 11, 31);
for (let x of [38, 44, 48]) {
  bar([x, 41, -55], [x, 54, -55], 0.23);
  lamp(x, 54, -55, 0.42, true);
}
block(-60, -24, 34, 38, 16, 5);
block(-71, -24, 10, 36, 10);
block(-49, -24, 10, 36, 10);
for (let z of [-35, -24, -13]) block(-60, z, 29, 9, 7, 21);
block(-99, -25, 14, 28, 14);
for (let z of [-34, -25, -16]) bar([-99, 3, z], [-73, 3, z], 2.4);
for (let i = 0; i < 5; i++) block(-80, 8 + i * 9, 42, 5, 7);
for (let x of [-91, -70]) for (let z of [61, 77]) tank(x, z, 7, 5);
block(88, 128, 41, 25, 19, -4, false);
block(97, 111, 20, 12, 15, -4, false);
for (let z of [87, 97]) tank(104, z, 9, 4, false);
block(104, 76, 15, 10, 9, -4, false);
bar([104, 2, 76], [104, 2, 122], 1.6);
stencil(88, 9, 140.8, "GERMA", 19);
for (let [x, y, z, label] of [
  [42, 19, -36.3, "ALPHA"],
  [-60, 13, -4.3, "DELTRA"],
  [94, 12, 29.7, "BERTA"],
]) {
  box(x, y, z, 20, 5, 0.4, dark);
  stencil(x, y, z + 0.24, label, 16);
}
for (let x of [35, 45]) for (let z of [16, 26, 36]) tank(x, z, 6, 3.8);
// Keep the central approach clear of the auxiliary tanks.
// Pressure galleries along the rear perimeter and the Berta airlock.
function gallery(x, z, len, turn = false, lock = false) {
  const pt = (l, h, t) => (turn ? [x + t, h, z + l] : [x + l, h, z + t]);
  function slab(l, h, t, w, a, d, c) {
    box(...pt(l, h, t), turn ? d : w, a, turn ? w : d, c);
  }
  const width = lock ? 2.45 : 3.25;
  slab(len / 2, -0.27, 0, len, 0.5, width * 2, dark);
  slab(len / 2, 4.65, 0, len, 0.38, width * 2 + 0.6, dark);
  for (let s of [-1, 1]) {
    slab(len / 2, 2.15, s * width, len, 4.75, 0.27, iron);
    for (let j of [0.38, 0.86, 3.5, 3.96])
      bar(
        pt(0, j, s * (width - 0.3)),
        pt(len, j, s * (width - 0.3)),
        j === 0.86 ? 0.18 : 0.11,
        j === 0.86 ? oxide : dark,
      );
    bar(pt(0, -0.9, s * 1.55), pt(len, -0.9, s * 1.55), 0.66, iron);
  }
  for (let l = 0; l < len; l += 2) {
    slab(l + 1, -0.075, 0, 1.976, 0.15, width * 2, iron);
    for (let s of [-1, 1]) {
      slab(l + 1, 0.012, s * 1.39, 1.97, 0.025, 0.073, paint);
      slab(l + 1, 0.01, s * 1.68, 1.98, 0.023, 0.34, dark);
      for (let k = 0; k < 10; k++)
        slab(l + 0.2 * k, 0.034, s * 1.68, 0.064, 0.032, 0.32, edge);
    }
    if (l % 4 === 0) {
      for (let s of [-1, 1]) {
        slab(l, 2.24, s * (width - 0.22), 0.39, 4.6, 0.76, dark);
        bar(
          pt(l, 3, s * (width - 0.58)),
          pt(l, 4.23, s * (width - 1.55)),
          0.25,
          edge,
          true,
        );
      }
      slab(l, 4.33, 0, 0.52, 0.33, width * 2, iron);
      if (l % 8 === 0) {
        lamp(...pt(l, 4.1, 0), 1.3, l % 16 === 0, 4);
        for (let s of [-1, 1])
          lamp(...pt(l, 0.56, s * (width - 0.64)), 0.23, true, 1.7);
      }
    }
    if (l % 12 === 0)
      for (let s of [-1, 1]) bar(pt(l, -5, s * 2), pt(l, -0.3, s * 2), 0.45);
  }
}
gallery(60, 0, 16, false, true);
gallery(93, -50, 40, true);
gallery(-57, -53, 147);
gallery(-60, -50, 34, true);
for (let [x, z] of [
  [93, -53],
  [-60, -53],
]) {
  box(x, -0.2, z, 6, 0.4, 6, iron);
  box(x, 4.65, z, 6, 0.4, 6, dark);
  box(x + (x > 0 ? 3 : -3), 2.2, z, 0.24, 4.5, 6, iron);
  box(x, 2.2, z + (z === 0 ? 3 : -3), 6, 4.5, 0.24, iron);
  lamp(x, 4.1, z, 1.5);
}
box(-60, 2.2, -16, 6.5, 4.6, 0.26, iron);
for (let [x, word] of [
  [42, "ALPHA"],
  [-60, "DELTRA"],
])
  stencil(x, 2.4, -55.98, word, 5);
for (let x of [60, 67, 76]) {
  for (let s of [-1, 1]) {
    box(x, 2, s * 2.26, 0.78, 4, 0.84, oxide);
    box(x, 1.8, s * 1.9, 0.91, 3.55, 0.19, edge);
    lamp(x - 0.48, 2.56, s * 2, 0.23, true, 2.7);
  }
  box(x, 3.96, 0, 0.98, 1.34, 5, iron);
  stencil(
    x + 0.51,
    3.94,
    0,
    x === 76 ? "BERTA   /   03" : "AIRLOCK",
    3.9,
    pi / 2,
  );
  for (let i = 0; i < 24; i++) {
    const p = (a) => [x, 2.03 + Math.sin(a) * 2.38, Math.cos(a) * 2.38];
    bar(p((i * tau) / 24), p(((i + 1) * tau) / 24), 0.27, dark);
  }
}
// Raised causeway with twin pipelines, grating and alternating work lights.
for (let i = 22; i < 60; i++) {
  box(i + 0.5, -0.18, 0, 0.983, 0.36, 5.6, iron);
  for (let s of [-1, 1]) {
    box(i + 0.5, 0.012, s * 1.56, 0.994, 0.024, 0.085, paint);
    box(i + 0.5, 0.012, s * 2, 0.99, 0.025, 0.57, dark);
    for (let k = 0; k < 6; k++)
      box(i + k / 6, 0.032, s * 2, 0.07, 0.04, 0.57, edge);
    if (i % 2 === 0) box(i, 0.54, s * 2.7, 0.088, 1.11, 0.088, iron);
    if (i % 4 === 0) {
      bar([i, -5, s * 2.44], [i, 0.08, s * 2.44], 0.17);
      bar([i, -0.7, s * 2.5], [i, -0.7, s * 4.6], 0.14, iron, true);
      bar([i - 0.12, 0, s * 3.65], [i + 0.12, 0, s * 3.65], 0.64, edge);
    }
  }
  if (i % 8 === 0) {
    let z = i % 16 ? 2.68 : -2.68;
    bar([i, 0, z], [i, 3.75, z], 0.082, iron);
    bar([i, 3.75, z], [i, 3.75, z * 0.67], 0.105, iron);
    lamp(i, 3.6, z * 0.7, 0.52, i % 3 === 0, 5.5);
    beam(i, 3.54, z * 0.7, 4.1, 1.56, i % 3 === 0);
  }
}
for (let s of [-1, 1]) {
  for (let h of [0.51, 1.08])
    bar([22, h, s * 2.7], [60, h, s * 2.7], 0.045, h > 1 ? paint : iron);
  bar([22, 0, s * 3.65], [60, 0, s * 3.65], 0.55, oxide);
  bar([22, -0.47, s * 4.35], [60, -0.47, s * 4.35], 0.21, iron);
}
// Service manifolds, fastener strips and slack cable bundles.
for (let s of [-1, 1]) {
  for (let i = 0; i < 4; i++) {
    let z = s * (0.65 + i * 0.24);
    bar([60, 4.22, z], [76, 4.22, z], 0.104, i === 1 ? oxide : dark);
    for (let x = 61; x < 76; x += 2)
      bar([x, 4.22, z], [x + 0.08, 4.22, z], 0.14, edge);
  }
  for (let x = 61; x < 76; x += 2) {
    const z = x < 76 ? 2.28 : 3.04;
    box(x, 2.32, s * z, 1.79, 1.68, 0.16, dark);
    for (let k = 0; k < 9; k++)
      box(x, 1.7 + k * 0.15, s * (z - 0.12), 1.53, 0.058, 0.14, iron);
    for (let side of [-1, 1])
      for (let h of [1.58, 3.08])
        bar(
          [x + side * 0.8, h, s * z],
          [x + side * 0.8, h, s * (z - 0.13)],
          0.048,
          edge,
        );
  }
  for (let j = 0; j < 3; j++)
    for (let i = 0; i < 80; i++) {
      const p = (k) => [
        60 + k * 0.2,
        3.72 -
          j * 0.1 -
          (0.45 + j * 0.05) * Math.abs(Math.sin((k * Math.PI) / 20)),
        s * (1.5 + 0.08 * j),
      ];
      bar(p(i), p(i + 1), 0.038, dark);
    }
  for (let i = 22; i < 60; i += 2) {
    for (let z of [1.21, 2.48])
      bar([i, 0.01, s * z], [i, 0.04, s * z], 0.065, dark);
    box(i, 0.012, s * 0.88, 0.033, 0.021, 1.56, dark);
    for (let x of [i + 0.2, i + 1.8])
      box(x, 0.017, s * 1.21, 0.15, 0.03, 0.05, edge);
  }
  for (let j = 0; j < 2; j++) {
    const p = (k) => [
      24 + k,
      0.77 - 0.09 * j - 0.56 * Math.abs(Math.sin((k * pi) / 8)),
      s * (2.86 + j * 0.12),
    ];
    for (let k = 0; k < 36; k++) bar(p(k), p(k + 1), 0.043, dark);
  }
}
// Outboard service cranes, stays and hanging sheaves on the ore transfer apron.
function crane(x, z, s) {
  const p = (u, h, d = 0) => [x + s * u, h, z + d];
  bar(p(0, -5), p(0, 10), 1.48, iron);
  for (let h of [1, 7, 9]) bar(p(0, h), p(0, h + 0.58), 1.75, oxide);
  box(...p(-2, 11), 7, 3.4, 4, dark);
  for (let j of [-1, 1]) {
    bar(p(-4, 11, j), p(1, 19, j), 0.23, iron);
    bar(p(1, 19, j), p(18, 17, j), 0.064, edge);
    bar(p(1, 19, j), p(0, 11, j), 0.29, iron);
    for (let h of [0, 1.6])
      bar(p(0, 10 + h, j), p(21, 16 + h, j), 0.19, oxide, true);
    for (let i = 0; i < 14; i++)
      bar(
        p(i * 1.5, 10 + (i * 6) / 14 + (i % 2) * 1.6, j),
        p((i + 1) * 1.5, 10 + ((i + 1) * 6) / 14 + ((i + 1) % 2) * 1.6, j),
        0.09,
        edge,
      );
    bar(p(20, 16, j * 0.34), p(20, 6, j * 0.34), 0.05, dark);
  }
  box(...p(20, 6), 0.8, 1.4, 1.1, oxide);
  lamp(...p(20, 15.89), 0.85, false, 8);
  lamp(...p(1, 19), 0.44, true);
}
crane(42, -28, -1);
crane(-42, 23, 1);
for (let x = -56; x < 91; x += 8) {
  box(x, 4.92, -53, 0.57, 0.24, 7, edge);
  lamp(x, 5.1, -50.1, 0.52, false, 5);
}
for (let x of [-60, 93])
  for (let z = -49; z < -33; z += 4) lamp(x, 4.96, z, 0.7);
for (let s of [-1, 1])
  for (let i = 0; i < 48; i++) {
    let p = (k) => [
      22 + k * 0.79,
      7 - 4.3 * Math.sin((pi * k) / 48) + k * 0.055,
      s * 5.3,
    ];
    bar(p(i), p(i + 1), 0.088, dark);
    if (i % 12 === 0) bar(p(i), [p(i)[0], -4, s * 5.3], 0.16, iron);
  }
for (let s of [-1, 1]) bar([60, 9.64, s * 5.3], [60, -4, s * 5.3], 0.17, iron);
for (let x of [62, 72]) {
  box(x, 3.97, 0, 0.51, 0.18, 2.9, dark);
  lamp(x, 3.85, 0, 0.85, x === 72 || x === 81, 5);
}
// Berta transfer bay, between the north spine and the pressure lock.
box(86, -0.26, 0, 20, 0.42, 20, dark);
box(86, 5, 0, 20, 0.32, 20, dark);
box(96, 2.5, 0, 0.35, 5, 20, iron);
box(86, 2.5, 10, 20, 5, 0.36, iron);
box(82.95, 2.5, -10, 13.9, 5, 0.36, iron);
for (let i = 0; i < 10; i++)
  for (let k = 0; k < 10; k++)
    box(77 + 2 * i, -0.082, -9 + 2 * k, 1.97, 0.164, 1.97, iron);
for (let s of [-1, 1]) {
  box(76, 2.5, s * 6, 0.32, 5, 8, iron);
  box(86, 0.014, s * 1.58, 20, 0.024, 0.078, paint);
  box(83, 0.014, s * 6.3, 13, 0.026, 0.09, paint);
  for (let x of [78, 82, 86]) {
    box(x, 1.39, s * 8.55, 3.82, 2.78, 3.1, dark);
    for (let j = 0; j < 7; j++)
      box(x - 1.52 + j * 0.5, 1.35, s * 7, 0.29, 2.61, 0.12, iron);
    for (let y of [0.17, 2.61]) box(x, y, s * 6.86, 3.88, 0.19, 0.18, oxide);
    for (let v of [-1, 1])
      box(x + v * 1.83, 1.45, s * 6.83, 0.14, 2.65, 0.19, edge);
    stencil(x, 1.57, s * 6.72, "B - " + x, 2.35, s < 0 ? 0 : pi);
  }
  for (let y of [1, 1.7, 2.4, 3.1])
    bar(
      [s < 0 ? 89 : 96, y, s * 9.55],
      [s < 0 ? 83 : 90, y, s * 9.55],
      0.24,
      oxide,
    );
  for (let x of [77, 81, 85, 89, 93]) {
    box(x, 4.52, s * 4.86, 0.45, 0.65, 9.72, iron);
    for (let j = 0; j < 3; j++)
      bar(
        [76, 4.18, s * (3.1 + j * 0.47)],
        [96, 4.18, s * (3.1 + j * 0.47)],
        0.17,
        j === 2 ? oxide : dark,
      );
    box(x, 3.94, s * 4, 0.86, 0.24, 1.54, dark);
    lamp(x, 3.78, s * 4, 0.75, x === 81 || x === 89, 6);
    beam(x, 3.73, s * 4, 4.4, 2.5, x === 81 || x === 89);
  }
  for (let x of [78, 89]) bar([x, 0, s * 8], [x, 5, s * 8], 0.27, iron);
}
stencil(95.76, 2.5, 0, "BERTA  /  TRANSFER", 9, -pi / 2);
stencil(93, 3.85, -9.84, "ALPHA    —    DELTRA", 5);
for (let x of [77, 80, 83, 86]) {
  for (let s of [-1, 1])
    bar([x, 0.036, 0], [x + 0.44, 0.036, s * 0.62], 0.045, paint, true);
}
// Split pressure vessels for the residential wing.
for (let z of [-35, -24, -13]) {
  bar([-73, 28, z], [-47, 28, z], 3.65, iron);
  for (let x = -73; x <= -47; x += 3)
    bar([x, 28, z], [x + 0.22, 28, z], 3.84, dark);
}
for (let s of [-1, 1])
  for (let z of [-14, 15]) {
    const x = 94 + s * 8;
    bar([x, 19, z], [x, 39, z], 0.49, oxide);
    bar([x, 38, z], [94, 40, z], 0.38, iron);
    bar([x, 30, z], [94, 40, z], 0.22, edge);
    lamp(x, 39, z, 0.68, true, 6);
  }
