import { Reflector } from "three/addons/objects/Reflector.js";
import * as T from "three";
import {
  scene,
  add,
  box,
  bar,
  iron,
  edge,
  dark,
  pi,
  oxide,
  paint,
  stencil,
} from "./kit.js";
import { white, amber, led } from "./furnish.js";
import { stalls, sides } from "./schedule.mjs";
const china = 0xdbd7c7,
  sea = 0x416963,
  slate = 0x2c434a,
  ink = 0x12191b,
  chrome = 0x9aadb0;
const upright = (x, y, z, h, r, m) => bar([x, y, z], [x, y + h, z], r, m);
const bowl = new T.LatheGeometry(
  [
    [0.132, 0],
    [0.169, 0.002],
    [0.233, 0.025],
    [0.277, 0.074],
    [0.292, 0.113],
    [0.293, 0.124],
    [0.289, 0.131],
    [0.279, 0.133],
    [0.273, 0.13],
    [0.268, 0.118],
    [0.258, 0.089],
    [0.235, 0.066],
    [0.181, 0.039],
    [0.085, 0.023],
    [0.028, 0.022],
  ].map(([r, y]) => new T.Vector2(r, y)),
  48,
);
const faucet = new T.TubeGeometry(
  new T.CatmullRomCurve3(
    [
      [0, 0],
      [0, 0.23],
      [0.04, 0.313],
      [0.155, 0.348],
      [0.245, 0.313],
      [0.273, 0.224],
    ].map(([x, y]) => new T.Vector3(x, y, 0)),
  ),
  26,
  0.021,
  20,
  false,
);
export function sanitation() {
  box(-39.25, -0.156, 0, 10.5, 0.28, 12.8, dark);
  for (let i = 0; i < 15; i++)
    for (let j = 0; j < 16; j++)
      box(
        -34.35 - 0.7 * i,
        -0.024,
        -6 + j * 0.8,
        0.691,
        0.046,
        0.792,
        (i + j) % 2 ? iron : 0x525e60,
      );
  box(-39.25, 3.56, 0, 10.5, 0.24, 12.8, dark);
  box(-44.5, 1.79, 0, 0.21, 3.62, 12.86, iron);
  for (const s of sides) {
    box(-39.25, 1.8, s * 6.4, 10.5, 3.61, 0.2, slate);
    box(-34, 1.78, s * 4.18, 0.26, 3.6, 4.55, iron);
    for (const h of [0.21, 1.96, 2.44, 2.71])
      bar([-34, h, 6 * s], [-44.4, h, 6 * s], h < 2 ? 0.05 : 0.09, edge);
    for (let i = 0; i < 6; i++) {
      const x = -34.095 - 1.89 * i;
      box(x, 1.17, 4.8 * s, 0.076, 2.12, 3.04, sea);
      for (const v of [3.33, 5.9]) upright(x, 0, s * v, 2.33, 0.064, chrome);
    }
    bar([-34.14, 2.295, 3.34 * s], [-43.62, 2.295, 3.34 * s], 0.06, chrome);
    box(-39.2, 0.01, s * 2.87, 10.1, 0.02, 0.154, dark);
    for (let j = 0; j < 110; j++)
      box(-34.33 - j * 0.09, 0.028, s * 2.87, 0.04, 0.016, 0.15, edge);
    for (let i = 0; i < 3; i++) {
      const x = -35.6 - i * 3.35;
      box(x, 3.26, s * 1.67, 2.46, 0.29, 0.61, slate);
      box(x, 3.096, s * 1.67, 2.23, 0.049, 0.282, white);
      box(x, 3.17, s * 4.41, 2.97, 0.38, 0.83, iron);
      for (let j = 0; j < 12; j++)
        box(x - 0.86 + j * 0.15, 2.958, s * 4.41, 0.085, 0.09, 0.68, ink);
    }
    // A recessed janitorial bay and two waste streams
    box(-44.05, 1.21, s * 4.72, 0.68, 2.42, 2.86, dark);
    for (let j = 0; j < 4; j++) {
      box(-43.78, 0.22 + j * 0.535, s * 5.25, 0.52, 0.06, 1.38, edge);
      for (let i = 0; i < 4; i++)
        upright(
          -43.71,
          0.26 + j * 0.535,
          s * (4.83 + 0.285 * i),
          0.29,
          0.124,
          j === 1 ? sea : china,
        );
    }
    for (let j = 0; j < 3; j++) {
      const z = (3.69 + 0.261 * j) * s;
      upright(-43.62, 0.175, z, 1.87, 0.032, edge);
      box(-43.62, 0.124, z, 0.29, 0.223, 0.195, j ? paint : china);
    }
    for (let i = 0; i < 2; i++) {
      const z = (2.61 + i * 0.425) * s;
      box(-43.31, 0.345, z, 0.402, 0.69, 0.396, iron);
      box(-43.31, 0.698, z, 0.42, 0.07, 0.41, i ? sea : oxide);
      box(-43.31, 0.74, z, 0.244, 0.032, 0.24, ink);
    }
    box(-44.04, 1.47, 2.89 * s, 0.533, 0.72, 0.482, dark);
    box(-43.834, 1.14, 2.89 * s, 0.095, 0.232, 0.325, china);
  }
  for (const { s, x, open } of stalls) {
    const Z = (v) => v * s;
    const B = (u, y, v, w, h, d, c) => box(x + u, y, Z(v), w, h, d, c);
    B(0, 0.889, 5.98, 0.674, 0.772, 0.41, china);
    B(0, 1.299, 5.94, 0.142, 0.039, 0.087, chrome);
    upright(x, 0.013, Z(5.45), 0.34, 0.228, china);
    upright(x, 0.349, Z(5.39), 0.096, 0.343, china);
    upright(x, 0.447, Z(5.39), 0.024, 0.311, ink);
    upright(x, 0.471, Z(5.39), 0.013, 0.233, slate);
    B(0, 0.752, 5.748, 0.578, 0.57, 0.064, china);
    for (const a of sides) {
      B(a * 0.757, 1.17, 3.32, 0.366, 2.106, 0.091, slate);
      B(a * 0.566, 1.178, 3.31, 0.049, 2.151, 0.135, edge);
    }
    if (open) {
      B(-0.551, 1.143, 3.881, 0.067, 2.008, 1.071, sea);
      B(-0.495, 1.13, 4.291, 0.089, 0.16, 0.125, edge);
    } else {
      B(0, 1.143, 3.315, 1.106, 2.023, 0.081, sea);
      B(0.392, 1.151, 3.247, 0.186, 0.116, 0.056, chrome);
      B(0.393, 1.154, 3.213, 0.105, 0.045, 0.02, oxide);
    }
    B(0.635, 1.46, 3.246, 0.098, 0.128, 0.048, open ? led : oxide);
    // Roll, sheet end, brush cup and pedal bin
    B(0.887, 0.854, 4.923, 0.117, 0.244, 0.303, iron);
    bar(
      [x + 0.756, 0.853, Z(4.819)],
      [x + 0.756, 0.853, Z(5.048)],
      0.112,
      china,
    );
    B(0.65, 0.754, 4.941, 0.014, 0.202, 0.181, china);
    upright(x + 0.557, 0.01, Z(5.87), 0.317, 0.091, slate);
    upright(x + 0.557, 0.304, Z(5.87), 0.32, 0.019, chrome);
    B(-0.616, 0.227, 5.49, 0.28, 0.443, 0.319, dark);
    B(-0.616, 0.456, 5.49, 0.295, 0.038, 0.328, edge);
    B(0, 3.366, 5.33, 0.582, 0.097, 0.166, amber);
  }
  // One planar reflection behind the six bolted mirror frames.
  const mirror = new Reflector(new T.PlaneGeometry(4.88, 1.135), {
    textureWidth: 768,
    textureHeight: 512,
    clipBias: 0.003,
    color: 0x98a9ac,
  });
  mirror.rotation.y = pi / 2;
  mirror.position.set(-44.318, 1.753, 0);
  mirror.userData.vanity = true;
  scene.add(mirror);
  box(-44.009, 0.817, 0, 0.769, 0.103, 4.97, edge);
  for (let i = 0; i < 6; i++) {
    const z = -2.05 + 0.82 * i;
    add(bowl, [-43.94, 0.868, z], [0.849, 1, 1.053], china, 0);
    upright(-43.94, 0.871, z, 0.021, 0.034, dark);
    upright(-43.94, 0.892, z, 0.004, 0.018, chrome);
    for (const h of [0.234, 0.673, 0.776])
      upright(-43.941, h, z, 0.026, 0.069, iron);
    upright(-44.227, 0.869, z, 0.038, 0.057, iron);
    add(faucet, [-44.227, 0.903, z], [1, 1, 1], chrome, 0);
    upright(-44.227, 0.895, z, 0.116, 0.043, chrome);
    upright(-43.954, 1.108, z, 0.038, 0.028, iron);
    bar([-44.227, 0.965, z], [-44.166, 1.032, z + 0.084], 0.014, chrome);
    upright(-43.941, 0.191, z, 0.624, 0.058, edge);
    bar([-43.94, 0.191, z], [-44.37, 0.191, z], 0.057, iron);
    box(-44.26, 1.721, z - 0.392, 0.12, 1.258, 0.047, iron);
    box(-44.13, 2.41, z, 0.278, 0.128, 0.774, dark);
    box(-43.977, 2.41, z, 0.048, 0.078, 0.697, white);
    if (i % 2 === 0) {
      upright(-43.877, 0.865, z + 0.401, 0.224, 0.065, sea);
      upright(-43.877, 1.085, z + 0.401, 0.061, 0.021, chrome);
      box(-43.833, 1.15, z + 0.401, 0.117, 0.036, 0.032, china);
    }
  }
}
