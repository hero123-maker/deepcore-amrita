import { sill } from "./sill.js";
import { gateSound } from "./sound.js";
import "./pressure.js";
import { fascia } from "./outfit.js";
import * as T from "three";
import { doorMode } from "./decks.mjs";
import {
  entryRooms,
  sealedSpoke,
  rooms,
  portals,
  fittings,
  gear,
  crew,
} from "./layout.mjs";
import { lift } from "./lift.mjs";
import {
  box,
  bar,
  lamp,
  beam,
  scene,
  panel,
  stencil,
  leafSkin,
  pi,
  tau,
  iron,
  dark,
  paint,
  edge,
  oxide,
  mat,
} from "./kit.js";
const ivory = 0xcad2c8,
  rubber = 0x192128,
  teal = 0x416970;
function bridge(north, end, label) {
  const pt = (d, h, u) => (north ? [u, h, -d] : [-d, h, u]);
  for (let d = 22; d < end; d++) {
    box(
      ...pt(d + 0.5, -0.17, 0),
      north ? 5.6 : 0.98,
      0.34,
      north ? 0.98 : 5.6,
      iron,
    );
    for (let s of [-1, 1]) {
      box(
        ...pt(d + 0.5, 0.012, s * 1.7),
        north ? 0.09 : 0.98,
        0.022,
        north ? 0.98 : 0.09,
        paint,
      );
      if (d % 2 === 0) bar(pt(d, 0, s * 2.65), pt(d, 1.08, s * 2.65), 0.06);
      if (d % 4 === 0) {
        bar(pt(d, -5, s * 2.45), pt(d, 0, s * 2.45), 0.2);
        lamp(...pt(d, 0.42, s * 2.53), 0.3, d % 8 === 0, 2);
      }
    }
  }
  for (let s of [-1, 1]) {
    for (let h of [0.55, 1.08])
      bar(
        pt(22, h, s * 2.65),
        pt(end, h, s * 2.65),
        0.05,
        h > 1 ? paint : iron,
      );
    bar(pt(22, -0.46, s * 3.2), pt(end, -0.46, s * 3.2), 0.4, oxide);
  }
  arch(pt, north ? 0 : pi / 2, label);
}
function arch(pt, a, label) {
  for (let s of [-1, 1]) {
    bar(pt(23, 0, s * 2.48), pt(23, 4.44, s * 2.48), 0.23, iron, true);
    lamp(...pt(22.8, 2.92, s * 2.48), 0.26, false, 3);
  }
  box(...pt(23, 3.87, 0), a ? 0.35 : 5.2, 1.14, a ? 5.2 : 0.35, dark);
  stencil(...pt(22.79, 3.87, 0), label, 4.82, a);
  stencil(...pt(23.21, 3.87, 0), "CENTRAL", 4.82, a + pi);
}
bridge(true, 33, "ALPHA");
bridge(false, 40, "DELTRA");
for (const {
  bounds: [l, r, t, b],
  ports,
} of rooms) {
  const x = (l + r) / 2,
    z = (t + b) / 2;
  box(x, -0.28, z, r - l, 0.4, b - t, dark);
  box(x, 4.8, z, r - l, 0.36, b - t, iron);
  for (let i = l; i < r; i += 2)
    for (let j = t; j < b; j += 2) {
      box(i + 1, -0.06, j + 1, 1.98, 0.12, 1.98, iron);
      if (l !== 80 && l !== 64 && (i - l) % 6 === 0 && (j - t) % 6 === 0) {
        box(i + 1, 4.5, j + 1, 2.2, 0.28, 0.65, rubber);
        lamp(i + 1, 4.3, j + 1, 1.95, z > 0, 4);
      }
    }
  ports.forEach((gate, k) => {
    const turn = k < 2,
      pos = [l, r, t, b][k],
      start = turn ? t : l,
      end = turn ? b : r;
    const place = (u, h) => (turn ? [pos, h, u] : [u, h, pos]);
    for (let [a, c] of gate === null
      ? [[start, end]]
      : [
          [start, gate - 2],
          [gate + 2, end],
        ]) {
      if (c <= a) continue;
      box(
        ...place((a + c) / 2, 2.4),
        turn ? 0.29 : c - a,
        4.8,
        turn ? c - a : 0.29,
        iron,
      );
      for (let y of [0.26, 3.6, 4.08])
        bar(place(a, y), place(c, y), 0.21, y === 3.6 ? iron : dark);
      for (let d = a + 0.38; d < c; d += 2)
        box(
          ...place(d, 2.3),
          turn ? 0.55 : 0.21,
          4.6,
          turn ? 0.21 : 0.55,
          dark,
        );
    }
  });
}
scene.add(new T.HemisphereLight(0xbfe6f4, 0x556570, 1.33));
const key = new T.DirectionalLight(0xf6ebcf, 2.1);
key.position.set(7, 11, 5);
scene.add(key);
const leaves = [];
function moving(parent, x, y, z, w, h, d, c) {
  const m = new T.Mesh(
    new T.BoxGeometry(w, h, d),
    new T.MeshStandardMaterial({ color: c, roughness: 0.53, metalness: 0.26 }),
  );
  m.position.set(x, y, z);
  parent.add(m);
  return m;
}
for (const [x, z, turn, title, back] of portals) {
  sill(x, 0, z, turn, 1, x === 64 && z === 0);
  const room = entryRooms.find((r) => r.x === x && r.z === z);
  if (room) {
    const sign = room.s;
    const tx = x - sign * 1.67;
    box(tx, 1.43, z - sign * 0.435, 0.547, 0.768, 0.155, dark);
    box(tx, 1.176, z - sign * 0.519, 0.323, 0.039, 0.027, edge);
    panel(
      tx,
      1.52,
      z - sign * 0.517,
      0.477,
      0.466,
      sign > 0 ? pi : 0,
      (ctx, w, h) => {
        ctx.fillStyle = "#071820";
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = room.state === "SEALED" ? "#ff896d" : "#96e9e4";
        ctx.font = "bold 94px monospace";
        ctx.fillText(room.zone, 61, 196);
        ctx.fillRect(61, 286, 898, 12);
        ctx.font = "bold 132px sans-serif";
        ctx.fillText(
          room.state === "OPEN"
            ? "UNLOCKED"
            : room.state === "SEALED"
              ? "FLOOD LOCK"
              : "[ E ] ACCESS",
          61,
          638,
          882,
        );
      },
      384,
      true,
    );
  }
  const a = turn ? pi / 2 : 0;
  const span =
    z === -53 || z === -24 || z === -20 || (x === 93 && z === -10)
      ? 3.22
      : 2.43;
  box(x, 3.71, z, span * 2, 2.58, 0.65, dark, a);
  for (const side of [-1, 1]) {
    const q = (side * (span + 2.15)) / 2;
    box(
      x + (turn ? 0 : q),
      1.29,
      z + (turn ? q : 0),
      span - 2.15,
      2.58,
      0.56,
      dark,
      a,
    );
  }
  for (let s of [-1, 1]) {
    const u = turn ? 0 : s * 1.67,
      v = turn ? s * 1.67 : 0;
    box(x + u, 1.65, z + v, 1.03, 3.3, 0.72, iron, a);
    box(x + u, 1.66, z + v, 0.083, 3.32, 0.79, iron, a);
    lamp(x + u, 2.51, z + v, 0.3, false, 2);
    stencil(
      x + (turn ? s * 0.352 : 0),
      2.85,
      z + (turn ? 0 : s * 0.352),
      s === 1 ? title : back,
      1.73,
      a + (s === 1 ? 0 : pi),
      sealedSpoke(x, z) ? (x === 0 ? "A1" : "D1") : undefined,
    );
    const leaf = new T.Group();
    scene.add(leaf);
    leaf.rotation.y = a;
    leaf.scale.set(0.606, 0.78, 1);
    moving(leaf, 0, 1.56, 0, 1.96, 3.12, 0.23, 0x293d44);
    for (let side of [-1, 1]) {
      moving(
        leaf,
        0,
        1.45,
        0.125 * side,
        1.63,
        2.49,
        0.05,
        0x536468,
      ).material.map = leafSkin();
      moving(leaf, 0, 2.01, 0.164 * side, 1.44, 0.43, 0.04, 0x081519);
      moving(leaf, 0, 1.99, 0.19 * side, 1.16, 0.16, 0.03, 0x35616c);
      moving(leaf, -s * 0.86, 1.53, 0.158 * side, 0.065, 2.93, 0.05, 0xe6a354);
      for (let h of [0.34, 1.33, 2.78])
        moving(leaf, 0, h, 0.165 * side, 1.8, 0.1, 0.06, 0x172328);
    }
    for (let side of [-1, 1]) {
      for (let k of [-1, 1]) {
        moving(leaf, k * 0.69, 1.47, side * 0.19, 0.066, 2.42, 0.05, 0x253135);
        for (let h of [0.42, 1.46, 2.55])
          moving(
            leaf,
            k * 0.69,
            h,
            0.224 * side,
            0.075,
            0.075,
            0.043,
            0x95a19d,
          );
      }
      for (let h of [0.62, 0.75, 0.88, 1.01])
        moving(leaf, 0, h, 0.176 * side, 1.04, 0.065, 0.05, 0x142126);
      moving(leaf, 0, 1.46, 0.202 * side, 0.51, 0.067, 0.048, 0xcf8337);
    }
    leaves.push({ leaf, x, z, s, turn, room });
  }
}
export function doors(p) {
  for (const { leaf, x, z, s, turn, room } of leaves) {
    if (room) room.state = doorMode(room, p, p.x, p.z);
    const offset =
      s *
      (0.59 +
        1.18 *
          T.MathUtils.smoothstep(
            ((turn && z === 0) || (!turn && x === 0) ? 3.8 : 5.3) -
              Math.hypot(p.x - x, p.z - z),
            0,
            2.1,
          ));
    const open =
      (room && room.state !== "OPEN" && Math.abs(p.z - z) >= 0.53) ||
      sealedSpoke(x, z) ||
      (x === 64 && z === 0 && (!p.suited || p.travel || p.trip))
        ? s * 0.59
        : offset;
    if (s === 1 && !p.site) gateSound(leaf, (open - 0.59) / 1.18);
    leaf.position.set(x + (turn ? 0 : open), 0, z + (turn ? -open : 0));
  }
}
// Instruments have physical consoles, recessed glass and distinct instrument faces.
function instrument(x, y, z, w, a = 0, plot = false) {
  const screen = panel(
    x,
    y,
    z,
    w,
    w * 0.56,
    a,
    (g, W, H, time) => {
      g.fillStyle = "#081e26";
      g.fillRect(0, 0, W, H);
      g.fillStyle = "#63c6c6";
      g.fillRect(0, 0, W, 68);
      g.fillStyle = "#0b2228";
      g.font = "35px Barlow, sans-serif";
      g.fillText(
        plot ? "AMRITA    /    BATHYMETRY" : "AMRITA    /    ACOUSTIC ARRAY",
        20,
        48,
      );
      g.strokeStyle = "#234450";
      g.lineWidth = 2;
      for (let i = 0; i < 22; i++) {
        g.beginPath();
        g.moveTo(i * 36, 82);
        g.lineTo(i * 36, H);
        g.stroke();
      }
      for (let i = 0; i < 13; i++) {
        g.beginPath();
        g.moveTo(12, 90 + i * 36);
        g.lineTo(756, 90 + i * 36);
        g.stroke();
      }
      for (let j = 0; j < 19; j++) {
        g.strokeStyle = j === 9 ? "#ffb362" : "#69dede";
        g.lineWidth = j === 9 ? 6 : 2;
        g.beginPath();
        for (let i = 0; i < 420; i++) {
          const t = (i * tau) / 419,
            r =
              (j + 3) *
              (10 + Math.sin(t * 5 + j * 0.11 + time) + Math.cos(t * 3) * 2);
          const u = plot ? 385 + 1.48 * r * Math.cos(t) : 20 + i * 1.72,
            v = plot
              ? 318 + r * Math.sin(t)
              : 129 +
                j * 20 +
                Math.sin(i * 0.06 + j * 0.2 - time * 3) * 13 +
                Math.sin(i * 0.2 - time * 5) * (7 + 3 * Math.sin(time + j));
          g.lineTo(u, v);
        }
        g.stroke();
      }
      for (let i = 0; i < 10; i++) {
        g.fillStyle = i % 4 ? "#5fc3bf" : "#fba64b";
        g.fillRect(
          785,
          95 + i * 46,
          144 - i * 10 + 32 * Math.cos(time * 2 + i),
          11,
        );
        g.fillStyle = "#466573";
        g.fillRect(785, 112 + i * 46, 191, 7);
      }
      const scan = 20 + (((time % 4) + 4) % 4) * 180;
      g.fillStyle = "#72f5ef55";
      g.fillRect(scan, 85, 4, 443);
    },
    1024,
    true,
  );
  if (plot) screen.rotation.x = -pi / 2;
}
function bench(x, z, kind) {
  const table = kind === "chart" || kind === "decon";
  box(x, 0.44, z, table ? 2.8 : 3.6, 0.88, 1.15, dark);
  box(x, 0.92, z, table ? 4 : 3.9, 0.14, 1.63, edge);
  if (kind === "chart") {
    box(x, 1, z, 3.3, 0.05, 1.54, rubber);
    instrument(x, 1.035, z, 2.65, 0, true);
    for (let u of [-1, 1]) {
      bar([x + u * 1.8, 0.97, z], [x + u * 1.8, 4.6, z], 0.047, dark);
      lamp(x + u * 1.7, 2.84, z, 0.42, false, 3);
    }
  }
  if (kind === "decon") {
    const wash = x > -60;
    for (const side of [-1, 1]) {
      const X = x + side * 1.73;
      bar([X, 0.99, z], [X, 2.46, z], 0.062, iron);
      box(X, 1.16, z, 0.23, 0.31, 0.21, paint);
    }
    box(x, 2.45, z, 3.72, 0.19, 0.43, dark);
    lamp(x, 2.31, z, 1.17, false, 2);
    if (wash) {
      box(x, 1, z, 3.17, 0.05, 1.24, rubber);
      for (let i = -15; i <= 15; i++)
        box(x + i * 0.099, 1.033, z, 0.035, 0.038, 1.21, iron);
      for (let u of [-1, 0, 1]) {
        bar([x + u, 2.41, z], [x + u, 2.13, z], 0.058, edge);
        bar([x + u, 2.13, z], [x + u, 2.05, z], 0.144, dark);
        bar([x + u, 1.05, z], [x + u, 1.45, z], 0.21, iron);
        bar([x + u, 1.45, z], [x + u, 1.52, z], 0.237, oxide);
      }
    } else {
      const face = z > 0 ? -1 : 1;
      box(x, 1.48, z - 0.066 * face, 1.612, 0.941, 0.121, rubber);
      box(x, 1.006, z, 1.41, 0.039, 0.348, iron);
      for (const side of [-1, 1]) {
        for (let j = 0; j < 4; j++)
          box(
            x + side * 0.783,
            1.24 + j * 0.136,
            z - 0.002 * face,
            0.027,
            0.066,
            0.018,
            edge,
          );
        box(x + side * 0.62, 1.951, z, 0.256, 0.036, 0.176, dark);
      }
      instrument(x, 1.48, z, 1.52, z > 0 ? pi : 0);
      box(x, 1.48, z + (z > 0 ? 0.04 : -0.04), 1.59, 0.96, 0.07, dark);
      for (let u of [-1, 1])
        for (let j = 0; j < 3; j++) {
          const X = x + u * 1.27,
            Z = z + 0.42 * (j - 1);
          bar([X, 1, Z], [X, 1.58, Z], 0.143, teal);
          bar([X, 1.58, Z], [X, 1.64, Z], 0.106, edge);
        }
    }
  }
  if (kind === "scope") {
    const s = z === -48 ? -1 : 1;
    for (let j of [-1, 1]) {
      const X = x + j * 0.94;
      box(X, 1.51, z - s * 0.48, 1.86, 1.11, 0.18, dark);

      box(X, 1, z + 0.23 * s, 1.54, 0.078, 0.55, rubber);
      for (let k = 0; k < 12; k++)
        for (let t = 0; t < 3; t++)
          box(
            X + k * 0.111 - 0.63,
            1.05,
            z + s * (0.06 + t * 0.13),
            0.091,
            0.055,
            0.1,
            k === 11 ? paint : edge,
          );
    }
  }
}
for (const [kind, x, z] of fittings) {
  if (kind === "suit" || kind === "work" || kind === "winch") continue;
  else if (kind === "bunk") {
    for (let y of [0.43, 1.86]) {
      box(x, y, z, 2.93, 0.16, 1.54, iron);
      box(x, y + 0.18, z, 2.79, 0.22, 1.41, teal);
      box(x - 1, y + 0.36, z, 0.56, 0.16, 1.12, ivory);
      for (let s of [-1, 1])
        bar(
          [x + s * 1.41, 0, z + 0.72],
          [x + s * 1.41, 3.4, z + 0.72],
          0.057,
          edge,
        );
      lamp(x - 1, y + 0.81, z - 0.65, 0.38, true, 1.3);
    }
  } else if (kind === "tools") {
    box(x, 0.53, z, 5.95, 1.06, 1.85, dark);
    box(x, 1.1, z, 6, 0.12, 1.9, edge);
    box(x, 1.86, z - 0.72, 5.96, 1.56, 0.15, iron);
    for (let i = 0; i < 12; i++) {
      let X = x - 2.64 + 0.48 * i;
      bar([X, 1.55, z - 0.53], [X, 2.12, z - 0.53], 0.045, edge);
      box(X, 1.65, z - 0.53, 0.128, 0.32, 0.14, i % 2 ? oxide : dark);
      bar([X - 0.11, 2.12, z - 0.53], [X + 0.11, 2.12, z - 0.53], 0.08, rubber);
    }
    lamp(x, 2.71, z - 0.61, 4.5);
  } else bench(x, z, kind);
}

