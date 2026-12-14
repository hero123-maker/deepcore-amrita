import { panel, pi, iron, dark, edge, paint, oxide, add } from "./kit.js";
import { soft } from "./upholstery.js";
import * as T from "three";
const ink = 0x10191d,
  steel = 0x758487,
  cream = 0xc6bfab,
  green = 0x395d58,
  glass = 0x172d37;
const mouse = new T.SphereGeometry(1, 18, 12);
export function pointingDevice(p, turn = false) {
  add(mouse, p, turn ? [0.071, 0.034, 0.046] : [0.046, 0.034, 0.071], ink, 0);
  add(
    mouse,
    [p[0], p[1] + 0.03, p[2]],
    turn ? [0.014, 0.007, 0.005] : [0.005, 0.007, 0.014],
    edge,
    0,
  );
}
export function stationEnd({ B, P, line, V, role, label, s, led, amber }) {
  const face = (u, y, z, r, d, m) => line(u, y, z, u, y, z - d, r, m);
  const tag = (x, y, text, w = 0.62) =>
    panel(
      ...P(x, y, -0.448),
      w,
      0.158,
      s < 0 ? 0 : pi,
      (g, W, H) => {
        g.fillStyle = "#10191a";
        g.fillRect(0, 0, W, H);
        g.fillStyle = "#b3ede2";
        g.font = "bold " + Math.floor(0.61 * H) + "px monospace";
        g.fillText(text, 12, H * 0.73, W - 24);
      },
      256,
    );
  const grip = (x, y, h) => {
    for (const q of [-1, 1])
      face(x, y + (q * h) / 2, -0.342, 0.023, 0.084, edge);
    V(x, y - h / 2, -0.426, h, 0.023, edge);
  };
  const vent = (u, y, w) => {
    for (let j = 0; j < 6; j++)
      B(u, y + j * 0.044, -0.392, w, 0.022, 0.034, ink);
  };
  const shell = (x, w, h) => {
    B(x, 0.095, 0, w - 0.12, 0.19, 0.65, ink);
    soft(P(x, h / 2 + 0.16, 0.036), w, h, 0.738, steel);
  };
  if (role === "cook" || label === "Cold") {
    const bakery = label === "Bakery";
    for (let i = -2; i <= 2; i++) {
      const x = i * 1.74;
      if (label === "Cold" || i < (bakery ? -1 : 0)) {
        shell(x, 1.702, 2.38);
        for (const a of [-1, 1]) {
          const u = x + a * 0.401;
          B(u, 1.16, -0.337, 0.799, 1.958, 0.039, ink);
          soft(P(u, 1.16, -0.357), 0.767, 1.92, 0.039, i % 2 ? edge : 0x92978d);
          grip(x + a * 0.082, 1.13, 0.745);
          for (const h of [0.41, 1.88])
            V(x + a * 0.763, h, -0.38, 0.172, 0.022, iron);
        }
        vent(x - 0.38, 2.21, 0.717);
        B(x + 0.351, 2.32, -0.38, 0.732, 0.201, 0.126, dark);
        tag(x + 0.351, 2.32, i % 2 ? "CHILL +03" : "FROST -20");
      } else if (i === 2 && !bakery) {
        shell(x, 1.69, 0.811);
        for (const a of [-1, 1])
          V(x + a * 0.731, 0.94, 0.22, 1.31, 0.045, iron);
        soft(P(x, 1.823, 0.034), 1.653, 0.826, 0.765, iron);
        B(x, 1.389, -0.312, 1.57, 0.069, 0.094, edge);
        for (let j = 0; j < 13; j++)
          V(x - 0.658 + j * 0.11, 0.968, 0, 0.221, 0.023, edge);
        B(x, 1.91, -0.37, 1.12, 0.22, 0.145, dark);
        tag(x, 1.91, "RINSE  82 C", 1.02);
      } else {
        shell(x, 1.69, 2.312);
        for (let j = 0; j < (bakery ? 3 : 2); j++) {
          const h = bakery ? 0.69 : 1.025,
            y = 0.254 + h * (j + 0.5);
          B(x, y, -0.338, 1.58, h - 0.047, 0.04, iron);
          B(x - 0.124, y, -0.37, 1.194, h - 0.138, 0.038, ink);
          B(x - 0.124, y, -0.398, 1.08, h - 0.244, 0.023, glass);
          for (let k = 0; k < (bakery ? 2 : 4); k++)
            B(
              x - 0.124,
              y - h * 0.19 + k * 0.134,
              -0.412,
              1.044,
              0.017,
              0.012,
              k === 0 ? oxide : steel,
            );
          grip(x + 0.495, y, h * 0.6);
          for (const a of [-1, 1])
            face(
              x + 0.646,
              y + 0.133 * a,
              -0.36,
              0.054,
              0.07,
              a < 0 ? dark : edge,
            );
          B(x + 0.646, y, -0.38, 0.081, 0.02, 0.039, amber);
        }
        B(x, 2.387, -0.37, 1.12, 0.184, 0.145, dark);
        tag(x, 2.387, bakery ? "DECK OVEN" : "STEAM  01", 1);
      }
    }
    return true;
  }
  if (["pump", "power", "data"].includes(role)) {
    const count = role === "pump" ? 5 : role === "power" ? 4 : 7;
    for (let j = 0; j < count; j++) {
      const w = 8.67 / count,
        x = w * (j - (count - 1) / 2);
      if (role === "pump") {
        V(x, 0.03, 0, 2.89, 0.334, green);
        for (const h of [0.13, 0.61, 2.36, 2.81])
          V(x, h, 0, 0.077, 0.394, steel);
        face(x, 1.58, -0.25, 0.242, 0.12, dark);
        face(x, 1.58, -0.37, 0.195, 0.026, cream);
        line(
          x,
          1.58,
          -0.405,
          x + 0.127 * Math.cos(j),
          1.58 + 0.127 * Math.sin(j),
          -0.405,
          0.008,
          ink,
        );
        if (j) line(x - w, 2.04, 0, x, 2.04, 0, 0.111, iron);
      } else {
        shell(x, w - 0.074, 2.74);
        if (role === "power") {
          vent(x, 2.35, w * 0.79);
          for (let i = -1; i <= 1; i++) {
            B(x + i * 0.533, 1.51, -0.357, 0.438, 0.844, 0.055, dark);
            face(x + i * 0.533, 1.63, -0.39, 0.151, 0.055, i ? oxide : paint);
          }
        } else
          for (let i = 0; i < 12; i++) {
            B(x, 0.32 + i * 0.212, -0.356, w - 0.164, 0.184, 0.061, ink);
            B(x - 0.15, 0.32 + i * 0.212, -0.392, 0.648, 0.097, 0.03, iron);
            B(
              x + 0.414,
              0.32 + i * 0.212,
              -0.391,
              0.041,
              0.038,
              0.02,
              (j + i) % 7 ? led : amber,
            );
          }
      }
    }
    return true;
  }
  if (["Library", "Records", "Archive", "Office"].includes(label)) {
    B(0, 1.45, 0.33, 8.78, 2.88, 0.078, dark);
    for (let i = -4; i <= 4; i++)
      B(i * 1.085, 1.45, 0, 0.055, 2.9, 0.702, iron);
    for (let j = 0; j < 6; j++) {
      B(0, 0.14 + j * 0.45, 0, 8.76, 0.044, 0.74, steel);
      for (let i = 0; i < 8; i++)
        for (let k = 0; k < 6; k++) {
          if ((i + j + k) % 17 === 0) continue;
          const x = (i - 3.5) * 1.085 + (k - 2.5) * 0.161,
            y = 0.164 + j * 0.45,
            h = label === "Library" ? 0.265 + 0.027 * ((j + i + k) % 5) : 0.351;
          B(
            x,
            y + h / 2,
            0,
            0.146,
            h,
            0.541,
            [oxide, green, iron, cream, dark][(i + k * j) % 5],
          );
          B(x, y + h * 0.67, -0.274, 0.114, 0.043, 0.014, cream);
        }
    }
    return true;
  }
  if (["store", "aid", "gym"].includes(role)) {
    for (let j = -3; j <= 3; j++) {
      const x = j * 1.23;
      V(x - 0.612, 0, 0, 2.63, 0.04, iron);
      for (let i = 0; i < 4; i++) {
        const h = 0.118 + 0.627 * i;
        B(x, h, 0, 1.216, 0.067, 0.803, edge);
        if (role === "gym") {
          for (const a of [-1, 1]) {
            line(
              x + a * 0.27,
              h + 0.202,
              -0.26,
              x + a * 0.27,
              h + 0.202,
              0.26,
              0.168,
              ink,
            );
            face(x + a * 0.27, h + 0.202, -0.26, 0.056, 0.059, edge);
          }
        } else if (label === "Pantry" || label === "Pharmacy") {
          for (let k = -2; k <= 2; k++) {
            V(x + k * 0.213, h + 0.033, 0, 0.388, 0.089, cream);
            V(
              x + k * 0.213,
              h + 0.42,
              0,
              0.061,
              0.099,
              role === "aid" ? green : oxide,
            );
          }
        } else {
          soft(
            P(x, h + 0.28, 0),
            1.098,
            0.486,
            0.68,
            role === "aid" ? cream : iron,
          );
          B(x, h + 0.398, -0.343, 1.103, 0.034, 0.023, ink);
          for (const a of [-1, 1])
            B(x + a * 0.338, h + 0.39, -0.37, 0.084, 0.134, 0.051, edge);
        }
      }
    }
    return true;
  }
  return false;
}
