import { gear, rooms, crew, fittings } from "./layout.mjs";
import {
  box,
  bar,
  lamp,
  panel,
  stencil,
  iron,
  dark,
  edge,
  oxide,
  paint,
  pi,
  tau,
} from "./kit.js";
const rubber = 0x14191b,
  jade = 0x39635f,
  bone = 0xb4b2a1,
  red = 0x9b3926,
  blue = 0x314857;
function wire(points, r = 0.022, c = rubber) {
  for (let i = 1; i < points.length; i++) bar(points[i - 1], points[i], r, c);
}
function curve(fn, n = 14, r, c) {
  wire(
    Array.from({ length: n + 1 }, (_, i) => fn(i / n)),
    r,
    c,
  );
}
export function fascia(x, y, z, w, s, title, index) {
  return panel(
    x,
    y,
    z,
    w,
    w * 0.58,
    s < 0 ? pi : 0,
    (g, W, H, time) => {
      g.fillStyle = "#07171b";
      g.fillRect(0, 0, W, H);
      const ink = index % 2 ? "#f7b75c" : "#76dfd1";
      g.fillStyle = ink;
      g.fillRect(26, 32, 10, 55);
      g.font = "46px Barlow, sans-serif";
      g.fillText(title, 62, 78);
      g.fillStyle = "#8ca9a6";
      g.font = "26px Barlow, sans-serif";
      g.fillText(
        "AMRITA    /    " + String(index + 10).padStart(3, "0"),
        707,
        74,
      );
      g.strokeStyle = "#255055";
      g.lineWidth = 2;
      for (let k = 0; k < 12; k++) {
        g.strokeRect(38 + k * 48, 132, 48, 360);
        g.strokeRect(38, 132 + k * 30, 576, 30);
      }
      for (let j = 0; j < 4; j++) {
        g.strokeStyle = j === 0 ? ink : "#468582";
        g.lineWidth = 5;
        g.beginPath();
        if (title === "SONAR") {
          g.arc(328, 314, 40 + j * 45, 0, tau);
          g.moveTo(328, 314);
          g.lineTo(
            328 + 175 * Math.cos(time * 1.4),
            314 + 175 * Math.sin(time * 1.4),
          );
        } else
          for (let i = 0; i < 565; i++)
            g.lineTo(
              42 + i,
              181 +
                j * 85 +
                Math.sin(i * 0.04 + index * j - time * 3) *
                  23 *
                  Math.sin(i * 0.014 + index - time) +
                Math.cos(i * 0.31 - time * 4) * 6,
            );
        g.stroke();
        g.fillStyle = ink;
        g.font = "39px Barlow, sans-serif";
        g.fillText(
          ["IN", "OUT", "BUS", "REF"][j] +
            "  " +
            (12 + index * 3 + j * 7 + 1.4 * Math.sin(time * 1.6 + j)).toFixed(
              1,
            ),
          670,
          183 + j * 87,
        );
        g.fillRect(
          670,
          201 + j * 87,
          82 + ((index * 39 + j * 73) % 210) + 26 * Math.sin(time * 1.6 + j),
          10,
        );
      }
      for (let y = 0; y < H; y += 5) {
        g.fillStyle = "#00111755";
        g.fillRect(0, y, W, 2);
      }
    },
    w < 1 ? 384 : 768,
    true,
  );
}
for (const [i, [kind, x, z, w, d]] of gear.entries()) {
  if (kind === "probe") continue;
  const s =
    z === 2.24 ||
    z === 12 ||
    z === 20.96 ||
    z === 8.9 ||
    z === 8.89 ||
    z === 8.87 ||
    z === 21.05 ||
    z === -44.08
      ? -1
      : 1;
  const P = (u, h, v = 0) => [x + u, h, z + s * v];
  const B = (u, h, v, a, b, c, m = iron) => box(...P(u, h, v), a, b, c, m);
  const V = (u, h, v, len, r, m) => bar(P(u, h, v), P(u, h + len, v), r, m);
  const F = (u, h, v, len, r, m) => bar(P(u, h, v), P(u, h, v + len), r, m);
  const display = (u, y, v, a, t) => {
    B(u, y, v, a + 0.12, a * 0.58 + 0.13, 0.118, rubber);
    fascia(...P(u, y, v + 0.062), a, s, t, i);
  };
  const light = (u, y, v, a) => lamp(...P(u, y, v), a, i % 3 === 0, 2.5);
  const can = (u, h, v, r, l, m) => {
    V(u, h, v, l, r, m);
    for (const k of [0.05, 0.8, 0.96])
      V(u, h + k * l, v, 0.025, r + 0.012, edge);
    V(u, h + l, v, 0.056, r * 0.6, rubber);
  };
  if (kind === "game") {
    B(0, 0.34, 0, 1.5, 0.67, 0.6, iron);
    B(0, 0.71, 0, w, 0.08, d, bone);
    for (let j = 0; j < 8; j++)
      for (let k = 0; k < 8; k++) {
        const u = (j - 3.5) * 0.078,
          v = (k - 3.5) * 0.078;
        B(u, 0.757, v, 0.078, 0.014, 0.078, (k + j) % 2 ? dark : jade);
        if ((k + j) % 2 && (k < 2 || k > 5))
          V(u, 0.77, v, 0.04, 0.03, k < 2 ? red : bone);
      }
    for (let j = 0; j < 4; j++)
      B(
        -0.8,
        0.78 + j * 0.047,
        0,
        0.37,
        0.045,
        0.27,
        [iron, oxide, blue, bone][j],
      );
    continue;
  }
  if (kind === "lounge") {
    for (let k = -2; k <= 2; k++) {
      B(k, 0.38, 0.05, 0.97, 0.47, 0.86, jade);
      B(k, 0.86, -0.32, 0.98, 0.81, 0.23, blue);
      B(k, 0.62, 0.1, 0.94, 0.09, 0.74, edge);
    }
    for (let j of [-1, 1]) B(j * 2.61, 0.5, 0, 0.22, 0.83, 0.94, iron);
    display(0, 2.23, -0.28, 2.22, "SURFACE FEED");
    continue;
  }
  B(0, 0.12, 0, w, 0.24, d, rubber);
  B(0, 1.54, -d * 0.39, w, 2.88, 0.13, dark);
  for (const a of [-1, 1]) {
    B(a * (w / 2 - 0.065), 1.46, 0, 0.12, 2.92, d, iron);
    B(
      a * (w / 2 - 0.065),
      1.54,
      d / 2,
      0.048,
      2.68,
      0.022,
      i % 2 ? oxide : edge,
    );
  }
  B(0, 2.9, 0, w, 0.18, d, iron);
  light(0, 2.77, 0.28, w * 0.42);
  for (let k = 0; k < 4; k++)
    curve(
      (t) =>
        P(
          (t - 0.5) * (w - 0.12),
          2.73 - k * 0.045 - (0.24 + 0.08 * Math.sin(k + i)) * Math.sin(t * pi),
          -0.19 + 0.055 * k,
        ),
      12,
      0.022,
      k === 2 ? oxide : rubber,
    );
  if (["life", "rinse", "power"].includes(kind)) {
    const n = Math.floor(w / 0.62);
    for (let k = 0; k < n; k++) {
      const u = (k - (n - 1) / 2) * 0.59;
      can(
        u,
        0.26,
        0,
        0.216,
        1.71,
        k % 3 === 1 ? bone : kind === "life" ? jade : iron,
      );
      V(u, 1.97, 0, 0.64, 0.069, oxide);
      F(u, 2.18, 0.02, 0.25, 0.07, edge);
      curve(
        (t) =>
          P(
            u + 0.126 * Math.sin(t * tau),
            2.18 + 0.126 * Math.cos(t * tau),
            0.29,
          ),
        16,
        0.02,
        k % 2 ? red : paint,
      );
      B(u, 1.51, 0.217, 0.266, 0.12, 0.027, rubber);
      B(u, 1.51, 0.236, 0.153, 0.04, 0.018, paint);
    }
    for (let h of [0.54, 1.24, 2.49])
      bar(
        P(-w * 0.49, h, 0.31),
        P(w * 0.49, h, 0.31),
        0.049,
        h > 2 ? oxide : edge,
      );
  } else if (["pantry", "supply", "charge", "aid", "relay"].includes(kind)) {
    const n = Math.floor(w / 0.72);
    for (let j = 0; j < 4; j++) {
      B(0, 0.25 + j * 0.59, 0, w, 0.058, d, edge);
      for (let k = 0; k < n; k++) {
        const u = (k - (n - 1) / 2) * 0.69,
          h = 0.29 + j * 0.59;
        if ((i + j * 2 + k) % 9 === 0) continue;
        if (kind === "pantry" && k % 2) {
          for (let a = -1; a <= 1; a++)
            can(u + a * 0.19, h, 0.17, 0.082, 0.25 + 0.08 * j, bone);
          continue;
        }
        const m =
          kind === "aid"
            ? bone
            : kind === "charge"
              ? paint
              : [blue, iron, jade, oxide, dark][(i + j + k) % 5];
        // Load-bearing tray, split lid and two over-centre latches.
        B(u, h + 0.033, 0.05, 0.633, 0.061, 0.815, rubber);
        B(u, h + 0.19, 0.05, 0.608, 0.298, 0.792, m);
        B(u, h + 0.345, 0.05, 0.616, 0.018, 0.8, rubber);
        B(u, h + 0.391, 0.05, 0.626, 0.078, 0.812, m);
        for (const a of [-1, 1]) {
          const x = u + a * 0.245;
          B(x, h + 0.217, 0.451, 0.057, 0.427, 0.032, rubber);
          B(x, h + 0.326, 0.477, 0.073, 0.115, 0.023, iron);
          B(x, h + 0.338, 0.496, 0.047, 0.063, 0.018, edge);
          F(x, h + 0.283, 0.49, 0.014, 0.012, rubber);
          B(u + a * 0.107, h + 0.264, 0.468, 0.037, 0.063, 0.064, iron);
        }
        B(u, h + 0.262, 0.45, 0.269, 0.095, 0.016, rubber);
        bar(
          P(u - 0.111, h + 0.268, 0.508),
          P(u + 0.111, h + 0.268, 0.508),
          0.019,
          edge,
        );
        bar(
          P(u - 0.075, h + 0.268, 0.508),
          P(u + 0.075, h + 0.268, 0.508),
          0.023,
          rubber,
        );
        if (kind === "charge" || kind === "relay") {
          B(u, h + 0.137, 0.458, 0.349, 0.113, 0.03, dark);
          for (const a of [-1, 1]) {
            F(u + a * 0.124, h + 0.139, 0.473, 0.018, 0.037, rubber);
            F(u + a * 0.124, h + 0.139, 0.491, 0.004, 0.021, paint);
          }
          for (let b = 0; b < 5; b++)
            B(
              u - 0.06 + 0.03 * b,
              h + 0.14,
              0.478,
              0.019,
              0.033,
              0.011,
              b < ((j + k) % 5) + 1 ? jade : rubber,
            );
        } else if (kind === "aid") {
          B(u, h + 0.138, 0.46, 0.134, 0.04, 0.024, red);
          B(u, h + 0.138, 0.46, 0.04, 0.134, 0.024, red);
        } else {
          B(u, h + 0.143, 0.463, 0.21, 0.078, 0.017, bone);
          for (let b = 0; b < 12; b++)
            B(
              u - 0.086 + b * 0.012,
              h + 0.143,
              0.475,
              0.003 + 0.003 * (b % 3),
              0.05,
              0.007,
              dark,
            );
        }
      }
    }
  } else if (kind === "laundry") {
    for (let j = -2; j <= 2; j++) {
      B(j * 1.19, 1.35, 0, 1.15, 2.25, 0.88, bone);
      for (let a of [0.835, 1.95]) {
        F(j * 1.19, a, 0.431, 0.083, 0.453, iron);
        F(j * 1.19, a, 0.51, 0.05, 0.367, rubber);
        F(j * 1.19, a, 0.553, 0.016, 0.29, blue);
        B(j * 1.19 + 0.32, a, 0.576, 0.1, 0.31, 0.063, edge);
      }
    }
  } else {
    B(0, 0.56, 0, w - 0.2, 0.8, d * 0.83, iron);
    B(0, 0.975, 0, w, 0.109, d, edge);
    for (let k = 0; k < Math.floor(w / 0.64); k++) {
      const u = -w / 2 + 0.42 + k * 0.62;
      B(u, 0.59, d * 0.424, 0.58, 0.62, 0.051, blue);
      B(u, 0.784, d * 0.46, 0.27, 0.037, 0.06, edge);
    }
    if (kind === "inspection") {
      display(-1.82, 1.91, -0.17, 1.48, "SEAL TEST");
      display(0.02, 1.91, -0.17, 1.48, "VITALS");
      for (let j = 0; j < 4; j++) {
        const u = 1.25 + 0.46 * j;
        can(u, 1.04, 0.08, 0.141, 0.77, j % 2 ? bone : jade);
        curve(
          (t) => P(u + 0.24 * Math.sin(t * pi), 1.83 + 0.89 * t, 0.08),
          16,
          0.031,
          rubber,
        );
      }
      for (let j = 0; j < 3; j++)
        B(-2 + j * 0.86, 1.076, 0.26, 0.69, 0.085, 0.37, rubber);
    } else if (kind === "rov") {
      for (let h of [1.19, 1.96])
        for (let v of [-0.39, 0.39])
          bar(P(-1.38, h, v), P(1.38, h, v), 0.069, paint);
      for (let a of [-1, 1])
        for (let v of [-0.39, 0.39]) V(a * 1.27, 1.04, v, 0.95, 0.065, paint);
      B(0, 1.63, 0, 1.89, 0.51, 0.62, jade);
      F(0, 1.59, 0.32, 0.21, 0.232, rubber);
      F(0, 1.59, 0.54, 0.06, 0.139, blue);
      for (let j of [-1, 1]) {
        F(j * 0.91, 1.59, -0.41, 0.85, 0.31, iron);
        F(j * 0.91, 1.59, 0.44, 0.04, 0.267, rubber);
        for (let a = 0; a < 5; a++)
          bar(
            P(j * 0.91, 1.59, 0.49),
            P(
              j * 0.91 + 0.21 * Math.cos(a * 1.257),
              1.59 + 0.21 * Math.sin(a * 1.257),
              0.49,
            ),
            0.044,
            edge,
          );
      }
    } else if (kind === "drill") {
      for (let a of [-1, 1]) B(a * 1.23, 1.23, 0, 0.29, 0.39, 0.83, oxide);
      bar(P(-1.62, 1.57), P(1.55, 1.57), 0.29, edge);
      for (let j = 0; j < 9; j++)
        bar(
          P(-1.53 + j * 0.153, 1.57),
          P(-1.46 + j * 0.153, 1.57),
          0.383,
          j % 2 ? oxide : dark,
        );
      for (let j = 0; j < 3; j++)
        curve(
          (t) =>
            P(
              -0.11 + 1.6 * t,
              1.57 + 0.32 * Math.cos(t * 16 + (j * tau) / 3),
              0.32 * Math.sin(t * 16 + (j * tau) / 3),
            ),
          46,
          0.053,
          iron,
        );
    } else if (kind === "kitchen") {
      for (let j = -2; j <= 2; j++) {
        B(j * 1.14, 2.02, -0.12, 1.09, 0.78, 0.49, j % 2 ? iron : bone);
        B(j * 1.14, 1.89, 0.14, 0.53, 0.05, 0.05, dark);
        can(j * 1.14, 1.04, 0.1, 0.285, 0.28, edge);
        V(j * 1.14, 1.33, 0.1, 0.058, 0.079, rubber);
      }
    } else if (kind === "desk") {
      display(0, 1.6, -0.15, 1.21, "DUTY");
      for (let k = 0; k < 5; k++)
        B(
          -1 + k * 0.09,
          1.22,
          0.04,
          0.075,
          0.36 + k * 0.032,
          0.28,
          k % 2 ? jade : bone,
        );
    }
  }
}
// Recessed drains and light curtains at the inspection threshold
for (let s of [-1, 1]) {
  box(71.9, 1.43, 1.31 * s, 0.43, 2.86, 0.18, iron);
  box(71.9, 1.57, 1.2 * s, 0.07, 1.92, 0.05, bone);
  bar([69, 0.019, 1.04 * s], [75, 0.019, 1.04 * s], 0.033, paint, true);
}
box(71.9, 2.92, 0, 0.47, 0.24, 2.81, iron);
lamp(71.9, 2.76, 0, 0.41, false, 3);
for (let i = 0; i < 24; i++)
  box(70.5 + i * 0.12, 0.014, 0, 0.068, 0.024, 1.85, dark);