// Caged personnel hoist, independent of the helical stairs.
const cage = new T.Group();
scene.add(cage);
for (let s of [-1, 1]) {
  for (let x of [7, 10.22]) {
    bar([x, -52, s * 1.69], [x, 6, s * 1.69], 0.145, iron);
    moving(cage, x, 1.58, s * 1.44, 0.13, 3.4, 0.13, 0x657980);
  }
  for (let y of [0.18, 0.62, 1.09, 2.77])
    moving(cage, 8.6, y, s * 1.42, 3.4, 0.087, 0.09, 0xab7939);
  moving(cage, 8.6, 2.88, s * 1.12, 2.43, 0.065, 0.08, 0xadffff);
  for (let y of [0, -48]) {
    bar([10.42, y, s * 1.02], [10.42, y + 3.44, s * 1.02], 0.09, paint);
    bar([10.4, y + 1, s * 1.04], [11.35, y + 1, s * 1.04], 0.054, paint);
    lamp(10.53, y + 2.1, s * 1.03, 0.23, true, 2);
  }
}
for (let y of [0, -48]) {
  box(10.94, y - 0.13, 0, 1.18, 0.26, 2.14, iron);
  box(10.43, y + 3.24, 0, 0.27, 0.72, 2.89, dark);
  box(10.48, y + 1.3, 0.989, 0.21, 0.39, 0.21, dark);
  lamp(10.61, y + 1.34, 0.99, 0.1, true, 0.55);
}
box(8.6, 6, 0, 4, 0.44, 4, iron);
for (let x of [7.42, 9.78]) bar([x, 6, 1.56], [x, -52, 1.56], 0.045, dark);
moving(cage, 8.6, -0.19, 0, 3.58, 0.37, 3.1, 0x424f55);
moving(cage, 8.6, 3.02, 0, 3.53, 0.23, 3.1, 0x283740);
for (let j = 0; j < 17; j++)
  moving(cage, 7 + j * 0.2, 0.006, 0, 0.034, 0.014, 2.9, 0x19282b);
