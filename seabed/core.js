import * as T from "three";
import { rand } from "./surface.js";
import {
  beam,
  scene,
  box,
  bar,
  hoop,
  mesh,
  rubble,
  lamp,
  stencil,
  polar,
  pi,
  tau,
  iron,
  dark,
  edge,
  oxide,
  paint,
} from "./kit.js";
// Radial rock strata share the exposed edge with the excavated bore.
const verts = [],
  index = [],
  N = 160;
for (let j = 0; j <= 195; j++)
  for (let i = 0; i < N; i++) {
    const a = (tau * i) / N,
      u = j - 36;
    const r = u < 0 ? 16.6 + rand() * 0.55 : 16.6 + u * 2.7 + rand() * 0.45;
    const x = r * Math.cos(a),
      z = r * Math.sin(a);
    const y =
      u < 0
        ? u * 3 - 3 + rand()
        : -3.7 +
          Math.sin(x * 0.14) * 0.85 +
          Math.cos(z * 0.24) * 0.64 +
          rand() * 1.4 +
          Math.max(0, r - 265) *
            (0.26 + 0.17 * Math.sin(a * 9) + rand() * 0.14);
    const cut = u >= 0 && x > 18 && x < 71 && z < 7 && z > (x < 54 ? -33 : -8);
    verts.push(x, cut ? Math.min(y, -13) : y, z);
    const b = j * N + i,
      c = j * N + ((i + 1) % N);
    if (j) index.push(b - N, c - N, b, c - N, c, b);
  }
const terrain = new T.BufferGeometry();
terrain.setAttribute("position", new T.Float32BufferAttribute(verts, 3));
terrain.setIndex(index);
terrain.computeVertexNormals();
mesh(terrain);
for (let i = 0; i < 1900; i++) {
  const a = tau * rand(),
    r = 23 + 130 * rand(),
    w = 0.25 + rand() ** 4 * 7,
    [x, , z] = polar(r, 0, a);
  if (Math.abs(z) < 6 || Math.abs(x) < 5) continue;
  rubble(
    x,
    x > 17 && x < 55 && z < 0 && z > -35
      ? -19
      : Math.abs(z + 53) < 11 ||
          Math.abs(x) < 12 ||
          Math.abs(z) < 12 ||
          (x > 70 && x < 102 && Math.abs(z) < 30) ||
          Math.abs(x - 93) < 11 ||
          Math.abs(x + 60) < 11 ||
          r < 30
        ? -11
        : -3.8,
    z,
    w,
    w * (0.32 + rand() * 0.54),
    w * 0.93,
  );
}
// Perimeter trusses and the wet working deck.
for (let i = 0; i < 96; i++) {
  const a = (tau * i) / 96,
    p = (r, y) => polar(r, y, a);
  box(...p(19, -0.21), 6.1, 0.42, 1.46, iron, -a);
  for (let r of [16.2, 21.72])
    box(...p(r, 0.008), 0.09, 0.016, 1.12, paint, -a);
  box(...p(19, 0.008), 5.95, 0.016, 0.045, dark, -a);
  if (i % 4 === 0) bar(p(21, -5), p(21, 0), 0.36);
  for (let r of [16, 22]) {
    if (
      (r === 16 && (i === 0 || i === 95)) ||
      (r === 22 &&
        (i <= 1 || i >= 94 || (i >= 46 && i <= 49) || (i >= 70 && i <= 73)))
    )
      continue;
    bar(p(r, 0), p(r, 1.08), 0.044, edge);
    for (let h of [0.49, 1.05])
      bar(p(r, h), polar(r, h, a + tau / 96), 0.038, h === 1.05 ? paint : iron);
  }
  if (i % 6 === 3) {
    bar(p(21.65, 0), p(21.65, 3.6), 0.083, iron);
    bar(p(21.65, 3.6), p(20.55, 3.6), 0.09, edge);
    lamp(...p(20.55, 3.45), 0.55, i % 12 === 3);
  }
}
for (let j = 0; j < 14; j++) {
  const y = -8 * j - 1;
  hoop(15.95, y, 0.26, iron);
  hoop(15.95, y - 0.56, 0.09, oxide);
  for (let i = 0; i < 32; i++) {
    const a = (tau * i) / 32;
    bar(
      polar(16, y, a),
      polar(16, y - 8, a),
      i % 4 ? 0.11 : 0.29,
      i % 4 ? iron : oxide,
    );
    if (i % 4 === 0) lamp(...polar(15.6, y, a), 0.65, j % 2 === 0, 7);
  }
}
// Two turns of actual metal treads inside the rock, 48 m below the deck.
const steps = 256,
  da = tau / 128;
for (let i = -2; i <= 284; i++) {
  const a = i * da,
    y = (-Math.max(0, Math.min(i, 256)) * 48) / steps;
  box(...polar(13.65, y - 0.1, a), 4.75, 0.2, 0.79, iron, -a);
  box(
    ...polar(13.65, y + 0.008, a + 0.02),
    4.69,
    0.018,
    0.046,
    i % 4 ? edge : paint,
    -a,
  );
  for (let r of [11.32, 15.92]) {
    if (r > 15 && i < 3) continue;
    if (r < 12 && (i < 2 || (i >= 254 && i < 258))) continue;
    const p = (h) => polar(r, y + h, a);
    if (i % 3 === 0) bar(p(0), p(1.02), 0.045, iron);
    for (let h of [0.96, -0.28])
      bar(
        p(h),
        polar(r, y + h - (i >= 0 && i < 256 ? 0.1875 : 0), a + da),
        h > 0 ? 0.05 : 0.13,
        h > 0 ? paint : dark,
      );
  }
  if (i % 8 === 0) {
    bar(polar(11.5, y - 0.32, a), polar(16, y - 3, a), 0.135, iron);
    lamp(...polar(11.23, y - 0.23, a), 0.24, i % 16 === 0, 3);
  }
}
for (let [i, y] of [
  [-2, 0],
  [284, -48],
])
  for (let h of [0.5, 1])
    bar(polar(11.3, y + h, i * da), polar(16, y + h, i * da), 0.058, paint);