box(71.95, 0.48, -2.84, 2.08, 0.96, 1.08, iron);
box(71.95, 1, -2.84, 2.1, 0.07, 1.1, bone);
for (let j = 0; j < 3; j++) {
  const x = 71.32 + 0.63 * j;
  box(x, 1.14, -2.81, 0.51, 0.19, 0.36, j === 1 ? oxide : dark);
  for (const a of [-1, 1])
    box(x + a * 0.18, 1.145, -2.81, 0.032, 0.207, 0.38, edge);
}
for (const [i, [x, z]] of crew.entries()) {
  lamp(x + 0.47, 2.37, z, 0.32, false, 1.8);
  stencil(x + 0.1, 2.59, z, "DIVE  /  0" + (i + 2), 1.06, pi / 2);
  box(x, 2.58, z, 0.19, 0.29, 1.19, iron);
  for (let j = 0; j < 3; j++)
    curve(
      (t) => [
        x - 0.44 + 0.09 * j,
        2.56 + 1.48 * t,
        z + 0.68 + 0.12 * Math.sin(t * 6 + j),
      ],
      16,
      0.029,
      j ? rubber : oxide,
    );
}
for (const [kind, x, z] of fittings) {
  if (kind === "scope") {
    const s = z === -48 ? -1 : 1;
    for (let j of [-1, 1])
      fascia(
        x + j * 0.94,
        1.52,
        z - s * 0.369,
        1.72,
        s === 1 ? 1 : -1,
        x < 0
          ? j === 1
            ? "SONAR"
            : "CURRENT"
          : z === -48
            ? j === 1
              ? "COMMS"
              : "UPLINK"
            : j === 1
              ? "O2 LOOP"
              : "POWER",
        j + 7,
      );
  }
  if (kind === "lab") {
    if (x < 0) {
      for (let j = 0; j < 7; j++) {
        const u = x - 1.38 + 0.46 * j;
        bar([u, 0.99, z], [u, 1.58, z], 0.164, j % 2 ? jade : edge);
        for (let y of [1, 1.55]) bar([u, y, z], [u, y + 0.047, z], 0.183, dark);
      }
    } else {
      box(x, 1.14, z, 2.88, 0.31, 0.92, blue);
      for (let a of [-1, 1])
        bar([x + a, 1.29, z], [x + a, 2.25, z], 0.064, edge);
      box(x, 2.31, z, 2.37, 0.16, 0.82, dark);
      lamp(x, 2.2, z, 1.91, false, 2);
      for (let j = 0; j < 12; j++) {
        let u = x - 0.791 + j * 0.14;
        bar([u, 1.28, z], [u, 1.64, z], 0.046, j % 3 ? jade : paint);
      }
    }
  }
  if (kind === "bunk") {
    for (let j = 0; j < 2; j++) {
      box(
        x + 0.62,
        0.76 + j * 1.43,
        z,
        1.22,
        0.111,
        1.39,
        [iron, blue, jade, oxide][(z + j) % 4],
      );
      box(x, 0.26 + j * 1.43, z, 2.73, 0.26, 1.41, blue);
    }
  }
}
// Feed trunks, hanging service loops and riveted access covers
for (const {
  bounds: [l, r, t, b],
  ports,
} of rooms) {
  for (let a = l + 0.84; a < r - 0.5; a += 3) {
    for (let j = 0; j < 6; j++)
      curve(
        (f) => [
          a + j * 0.079,
          4.19 - (0.37 + 0.07 * j) * Math.abs(Math.sin(pi * f * 3)),
          t + 0.28 + f * (b - t - 0.56),
        ],
        33,
        0.029,
        j === 1 ? oxide : rubber,
      );
    for (const [z, sign] of [
      [t, 1],
      [b, -1],
    ]) {
      box(a + 0.2, 4.19, z + sign * 0.218, 0.676, 0.332, 0.226, dark);
      for (let j = 0; j < 6; j++)
        bar(
          [a + j * 0.079, 4.19, z + sign * 0.285],
          [a + j * 0.079, 4.19, z + sign * 0.385],
          0.039,
          edge,
        );
    }
    for (let q = 1; q <= 2; q++) {
      const z = t + 0.28 + (q * (b - t - 0.56)) / 3;
      box(a + 0.2, 4.19, z, 0.636, 0.167, 0.094, iron);
      for (const j of [-1, 1])
        bar(
          [a + 0.2 + j * 0.28, 4.12, z],
          [a + 0.2 + j * 0.28, 4.61, z],
          0.021,
          edge,
        );
    }
  }
  for (let side = 0; side < 2; side++) {
    const x = side ? r - 0.21 : l + 0.21,
      sg = side ? -1 : 1;
    for (let z = t + 1; z < b; z += 2) {
      if (ports[side] != null && Math.abs(z - ports[side]) < 3) continue;
      box(x, 1.83, z, 0.105, 2.95, 1.84, dark);
      box(x + sg * 0.067, 1.83, z, 0.07, 2.8, 1.69, iron);
      for (const off of [-0.74, 0.74])
        for (let y = 0.61; y < 3.23; y += 0.62)
          bar([x, y, z + off], [x + 0.14 * sg, y, z + off], 0.036, edge);
      for (let j = 0; j < 6; j++)
        box(x + sg * 0.113, 2.17 + 0.127 * j, z, 0.03, 0.08, 1.15, rubber);
      const style = Math.abs(Math.floor((z - t) / 2) + l + side) % 4;
      const skin = (u, h, v, w, H, d, c) =>
        box(x + sg * v, h, z + u, d, H, w, c);
      const peg = (u, h, v, d, r, c) =>
        bar([x + sg * v, h, z + u], [x + sg * (v + d), h, z + u], r, c);
      skin(0, 1.42, 0.121, 1.31, 1.1, 0.029, rubber);
      skin(0, 1.42, 0.148, 1.256, 1.047, 0.036, style === 2 ? blue : iron);
      for (const a of [-1, 1]) {
        for (const b of [-1, 1]) {
          peg(a * 0.568, 1.42 + b * 0.469, 0.164, 0.012, 0.032, dark);
          peg(a * 0.568, 1.42 + b * 0.469, 0.174, 0.013, 0.019, edge);
        }
        skin(-0.614, 1.42 + a * 0.276, 0.178, 0.117, 0.143, 0.043, dark);
        bar(
          [x + sg * 0.204, 1.31 + a * 0.276, z - 0.613],
          [x + sg * 0.204, 1.53 + a * 0.276, z - 0.613],
          0.023,
          edge,
        );
      }
      skin(0.49, 1.42, 0.176, 0.102, 0.272, 0.031, rubber);
      skin(0.49, 1.45, 0.206, 0.046, 0.151, 0.037, edge);
      if (style === 0) {
        for (const a of [-0.32, 0.123]) {
          peg(a, 1.56, 0.164, 0.05, 0.177, dark);
          peg(a, 1.56, 0.214, 0.032, 0.157, edge);
          peg(a, 1.56, 0.246, 0.01, 0.132, bone);
          for (let i = 0; i < 12; i++)
            peg(
              a + 0.108 * Math.cos((i * pi) / 6),
              1.56 + 0.108 * Math.sin((i * pi) / 6),
              0.255,
              0.008,
              0.008,
              rubber,
            );
          bar(
            [x + sg * 0.268, 1.56, z + a],
            [x + sg * 0.268, 1.65, z + a + (a < 0 ? -0.05 : 0.047)],
            0.012,
            red,
          );
        }
        skin(-0.094, 1.211, 0.177, 0.71, 0.119, 0.038, dark);
        for (let i = 0; i < 8; i++)
          skin(
            -0.37 + i * 0.08,
            1.21,
            0.204,
            0.046,
            0.042,
            0.019,
            i < 5 ? jade : oxide,
          );
      } else if (style === 1) {
        skin(-0.09, 1.42, 0.17, 0.805, 0.632, 0.04, dark);
        for (let j = 0; j < 9; j++)
          skin(-0.09, 1.16 + j * 0.066, 0.205, 0.753, 0.022, 0.047, edge);
      } else if (style === 2) {
        skin(-0.086, 1.56, 0.186, 0.772, 0.286, 0.05, rubber);
        for (let i = 0; i < 7; i++) {
          skin(-0.394 + i * 0.103, 1.56, 0.22, 0.078, 0.2, 0.034, dark);
          skin(
            -0.394 + i * 0.103,
            i === 1 ? 1.51 : 1.61,
            0.252,
            0.054,
            0.064,
            0.039,
            i === 1 ? red : bone,
          );
        }
      } else {
        skin(-0.16, 1.61, 0.177, 0.591, 0.165, 0.025, dark);
        for (const a of [-1, 1])
          peg(-0.16 + 0.206 * a, 1.6, 0.18, 0.079, 0.031, edge);
        bar(
          [x + sg * 0.259, 1.6, z - 0.366],
          [x + sg * 0.259, 1.6, z + 0.046],
          0.028,
          rubber,
        );
      }
    }
  }
}
// Capstans and radial bolt patterns on the recovery winch
for (const s of [-1, 1]) {
  const x = 68 + s;
  for (const [r, d, c] of [
    [0.72, 0.11, dark],
    [0.65, 0.135, iron],
    [0.48, 0.153, rubber],
    [0.396, 0.18, oxide],
    [0.26, 0.335, dark],
    [0.156, 0.36, edge],
  ])
    bar([x, 1.12, 7.9], [x + s * d, 1.12, 7.9], r, c);
  for (let j = 0; j < 12; j++) {
    const y = 1.12 + 0.571 * Math.cos((j * pi) / 6),
      z = 7.9 + 0.571 * Math.sin((j * pi) / 6);
    bar([x + s * 0.13, y, z], [x + s * 0.185, y, z], 0.043, edge);
  }
  for (const k of [-1, 1])
    bar(
      [x + s * 0.204, 0.09, 7.9 + k * 0.8],
      [x + s * 0.204, 1.11, 7.9 + k * 0.18],
      0.133,
      iron,
      true,
    );
}
for (let j = 0; j < 6; j++) {
  const z = 7.54 + 0.141 * j;
  bar([67, 0.14, z], [69, 0.14, z], 0.054, rubber);
  curve(
    (t) => [68.74 + 0.59 * t, 1.32 + 0.62 * Math.sin(pi * t), 7.77 + 0.055 * j],
    18,
    0.023,
    j === 3 ? oxide : rubber,
  );
}
// Tray hardware and a removable forearm coupling on the suit service bench
for (const x of [82, 84.15, 85.97]) {
  box(x, 1.209, 12.13, 1.45, 0.092, 1.08, rubber);
  for (let j = 0; j < 9; j++) {
    let a = x - 0.571 + j * 0.139;
    bar([a, 1.265, 12.17], [a, 1.34 + 0.04 * (j % 3), 12.17], 0.053, edge);
    bar(
      [a, 1.34 + 0.04 * (j % 3), 12.17],
      [a, 1.36 + 0.04 * (j % 3), 12.17],
      0.044,
      dark,
    );
  }
}
for (let j = 0; j < 7; j++) {
  const x = 83.7 + 0.116 * j;
  bar(
    [x, 1.485, 12.44],
    [x + 0.111, 1.485, 12.44],
    j % 3 ? 0.186 : 0.226,
    j % 2 ? iron : dark,
  );
}
for (let j = 0; j < 4; j++) {
  const u = 71.24 + 0.475 * j;
  box(u, 0.51, -2.29, 0.412, 0.662, 0.04, blue);
  for (let k = 0; k < 4; k++)
    box(u, 0.36 + 0.128 * k, -2.258, 0.29, 0.038, 0.036, edge);
}
for (const j of [-1, 1]) {
  const x = 71.95 + j * 0.977;
  bar([x, 1.02, -3.24], [x, 1.89, -3.24], 0.042, iron);
  bar([x, 1.86, -3.24], [x, 1.86, -2.44], 0.051, edge);
}
bar([70.97, 1.86, -2.44], [72.93, 1.86, -2.44], 0.06, dark);
lamp(71.95, 1.803, -2.44, 1.35, false, 1.7);
// Bundled data feeds and junction boxes along the three inter-base corridors.
for (const [x, z, len, vertical] of [
  [-57, -53, 47, false],
  [10, -53, 80, false],
  [93, -50, 40, true],
  [-60, -50, 40, true],
]) {
  const p = (u, y, v) => (vertical ? [x + v, y, z + u] : [x + u, y, z + v]);
  for (let u = 0; u < len; u += 8) {
    const end = Math.min(u + 8, len);
    for (let j = 0; j < 5; j++)
      curve(
        (t) =>
          p(
            u + t * (end - u),
            3.87 - (0.47 + 0.063 * j) * Math.sin(pi * t),
            1.5 + 0.088 * j,
          ),
        12,
        0.034,
        j === 3 ? oxide : rubber,
      );
    for (const joint of [u, end]) {
      box(
        ...p(joint, 4.156, 1.676),
        vertical ? 0.563 : 0.157,
        0.729,
        vertical ? 0.157 : 0.563,
        iron,
      );
      box(
        ...p(joint, 3.825, 1.676),
        vertical ? 0.599 : 0.194,
        0.149,
        vertical ? 0.194 : 0.599,
        dark,
      );
    }
    if (end - u < 5) continue;
    const side = u % 16 ? 1 : -1;
    box(
      ...p(u + 2, 1.76, side * 2.98),
      vertical ? 0.32 : 1.32,
      1.35,
      vertical ? 1.32 : 0.32,
      dark,
    );
    for (let k = 0; k < 7; k++)
      box(
        ...p(u + 2, 1.41 + k * 0.113, side * 2.79),
        vertical ? 0.054 : 1.12,
        0.052,
        vertical ? 1.12 : 0.054,
        iron,
      );
    box(
      ...p(u + 2, 3.524, side * 2.91),
      vertical ? 0.36 : 0.971,
      0.247,
      vertical ? 0.971 : 0.36,
      dark,
    );
    for (let j = 0; j < 3; j++)
      bar(
        p(u + 1.71 + j * 0.24, 2.43, side * 2.91),
        p(u + 1.71 + j * 0.24, 3.52, side * 2.91),
        0.064,
        j ? iron : oxide,
      );
  }
}