for (let h of [0.15, 0.58, 1.05, 2.38])
  moving(cage, 6.97, h, 0, 0.115, 0.1, 3, 0xa87536);
const gate = moving(cage, 10.32, 2.8, 0, 0.1, 0.12, 2.83, 0xd69e4a);
export function moveCage() {
  cage.position.y = lift.y;
  for (const [y, rail] of landingGates)
    rail.position.y = y + (lift.y === y ? 2.67 : 1.04);
  gate.position.y = lift.riding ? 1 : 2.8;
}
// Deck contact shading anchored to the same footprints as the equipment.
const shadowTexture = document.createElement("canvas");
shadowTexture.width = shadowTexture.height = 128;
const ctx = shadowTexture.getContext("2d");
ctx.filter = "blur(12px)";
ctx.fillStyle = "#000";
ctx.fillRect(21, 21, 86, 86);
const shadowMat = new T.MeshBasicMaterial({
  map: new T.CanvasTexture(shadowTexture),
  transparent: true,
  opacity: 0.84,
  depthWrite: false,
});
for (const [, x, z, w, d] of [
  ...fittings,
  ...gear,
  ...crew.map(([x, z]) => ["rack", x, z, 1.18, 1.54]),
]) {
  const shade = new T.Mesh(new T.PlaneGeometry(w * 1.76, d * 2.2), shadowMat);
  shade.position.set(x, 0.008, z);
  shade.rotation.x = -pi / 2;
  scene.add(shade);
}
for (const {
  bounds: [l, r, t, b],
  ports,
} of rooms) {
  for (let x = l + 2; x < r; x += 4) {
    box(x, 4.56, (t + b) / 2, 0.32, 0.41, b - t, dark);
    for (let z = t + 2; z < b; z += 4) box(x, 4.31, z, 0.53, 0.18, 0.83, iron);
  }
  for (let j = 0; j < 3; j++) {
    for (let z of [t + 1.8 + j * 0.38, b - 1.8 - j * 0.38]) {
      bar(
        [l, 4.12, z],
        [r, 4.12, z],
        j === 1 ? 0.17 : 0.104,
        j === 1 ? oxide : dark,
      );
      for (const side of [-1, 1]) {
        const from = side === 1 ? l : r;
        const collar = (d, D, radius, c) =>
          bar(
            [from + side * d, 4.12, z],
            [from + side * D, 4.12, z],
            radius,
            c,
          );
        const rad = j === 1 ? 0.17 : 0.104;
        collar(0.09, 0.31, rad + 0.057, dark);
        collar(0.31, 0.376, rad + 0.045, edge);
        collar(0.376, 0.48, rad + 0.022, rubber);
      }
      for (let x = l + 2; x < r; x += 4)
        bar([x, 4.12, z], [x + 0.12, 4.12, z], 0.195, edge);
    }
  }
  for (let y of [0.15, 0.81, 2.98]) {
    for (let k = 0; k < 4; k++) {
      const q = k < 2 ? [l + 0.33, r - 0.33][k] : [t + 0.33, b - 0.33][k - 2];
      const a = k < 2 ? t : l,
        c = k < 2 ? b : r;
      for (let i = a; i < c; i++) {
        if (
          (ports[k] !== null && Math.abs(i + 0.5 - ports[k]) < 2.4) ||
          (l === 80 && k === 2 && i >= 90)
        )
          continue;
        if (k < 2) box(q, y, i + 0.5, 0.11, 0.11, 1, dark);
        else box(i + 0.5, y, q, 1, 0.11, 0.11, dark);
      }
    }
  }
}
for (let s of [-1, 1]) {
  box(-5 + s * 1.8, 1.42, -48, 0.634, 0.495, 0.736, dark);
  box(-5 + s * 1.8, 1.68, -48, 0.64, 0.042, 0.742, edge);
  box(-5 + s * 1.8, 4.48, -47.84, 0.674, 0.323, 0.648, dark);
  for (let j = 0; j < 3; j++) {
    const curve = (t) => [
      -5 + s * 1.8 + Math.sin(4 * t + j) * 0.21,
      4.38 - t * 2.77,
      -48 + 0.16 * j + Math.sin(5 * t) * 0.21,
    ];
    for (const t of [0, 1]) {
      const [X, Y, Z] = curve(t);
      bar([X, Y - 0.09, Z], [X, Y + 0.14, Z], 0.044, iron);
    }
    for (let i = 0; i < 16; i++)
      bar(curve(i / 16), curve((i + 1) / 16), 0.026, rubber);
  }
}
for (let x of [-69.47, -50.53])
  for (let z of [-4, 4]) {
    box(x, 1.1, z, 0.42, 2.2, 2.3, teal);
    for (let i = 0; i < 4; i++)
      box(x, 1.1, z - 0.9 + i * 0.6, 0.52, 2.07, 0.55, iron);
  }

