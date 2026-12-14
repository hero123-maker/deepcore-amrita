import {
  box,
  bar,
  pi,
  tau,
  panel,
  iron,
  dark,
  edge,
  oxide,
  paint,
} from "./kit.js";
import { hash } from "./schedule.mjs";
import { white, amber, led } from "./furnish.js";
const cloth = [
    0x384b4c, 0x743d36, 0x36465e, 0xb38643, 0x686b52, 0x73616c, 0x406963,
    0xbcac89,
  ],
  ink = 0x10161a,
  paper = 0xc5bea9;
// Local coordinates run left to right, up and out from the locker face.
export function belongings({ x, z, a, s, zone, pair, seed }) {
  const sign = -a;
  const P = (u, y, v) => [x + v * sign, y, z - u * sign];
  const B = (u, h, v, w, H, d, c) => box(...P(u, h, v), d, H, w, c);
  const L = (u, h, v, t, H, q, r, c) => bar(P(u, h, v), P(t, H, q), r, c);
  const V = (u, y, v, h, r, c) => L(u, y, v, u, y + h, v, r, c);
  const label = (u, h, v, w, height, fn) =>
    panel(...P(u, h, v), w, height, (sign * pi) / 2, fn, 128);
  const arc = (u, h, v, r, mat) => {
    for (let i = 0; i < 8; i++)
      L(
        u + r * Math.cos((i * pi) / 8),
        h + r * Math.sin((i * pi) / 8),
        v,
        u + r * Math.cos(((i + 1) * pi) / 8),
        h + r * Math.sin(((i + 1) * pi) / 8),
        v,
        0.01,
        mat,
      );
  };
  for (const i of [0, 1]) {
    const y = 0.066 + 1.258 * i,
      n = pair * 2 + i + 1,
      c = hash(zone + "-" + n),
      m = cloth[c % 8],
      m2 = cloth[(c >> 8) & 7],
      open = c % 5 < 3;
    const id = String(n).padStart(2, "0");
    B(0, y + 0.61, -0.286, 0.568, 1.22, 0.052, ink);
    for (const d of [-1, 1])
      B(d * 0.266, y + 0.61, 0.004, 0.036, 1.226, 0.614, iron);
    for (const h of [0.017, 0.337, 1.21])
      B(0, y + h, 0, 0.537, 0.04, 0.616, edge);
    B(0, y + 1.126, 0.312, 0.53, 0.136, 0.056, dark);
    label(-0.072, y + 1.13, 0.344, 0.332, 0.095, (g, w, h) => {
      g.fillStyle = "#192329";
      g.fillRect(0, 0, w, h);
      g.fillStyle = "#c59b54";
      g.fillRect(0, 3, 3, h - 6);
      g.fillStyle = "#a0a9a7";
      g.font = "19px Barlow,sans-serif";
      g.fillText(zone, 10, 25, 69);
      g.fillStyle = "#eceee6";
      g.font = "34px Barlow,sans-serif";
      g.fillText(id, 87, 30);
    });
    B(0.184, y + 1.125, 0.344, 0.06, 0.021, 0.018, open ? amber : led);
    // Number repeated on the bed's end rail.
    B(-0.411 * s * a, y + 0.256, -0.324, 0.226, 0.106, 0.038, ink);
    label(-0.411 * s * a, y + 0.256, -0.302, 0.147, 0.074, (g) => {
      g.fillStyle = "#c6bfac";
      g.font = "60px Barlow, sans-serif";
      g.fillText(id, 23, 53);
    });
    if (!open) {
      B(0, y + 0.544, 0.304, 0.497, 1.022, 0.057, c % 2 ? 0x425863 : 0x586866);
      for (let q = 0; q < 5; q++)
        B(0, y + 0.831 + q * 0.039, 0.341, 0.321, 0.017, 0.015, dark);
      B(0.163, y + 0.516, 0.347, 0.064, 0.175, 0.049, ink);
      B(0.164, y + 0.527, 0.381, 0.025, 0.104, 0.041, edge);
      B(-0.083, y + 0.282, 0.343, 0.126, 0.139, 0.012, m);
      B(-0.087, y + 0.368, 0.349, 0.045, 0.039, 0.016, paper);
    } else {
      // Shutter slides vertically into the header.
      for (let j = 0; j < 3; j++)
        B(0, y + 0.992 + j * 0.024, 0.299, 0.487, 0.019, 0.052, edge);
      B(0, y + 0.948, 0.051, 0.395, 0.024, 0.049, amber);
      switch (c % 4) {
        case 0:
        case 1: // jacket and hanging harness
          L(-0.21, y + 0.875, -0.08, 0.21, y + 0.875, -0.08, 0.014, edge);
          B(-0.044, y + 0.638, -0.043, 0.26, 0.47, 0.163, m);
          for (let k of [-1, 1]) {
            L(
              -0.04 + k * 0.115,
              y + 0.825,
              -0.043,
              -0.042 + k * 0.166,
              y + 0.437,
              0.093,
              0.048,
              m,
            );
            B(-0.04 + k * 0.08, y + 0.634, 0.05, 0.026, 0.446, 0.024, dark);
            B(-0.04 + k * 0.076, y + 0.561, 0.079, 0.079, 0.108, 0.03, iron);
          }
          B(-0.04, y + 0.65, 0.043, 0.016, 0.423, 0.026, edge);
          break;
        case 2: // field bag
          B(-0.053, y + 0.522, 0.018, 0.332, 0.34, 0.342, m);
          for (let k of [-1, 1])
            B(-0.052 + 0.106 * k, y + 0.529, 0.022, 0.036, 0.365, 0.361, dark);
          B(-0.05, y + 0.494, 0.216, 0.182, 0.11, 0.067, m2);
          arc(-0.047, y + 0.703, 0.041, 0.077, edge);
          break;
        default: // stacked towels and radio
          for (let j = 0; j < 4; j++)
            B(
              -0.069,
              y + 0.392 + j * 0.059,
              0.066,
              0.313,
              0.055,
              0.326,
              cloth[(c + j) % 8],
            );
          B(-0.052, y + 0.728, 0.085, 0.153, 0.202, 0.11, ink);
          B(-0.052, y + 0.761, 0.147, 0.123, 0.056, 0.017, led);
          V(-0.096, y + 0.82, 0.09, 0.123, 0.008, edge);
      }
      if (c % 3) {
        for (let b of [-1, 1]) {
          B(b * 0.101, y + 0.089, 0.106, 0.143, 0.096, 0.324, ink);
          B(
            b * 0.101,
            y + 0.182,
            0.012,
            0.134,
            0.179,
            0.159,
            c % 2 ? dark : m2,
          );
          for (let j = 0; j < 4; j++)
            B(
              b * 0.101,
              y + 0.134 + 0.035 * j,
              0.096,
              0.116,
              0.012,
              0.012,
              edge,
            );
        }
      } else
        for (let b = 0; b < 5; b++) {
          B(
            -0.157 + b * 0.071,
            y + 0.153,
            0.102,
            0.061,
            0.222 - 0.019 * (b % 3),
            0.271,
            cloth[(b + c) % 8],
          );
          B(-0.157 + b * 0.071, y + 0.189, 0.242, 0.042, 0.021, 0.011, paper);
        }
    }
    // Bedside charging shelf and an individually selected keepsake.
    const u = -s * a * 0.541;
    B(u, y + 0.361, 0.006, 0.476, 0.041, 0.384, iron);
    B(u, y + 0.58, -0.146, 0.45, 0.427, 0.042, dark);
    B(u + 0.11, y + 0.465, -0.118, 0.144, 0.092, 0.022, edge);
    for (let j of [-1, 1])
      B(u + 0.11 + j * 0.035, y + 0.463, -0.102, 0.022, 0.043, 0.018, ink);
    const h = y + 0.386;
    switch ((c >>> 9) % 9) {
      case 0:
      case 1:
        for (let b = 0; b < 3; b++)
          B(
            u - 0.057,
            h + 0.022 + b * 0.042,
            0.051,
            0.222,
            0.039,
            0.17,
            cloth[(c + b) % 8],
          );
        break;
      case 2:
        B(u - 0.069, h + 0.079, 0.032, 0.203, 0.158, 0.12, ink);
        B(u - 0.069, h + 0.079, 0.1, 0.159, 0.102, 0.022, iron);
        L(
          u - 0.064,
          h + 0.085,
          0.104,
          u - 0.064,
          h + 0.085,
          0.146,
          0.056,
          dark,
        );
        break;
      case 3:
        V(u - 0.079, h, 0.058, 0.096, 0.098, m);
        for (let j = -1; j <= 1; j++)
          L(
            u - 0.08,
            h + 0.062,
            0.059,
            u - 0.082 + j * 0.078,
            h + 0.216 - 0.03 * Math.abs(j),
            0.065,
            0.028,
            0x4e754c,
          );
        break;
      case 4:
        arc(u - 0.067, h + 0.088, 0.083, 0.09, dark);
        for (const b of [-1, 1])
          B(u - 0.066 + b * 0.087, h + 0.054, 0.079, 0.045, 0.105, 0.087, ink);
        break;
      case 5:
        B(u - 0.058, h + 0.016, 0.077, 0.241, 0.029, 0.147, ink);
        B(u - 0.056, h + 0.033, 0.077, 0.208, 0.012, 0.124, 0x447477);
        break;
      case 6:
        V(u - 0.066, h, 0.031, 0.213, 0.054, edge);
        V(u - 0.066, h + 0.214, 0.032, 0.046, 0.047, m);
        break;
      default:
        V(u - 0.075, h, 0.052, 0.115, 0.064, m2);
        L(
          u - 0.021,
          h + 0.035,
          0.052,
          u + 0.038,
          h + 0.076,
          0.052,
          0.015,
          edge,
        );
        L(
          u + 0.038,
          h + 0.076,
          0.052,
          u - 0.021,
          h + 0.097,
          0.052,
          0.015,
          edge,
        );
    }
    if (c % 3 !== 0)
      label(u - 0.081, h + 0.285, -0.116, 0.164, 0.131, (g, w, H) => {
        g.fillStyle = "#d5cdb6";
        g.fillRect(0, 0, w, H);
        g.fillStyle = c % 2 ? "#b48262" : "#637f8d";
        g.fillRect(6, 6, w - 12, H - 21);
        g.fillStyle = "#edcf91";
        g.beginPath();
        g.arc(32 + (c % 55), 28, 12, 0, tau);
        g.fill();
        g.fillStyle = "#213f42";
        for (let j = 0; j < 116; j++) {
          const h =
            42 + 14 * Math.sin(0.082 * j + c) + 10 * Math.cos(j * 0.037);
          g.fillRect(j + 6, h, 1, 86 - h);
        }
      });
    B(u + 0.154, h + 0.059, 0.072, 0.074, 0.114, 0.074, m);
    V(u + 0.154, h + 0.118, 0.072, 0.037, 0.026, edge);
    if ((c >>> 12) % 4 === 0) {
      const fabric = cloth[(c >>> 6) % 8];
      for (let j = 0; j < 9; j++)
        B(
          u - 0.19 + j * 0.042,
          h + 0.611,
          -0.503 + 0.02 * (j % 2),
          0.044,
          0.492,
          0.021,
          fabric,
        );
    }
  }
}
