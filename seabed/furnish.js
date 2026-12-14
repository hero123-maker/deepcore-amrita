import { stationEnd, pointingDevice } from "./specialty.js";
import { soft } from "./upholstery.js";
import { box, bar, pi, iron, dark, paint, oxide, edge } from "./kit.js";
import { fascia } from "./outfit.js";
import * as T from "three";
const blue = 0x334b5c,
  charcoal = 0x141d20,
  steel = 0x394950,
  teal = 0x35736d,
  linen = 0xbcb7a1,
  scarlet = 0x9d3e27;
export const white = new T.Color(3.06, 3.5, 3.55),
  amber = new T.Color(3.4, 2.84, 2.21),
  led = new T.Color(2.25, 3.21, 2.89);
export function furnish(
  { type, x, z, w, d, a = 1, s = 1 },
  index,
  role,
  label,
) {
  const P = (u, h, v) => [x + a * u, h, z + s * v];
  const B = (u, h, v, W, H, D, m = iron) => box(...P(u, h, v), W, H, D, m);
  const V = (u, h, v, H, r, c) => bar(P(u, h, v), P(u, h + H, v), r, c);
  const line = (u, y, v, U, Y, Z, r, c) => bar(P(u, y, v), P(U, Y, Z), r, c);
  const trim = [teal, oxide, steel, paint, dark][index % 5];
  if (label === "Escape" && type === "aid" && a === 1) {
    B(0, 0.12, 0, w, 0.24, d, dark);
    soft(P(0, 1.51, 0), w - 0.033, 2.66, 2.24, oxide);
    soft(P(-w * 0.414, 1.441, 0), 0.229, 2.317, 1.25, dark);
    soft(P(-w * 0.445, 1.441, 0), 0.19, 2.199, 1.154, iron);
    for (const [r, o, c] of [
      [0.398, 0.538, edge],
      [0.341, 0.567, charcoal],
      [0.307, 0.59, blue],
    ])
      line(-w * 0.465, 1.893, 0, -w * o, 1.893, 0, r, c);
    for (const side of [-1, 1])
      V(-w * 0.508, 0.708, side * 0.45, 0.677, 0.037, paint);
    B(-w * 0.507, 0.804, 0, 0.063, 0.073, 0.52, amber);
    return;
  }
  if (w === 8.9 && stationEnd({ B, P, V, line, role, label, s, led, amber }))
    return;
  // Rear service bay. Keep everything inside the original cabinet footprint.
  if (
    w === 8.9 &&
    [
      "bunk",
      "gear",
      "shower",
      "wash",
      "shop",
      "rov",
      "med",
      "meal",
      "lab",
    ].includes(role)
  ) {
    const dry = ["bunk", "gear", "shower", "wash"].includes(role),
      oil = ["shop", "rov"].includes(role);
    B(0, 1.13, 0.36, 8.87, 2.26, 0.11, dark);
    for (let i = -4; i <= 4; i++)
      B(i * 1.1, 1.13, 0.01, 0.06, 2.26, 0.79, iron);
    B(0, 2.26, 0, 8.88, 0.09, 0.82, iron);
    for (let j = 0; j < 8; j++) {
      const u = (j - 3.5) * 1.1,
        n = (j + index) % 8;
      B(u, 2.18, -0.27, 0.72, 0.037, 0.073, j % 3 ? white : amber);
      B(u, 0.11, 0, 1.04, 0.16, 0.79, steel);
      if (dry && n < 5) {
        line(u - 0.55, 1.92, 0, u + 0.55, 1.92, 0, 0.026, edge);
        for (const l of [-1, 1]) {
          const p = u + l * 0.232;
          B(
            p,
            1.54 + n * 0.043,
            0,
            0.34,
            0.79 - n * 0.08,
            0.095,
            [linen, blue, teal, steel, oxide][(n + (l + 1)) % 5],
          );
          B(p, 1.8, -0.053, 0.34, 0.043, 0.012, linen);
          if (n === 1 && l === 1) continue;
          V(p, 0.19, 0, 0.47, 0.106, dark);
          B(p, 0.26, -0.1, 0.217, 0.133, 0.37, charcoal);
          V(p, 0.64, 0, 0.13, 0.063, edge);
          line(p, 0.77, 0, p, 0.77, 0.31, 0.064, edge);
        }
      } else if (oil && n < 3) {
        B(u, 0.236, -0.35, 1, 0.145, 0.07, paint);
        V(u, 0.19, 0, 0.92, 0.325, n ? oxide : teal);
        for (const y of [0.21, 0.49, 0.85, 1.1])
          V(u, y, 0, 0.036, 0.339, steel);
        V(u, 1.136, 0, 0.49, 0.055, edge);
        line(u, 1.62, 0, u + 0.28, 1.62, 0, 0.039, edge);
        V(u + 0.28, 1.48, 0, 0.14, 0.038, iron);
        B(u, 0.69, -0.322, 0.26, 0.16, 0.017, linen);
        for (const h of [1.14, 1.32, 1.56]) V(u, h, 0, 0.047, 0.086, dark);
        line(u, 1.43, 0, u, 1.43, -0.119, 0.089, dark);
        line(u, 1.43, -0.119, u, 1.43, -0.129, 0.072, linen);
        line(
          u,
          1.43,
          -0.133,
          u - 0.038,
          1.47 - n * 0.035,
          -0.133,
          0.007,
          charcoal,
        );
        V(u + 0.28, 1.487, 0, 0.067, 0.054, paint);
        V(u - 0.19, 1.1, 0, 0.079, 0.045, dark);
        for (let j = 0; j < 22; j++) {
          const hose = (t) => [
            u + 0.28 - 0.47 * t,
            1.48 - 0.308 * t - (0.42 + n * 0.113) * Math.sin(t * pi),
            -0.29 * Math.sin(t * pi),
          ];
          line(...hose(j / 22), ...hose((j + 1) / 22), 0.021, charcoal);
        }
        for (let k = 0; k < 10; k++)
          B(
            u - 0.1 + k * 0.01,
            0.689,
            -0.334,
            0.003 + (k % 2) * 0.003,
            0.092,
            0.004,
            charcoal,
          );
        B(u + 0.052, 0.704, -0.334, 0.102, 0.027, 0.004, charcoal);
        B(u + 0.052, 0.67, -0.334, 0.102, 0.011, 0.004, steel);
      } else {
        for (let r = 0; r < 4; r++) {
          const y = 0.21 + r * 0.476;
          B(u, y, 0, 1.04, 0.044, 0.76, edge);
          if (oil && r < 2) {
            B(u, y + 0.223, 0, 0.98, 0.39, 0.72, trim);
            B(u, y + 0.254, -0.387, 0.57, 0.053, 0.048, edge);
          } else if (oil) {
            for (let k = 0; k < 2; k++) {
              const p = u - 0.241 + 0.48 * k;
              line(p, y + 0.222, 0.25, p, y + 0.222, -0.19, 0.2, iron);
              line(p, y + 0.222, -0.19, p, y + 0.222, -0.25, 0.15, edge);
              line(p, y + 0.222, -0.25, p, y + 0.222, -0.33, 0.079, charcoal);
              for (let b = 0; b < 8; b++)
                V(
                  p + 0.117 * Math.sin((b * pi) / 4),
                  y + 0.206 + 0.117 * Math.cos((b * pi) / 4),
                  -0.265,
                  0.033,
                  0.018,
                  dark,
                );
            }
          } else if (dry) {
            B(u, y + 0.063, 0, 0.96, 0.08, 0.49, charcoal);
            for (let k = 0; k < 4; k++) {
              const p = u - 0.348 + 0.232 * k;
              B(
                p,
                y + 0.111,
                -0.21,
                0.061,
                0.018,
                0.023,
                k === n % 4 ? amber : led,
              );
              if ((k + n + r) % 5 === 0) continue;
              B(p, y + 0.238, 0, 0.172, 0.28, 0.32, iron);
              B(p, y + 0.377, 0, 0.118, 0.024, 0.26, paint);
            }
          } else if (role === "med" && (n + r) % 2) {
            for (let k = 0; k < 3; k++)
              B(
                u,
                y + 0.097 + k * 0.122,
                0,
                0.85 - k * 0.035,
                0.114,
                0.56,
                k === 1 ? teal : linen,
              );
          } else {
            const count = role === "lab" ? 6 : 3;
            for (let k = 0; k < count; k++) {
              const p = u + ((k + 0.5) / count - 0.5) * 0.93,
                h = 0.2 + ((k + n + r) % 4) * 0.049;
              V(
                p,
                y + 0.022,
                -0.111,
                h,
                0.39 / count,
                [linen, teal, oxide, blue][(k + n) % 4],
              );
              V(p, y + 0.022 + h, -0.111, 0.045, 0.31 / count, dark);
              B(
                p,
                y + 0.14,
                -0.111 - 0.39 / count,
                0.55 / count,
                0.079,
                0.014,
                linen,
              );
            }
          }
        }
      }
    }
    return;
  }
  const tray = (u, y, v) => {
    B(u, y, v, 0.6, 0.04, 0.35, dark);
    V(u, y + 0.02, v, 0.043, 0.138, linen);
    V(u + 0.214, y + 0.02, v, 0.126, 0.054, trim);
  };
  const seat = (u, v) => {
    V(u, 0.02, v, 0.404, 0.059, dark);
    soft(P(u, 0.44, v), 0.49, 0.108, 0.46, steel);
    V(u, 0.008, v, 0.034, 0.205, dark);
    V(u, 0.041, v, 0.019, 0.163, iron);
    V(u, 0.061, v, 0.132, 0.078, steel);
    V(u, 0.328, v, 0.067, 0.105, iron);

    for (const side of [-1, 1])
      line(
        u + side * 0.17,
        0.4,
        v,
        u + side * 0.17,
        0.637,
        v - 0.227,
        0.022,
        iron,
      );
    soft(P(u, 0.753, v - 0.218), 0.49, 0.472, 0.104, teal, true);
  };
  const consoleAt = (u, v) => {
    soft(P(u, 1.33, v), 0.94, 0.54, 0.089, charcoal);
    fascia(
      ...P(u, 1.33, v - 0.051),
      0.852,
      -s,
      label?.toUpperCase() || "SYSTEM",
      (index + (u > 0 ? 3 : 0)) % 11,
    );
    B(u, 1.07, v + 0.068, 0.094, 0.348, 0.068, iron);
    line(u, 1.221, v, u, 1.221, v + 0.11, 0.061, edge);
    B(u, 0.965, v + 0.017, 0.134, 0.129, 0.093, dark);
    // strain relief from monitor to the recessed cable entry
    V(u + 0.184, 0.891, v + 0.127, 0.021, 0.052, charcoal);
    const cable = (t) => [
      u + 0.184 - 0.098 * t,
      0.91 + 0.235 * t,
      v + 0.127 + 0.068 * Math.sin(pi * t) - 0.096 * t,
    ];
    for (let i = 0; i < 8; i++)
      line(...cable(i / 8), ...cable((i + 1) / 8), 0.008, rubber);

    B(u, 0.917, v - 0.37, 0.68, 0.043, 0.23, charcoal);
    for (let j = 0; j < 4; j++)
      for (let i = -6; i <= 6; i++)
        B(
          u + i * 0.046,
          0.945,
          v - 0.45 + j * 0.051,
          0.041,
          0.014,
          0.043,
          i === 6 && j === 2 ? oxide : steel,
        );
    B(u, 1.082, v - 0.046, 0.34, 0.008, 0.01, iron);
    B(u + 0.398, 1.082, v - 0.046, 0.024, 0.006, 0.01, led);
    B(u, 0.902, v, 0.38, 0.025, 0.19, dark);
    const mouseX = u - a * s * 0.46;
    soft(P(mouseX, 0.9, v - 0.454), 0.194, 0.009, 0.201, blue);
    pointingDevice(P(mouseX, 0.912, v - 0.454));
    const cpu = Math.sign(u) * 0.803;
    soft(P(cpu, 0.537, 0.169), 0.245, 0.527, 0.562, charcoal);
    for (let i = 0; i < 8; i++)
      B(cpu, 0.403 + i * 0.022, -0.113, 0.158, 0.011, 0.022, iron);
    B(cpu, 0.716, -0.116, 0.033, 0.012, 0.031, led);
    B(cpu, 0.264, 0.169, 0.246, 0.034, 0.561, iron);
  };
  // Every fixture fits its collision footprint. Cabinet doors face the aisle.
  if (type === "cart") {
    for (let u of [-0.81, 0.81])
      for (let v of [-0.417, 0.417]) {
        line(u, 0.13, v - 0.052, u, 0.13, v + 0.052, 0.127, charcoal);
        V(u, 0.15, v, 1.11, 0.032, edge);
      }
    for (let j = 0; j < 3; j++) {
      let h = 0.289 + j * 0.471;
      B(0, h, 0, 1.877, 0.083, 1.03, dark);
      B(0, h + 0.047, 0, 1.892, 0.027, 1.044, paint);
      for (let k = -1; k <= 1; k++) {
        B(k * 0.57, h + 0.218, 0, 0.532, 0.295, 0.746, j === 2 ? trim : iron);
        B(k * 0.57, h + 0.221, -0.375, 0.219, 0.047, 0.03, charcoal);
        for (let s of [-1, 1])
          B(k * 0.57 + 0.174 * s, h + 0.216, 0, 0.031, 0.324, 0.768, steel);
      }
    }
    return;
  }
  if (type === "bunk") {
    for (let u of [-1, 1])
      for (let v of [-0.51, 0.51]) V(1.177 * u, 0, v, 2.68, 0.04, iron);
    for (let h of [0.4, 1.67]) {
      B(0, h, 0, 2.45, 0.103, 1.06, dark);
      soft(P(0, h + 0.145, 0), 2.32, 0.179, 1, linen);
      soft(P(0.84, h + 0.283, 0), 0.506, 0.128, 0.82, 0xb6c4bf, true);
      soft(
        P(-0.433, h + 0.284, 0),
        1.43,
        0.135,
        1.04,
        h > 1 ? trim : steel,
        true,
      );
      B(0.99, h + 0.762, 0.45, 0.337, 0.06, 0.057, amber);
      B(0.995, h + 0.552, 0.454, 0.287, 0.23, 0.05, dark);
      B(0, h + 0.072, 0.521, 2.42, 0.054, 0.03, edge);
    }
    for (let j = -1; j < 2; j++) {
      B(j * 0.78, 0.19, 0, 0.734, 0.33, 1, iron);
      B(j * 0.78, 0.19, 0.513, 0.304, 0.056, 0.04, charcoal);
    }
    for (let j = 0; j < 7; j++)
      line(
        -1.2,
        0.253 * j + 0.14,
        -0.41,
        -1.2,
        0.253 * j + 0.14,
        0.023,
        0.026,
        edge,
      );
    line(-1.2, 2.027, 0.05, -1.2, 2.027, 0.5, 0.026, paint);
  } else if (type === "meal") {
    soft(P(0, 0.798, 0), 3.16, 0.088, 0.98, linen);
    for (let k of [-1, 1]) {
      B(k * 1.09, 0.38, 0, 0.14, 0.764, 0.86, dark);
      soft(P(0, 0.449, k * 0.878), 3.066, 0.092, 0.451, teal);
      for (let j of [-1, 1])
        B(j * 1.1, 0.22, k * 0.878, 0.11, 0.44, 0.37, iron);
      for (let j = -1; j <= 1; j++)
        if ((j + k + index) % 4) tray(j * 0.977, 0.863, k * 0.254);
    }
    for (let j = 0; j < 3; j++)
      V(0.434 + j * 0.13, 0.84, 0, 0.16, 0.05, j ? scarlet : steel);
  } else if (type === "chairs") {
    for (let j = -1; j <= 1; j++) {
      seat(j * 0.995, -0.239);
      B(j * 0.995, 0.74, 0.298, 0.935, 0.074, 0.33, iron);
      V(j * 0.995, 0, 0.33, 0.724, 0.04, edge);
    }
  } else if (type === "bed") {
    B(0, 0.362, 0, 1.53, 0.697, 0.85, iron);
    soft(P(0, 0.777, 0), 2.245, 0.174, 1.04, linen);
    soft(P(-0.42, 0.9, 0), 1.33, 0.154, 1, teal, true);
    soft(P(0.77, 0.961, 0), 0.44, 0.152, 0.857, linen, true);
    V(1.213, 0, 0.447, 2.24, 0.036, edge);
    B(1.08, 1.927, 0.447, 0.222, 0.39, 0.111, linen);
    B(1.236, 1.44, 0, 0.14, 0.441, 0.59, steel);
    B(1.152, 1.44, 0, 0.036, 0.355, 0.52, charcoal);
    for (let k = 0; k < 9; k++)
      B(
        1.126,
        1.432,
        0.039 * k - 0.175,
        0.02,
        k === 4 ? 0.22 : 0.04,
        0.018,
        led,
      );
    for (let j of [-1, 1])
      line(-0.79, 1.026, j * 0.55, 0.69, 1.026, j * 0.55, 0.032, edge);
  } else if (type === "cycle") {
    B(0, 0.107, 0, 2, 0.18, 0.814, steel);
    line(-0.8, 0.16, 0, -0.7, 1.39, 0, 0.064, edge);
    line(0.44, 0.16, 0, 0.233, 0.84, 0, 0.066, edge);
    B(0.26, 0.89, 0, 0.37, 0.096, 0.246, dark);
    B(-0.67, 1.431, 0, 0.28, 0.18, 0.46, charcoal);
    line(-0.657, 1.21, -0.47, -0.657, 1.21, 0.47, 0.045, iron);
    line(-0.29, 0.49, -0.12, -0.29, 0.49, 0.12, 0.35, oxide);
  } else if (type === "couch") {
    for (const sign of [-1, 1]) {
      B(0, 0.334, sign * 1.016, 2.86, 0.462, 0.716, teal);
      B(0, 0.731, sign * 1.301, 2.86, 0.701, 0.15, steel);
    }
    B(0, 0.451, 0, 1.93, 0.09, 0.78, iron);
    B(0, 0.228, 0, 0.772, 0.447, 0.48, steel);
    for (let j = 0; j < 4; j++)
      B(
        -0.44,
        0.529 + j * 0.038,
        0,
        0.34,
        0.034,
        0.446,
        [oxide, teal, edge, linen][j],
      );
    V(0.4, 0.5, 0, 0.166, 0.083, linen);
  } else if (type === "desk" || type === "lab" || type === "cook") {
    soft(P(0, 0.852, 0.391), 2.69, 0.09, 1.15, edge);
    for (let u of [-1, 1]) {
      const c = u * 1.119;
      B(c, 0.447, 0.391, 0.364, 0.728, 1, dark);
      for (const side of [-1, 1]) {
        V(c, 0, 0.391 + side * 0.382, 0.058, 0.102, charcoal);
        V(c, 0.056, 0.391 + side * 0.382, 0.051, 0.071, edge);
      }
      B(c, 0.785, 0.391, 0.415, 0.058, 1.064, steel);
      for (let j = 0; j < 3; j++)
        soft(P(c, 0.207 + j * 0.228, -0.118), 0.336, 0.211, 0.047, iron);

      for (let j = 0; j < 3; j++)
        B(u * 1.119, 0.223 + j * 0.228, -0.159, 0.186, 0.028, 0.051, edge);
    }
    if (type === "desk") {
      const Pad = (u) => {
        soft(P(u, 0.914, 0.196), 0.32, 0.035, 0.437, charcoal);
        B(u, 0.934, 0.196, 0.274, 0.008, 0.386, blue);
        for (let i = 0; i < 6; i++)
          B(
            u,
            0.94,
            0.081 + 0.041 * i,
            i % 3 ? 0.18 : 0.12,
            0.003,
            0.009,
            i ? edge : led,
          );
      };
      if (["Radio", "Signals", "Sonar", "Radar"].includes(label)) {
        consoleAt(-0.586, 0.653);
        seat(-0.586, -0.627);
        soft(P(0.601, 1.236, 0.539), 1.16, 0.671, 0.606, dark);
        fascia(
          ...P(0.601, 1.322, 0.222),
          0.777,
          -s,
          label === "Radar" ? "SONAR" : label.toUpperCase(),
          index % 10,
        );
        for (let j = 0; j < 8; j++) {
          const u = 0.143 + 0.127 * j;
          line(u, 1.009, 0.194, u, 1.009, 0.249, 0.043, j % 3 ? edge : oxide);
          B(u, 0.956, 0.236, 0.039, 0.011, 0.018, j % 4 ? led : amber);
        }
      } else if (label === "Library" || label === "Records") {
        for (let k = 0; k < 4; k++)
          soft(
            P(-0.69, 0.927 + 0.059 * k, 0.536),
            0.472,
            0.058,
            0.362,
            [oxide, blue, steel, teal][k],
          );
        Pad(-0.4);
        seat(-0.586, -0.627);
        consoleAt(0.586, 0.653);
      } else {
        if (index % 2) Pad(a * s * 1.096);
        else {
          B(a * s * 1.084, 0.907, 0.212, 0.211, 0.012, 0.212, 0xd8bd80);
          for (let j = 0; j < 4; j++)
            B(
              a * s * 1.084,
              0.915,
              0.155 + j * 0.029,
              0.144,
              0.003,
              0.004,
              charcoal,
            );
          line(
            a * s * 1.23,
            0.911,
            0.108,
            a * s * 1.245,
            0.911,
            0.317,
            0.009,
            blue,
          );
        }

        for (let u of [-0.586, 0.586]) {
          consoleAt(u, 0.653);
          seat(u, -0.627);
        }
      }
    }
    if (type === "lab" && ["Core", "Geology"].includes(label)) {
      consoleAt(-0.68, 0.62);
      B(0.561, 0.982, 0.367, 1.151, 0.17, 0.891, steel);
      for (let j = 0; j < 4; j++) {
        const v = 0.061 + j * 0.204;
        line(0.063, 1.144, v, 1.083, 1.144, v, 0.091, dark);
        for (let k = 0; k < 5; k++)
          line(
            0.072 + 0.2 * k,
            1.151,
            v,
            0.256 + 0.2 * k,
            1.151,
            v,
            0.084,
            [oxide, paint, iron, edge, blue][(k + j + index) % 5],
          );
      }
    } else if (type === "lab" && label === "Sterile") {
      soft(P(0, 1.41, 0.571), 1.96, 1.031, 0.638, linen);
      for (const u of [-0.49, 0.49]) {
        line(u, 1.41, 0.25, u, 1.41, 0.14, 0.393, iron);
        line(u, 1.41, 0.14, u, 1.41, 0.094, 0.317, blue);
        line(u, 1.41, 0.08, u, 1.41, -0.035, 0.068, edge);
        for (let i = 0; i < 5; i++)
          line(
            u,
            1.41,
            -0.023,
            u + 0.212 * Math.cos(i * pi * 0.4),
            1.41 + 0.212 * Math.sin(i * pi * 0.4),
            -0.023,
            0.022,
            steel,
          );
      }
    } else if (type === "lab") {
      consoleAt(-0.68, 0.62);
      B(0.509, 1.036, 0.414, 1.08, 0.284, 0.675, linen);
      for (let j = 0; j < 6; j++) {
        V(0.118 + j * 0.142, 1.178, 0.29, 0.39, 0.049, j % 2 ? teal : oxide);
        V(0.118 + j * 0.142, 1.56, 0.29, 0.058, 0.056, iron);
      }
      B(0.534, 1.75, 0.721, 0.94, 0.17, 0.204, dark);
      B(0.534, 1.673, 0.607, 0.85, 0.045, 0.058, white);
    }
    if (type === "cook" && label === "Bakery") {
      if (a > 0) {
        soft(P(0, 1.011, 0.439), 1.65, 0.223, 0.847, iron);
        for (let i = -4; i <= 4; i++)
          line(i * 0.178, 1.16, 0.073, i * 0.178, 1.16, 0.794, 0.082, edge);
        for (const side of [-1, 1])
          V(side * 0.651, 1.097, 0.427, 0.51, 0.049, iron);
        line(-0.722, 1.54, 0.427, 0.722, 1.54, 0.427, 0.103, linen);
      } else {
        soft(P(0, 1.45, 0.749), 0.507, 1.13, 0.302, steel);
        soft(P(0, 1.966, 0.432), 0.677, 0.287, 0.933, oxide);
        V(0, 0.897, 0.273, 0.398, 0.372, edge);
        V(0, 1.293, 0.273, 0.013, 0.338, dark);
        V(0, 1.298, 0.273, 0.553, 0.051, iron);
        for (let i = 0; i < 7; i++)
          V(
            0.139 * Math.cos(i * 2.7),
            1.309 + i * 0.064,
            0.273 + 0.139 * Math.sin(i * 2.7),
            0.061,
            0.04,
            edge,
          );
      }
    } else if (type === "cook" && a === 1) {
      if (index % 2) {
        for (const u of [-0.664, 0.664]) {
          V(u, 0.898, 0.378, 0.654, 0.45, steel);
          V(u, 1.542, 0.378, 0.073, 0.466, edge);
          V(u, 1.612, 0.378, 0.074, 0.094, iron);
          line(u, 1.094, -0.024, u, 1.094, -0.151, 0.041, iron);
        }
      } else {
        for (let i = -1; i <= 1; i++) {
          B(i * 0.81, 0.917, 0.403, 0.755, 0.041, 0.717, charcoal);
          V(i * 0.81, 0.94, 0.4, 0.013, 0.261, iron);
          V(i * 0.81, 0.953, 0.4, 0.009, 0.236, dark);
          B(i * 0.81, 0.94, 0.098, 0.132, 0.009, 0.021, amber);
        }
      }
    } else if (type === "cook") {
      // Enclosed range, enamel fireback and removable filter cassette.
      B(0, 0.44, 0.39, 1.86, 0.74, 1.07, charcoal);
      B(0, 0.469, -0.151, 1.78, 0.62, 0.035, iron);
      B(0, 0.415, -0.175, 1.52, 0.37, 0.024, charcoal);
      for (const h of [0.33, 0.432]) B(0, h, -0.19, 1.39, 0.011, 0.012, steel);
      for (const sign of [-1, 1])
        line(
          sign * 0.69,
          0.566,
          -0.18,
          sign * 0.69,
          0.566,
          -0.252,
          0.023,
          edge,
        );
      line(-0.7, 0.566, -0.252, 0.7, 0.566, -0.252, 0.022, edge);
      for (let j = -2; j <= 2; j++) {
        line(0.33 * j, 0.697, -0.158, 0.33 * j, 0.697, -0.226, 0.055, dark);
        B(0.33 * j, 0.722, -0.229, 0.006, 0.028, 0.007, linen);
      }
      B(0, 1.44, 0.914, 2.65, 1.09, 0.08, dark);
      for (let i = -6; i <= 6; i++)
        for (let j = 0; j < 5; j++)
          B(
            i * 0.202,
            1.006 + j * 0.216,
            0.864,
            0.197,
            0.21,
            0.025,
            (i + j) % 4 ? steel : iron,
          );
      for (let j = -1; j <= 1; j++) {
        const u = j * 0.824;
        V(u, 0.897, 0.345, 0.022, 0.355, charcoal);
        for (let k = 0; k < 4; k++)
          V(
            u,
            0.918 + 0.004 * k,
            0.345,
            0.004,
            0.313 - k * 0.063,
            k % 2 ? dark : iron,
          );
        if ((index + j) % 3 === 0) continue;
        V(u, 0.934, 0.345, 0.283, 0.235, j ? steel : oxide);
        V(u, 1.215, 0.345, 0.032, 0.248, edge);
        V(u, 1.247, 0.345, 0.052, 0.056, dark);
        for (const sign of [-1, 1])
          B(u + sign * 0.281, 1.149, 0.345, 0.119, 0.05, 0.112, charcoal);
      }
      for (let i = -8; i <= 8; i++)
        B(i * 0.135, 1.972, 0.46, 0.097, 0.032, 0.58, charcoal);
      B(0, 2.069, -0.14, 2.56, 0.039, 0.025, paint);
      B(0, 2.17, 0.401, 2.64, 0.38, 1.063, iron);
      B(0, 1.976, -0.012, 1.98, 0.046, 0.091, amber);
      B(0, 3.136, 0.584, 0.812, 1.64, 0.724, dark);
    }
  } else if (type === "rov" || type === "shop") {
    B(0, 0.329, 0, 2.85, 0.65, 1.85, dark);
    B(0, 0.702, 0, 3, 0.094, 2, iron);
    for (let k = -1; k <= 1; k++)
      B(k * 0.898, 0.35, -0.939, 0.75, 0.48, 0.042, steel);
    for (let i = -1; i <= 1; i++) {
      B(i * 0.898, 0.35, -0.967, 0.68, 0.39, 0.027, dark);
      for (let j = 0; j < 3; j++) {
        B(i * 0.898, 0.218 + j * 0.133, -0.986, 0.658, 0.12, 0.021, iron);
        B(i * 0.898, 0.24 + j * 0.133, -1, 0.23, 0.023, 0.017, edge);
      }
    }
    if (label === "Tether" || label === "Conveyor") {
      for (const u of [-0.862, 0.862]) {
        line(u, 1.331, -0.49, u, 1.331, 0.49, 0.433, dark);
        for (const side of [-1, 1])
          line(u, 1.331, 0.49 * side, u, 1.331, 0.575 * side, 0.561, paint);
        for (let j = -5; j <= 5; j++)
          line(u, 1.331, j * 0.087, u, 1.331, j * 0.087 + 0.059, 0.452, steel);
      }
    } else if (label === "Seals" || label === "Bearings") {
      for (let j = -2; j <= 2; j++)
        for (let i = 0; i <= Math.abs(j) + 1; i++) {
          V(
            j * 0.533,
            0.749 + i * 0.117,
            0.111,
            0.112,
            0.232,
            label === "Seals" ? charcoal : edge,
          );
          V(j * 0.533, 0.857 + i * 0.117, 0.111, 0.011, 0.159, dark);
        }
    } else if (type === "rov") {
      for (let u of [-1, 1])
        for (let v of [-1, 1]) {
          V(u * 1.184, 0.723, v * 0.775, 1.253, 0.054, paint);
          line(
            u * 1.184,
            1.96,
            v * 0.775,
            -u * 1.184,
            1.96,
            v * 0.775,
            0.054,
            paint,
          );
          line(u * 0.801, 1.338, 0, u * 0.801, 1.338, v * 0.816, 0.403, steel);
          line(u * 0.801, 1.338, 0, u * 0.801, 1.338, v * 0.846, 0.3, charcoal);
        }
      B(0, 1.386, 0, 1.164, 0.93, 1.28, trim);
      line(0, 1.36, -0.61, 0, 1.36, -0.794, 0.238, rubber);
      line(0, 1.36, -0.79, 0, 1.36, -0.82, 0.158, teal);
    } else {
      for (let j = 0; j < 13; j++) {
        let q = -1.29 + j * 0.2;
        line(
          q,
          1.34,
          0,
          q + 0.197,
          1.34,
          0,
          j % 3 ? 0.484 : 0.569,
          j % 4 ? iron : oxide,
        );
      }
      for (let j of [-1, 1]) B(j * 1.16, 0.927, 0, 0.17, 0.38, 1.26, paint);
    }
  } else if (type === "locker" || type === "shelf" || type === "screen") {
    if (type === "screen") {
      B(0, 1.9, 0, 5.3, 2.93, 0.29, charcoal);
      fascia(
        x,
        1.918,
        z - s * 0.16,
        4.85,
        -s,
        index % 2 ? "SONAR" : "AMRITA",
        index % 12,
      );
      return;
    }
    for (let k = -6; k <= 6; k++) {
      B(k * 0.662, 1.274, 0, 0.636, 2.53, 0.731, steel);
      if (type === "locker") {
        for (const h of [0.38, 1.91])
          V(k * 0.662 - 0.284, h, -0.419, 0.158, 0.023, edge);
        B(k * 0.662 - 0.106, 1.73, -0.421, 0.225, 0.092, 0.02, charcoal);
        B(k * 0.662 - 0.106, 1.73, -0.433, 0.182, 0.055, 0.006, linen);
        B(
          k * 0.662 + 0.18,
          1.31,
          -0.45,
          0.043,
          0.037,
          0.012,
          k % 4 ? edge : paint,
        );
        B(k * 0.662, 1.27, -0.38, 0.581, 2.34, 0.062, k % 3 ? iron : trim);
        B(k * 0.662 + 0.18, 1.239, -0.426, 0.065, 0.29, 0.04, dark);
        for (let j = 0; j < 4; j++)
          B(k * 0.662, 2.058 + j * 0.063, -0.421, 0.35, 0.029, 0.02, charcoal);
      } else
        for (let j = 0; j < 4; j++) {
          B(
            k * 0.662,
            0.36 + j * 0.59,
            -0.364,
            0.589,
            0.48,
            0.125,
            j % 3 ? trim : linen,
          );
          B(k * 0.662, 0.39 + j * 0.59, -0.43, 0.238, 0.07, 0.019, dark);
        }
    }
  } else {
    B(0, 0.122, 0, w, 0.234, d, dark);
    B(0, 0.051, 0, w + 0.018, 0.071, d + 0.018, iron);
    for (const q of [-1, 1])
      for (const r of [-1, 1]) {
        const u = q * (w / 2 - 0.078),
          v = r * (d / 2 - 0.112);
        B(u, 0.142, v, 0.171, 0.119, 0.213, steel);
        line(
          q * w * 0.5,
          0.143,
          v,
          q * (w * 0.5 + 0.022),
          0.143,
          v,
          0.032,
          edge,
        );
      }
    B(0, 2.68, 0, w, 0.124, d, iron);
    if (type === "pump") {
      for (let j = -1; j <= 1; j++) {
        for (let l = 0; l < 6; l++) {
          const r = (l * pi) / 3;
          line(
            -0.47,
            1.41 + 0.139 * Math.sin(r),
            j * 0.79 + 0.139 * Math.cos(r),
            -0.482,
            1.41 + 0.139 * Math.sin(r),
            j * 0.79 + 0.139 * Math.cos(r),
            0.016,
            edge,
          );
        }
        line(-0.469, 1.41, j * 0.79, -0.49, 1.41, j * 0.79, 0.078, dark);
        V(0, 0.21, j * 0.79, 2.29, 0.34, j ? teal : edge);
        V(0, 2.5, j * 0.79, 0.91, 0.091, oxide);
        for (let h of [0.32, 1.89, 2.31]) V(0, h, j * 0.79, 0.065, 0.361, iron);
        line(-0.42, 1.41, j * 0.79, 0, 1.41, j * 0.79, 0.097, edge);
        line(-0.467, 1.41, j * 0.79, -0.42, 1.41, j * 0.79, 0.169, scarlet);
      }
    } else if (type === "store" || type === "aid") {
      for (let j = 0; j < 4; j++) {
        B(0, 0.243 + j * 0.607, 0, w, 0.069, d, edge);
        for (let k = -1; k <= 1; k++) {
          if ((index + k + j) % 13 === 0) continue;
          const y = 0.54 + j * 0.607;
          B(0, y + 0.157, k * 0.818, w - 0.076, 0.023, 0.751, charcoal);
          for (const side of [-1, 1])
            B(
              -w / 2 + 0.021,
              y + 0.149,
              k * 0.818 + side * 0.243,
              0.037,
              0.106,
              0.075,
              edge,
            );
          B(
            0,
            y,
            k * 0.818,
            w - 0.106,
            0.486,
            0.739,
            type === "aid" ? linen : j % 2 ? trim : steel,
          );
          for (let t of [-1, 1])
            B(0, y, k * 0.818 + t * 0.243, w - 0.058, 0.515, 0.042, charcoal);
          B(
            -w / 2 + 0.033,
            y,
            k * 0.818,
            0.049,
            0.068,
            0.274,
            type === "aid" ? scarlet : linen,
          );
          if (type === "aid")
            B(-w / 2 + 0.033, y, k * 0.818, 0.052, 0.257, 0.068, scarlet);
        }
      }
    } else if (type === "shower") {
      for (let k of [-1, 1]) {
        B(0, 1.31, k * 0.636, 1.3, 2.52, 0.06, teal);
        B(0.536, 1.39, k * 0.652, 0.12, 2.49, 1.203, iron);
        V(0.42, 0.94, k * 0.63, 1.32, 0.039, edge);
        line(0.42, 2.25, k * 0.63, -0.049, 2.25, k * 0.63, 0.044, edge);
        V(-0.049, 2.18, k * 0.63, 0.071, 0.157, iron);
        B(0.414, 1.09, k * 0.63, 0.204, 0.115, 0.433, dark);
        B(-0.54, 1.36, k * 0.87, 0.065, 2.28, 0.802, blue);
      }
    } else if (type === "wash") {
      for (let j of [-0.616, 0.616])
        for (let h of [0.829, 2.018]) {
          B(0, h, j, w - 0.132, 1.146, 1.12, linen);
          line(-w * 0.43, h, j, -w * 0.48, h, j, 0.447, iron);
          line(-w * 0.47, h, j, -w * 0.501, h, j, 0.324, charcoal);
        }
    } else {
      for (let j = -1; j <= 1; j++) {
        const v = j * 0.81;
        B(0, 1.39, v, w - 0.06, 2.41, 0.782, type === "gear" ? iron : steel);
        if (type === "gear") {
          B(-w * 0.483, 1.36, v, 0.039, 2.22, 0.673, trim);
          B(-w * 0.499, 1.35, v + 0.214, 0.025, 0.28, 0.087, dark);
          for (let b = 0; b < 4; b++)
            B(-w * 0.502, 2 + b * 0.075, v, 0.017, 0.036, 0.44, charcoal);
        } else
          for (let b = 0; b < 9; b++) {
            B(-w * 0.479, 0.45 + b * 0.252, v, 0.052, 0.191, 0.689, dark);
            B(
              -w * 0.5,
              0.45 + b * 0.252,
              v + 0.196,
              0.022,
              0.036,
              0.084,
              b % 4 ? led : amber,
            );
          }
      }
    }
  }
}
const rubber = 0x101617;