stencil(76.19, 1.68, -3.57, "ALPHA   →", 1.5, pi / 2);
for (let i = 0; i < 96; i++) {
  const a = (tau * i) / 96;
  box(
    17.28 * Math.cos(a),
    0.026,
    17.28 * Math.sin(a),
    0.081,
    0.024,
    1.11,
    paint,
    -a,
  );
}
// Hydraulic service benches fixed to the bulkheads
function workshop(x, z, w, s) {
  const at = (u, y, v) => [x + u, y, z + s * v];
  box(...at(0, 0.941, 0), w, 0.092, 1.32, edge);
  box(...at(0, 1.84, 0.54), w, 0.052 + 1.8, 0.14, dark);
  box(...at(0, 2.71, 0.13), w, 0.14, 0.97, iron);
  lamp(...at(0, 2.59, -0.23), w * 0.57, s < 0, 3);
  beam(...at(0, 2.51, -0.23), 1.67, 1.43, s < 0);
  for (const sign of [-1, 1]) {
    const u = sign * w * 0.33;
    for (const k of [-1, 1]) {
      const X = u + k * w * 0.118;
      bar(at(X, 0.003, -0.513), at(X, 0.067, -0.513), 0.093, rubber);
      bar(at(X, 0.056, -0.513), at(X, 0.122, -0.513), 0.069, iron);
      bar(at(X, 0.94, -0.674), at(X, 0.94, -0.656), 0.019, dark);
    }
    box(...at(u, 0.841, -0.612), w * 0.273, 0.046, 0.071, rubber);
    bar(
      at(sign * w * 0.47, 3.72, 0.36),
      at(sign * w * 0.47, 4.58, 0.36),
      0.074,
      iron,
    );
    for (const h of [1.026, 2.49, 3.79, 4.42])
      bar(
        at(sign * w * 0.47, h - 0.037, 0.36),
        at(sign * w * 0.47, h + 0.037, 0.36),
        0.114,
        edge,
      );
    box(...at(u, 0.47, 0), w * 0.31, 0.91, 1.18, dark);
    for (let i = 0; i < 4; i++) {
      box(
        ...at(u, 0.18 + i * 0.2, -0.601),
        w * 0.29,
        0.171,
        0.04,
        i === 3 ? teal : iron,
      );
      box(...at(u, 0.22 + i * 0.2, -0.638), w * 0.16, 0.035, 0.06, edge);
    }
    bar(
      at(sign * w * 0.47, 1, 0.36),
      at(sign * w * 0.47, 3.85, 0.36),
      0.072,
      oxide,
    );
  }
  box(...at(-0.19 * w, 1.82, 0.31), w * 0.41, w * 0.223, 0.27, iron);
  fascia(
    ...at(-0.19 * w, 1.82, 0.159),
    w * 0.37,
    -s,
    x === 72.7
      ? "ROV LINK"
      : x === 82.45
        ? "SERVO"
        : x === 78.6
          ? "COMMS"
          : "DRIVE",
    Math.floor(x) % 11,
  );
  const mid = w * 0.11 + 0.45 - 0.23;
  box(...at(mid, 1.026, 0.02), 1.166, 0.081, 0.246, rubber);
  box(...at(mid, 1.071, 0.02), 1.127, 0.022, 0.218, iron);
  for (let i = 0; i < 6; i++) {
    const u = w * 0.11 + i * 0.18;
    bar(at(u, 1.51, 0.36), at(u, 2.34, 0.36), 0.035, edge);
    box(...at(u, 2.325, 0.382), 0.118, 0.122, 0.193, dark);
    for (const h of [1.822, 2.257])
      bar(at(u, h - 0.019, 0.36), at(u, h + 0.019, 0.36), 0.054, edge);
    box(...at(u, 1.65, 0.29), 0.113, 0.26, 0.14, i % 2 ? teal : oxide);
    const lower = u - 0.23;
    bar(at(lower, 1.08, 0.02), at(lower, 1.115, 0.02), 0.066, edge);
    bar(at(lower, 1.115, 0.02), at(lower, 1.175, 0.02), 0.041, rubber);
    bar(at(u, 1.47, 0.29), at(u, 1.55, 0.29), 0.047, iron);
    const path = (t) => {
      const bend = t * t * (3 - 2 * t);
      return at(
        u - 0.23 * bend,
        1.51 - 0.36 * t,
        0.29 - 0.27 * bend - 0.062 * Math.sin(pi * t) ** 2,
      );
    };
    for (let j = 0; j < 10; j++)
      bar(path(j * 0.1), path((j + 1) * 0.1), 0.022, i % 3 ? rubber : paint);
  }
  for (let i = 0; i < 3; i++) {
    const u = w * 0.35 - i * 0.31;
    bar(at(u, 1, -0.35), at(u, 1.28 - i * 0.061, -0.35), 0.121, dark);
    const top = 1.28 - i * 0.061;
    bar(at(u, 0.987, -0.35), at(u, 1.011, -0.35), 0.144, rubber);
    bar(at(u, top - 0.011, -0.35), at(u, top + 0.014, -0.35), 0.096, iron);
    bar(at(u, top + 0.014, -0.35), at(u, top + 0.018, -0.35), 0.064, rubber);
    for (let k = 0; k < 6; k++) {
      const X = u + 0.079 * Math.sin((k * pi) / 3),
        Z = -0.35 + 0.079 * Math.cos((k * pi) / 3);
      bar(at(X, top + 0.012, Z), at(X, top + 0.02, Z), 0.008, edge);
    }
    for (const h of [1.033, 1.24 - i * 0.061])
      bar(at(u, h, -0.35), at(u, h + 0.027, -0.35), 0.146, edge);
  }
  box(...at(-w * 0.24, 1.04, -0.34), 0.82, 0.095, 0.38, blackCase);
  for (let j = 0; j < 9; j++)
    box(
      ...at(-w * 0.24 - 0.32 + 0.08 * j, 1.096, -0.34),
      0.054,
      0.023,
      0.23,
      j % 4 ? iron : oxide,
    );
}
const blackCase = 0x19252b;
for (const [kind, x, z, w] of fittings)
  if (kind === "work" && x !== 67 && x !== 92.5) workshop(x, z, w, 1);
