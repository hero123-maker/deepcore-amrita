import { box, bar, pi, tau, iron, edge, paint, oxide, dark } from "./kit.js";
import { white, amber, led } from "./furnish.js";
const ink = 0x0d1519,
  blue = 0x314956,
  jade = 0x38716c,
  red = 0xb84d34,
  ivory = 0xacae9d;
// Coordinates are relative to a mounting plane. +depth always faces into the room.
export function device({ part: h, frame: f, addon: t }, x, y, z, face, k = 1) {
  const [dx, dy, dz] = face;
  const P = (u, v, d) => [
    x + k * (dx ? d * dx : u),
    y + k * (dy ? -d : v),
    z + k * (dx ? u : dy ? v : d * dz),
  ];
  const B = (u, v, d, w, H, D, m = iron) =>
    box(
      ...P(u, v, d),
      k * (dx ? D : w),
      k * (dy ? D : H),
      k * (dx ? w : dy ? H : D),
      m,
    );
  const L = (u, v, d, U, V, D, r, c) => bar(P(u, v, d), P(U, V, D), k * r, c);
  const H = (u, v, d, w, r, m) => L(u - w / 2, v, d, u + w / 2, v, d, r, m);
  const V = (u, v, d, len, r, m) =>
    L(u, v - len / 2, d, u, v + len / 2, d, r, m);
  const F = (u, v, d, r, len, m) => L(u, v, d, u, v, d + len, r, m);
  const each = (n, step, fn) => {
    for (let i = 0; i < n; i++) fn((i - (n - 1) * 0.5) * step, i);
  };
  const tone = [blue, iron, oxide, jade, edge, dark][(t + f) % 6];
  const dial = (u, v, r, d = 0.18) => {
    F(u, v, d, r, 0.063, dark);
    F(u, v, d + 0.062, r * 0.84, 0.012, ivory);
    L(u, v, d + 0.08, u + 0.48 * r, v + 0.38 * r, d + 0.08, 0.012, red);
  };
  const fan = (u, v, r) => {
    F(u, v, 0.06, r, 0.09, edge);
    F(u, v, 0.15, 0.91 * r, 0.028, ink);
    for (let j = 0; j < 7; j++) {
      const a = (j * tau) / 7;
      L(
        u,
        v,
        0.203,
        u + r * 0.72 * Math.cos(a),
        v + r * 0.72 * Math.sin(a),
        0.203,
        r * 0.149,
        iron,
      );
    }
    F(u, v, 0.169, 0.261 * r, 0.071, tone);
    each(5, r * 0.31, (n) => H(u, v + n, 0.267, 1.76 * r, 0.012, dark));
  };
  const screen = (u, v, w, b) => {
    B(u, v, 0.144, w, b, 0.132, ink);
    B(u, v, 0.213, w * 0.91, b * 0.85, 0.018, 0x123337);
  };
  const reel = (u, v, r) => {
    F(u, v, 0.096, r, 0.108, ink);
    F(u, v, 0.199, r * 0.749, 0.027, tone);
    F(u, v, 0.221, r * 0.374, 0.052, edge);
  };
  B(0, 0, 0.024, 1.33, 0.76, 0.062, f % 3 === 0 ? iron : dark);
  switch (f) {
    case 0:
      each(2, 1.16, (u) => V(u, 0.143, 0.082, 1.12, 0.036, edge));
      break;
    case 1:
      B(0, -0.39, 0.125, 1.55, 0.109, 0.304, paint);
      each(2, 1.445, (u) => B(u, -0.285, 0.122, 0.076, 0.213, 0.281, iron));
      break;
    case 2:
      each(7, 0.209, (x) => V(x, 0, 0.363, 0.83, 0.014, iron));
      each(2, 0.798, (y) => H(0, y, 0.352, 1.42, 0.027, edge));
      break;
    case 3:
      each(2, 1.35, (u) => B(u, 0, 0.088, 0.073, 0.91, 0.235, tone));
      break;
    case 4:
      each(2, 0.788, (v) => {
        B(0, v, 0.069, 1.602, 0.087, 0.172, iron);
        each(4, 0.411, (u) => F(u, v, 0.147, 0.027, 0.031, edge));
      });
      break;
    case 5:
      B(0, 0, 0.035, 1.59, 0.89, 0.077, dark);
      each(2, 1.407, (u) => {
        for (const v of [-0.36, 0.36]) F(u, v, 0.084, 0.027, 0.031, edge);
      });
      break;
    case 6:
      each(2, 0.745, (v) => {
        H(0, v, 0.327, 1.428, 0.031, paint);
        each(2, 1.428, (u) => F(u, v, 0, 0.034, 0.329, iron));
      });
      break;
    case 7:
      each(2, 1.33, (u) =>
        each(8, 0.106, (v) => B(u, v, 0.112, 0.199, 0.045, 0.236, edge)),
      );
      break;
    case 8:
      each(2, 1.321, (u) => {
        V(u, 0, 0.133, 0.864, 0.054, edge);
        each(2, 0.553, (v) => F(u, v, 0.15, 0.069, 0.064, dark));
      });
      break;
    case 9:
      B(0, 0, 0.006, 1.5, 0.892, 0.13, tone);
      B(0, 0, 0.073, 1.29, 0.769, 0.038, ink);
      break;
    case 10:
      H(0, 0.426, 0.141, 1.589, 0.058, dark);
      each(3, 0.498, (u) => F(u, 0.426, 0.121, 0.087, 0.114, edge));
      break;
    case 11:
      each(2, 1.276, (u) =>
        each(2, 0.626, (v) => B(u, v, 0.136, 0.199, 0.132, 0.191, oxide)),
      );
      break;
  }
  // Left-hand functional unit
  const q = -0.184;
  switch (h) {
    case 0:
      fan(q, 0, 0.367);
      break;
    case 1:
      each(2, 0.44, (u) => fan(q + u, 0, 0.207));
      break;
    case 2:
      each(7, 0.1, (v) => B(q, v, 0.147, 0.884, 0.052, 0.198, edge));
      break;
    case 3:
      each(12, 0.071, (u) => B(q + u, 0, 0.14, 0.038, 0.62, 0.148, ivory));
      each(2, 0.631, (v) => B(q, v, 0.189, 0.871, 0.048, 0.122, paint));
      break;
    case 4:
      each(6, 0.105, (v, j) => {
        H(q, v, 0.168, 0.683, 0.046, oxide);
        if (j < 5)
          V(q + (j % 2 ? 0.34 : -0.34), v + 0.052, 0.168, 0.108, 0.048, edge);
      });
      break;
    case 5:
      each(6, 0.113, (v) =>
        L(-0.57, v - 0.069, 0.113, 0.203, v + 0.053, 0.206, 0.037, iron),
      );
      V(q, 0.003, 0.25, 0.68, 0.03, paint);
      break;
    case 6:
      H(q, 0.176, 0.167, 0.789, 0.073, iron);
      each(4, 0.201, (u) => {
        V(q + u, -0.08, 0.158, 0.531, 0.04, oxide);
        F(q + u, 0.064, 0.189, 0.067, 0.071, red);
      });
      break;
    case 7:
      dial(-0.32, 0.02, 0.267, 0.125);
      V(0.111, 0.01, 0.138, 0.567, 0.071, edge);
      break;
    case 8:
      H(q, 0, 0.168, 0.666, 0.18, steel);
      each(6, 0.098, (u) => V(q + u, 0, 0.31, 0.261, 0.021, edge));
      break;
    case 9:
      each(2, 0.345, (u) => {
        V(q + u, -0.065, 0.158, 0.407, 0.111, jade);
        V(q + u, 0.19, 0.158, 0.127, 0.133, chrome);
      });
      H(q, 0.254, 0.123, 0.789, 0.038, oxide);
      break;
    case 10:
      V(q, 0, 0.168, 0.628, 0.141, iron);
      H(q, 0.05, 0.173, 0.774, 0.08, edge);
      dial(q, 0.078, 0.156);
      break;
    case 11:
      each(3, 0.259, (u) => {
        H(q, -0.227, 0.15, 0.747, 0.055, edge);
        V(q + u, -0.086, 0.123, 0.346, 0.069, iron);
        reel(q + u, 0.114, 0.122);
      });
      break;
    case 12:
      each(3, 0.268, (u, j) => {
        V(q + u, 0, 0.193, 0.616, 0.101, j === 1 ? ivory : tone);
        V(q + u, 0.222, 0.193, 0.058, 0.118, paint);
      });
      break;
    case 13:
      reel(q, 0.01, 0.316);
      L(-0.491, 0.014, 0.218, -0.5, -0.44, 0.318, 0.044, red);
      break;
    case 14:
      each(2, 0.45, (u) => reel(q + u, 0, 0.218));
      H(q, -0.24, 0.136, 0.832, 0.034, oxide);
      break;
    case 15:
      F(q, 0, 0.126, 0.284, 0.128, blue);
      F(q, 0, 0.25, 0.136, 0.048, edge);
      H(q, 0.213, 0.187, 0.836, 0.07, oxide);
      break;
    case 16:
      each(2, 0.31, (v) =>
        each(7, 0.112, (u) => B(q + u, v, 0.163, 0.071, 0.259, 0.152, iron)),
      );
      break;
    case 17:
      B(q, 0, 0.146, 0.565, 0.507, 0.155, red);
      V(q, 0.031, 0.25, 0.36, 0.063, dark);
      H(q, 0.166, 0.289, 0.269, 0.049, paint);
      break;
    case 18:
      each(3, 0.199, (v) => {
        H(q, v, 0.158, 0.81, 0.043, oxide);
        each(2, 0.556, (u) => F(q + u, v, 0.16, 0.071, 0.094, ivory));
      });
      break;
    case 19:
      each(4, 0.198, (u, j) => {
        B(q + u, -0.112, 0.17, 0.173, 0.34, 0.164, steel);
        B(q + u, 0.13, 0.14, 0.129, 0.239, 0.076, tone);
        B(q + u, -0.09, 0.261, 0.082, 0.021, 0.02, j ? led : amber);
      });
      break;
    case 20:
      each(2, 0.411, (u) => dial(q + u, 0.096, 0.184, 0.115));
      each(5, 0.143, (u) => F(q + u, -0.207, 0.116, 0.039, 0.086, red));
      break;
    case 21:
      each(3, 0.249, (u) => {
        V(q + u, 0, 0.16, 0.582, 0.079, ink);
        each(6, 0.077, (v) => V(q + u, v, 0.16, 0.045, 0.099, oxide));
      });
      break;
    case 22:
      each(5, 0.148, (u, j) => {
        B(q + u, 0, 0.143, 0.118, 0.504, 0.107, ivory);
        B(q + u, j % 2 ? 0.041 : -0.08, 0.224, 0.087, 0.158, 0.089, ink);
      });
      break;
    case 23:
      screen(q, 0, 0.769, 0.55);
      each(6, 0.105, (u) => B(q + u, -0.12, 0.243, 0.072, 0.055, 0.041, edge));
      dial(q, 0.075, 0.098, 0.227);
      break;
    case 24:
      each(4, 0.146, (v) => {
        B(q, v, 0.153, 0.836, 0.115, 0.121, steel);
        each(6, 0.118, (u, j) =>
          B(q + u, v, 0.219, 0.058, 0.043, 0.025, j === 4 ? led : ink),
        );
      });
      break;
    case 25:
      F(-0.35, 0.078, 0.118, 0.204, 0.071, ink);
      each(5, 0.054, (v) => H(-0.35, 0.078 + v, 0.199, 0.3, 0.012, edge));
      F(0.039, -0.085, 0.165, 0.106, 0.063, red);
      break;
    case 26:
      screen(q, 0, 0.862, 0.56);
      each(17, 0.044, (u, j) =>
        B(q + u, 0.1 * Math.sin(j * 0.92), 0.23, 0.038, 0.038, 0.013, led),
      );
      break;
    case 27:
      each(2, 0.42, (u) => {
        F(q + u, 0, 0.111, 0.193, 0.08, ink);
        F(q + u, 0, 0.19, 0.127, 0.026, iron);
        F(q + u, 0, 0.21, 0.055, 0.019, dark);
      });
      break;
    case 28:
      each(2, 0.366, (u) => reel(q + u, 0.082, 0.163));
      H(q, -0.203, 0.209, 0.679, 0.041, edge);
      break;
    case 29:
      each(5, 0.143, (u, j) => {
        F(q + u, 0.19, 0.119, 0.049, 0.081, tone);
        L(
          q + u,
          0.19,
          0.196,
          q + u - 0.049,
          -0.219,
          0.264,
          0.021,
          j % 2 ? oxide : edge,
        );
      });
      break;
    case 30:
      H(q, 0.214, 0.138, 0.615, 0.049, iron);
      F(q, -0.029, 0.125, 0.19, 0.173, ink);
      F(q, -0.029, 0.29, 0.103, 0.042, jade);
      break;
    case 31:
      each(3, 0.263, (u, j) => {
        V(q + u, 0, 0.196, j === 1 ? 0.711 : 0.481, 0.035, edge);
        F(q + u, -0.177, 0.198, 0.08, 0.048, amber);
      });
      break;
    case 32:
      each(3, 0.256, (u, j) => {
        F(q + u, 0, 0.1, 0.115, 0.049, ivory);
        F(q + u, 0, 0.145, 0.067, 0.092, [jade, paint, oxide][j]);
      });
      break;
    case 33:
      each(2, 0.337, (u) => {
        B(q + u, 0.084, 0.167, 0.28, 0.386, 0.188, ivory);
        V(q + u, -0.174, 0.162, 0.139, 0.038, iron);
      });
      break;
    case 34:
      B(q, 0, 0.145, 0.655, 0.55, 0.155, ivory);
      each(2, 1, (_, j) =>
        B(q, 0, 0.23, j ? 0.079 : 0.316, j ? 0.316 : 0.079, 0.026, red),
      );
      break;
    case 35:
      each(3, 0.22, (v) => {
        B(q, v, 0.133, 0.617, 0.182, 0.122, blue);
        B(q, v, 0.201, 0.247, 0.048, 0.037, ivory);
      });
      break;
    case 36:
      each(7, 0.109, (u, j) => {
        V(q + u, 0, 0.173, 0.394, 0.038, j % 2 ? jade : ivory);
        V(q + u, 0.229, 0.173, 0.082, 0.046, oxide);
      });
      break;
    case 37:
      H(q, 0.248, 0.125, 0.843, 0.023, iron);
      each(3, 0.235, (u) => {
        B(q + u, 0.052, 0.147, 0.168, 0.309, 0.109, ivory);
        V(q + u, -0.202, 0.146, 0.265, 0.013, edge);
      });
      break;
    case 38:
      each(6, 0.121, (u, j) =>
        V(q + u, 0, 0.182, 0.308 + 0.046 * j, 0.033, edge),
      );
      H(q, -0.099, 0.227, 0.836, 0.029, iron);
      break;
    case 39:
      B(q, 0, 0.193, 0.81, 0.577, 0.172, ivory);
      F(q, 0, 0.277, 0.212, 0.037, ink);
      F(q, 0, 0.311, 0.153, 0.015, jade);
      break;
    case 40:
      each(2, 0.313, (v) =>
        each(3, 0.281, (u) => {
          B(q + u, v, 0.128, 0.251, 0.271, 0.12, tone);
          B(q + u, v, 0.193, 0.117, 0.045, 0.021, paper);
        }),
      );
      break;
    case 41:
      each(5, 0.134, (u, j) => {
        F(q + u, 0.169, 0.111, 0.043, 0.112, edge);
        B(
          q + u,
          0.061 - j * 0.016,
          0.232,
          0.058,
          0.184 + j * 0.026,
          0.043,
          paint,
        );
      });
      break;
    case 42:
      screen(q, 0.077, 0.802, 0.431);
      B(q, -0.223, 0.238, 0.719, 0.062, 0.208, iron);
      each(6, 0.093, (u) => B(q + u, 0.178, 0.231, 0.059, 0.024, 0.02, led));
      break;
    case 43:
      V(q, 0, 0.185, 0.367, 0.069, dark);
      each(2, 0.359, (v) => H(q, v, 0.185, 0.227, 0.087, edge));
      L(q, -0.231, 0.185, 0.129, -0.353, 0.15, 0.024, ink);
      break;
    case 44:
      H(q, 0.272, 0.243, 0.811, 0.032, chrome);
      each(3, 0.252, (u, j) =>
        B(q + u, -0.011, 0.202, 0.203, 0.519, 0.07, [ivory, blue, jade][j]),
      );
      break;
    case 45:
      each(3, 0.167, (v, j) =>
        B(q, v, 0.169, 0.722 - j * 0.033, 0.151, 0.233, j % 2 ? ivory : edge),
      );
      break;
    case 46:
      each(7, 0.103, (u, j) =>
        B(
          q + u,
          -0.037,
          0.158,
          0.081,
          0.557 - 0.051 * (j % 3),
          0.147,
          [oxide, teal, edge][j % 3],
        ),
      );
      break;
    case 47:
      dial(q, 0, 0.313, 0.112);
      L(q, 0, 0.206, q - 0.174, -0.095, 0.206, 0.018, ink);
      break;
    case 48:
      reel(q, 0.082, 0.239);
      each(2, 0.243, (u) => V(q + u, -0.14, 0.18, 0.49, 0.025, paint));
      H(q, -0.321, 0.186, 0.299, 0.036, iron);
      break;
    case 49:
      H(q, 0.108, 0.168, 0.827, 0.147, dark);
      each(3, 0.27, (u) => F(q + u, -0.127, 0.131, 0.12, 0.105, paint));
      break;
    case 50:
      each(3, 0.253, (u) => {
        F(q + u, 0, 0.123, 0.114, 0.102, ink);
        F(q + u, 0, 0.22, 0.083, 0.024, white);
      });
      break;
    case 51:
      F(q, 0, 0.08, 0.256, 0.179, edge);
      each(3, 0.125, (v) =>
        each(3, 0.125, (u) => F(q + u, v, 0.26, 0.014, 0.014, ink)),
      );
      break;
    case 52:
      each(6, 0.092, (v) => B(q, v, 0.175, 0.934, 0.038, 0.21, steel));
      break;
    case 53:
      B(q, 0, 0.153, 0.886, 0.526, 0.178, iron);
      F(q, 0, 0.234, 0.217, 0.064, ink);
      each(5, 0.061, (v) => H(q, v, 0.305, 0.338, 0.014, edge));
      break;
    case 54:
      each(5, 0.103, (v, j) =>
        H(q, v, 0.136, 0.822, 0.044, j % 2 ? oxide : dark),
      );
      each(2, 0.603, (u) => V(q + u, 0, 0.187, 0.604, 0.021, edge));
      break;
    case 55:
      B(q, 0, 0.126, 0.858, 0.404, 0.198, steel);
      each(2, 0.204, (v) => B(q, v, 0.231, 0.742, 0.147, 0.042, white));
      break;
  }
  const u = 0.471;
  switch (t) {
    case 0:
      each(2, 0.314, (v) => dial(u, v, 0.124, 0.101));
      break;
    case 1:
      F(u, 0, 0.11, 0.153, 0.084, paint);
      V(u, 0.052, 0.235, 0.33, 0.038, ink);
      break;
    case 2:
      each(4, 0.062, (n, j) =>
        L(
          u + n,
          0.202,
          0.228,
          u - n * 0.36,
          -0.361,
          0.206,
          0.023,
          j ? dark : oxide,
        ),
      );
      break;
    case 3:
      V(u, 0, 0.161, 0.658, 0.073, iron);
      each(2, 0.44, (v) => V(u, v, 0.161, 0.052, 0.106, edge));
      break;
    case 4:
      each(4, 0.112, (v) =>
        each(2, 0.126, (n) => B(u + n, v, 0.169, 0.094, 0.073, 0.089, edge)),
      );
      break;
    case 5:
      each(3, 0.194, (v) => F(u, v, 0.121, 0.058, 0.076, ink));
      break;
    case 6:
      each(3, 0.161, (v, j) =>
        V(u, v, 0.127, 0.126, 0.074, [jade, amber, red][j]),
      );
      break;
    case 7:
      B(u, 0.081, 0.137, 0.272, 0.365, 0.178, oxide);
      V(u, -0.211, 0.128, 0.284, 0.041, edge);
      break;
    case 8:
      B(u, 0, 0.151, 0.281, 0.606, 0.144, dark);
      B(u, 0, 0.237, 0.184, 0.476, 0.041, jade);
      break;
    case 9:
      each(2, 0.134, (n) => V(u + n, 0, 0.174, 0.651, 0.043, oxide));
      H(u, -0.288, 0.176, 0.181, 0.035, edge);
      break;
    case 10:
      B(u, 0, 0.112, 0.17, 0.643, 0.157, dark);
      B(u, 0, 0.201, 0.083, 0.502, 0.03, amber);
      break;
    case 11:
      each(8, 0.069, (v) => B(u, v, 0.139, 0.286, 0.041, 0.189, edge));
      break;
    case 12:
      each(2, 0.139, (n) => V(u + n, 0, 0.212, 0.41, 0.035, chrome));
      each(2, 0.394, (v) => H(u, v, 0.211, 0.199, 0.028, chrome));
      break;
    case 13:
      each(3, 0.18, (v, j) =>
        B(u, v, 0.147, 0.214, 0.133, 0.114, j ? ink : red),
      );
      break;
    case 14:
      B(u, 0, 0.111, 0.305, 0.634, 0.072, jade);
      each(5, 0.105, (v) => H(u, v, 0.166, 0.213, 0.012, edge));
      break;
    case 15:
      reel(u, 0, 0.136);
      each(2, 0.17, (n) => V(u + n, 0, 0.268, 0.174, 0.021, red));
      break;
  }
}
const chrome = 0x97a19c,
  steel = 0x475257,
  teal = 0x305953,
  paper = 0xbcb6a4;