// Suspended casing string and high pressure feed lines.
bar([0, -112, 0], [0, 49, 0], 2.05, dark);
for (let i = 0; i < 16; i++) {
  const a = (i * tau) / 16;
  bar(polar(2.06, -108, a), polar(2.06, 48, a), 0.18, i % 3 ? iron : oxide);
  bar(polar(5.5, -102, a), polar(5.5, 46, a), 0.048, edge);
}
for (let y = -104; y < 49; y += 4) {
  bar([0, y, 0], [0, y + 0.68, 0], 2.56, iron);
  hoop(2.56, y + 0.6, 0.075, edge, 24);
  if (y % 8 === 0) {
    bar([0, y - 0.65, 0], [0, y, 0], 3.12, oxide);
    for (let i = 0; i < 8; i++)
      lamp(...polar(3.14, y - 0.14, (i * pi) / 4), 0.66, false, 4);
  }
}
// Four tapered lattice legs carry two open hoist gantries.
for (let sx of [-1, 1])
  for (let sz of [-1, 1]) {
    const point = (y, u = 0, v = 0) => [
      sx * (15.1 - y * 0.157 + u),
      y,
      sz * (14.8 - y * 0.155 + v),
    ];
    box(...point(1), 4.1, 3, 4.1, dark);
    for (let u of [-1, 1])
      for (let v of [-1, 1])
        bar(point(0, u, v), point(52, u, v), 0.48, iron, true);
    for (let y = 0; y < 52; y += 4) {
      for (let s of [-1, 1]) {
        bar(point(y, -1, s), point(y + 4, 1, s), 0.16, edge, true);
        bar(point(y, s, 1), point(y + 4, s, -1), 0.18, oxide, true);
      }
      box(...point(y + 0.35), 3, 0.64, 3, iron);
      if (y % 8 === 0) lamp(...point(y + 1, 1.25, 0), 0.44, true);
    }
    bar(point(1, -1, -1), point(52, -1, -1), 0.58, oxide);
    for (let d of [0, 1.4]) {
      let end = [sx * (27 + d), -3, sz * 27];
      bar(point(46), end, 0.085, edge);
      box(...end, 2, 4, 2, dark);
    }
  }
for (let y of [11, 27, 43, 49]) {
  const span = 15 - y * 0.156;
  for (let s of [-1, 1]) {
    for (let swap of [true, false]) {
      let p = (t, h) => (swap ? [t, y + h, s * span] : [s * span, y + h, t]);
      for (let h of [0, 2.5]) bar(p(-span, h), p(span, h), 0.56, iron, true);
      for (let k = 0; k < 10; k++)
        bar(
          p(span * (k / 5 - 1), (k % 2) * 2.5),
          p(span * ((k + 1) / 5 - 1), ((k + 1) % 2) * 2.5),
          0.21,
          edge,
          true,
        );
      for (let t of [-0.65, 0, 0.65]) {
        lamp(...p(span * t, -0.63), 1.22, y === 27, 11);
        beam(...p(span * t, -0.69), 13, 3.6, y === 27);
      }
    }
  }
}
for (let y of [41, 46, 51]) {
  box(0, y, 0, 18, 1.4, 16, iron);
  for (let i = -7; i <= 7; i += 2) box(i, y, 0, 0.52, 1.82, 16.6, oxide);
}
for (let s of [-1, 1]) {
  bar([-7, 48, s * 4], [7, 48, s * 4], 1.62, dark);
  for (let x = -6; x <= 6; x++)
    bar([x, 48, s * 4], [x + 0.16, 48, s * 4], 1.81, edge);
  bar([s * 7, 51, 6], [s * 7, 59, 6], 0.13, iron);
  lamp(s * 7, 59, 6, 0.4, true, 6);
}
box(13.6, 12.25, 0, 1, 3.4, 10, dark);
stencil(14.13, 12.25, 0, "C — 07", 8, pi / 2);
// Outer service spine on the level landing beyond the last tread.
for (let i = 262; i <= 282; i += 4) {
  const a = i * da;
  box(...polar(15.82, -46.72, a), 0.41, 2.54, 2.22, dark, -a);
  for (let j of [-1, 1]) {
    const b = a + j * 0.062;
    bar(polar(15.56, -48, b), polar(15.56, -44.94, b), 0.083, oxide);
    bar(polar(15.56, -44.94, b), polar(14.09, -44.94, b), 0.09, iron);
  }
  for (let j = 0; j < 6; j++)
    box(...polar(15.54, -47.29 + j * 0.133, a), 0.13, 0.086, 1.16, edge, -a);
  box(...polar(15.48, -46.16, a), 0.12, 0.51, 1.19, iron, -a);
  if (i === 266)
    stencil(...polar(15.39, -46.16, a), "C 07   /   −48", 1.12, -a - pi / 2);
  else
    for (let j = -2; j <= 2; j++)
      box(
        ...polar(15.39, -46.16, a + j * 0.013),
        0.08,
        0.19,
        0.12,
        j ? oxide : paint,
        -a,
      );
  lamp(...polar(14.42, -45.06, a), 1.2, i % 8 === 2, 4);
  beam(...polar(14.42, -45.13, a), 3, 1.51, i % 8 === 2);
}
