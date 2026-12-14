import { fitLeaf, engage } from "./bulkhead.js";
import { sill } from "./sill.js";
import { doorMode } from "./decks.mjs";
import { soft } from "./upholstery.js";
import { gateSound } from "./sound.js";
import { conduit } from "./conduit.js";
import { buildWing } from "./wing.js";
import { divide, services } from "./services.js";
import { belongings } from "./belongings.js";
import { sanitation } from "./sanitary.js";
import * as T from "three";
import {
  sites,
  levels,
  rise,
  code,
  local,
  getPlan,
  world,
  boundaries,
} from "./decks.mjs";
import {
  scene,
  flush,
  box,
  bar,
  pi,
  stencil,
  iron,
  edge,
  paint,
  oxide,
  dark,
  mat,
  panel,
} from "./kit.js";
import { furnish, white, amber, led } from "./furnish.js";
const leaves = [],
  cores = [],
  ink = 0x10191b;
function segment(s, y, build) {
  const start = scene.children.length,
    first = leaves.length;
  build();
  flush();
  const group = new T.Group();
  group.add(...scene.children.slice(start));
  scene.add(group);
  group.position.set(s.x, y, s.z);
  group.rotation.y = s.turn ? pi / 2 : 0;
  group.userData.gates = leaves.splice(first);
  return group;
}
function gate(
  x,
  z,
  y,
  turn,
  title,
  back,
  span = 2,
  badge,
  boundary,
  scale = 1.26,
) {
  const sy = scale >= 1.42 ? 1.3 : 1.21;
  sill(x, y, z, turn, scale, false, sy);
  span /= scale;
  const angle = turn ? pi / 2 : 0,
    P = (u, h, v = 0) => (turn ? [x + v, h + y, z + u] : [x + u, h + y, z + v]);
  const B = (u, h, v, w, H, d, c) =>
    box(...P(u * scale, h * sy, v), w * scale, H * sy, d, c, angle);
  B(0, (4.8 / sy + 2.39) / 2, 0, span * 2, 4.8 / sy - 2.39, 0.32, dark);
  for (const a of [-1, 1]) {
    B((a * (span + 1.18)) / 2, 1.23, 0, span - 1.18, 2.46, 0.35, iron);
    B(a * 1.237, 1.203, 0, 0.092, 2.406, 0.39, paint);
    B(a * 1.38, 2.06, 0, 0.136, 0.493, 0.4, led);
    for (const side of [-1, 1]) {
      B(a * 1.82, 1.192, side * 0.379, 1.29, 2.38, 0.041, iron);
      B(a * 1.175, 1.2, side * 0.192, 0.042, 2.4, 0.078, 0x0b1013);
      B(a * 1.268, 1.208, side * 0.215, 0.154, 2.41, 0.084, dark);
      B(a * 1.298, 1.208, side * 0.26, 0.031, 2.41, 0.028, edge);
      for (const h of [0.21, 0.48, 1.71, 2.26]) {
        B(a * 1.25, h, side * 0.259, 0.125, 0.101, 0.038, iron);
        bar(
          P(a * 1.25 * scale, h * sy, side * 0.271),
          P(a * 1.25 * scale, h * sy, side * 0.297),
          0.024,
          edge,
        );
      }
    }
    B(0, 2.438, a * 0.223, 2.6, 0.091, 0.135, iron);
    B(0, 2.485, a * 0.267, 1.71, 0.025, 0.054, edge);
    stencil(
      ...P(0, 2.764 * sy, 0.19 * a),
      a === 1 ? title : back,
      1.94 * scale,
      angle + (a === 1 ? 0 : pi),
      badge,
    );
    const leaf = new T.Group();
    leaf.userData.boundary = boundary;
    leaf.scale.set(scale, sy, 1);
    leaf.rotation.y = angle;
    scene.add(leaf);
    fitLeaf(leaf, turn ? -a : a);
    leaves.push({ leaf, x, y, z, a, turn });
  }
}
function stairs(site) {
  for (const k of levels) {
    const y = k * rise;
    gate(
      0,
      0,
      y,
      true,
      k ? site.id + " " + code(k) + "  /  ENTRY" : "L1  TRANSFER",
      k ? "STAIRS  /  " + code(k) : site.name + "  /  STAIRS",
      2.69,
      site.id + code(k),
      boundaries(site, k)[0],
    );
    box(1.495, y - 0.095, 0, 3.01, 0.19, 5.4, iron);
    for (const s of [-1, 1]) {
      box(4.9, y + 2.34, s * 2.698, 9.8, 4.8, 0.197, dark);
      box(1.49, y + 1.54, s * 2.55, 2.9, 2.97, 0.14, iron);
      box(1.5, y + 2.63, s * 2.37, 1.42, 0.095, 0.27, s === 1 ? amber : white);
      const go = k - s;
      stencil(
        1.52,
        y + 1.67,
        s * 2.465,
        site.id +
          " " +
          code(k) +
          "   /   " +
          (levels.includes(go) ? (s < 0 ? "UP " : "DOWN ") + code(go) : "END"),
        1.86,
        s > 0 ? pi : 0,
        site.id + code(k),
      );
    }
    box(9.78, y + 2.34, 0, 0.21, 4.8, 5.4, iron);
    box(9.618, y + 3.54, 0, 0.13, 0.28, 4.5, white);
    if (k < 2) {
      box(8.48, y + 2.295, 0, 2.59, 0.21, 5.39, iron);
      box(5.1, y + 2.34, 0, 4.2, 4.8, 0.096, dark);
      for (let s of [-1, 1]) {
        const h = s < 0 ? 0 : rise;
        for (let i = 0; i < 14; i++) {
          const elevation = y + h - (s * (i + 1) * rise) / 28;
          box(
            3.15 + i * 0.3,
            elevation - 0.095,
            s * 1.338,
            0.3,
            0.19,
            2.61,
            iron,
          );
          box(
            3.15 + i * 0.3 + s * 0.114,
            elevation + 0.004,
            s * 1.338,
            0.064,
            0.012,
            2.51,
            i % 4 ? edge : paint,
          );
        }
        for (let z of [s * 0.13, s * 2.46]) {
          bar([3, y + h + 1, z], [7.2, y + 3.4, z], 0.046, paint);
          for (let i = 0; i <= 4; i++) {
            const v = y + h - s * i * 0.6;
            bar(
              [3 + i * 1.05, v - 0.12, z],
              [3 + i * 1.05, v + 1, z],
              0.037,
              edge,
            );
          }
        }
      }
    } else box(4.91, y + 4.64, 0, 9.8, 0.22, 5.4, iron);
    if (k === 2 || k === -4)
      box(3, y + 1.48, k === 2 ? -1.35 : 1.35, 0.14, 2.96, 2.7, iron);
  }
}
function roomShell(r, i, boundary) {
  const { x, s, zone, label } = r;
  services(r);
  const reader = { room: r, mode: "READY" };
  const tx = x - s * 2.32;
  const point = (y, v) => [tx, y, s * (2 - v - 0.366)];
  box(...point(1.48, 0.103), 0.715, 1.004, 0.062, dark);
  for (const a of [-1, 1])
    for (const h of [1.036, 1.924]) {
      const bolt = (d) => [tx + 0.316 * a, h, s * (2 - d - 0.366)];
      bar(bolt(0.135), bolt(0.207), 0.018, edge);
    }
  for (const a of [-1, 1]) {
    const pos = (h) => [tx + a * 0.039, h, s * 1.508];
    bar(pos(0.429), pos(1.016), 0.024, dark);
    for (const h of [0.456, 0.882, 0.962])
      bar(pos(h), pos(h + 0.043), 0.033, edge);
  }
  box(tx, 0.386, s * 1.498, 0.228, 0.113, 0.122, iron);
  soft(point(1.48, 0.193), 0.685, 0.938, 0.172, dark);
  soft(point(1.595, 0.284), 0.611, 0.581, 0.055, 0x10191e);
  box(...point(1.18, 0.29), 0.44, 0.084, 0.064, iron);
  box(...point(1.18, 0.324), 0.355, 0.022, 0.01, edge);
  panel(
    ...point(1.595, 0.316),
    0.55,
    0.51,
    s < 0 ? 0 : pi,
    (g, w, h) => {
      const sealed = reader.mode === "SEALED";
      const c = sealed
        ? "#ff8665"
        : reader.mode === "OPEN"
          ? "#a5f5cb"
          : "#77d5da";
      g.fillStyle = "#07151c";
      g.fillRect(0, 0, w, h);
      g.fillStyle = c;
      g.fillRect(53, 62, 62, 14);
      g.font = "bold 56px monospace";
      g.fillText(zone, 153, 90);
      g.fillStyle = "#ebeee9";
      g.font = "bold 97px sans-serif";
      g.fillText(label.toUpperCase(), 53, 270, 913);
      g.fillStyle = c;
      g.font = "bold 109px sans-serif";
      g.fillText(
        sealed
          ? "EMERGENCY"
          : reader.mode === "OPEN"
            ? "UNLOCKED"
            : "[ E ]  ACCESS",
        53,
        555,
        908,
      );
      g.fillRect(53, 664, 909, 5);
      g.font = "bold 59px monospace";
      g.fillText(
        sealed
          ? "FLOOD LOCK"
          : reader.mode === "OPEN"
            ? "PASSAGE CLEAR"
            : "ENTRY CONTROL",
        53,
        837,
      );
    },
    384,
    true,
  );
  const firstLeaf = leaves.length;
  for (let a of [-1, 1]) box(x + 3.75 * a, 2.3, s * 2, 3.5, 4.6, 0.235, iron);
  gate(
    x,
    s * 2,
    0,
    false,
    s < 0 ? label.toUpperCase() : zone,
    s > 0 ? label.toUpperCase() : zone,
    2.04,
    zone.slice(0, 3),
    boundary,
    1.42,
  );
  for (const g of leaves.slice(firstLeaf)) g.reader = reader;
  box(x - 5.5, 2.31, s * 9, 0.207, 4.69, 14, iron);
  if (!r.annex) box(x, 2.31, s * 16, 11, 4.7, 0.23, dark);
  for (let a of [-1, 1]) {
    box(x + a * 1.19, 0.02, s * 9, 0.056, 0.024, 13.54, paint);
    for (let j = 0; j < 4; j++)
      bar(
        [x + a * (3.6 + j * 0.319), 3.83, s * 2],
        [x + a * (3.6 + j * 0.319), 3.83, s * 16],
        0.097,
        j === 1 ? oxide : dark,
      );
    for (let j = 0; j < 6; j++)
      box(x + 5.32 * a, 1.92, s * (3.31 + j * 2.22), 0.19, 3.78, 1.988, dark);
  }
  for (let j = 0; j < 5; j++) {
    const z = s * (3.23 + j * 2.79);
    box(x, 4.25, z, 10.98, 0.454, 0.324, dark);
    for (let a of [-1, 1])
      box(x + a * 3.51, 3.608, z, 1.354, 0.06, 0.171, j % 2 ? white : amber);
  }
}
// Recessed service raceway and floor drainage alongside the clear walking lane.
function laneMarks(site, k) {
  // Leave the gate stroke clear. Draw paint chips and trolley scuffs once per floor.
  for (let j = 0; j < 3; j++) {
    const x = -6 - j * 11;
    const mark = panel(
      x,
      0.004,
      0,
      3.54,
      9,
      0,
      (ctx, w, h) => {
        let seed = site.id.charCodeAt(0) * 99 + k * 11 + j;
        function random() {
          seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
          return seed / 4294967296;
        }
        ctx.fillStyle = "#bcb7a4";
        ctx.textAlign = "center";
        ctx.font = "bold 94px Barlow,sans-serif";
        ctx.fillText(site.id + code(k) + "   /   0" + (j + 1), w / 2, 310);
        ctx.lineWidth = 12;
        ctx.strokeStyle = "#bcb7a4";
        for (const row of [120, 173]) {
          ctx.beginPath();
          ctx.moveTo(w / 2 - 108, row + 40);
          ctx.lineTo(w / 2, row);
          ctx.lineTo(w / 2 + 108, row + 40);
          ctx.stroke();
        }
        for (const side of [45, w - 45]) {
          ctx.fillStyle = "#be924c";
          for (let y = h - 168; y < h - 35; y += 39)
            ctx.fillRect(side - 40, y, 80, 18);
          for (let y = 400; y < h - 250; y += 106)
            ctx.fillRect(side - 4, y, 8, 33);
        }
        ctx.globalCompositeOperation = "destination-out";
        for (let i = 0; i < 9200; i++)
          ctx.fillRect(
            w * random(),
            random() * (i < 6000 ? 340 : h),
            1 + random() * 6,
            1 + random() * 3,
          );
        ctx.globalCompositeOperation = "source-over";
        ctx.strokeStyle = "rgba(14,21,24,.22)";
        for (let i = 0; i < 48; i++) {
          const y = random() * h,
            u = w * (0.27 + 0.46 * (i % 2)) + random() * 37;
          ctx.lineWidth = 1 + random() * 5;
          ctx.beginPath();
          ctx.moveTo(u, y);
          ctx.lineTo(u + random() * 9, y + random() * 370);
          ctx.stroke();
        }
      },
      768,
    );
    mark.rotation.order = "YXZ";
    mark.rotation.set(-pi / 2, pi / 2, 0);
    mark.material.transparent = true;
    mark.material.depthWrite = false;
    mark.material.opacity = 0.51;
  }
}
function trimPassage() {
  conduit(-34, 0, 34, false, 3, [0, 11.5, 22.5, 34]);
  for (const s of [-1, 1]) {
    box(-17, 0.007, s * 2.425, 33.94, 0.017, 0.287, 0x10191e);
    for (const d of [-1, 1])
      box(-17, 0.02, s * 2.425 + d * 0.141, 33.94, 0.028, 0.019, edge);
    for (let i = 0; i < 423; i++)
      box(-0.12 - i * 0.08, 0.014, s * 2.425, 0.033, 0.019, 0.26, iron);
    for (const mid of [-2.65, -9.34, -13.72, -20.3, -24.65, -31.41]) {
      for (const h of [0.18, 0.31, 2.82, 2.96]) {
        box(mid, h, s * 2.833, 3.17, 0.095, 0.096, h < 1 ? dark : iron);
      }
      for (const d of [-1, 1]) {
        const x = mid + 1.39 * d;
        box(x, 1.46, s * 2.84, 0.094, 2.86, 0.094, dark);
        box(x, 1.46, s * 2.782, 0.043, 2.86, 0.045, iron);
        for (const y of [0.4, 1.34, 2.33])
          bar([x, y, s * 2.77], [x, y, s * 2.74], 0.022, edge);
      }
    }
    for (let j = 0; j < 11; j++) {
      const x = -1.51 - j * 3;
      for (let i = 0; i < 3; i++) {
        const z = s * (0.55 + i * 0.102);
        for (let k = 0; k < 10; k++) {
          const p = (t) => [
            x - 0.21 - t * 2.58,
            3.81 - (0.22 + i * 0.061) * Math.sin(t * pi),
            z,
          ];
          bar(p(k / 10), p((k + 1) / 10), 0.03, i === 1 ? iron : 0x11171a);
        }
      }
    }
  }
}
function deck(s, k) {
  const { rooms, cuts, items } = getPlan(s, k);
  box(-17, -0.216, 0, 34, 0.3, 34, dark);
  box(-17, 4.626, 0, 34, 0.275, 34, dark);
  for (let x = -33; x < 0; x += 2)
    for (let z = -16; z < 17; z += 2)
      box(x, -0.054, z, 1.98, 0.104, 1.984, iron);
  for (let x of [-33.75, -0.25])
    for (let s of [-1, 1]) box(x, 2.3, s * 3, 0.51, 4.6, 0.25, iron);
  for (let x of [-34, 0])
    for (let a of [-1, 1]) box(x, 2.31, a * 10, 0.243, 4.73, 14, iron);
  for (const x of [-34, 0])
    for (const a of [-1, 1]) box(x, 2.3, a * 2.82, 0.24, 4.6, 0.52, iron);
  sanitation();
  trimPassage();
  laneMarks(s, k);
  gate(
    -34,
    0,
    0,
    true,
    "WASHROOM",
    "RETURN",
    3.08,
    s.id + code(k),
    boundaries(s, k).at(-1),
  );
  for (let a of [-1, 1]) {
    box(-17, 0.016, a * 1.84, 33.95, 0.025, 0.074, paint);
  }
  for (let j = 0; j < 11; j++) {
    box(-1.51 - j * 3, 3.98, 0, 0.38, 0.34, 6, iron);
    box(-1.51 - j * 3, 3.745, 0, 0.19, 0.09, 1.62, white);
  }
  const links = boundaries(s, k);
  for (let g of cuts)
    gate(
      g.x,
      0,
      0,
      true,
      g.label,
      "RETURN",
      3,
      s.id + code(k),
      links.find((e) => e.id === g.zone + "-END"),
      1.45,
    );
  // Keep all furniture, fixtures and moving leaves in their room's local frame.
  flush();
  for (const side of [-1, 1]) {
    const start = scene.children.length,
      first = leaves.length;
    rooms.forEach((r, i) => {
      if (r.s === side)
        roomShell(
          r,
          i,
          links.find((e) => e.to === r.zone),
        );
    });
    if (side === 1 && rooms[5].annex) buildWing(s, k, gate, links);
    items.forEach((it, i) => {
      const r = rooms.find((r) => r.zone === it.zone);
      if ((r?.s ?? Math.sign(it.z)) !== side) return;
      if (it.type === "personal") belongings(it);
      else if (it.type === "partition") divide(it);
      else furnish(it, i, r?.kind, r?.label);
    });
    flush();
    const bank = new T.Group();
    bank.position.z = side;
    bank.add(...scene.children.slice(start));
    scene.add(bank);
    for (const g of leaves.slice(first)) g.bank = side;
  }
}
let main, active;
export function initialize() {
  main = new T.Group();
  main.add(...scene.children.filter((o) => !o.isLight));
  scene.add(main);
  for (const site of sites) cores.push(segment(site, 0, () => stairs(site)));
}
function animate(group, u, v, h, p) {
  for (const g of group.userData.gates) {
    const dx = u - g.x,
      dz = v - (g.bank || 0) - g.z;
    const delta = Math.hypot(
      g.turn ? dx : dz,
      Math.max(0, Math.abs(g.turn ? dz : dx) - g.leaf.scale.x * 1.14),
    );
    if (g.reader) g.reader.mode = doorMode(g.reader.room, p, u, v - g.bank);
    const request =
      g.a *
      g.leaf.scale.x *
      (0.594 +
        ((!g.reader || g.reader.mode === "OPEN" || delta < 0.42) &&
        Math.abs(h - g.y) < 0.22
          ? 1.22 * T.MathUtils.smoothstep(2.19 - delta, 0, 0.91)
          : 0));
    const shift =
      g.a *
      g.leaf.scale.x *
      (0.594 +
        1.26 *
          engage(g.leaf, (Math.abs(request) / g.leaf.scale.x - 0.594) / 1.22));
    if (g.a === 1 && group.visible)
      gateSound(g.leaf, (shift / g.leaf.scale.x - 0.594) / 1.22);
    g.leaf.position.set(
      g.x + (g.turn ? 0 : shift),
      g.y,
      g.z + (g.turn ? shift : 0),
    );
  }
}
function release() {
  if (!active) return;
  scene.remove(active.group);
  active.group.traverse((o) => {
    if (o.userData.sharedDoor) return;
    if (o.userData.vanity) o.dispose();
    if (o.geometry && !o.isInstancedMesh) o.geometry.dispose();
    if (o.isInstancedMesh) o.dispose();
    else if (o.material) {
      if (o.material.map) o.material.map.dispose();
      o.material.dispose();
    }
  });
  active = null;
}
export function deckView(p, overview) {
  const site = p.site;
  const [u, v] = site ? local(site, p.x, p.z) : [0, 0];
  main.visible = !site || (p.y === 0 && u < 2.22);
  mat.uniforms.inDeck.value = +!main.visible;
  for (let i = 0; i < 3; i++) {
    const s = sites[i],
      g = cores[i],
      [x, z] = local(s, p.x, p.z);
    g.visible =
      !overview && (site ? s === site : Math.abs(z) < 47 && x < 0 && x > -8);
    if (g.visible) animate(g, x, z, p.y);
  }
  const k = Math.round(p.y / rise);
  if (active && (active.s !== site || active.k !== k)) release();
  if (site && k && Math.abs(p.y - k * rise) < 1.31) {
    if (!active)
      active = {
        s: site,
        k,
        group: segment(site, k * rise, () => deck(site, k)),
      };
    for (const o of active.group.children)
      if (o.userData.vanity) o.visible = u < -31 && Math.abs(v) < 7;
    animate(active.group, u, v, p.y - k * rise, p);
  }
}
export function preview(p, hash) {
  if (hash === "#landing") {
    const site = sites[0];
    const [x, z] = world(site, 1.06, 0);
    Object.assign(p, { x, z, site });
    return -pi / 2;
  }
  if (hash === "#passage") {
    const site = sites[0];
    const [x, z] = world(site, -1.51, 0);
    Object.assign(p, { x, z, site, y: rise });
    return pi / 2;
  }
  const wings = {
    "#aegis": [2, -3, 0, 6, 0.24],
    "#vault": [2, -3, 6, 16, 0.43],
    "#suite": [0, 1, 3, 3, -0.14],
    "#commons": [0, 1, 0, 38, -0.09],
    "#wing": [0, 1, 0, 1, -0.08],
  };
  if (wings[hash]) {
    const [i, k, u, v, tilt] = wings[hash],
      site = sites[i],
      [x, z] = world(site, u - 28, v + 17);
    Object.assign(p, { x, z, site, y: k * rise, tilt });
    return hash === "#suite"
      ? -pi / 2
      : hash === "#vault"
        ? pi + 0.46
        : pi + (site.turn ? pi / 2 : 0);
  }
  const poses = {
    "#galley": [-6, -10.84, 0, -0.1, sites[0], -3],
    "#bakery": [-17, 10.84, pi, -0.1, sites[0], -3],
    "#escape": [-28, 6, pi + 0.59, -0.19, sites[0], -4],
    "#reader": [-4.62, -0.32, -0.28, -0.12, sites[1], 1],
    "#office": [-8.19, -5.56, 0.55, -0.32, sites[1], 1],
    "#aisle": [-6, -4.28, 1.57, -0.23],
    "#cabinpc": [-20.94, 19.89, -1.89, -0.28],
    "#wash": [-36.03, 1.33, 1.47, -0.097],
    "#stall": [-36.93, -2.68, 0, -0.34],
    "#vanity": [-41.7, 1.42, 1.25, -0.168],
    "#locker": [-6.07, -4.81, 1.65, -0.23],
    "#personal": [-5.51, -5.03, -1.56, -0.122],
    "#fan": [-6.15, -12.38, -0.04, 0.25],
    "#dry": [-6, -12.54, 0, -0.18],
    "#repair": [-6, 12.42, pi, -0.18, sites[1], -3],
  };
  if (poses[hash]) {
    const [x, z, yaw, pitch, site = sites[0], k = 1] = poses[hash];
    Object.assign(p, {
      x: x + site.x,
      z: z + site.z + (x > -34 && Math.abs(z) > 2 ? Math.sign(z) : 0),
      site,
      y: rise * k,
      tilt: pitch,
    });
    return yaw;
  }
  const match = /^#([ABD])(-?[0-9])r([1-6])$/.exec(hash);
  if (!match) return;
  const site = sites.find((s) => s.id === match[1]),
    k = +match[2];
  if (!levels.includes(k) || !k) return;
  const r = getPlan(site, k).rooms[+match[3] - 1];
  const [x, z] = world(site, r.x + 0.53, 4.14 * r.s);
  Object.assign(p, { x, z, y: k * rise, site });
  return (site.turn ? pi / 2 : 0) + (r.s < 0 ? 0.19 : pi - 0.19);
}