for (const s of [-1, 1])
  for (const x of [78.6, 82.6, 86.6])
    if (s < 0 ? x === 86.6 : x === 78.6) workshop(x, s * 8.91, 3.89, s);
for (let i = 0; i < 2; i++) {
  const x = 67 + i * 2;
  box(x, 0.32, 7.9, 0.36, 0.64, 1.81, oxide);
  box(x, 1.02, 7.9, 0.21, 1.01, 1.05, iron);
  bar([x - 0.09, 1.12, 7.9], [x + 0.09, 1.12, 7.9], 0.83, iron);
  bar([x - 0.31, 1.12, 7.9], [x + 0.31, 1.12, 7.9], 0.28, oxide);
}
for (let j = 0; j < 23; j++)
  bar(
    [67.1 + j * 0.078, 1.12, 7.9],
    [67.17 + j * 0.078, 1.12, 7.9],
    0.612,
    j % 4 ? dark : iron,
  );
bar([65.1, 3.62, 7.9], [75, 3.62, 7.9], 0.18, paint, true);
for (let x of [68, 72]) {
  lamp(x, 3.34, 7.9, 1.8, false, 5);
  beam(x, 3.24, 7.9, 3.26, 1.7, false);
}
stencil(95.79, 1.61, 0, "←  ALPHA     SUIT  →", 1.93, -pi / 2);
const landingGates = [];
for (const y of [0, -48])
  landingGates.push([
    y,
    moving(scene, 10.58, y + 1, 0, 0.12, 0.16, 1.94, 0xd19a46),
  ]);
for (const s of [-1, 1]) {
  for (let y = -51; y < 5; y += 4) {
    bar([7, y, s * 1.88], [10.22, y, s * 1.88], 0.096, iron, true);
    bar([7, y, s * 1.88], [10.22, y + 4, s * 1.88], 0.076, edge, true);
  }
  bar([8.6, 6, s * 1.72], [8.6, -52, s * 1.72], 0.044, dark);
  for (const z of [1.52, 1.68])
    bar([8.6, 5.45, s * z], [8.6, 5.45, s * (z + 0.13)], 0.46, oxide);
  bar([7, 5.19, s * 1.72], [10.22, 5.19, s * 1.72], 0.14, iron, true);
}
