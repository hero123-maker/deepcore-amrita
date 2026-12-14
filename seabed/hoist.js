import * as T from "three";
import {
  bar,
  box,
  flush,
  scene,
  panel,
  pi,
  iron,
  edge,
  dark,
  paint,
} from "./kit.js";
import { lift } from "./lift.mjs";
const black = 0x111b20,
  sides = [-1, 1],
  lamp = new T.Color(3.1, 3.6, 3.7);
function batch(group, build) {
  flush();
  const start = scene.children.length;
  build();
  flush();
  group.add(...scene.children.slice(start));
}
// A pair of folding lattice gates. The leaves concertina into pockets at the jambs.
function lattice(parent, x, z, turn, half) {
  const frame = new T.Group(),
    leaves = [];
  parent.add(frame);
  frame.position.set(x, 0, z);
  frame.rotation.y = turn ? pi / 2 : 0;
  for (const s of sides) {
    const leaf = new T.Group();
    frame.add(leaf);
    leaves.push(leaf);
    leaf.position.z = s * half;
    batch(leaf, () => {
      const P = (u, h, d = 0) => [d, h, -s * u * half];
      for (const h of [0.24, 1.05, 2.19])
        box(...P(0.5, h), 0.07, 0.065, half, paint);
      for (let i = 0; i <= 6; i++) {
        const u = i / 6;
        box(...P(u, 1.2), 0.056, 2.08, 0.04, i === 6 ? paint : iron);
        for (const h of [0.42, 1.18, 1.94])
          bar(P(u, h, -0.052), P(u, h, 0.052), 0.027, edge);
        if (i === 6) continue;
        for (const a of sides)
          for (let j = 0; j < 2; j++) {
            const h = 0.29 + j * 0.93;
            bar(
              P(u, h + (a > 0 ? 0.91 : 0), a * 0.035),
              P(u + 1 / 6, h + (a < 0 ? 0.91 : 0), a * 0.035),
              0.012,
              edge,
              true,
            );
          }
      }
    });
  }
  return (amount) => {
    for (const o of leaves) o.scale.z = 0.105 + 0.895 * amount;
  };
}
function readout(parent, x, z, carrier) {
  const board = panel(
    x,
    1.56,
    z,
    1.07,
    0.424,
    pi / 2,
    (g, w, h) => {
      const moving = carrier ? parent.userData.travel : lift.busy;
      const accent = moving ? "#ffb15c" : "#89e2d8";
      g.fillStyle = "#07151a";
      g.fillRect(0, 0, w, h);
      g.fillStyle = accent;
      g.fillRect(0, 0, 13, h);
      g.font = "bold 48px monospace";
      g.fillText(
        carrier ? "B3   /   TRANSFER" : "C7   /   DRILL HOIST",
        50,
        78,
      );
      g.fillStyle = "#f6f5e8";
      g.font = "bold 86px Barlow,sans-serif";
      const state = carrier
        ? parent.userData.status
        : lift.elapsed < 3
          ? "GATES CLOSING"
          : lift.elapsed < 13
            ? "IN MOTION"
            : lift.elapsed < 15
              ? "BRAKING"
              : "DOCKING";
      g.fillText(moving ? state : "[ E ]   DEPART", 48, 207, 918);
      g.fillStyle = accent;
      g.font = "bold 57px monospace";
      const depth = carrier ? -parent.position.y : -lift.y;
      g.fillText(depth.toFixed(1) + " M", 50, 322);
      g.fillText(carrier ? "BERTA" : lift.speed.toFixed(1) + " M/S", 568, 322);
      g.fillRect(50, 360, 920, 6);
    },
    512,
    true,
  );
  parent.add(board);
}
export function fitHoist(cage) {
  const gate = lattice(cage, 10.256, 0, false, 1.374);
  const cables = [];
  for (const s of sides)
    for (const x of [7.47, 9.73]) {
      const cable = new T.Mesh(
        new T.CylinderGeometry(0.034, 0.034, 1, 12),
        new T.MeshStandardMaterial({ color: 0x62737b, metalness: 0.55 }),
      );
      cable.position.set(x, 0, s * 1.18);
      scene.add(cable);
      cables.push(cable);
      bar([x, 5.82, s * 1.18], [x, 5.82, s * 1.78], 0.138, iron);
    }
  batch(cage, () => {
    box(7.005, 1.47, 0, 0.102, 2.9, 2.82, dark);
    box(7.072, 1.53, 0, 0.076, 1.053, 1.52, iron);
    box(7.135, 1.56, 0, 0.107, 0.569, 1.23, black);
    box(7.167, 2.444, 0, 0.17, 0.083, 1.55, lamp);
    for (let i = -5; i <= 5; i++)
      box(7.109, 0.61, i * 0.174, 0.07, 0.56, 0.052, iron);
    for (const s of sides) {
      for (const x of [7.47, 9.73]) {
        bar([x, 3.09, s * 1.18], [x, 3.39, s * 1.18], 0.102, iron);
        bar([x, 3.27, s * 1.18], [x, 3.33, s * 1.18], 0.126, paint);
      }
      for (const x of [7, 10.22]) {
        for (const h of [0.18, 2.68]) {
          const u = x === 7 ? x + 0.28 : x - 0.28;
          box(u, h, s * 1.468, 0.442, 0.35, 0.199, iron);
          bar([u, h, s * 1.54], [u, h, s * 1.77], 0.135, black);
          bar([u, h, s * 1.77], [u, h, s * 1.805], 0.09, edge);
          bar([u, h, s * 1.32], [u, h, s * 1.46], 0.085, paint);
        }
      }
      for (const d of [-1, 1]) {
        const z = s * 1.389;
        bar(
          [8.6 + d * 1.52, 2.14, z],
          [8.6 + d * 0.92, 2.86, z],
          0.071,
          iron,
          true,
        );
        box(8.6 + d * 1.36, 1.42, z, 0.093, 2.86, 0.13, dark);
      }
      box(8.6, 0.442, s * 1.372, 3.05, 0.78, 0.073, iron);
      for (let j = 0; j < 14; j++) {
        const x = 7.3 + j * 0.2;
        box(x, 0.429, s * 1.327, 0.145, 0.543, 0.023, dark);
        box(x, 0.049, s * 1.219, 0.086, 0.022, 0.276, paint);
      }
      for (let i = 0; i < 5; i++)
        bar(
          [7.08, 1.32 + i * 0.203, s * 1.4],
          [10.18, 1.32 + i * 0.203, s * 1.4],
          0.012,
          edge,
        );
      for (let i = 0; i < 7; i++)
        bar(
          [7.38 + i * 0.41, 0.83, s * 1.4],
          [7.38 + i * 0.41, 2.77, s * 1.4],
          0.016,
          iron,
        );
      for (const z of [0.875, 1.187]) {
        bar([7.104, 1.083, s * z], [7.104, 2.065, s * z], 0.038, paint);
        for (const h of [1.093, 2.054])
          bar([6.99, h, s * z], [7.129, h, s * z], 0.057, rubberTone);
      }
    }
    for (let i = 0; i < 10; i++)
      box(8.42, 0.019, (i - 4.5) * 0.216, 2.46, 0.023, 0.187, iron);
  });
  readout(cage, 7.194, 0, false);
  return () => {
    gate(lift.gate);
    for (const c of cables) {
      const low = lift.y + 3.31;
      c.position.y = (5.82 + low) / 2;
      c.scale.y = 5.82 - low;
    }
  };
}
const rubberTone = 0x222b30;
export function fitCarrier(car) {
  const end = lattice(car, 1.735, 0, false, 1.42);
  const side = lattice(car, 0, -1.43, true, 1.684);
  batch(car, () => {
    for (const s of sides) {
      box(-1.712, 1.329, s * 0.99, 0.159, 2.59, 0.16, iron);
      box(-1.709, 1.59, s * 0.73, 0.17, 0.733, 0.187, dark);
      bar(
        [-1.716, 0.22, s * 1.4],
        [-1.716, 1.229, s * 0.735],
        0.064,
        iron,
        true,
      );
      for (const x of [-1.37, 1.37]) {
        box(x, -0.153, s * 1.014, 0.55, 0.197, 0.279, iron);
        bar([x, -0.137, s * 0.927], [x, -0.137, s * 1.123], 0.118, black);
        bar([x, -0.137, s * 1.121], [x, -0.137, s * 1.157], 0.071, paint);
        bar([x, 2.703, -1.413], [x, 2.703, 1.413], 0.073, iron, true);
      }
      for (let i = 0; i < 9; i++)
        box(-1.44 + i * 0.36, 0.013, s * 1.143, 0.174, 0.02, 0.125, paint);
    }
    box(-1.62, 1.59, 0, 0.158, 0.582, 1.29, iron);
    box(-1.533, 1.56, 0, 0.063, 0.48, 1.147, black);
    box(0, 2.807, 0, 3.58, 0.063, 2.93, dark);
    for (let i = -3; i <= 3; i++)
      box(i * 0.454, 2.659, 0, 0.071, 0.103, 2.734, iron);
    for (const z of [-0.76, 0.76]) box(0, 2.569, z, 2.975, 0.059, 0.098, lamp);
  });
  readout(car, -1.495, 0, true);
  return (p) => {
    const t = p.trip || 0;
    car.userData.travel = !!(p.travel || p.call || (t > 0 && t < 25));
    car.userData.status =
      t < 2
        ? "AIRLOCK"
        : t < 10
          ? "VERTICAL TRANSIT"
          : t < 13
            ? "EQUALIZING"
            : "IN TRANSIT";
    end(T.MathUtils.smoothstep(t, 0, 1.89));
    side(1 - T.MathUtils.smoothstep(t, 23.9, 25));
  };
}
