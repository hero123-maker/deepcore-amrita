import { reflectedTubes } from "./illumination.js";
import { crew } from "./layout.mjs";
// Stationary top-entry pressure suit. Local +Z is the chest, metres.
import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { scene } from "./kit.js";
const rig = new T.Group(),
  bins = new Map(),
  pi = Math.PI;
rig.rotation.y = pi;
rig.position.set(87.45, 0, 19.65);
scene.add(rig);
function finish(color, metalness = 0.42, roughness = 0.36) {
  const m = new T.MeshStandardMaterial({ color, metalness, roughness });
  m.onBeforeCompile = (shader) => {
    reflectedTubes(shader);
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <color_fragment>",
      `
 #include <color_fragment>
 vec3 q=floor(vSuit*520.);
 float grain=fract(sin(dot(q,vec3(23.1,61.7,11.5)))*1327.);
 float dirt=sin(vSuit.y*63.+sin(vSuit.x*43.))*sin(vSuit.z*88.+vSuit.x*29.);
 float scuff=sin(680.*vSuit.y+128.*vSuit.x+9.*sin(vSuit.z*72.));
 diffuseColor.rgb*=.91+.13*grain+.065*dirt;
 diffuseColor.rgb*=1.-.32*smoothstep(.92,1.,scuff)*smoothstep(.3,.9,dirt);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.098,.064,.036),.53*smoothstep(1.32,1.75,dirt+grain));
 diffuseColor.rgb*=.77+.23*smoothstep(.0,.5,vSuit.y);
 `,
    );
    shader.vertexShader =
      "varying vec3 vSuit;\n" +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nvSuit=position;",
      );
    shader.fragmentShader = "varying vec3 vSuit;\n" + shader.fragmentShader;
  };
  return m;
}
const black = finish(0x252d33),
  rim = finish(0x67717a, 0.63),
  shell = finish(0x50585e),
  rubber = finish(0x101315, 0.06, 0.67),
  brass = finish(0xb68950),
  white = new T.MeshBasicMaterial({ color: 0xdfffff });
function part(g, m, x, y, z, rx = 0, ry = 0, rz = 0) {
  if (!bins.has(m)) bins.set(m, []);
  bins
    .get(m)
    .push(
      (g.index ? g.toNonIndexed() : g)
        .rotateX(rx)
        .rotateY(ry)
        .rotateZ(rz)
        .translate(x, y, z),
    );
}
const block = (x, y, z, w, h, d, m, r = 0.012, a = 0, b = 0, c = 0) =>
  part(new RoundedBoxGeometry(w, h, d, 2, r), m, x, y, z, a, b, c);
const drum = (x, y, z, r, h, m, a = 0, b = 0, t = r) =>
  part(new T.CylinderGeometry(t, r, h, 36), m, x, y, z, a, 0, b);
const ring = (x, y, z, r, w, m, ratio = 1) =>
  part(
    new T.TorusGeometry(r, w, 10, 56).rotateX(pi / 2).scale(1, 1, ratio),
    m,
    x,
    y,
    z,
  );
const ball = (x, y, z, w, h, d, m) =>
  part(new T.SphereGeometry(1, 36, 22).scale(w, h, d), m, x, y, z);
const hose = (m, r, ...points) =>
  part(
    new T.TubeGeometry(
      new T.CatmullRomCurve3(points.map((p) => new T.Vector3(...p))),
      30,
      r,
      10,
    ),
    m,
    0,
    0,
    0,
  );
function pivot(x, y, z, r, s) {
  for (const [d, k, m] of [
    [0, 1, black],
    [0.018, 0.88, rim],
    [0.032, 0.76, shell],
    [0.043, 0.55, black],
    [0.05, 0.32, rim],
  ])
    drum(x + s * d, y, z, r * k, 0.022, m, 0, pi / 2);
  for (let j = 0; j < 8; j++)
    drum(
      x + s * 0.05,
      y + Math.cos((j * pi) / 4) * r * 0.69,
      z + Math.sin((j * pi) / 4) * r * 0.69,
      0.007,
      0.014,
      brass,
      0,
      pi / 2,
    );
}
function plate(y, z, w, h, d, m) {
  const shape = new T.Shape(),
    a = w / 2,
    b = h / 2;
  shape.setFromPoints(
    [
      [-a, b * 0.56],
      [-a * 0.78, b],
      [a * 0.78, b],
      [a, b * 0.56],
      [a * 0.86, -b * 0.39],
      [a * 0.6, -b],
      [-a * 0.6, -b],
      [-a * 0.86, -b * 0.39],
    ].map(([x, y]) => new T.Vector2(x, y)),
  );
  part(
    new T.ExtrudeGeometry(shape, {
      depth: d,
      bevelSize: 0.009,
      bevelThickness: 0.009,
      bevelSegments: 3,
    }),
    m,
    0,
    y,
    z,
  );
}
// Saddle, heel trays, stanchions and hoist
block(0, 0.046, -0.1, 1.54, 0.092, 1.17, black);
block(0, 2.54, -0.48, 1.57, 0.16, 0.21, shell);
for (const s of [-1, 1])
  block(s * 0.68, 2.46, -0.018, 0.074, 0.08, 1.02, black);
block(0, 2.46, 0.415, 1.45, 0.08, 0.142, black);
block(0, 2.41, 0.409, 1.19, 0.031, 0.075, white);
block(0, 1.5, -0.25, 0.53, 0.65, 0.27, black, 0.08);
assemble();
const ivory = finish(0xe4d8c3, 0.16, 0.51),
  porcelain = finish(0xf1e8d6, 0.21, 0.4),
  canvas = finish(0xa49d91, 0.035, 0.85),
  flex = finish(0x686761, 0.08, 0.71),
  orange = finish(0xff710e, 0.12, 0.44),
  foil = finish(0xc0c6bf, 0.57, 0.29),
  signal = new T.MeshBasicMaterial({ color: 0x71faff });
// Profiled pressure liner. Radii follow the cross sections at each seam.
function profile(x, z, rows, m, depth = 1) {
  const points = rows.map(([y, r]) => new T.Vector2(r, y));
  const geo = new T.LatheGeometry(points, 40).scale(1, 1, depth);
  part(geo, m, x, 0, z);
}
function sealJoint(x, y, r, h, count) {
  const rows = [];
  for (let i = 0; i <= count * 8; i++) {
    const u = i / (count * 8);
    rows.push([
      y + h * (u - 0.5),
      r *
        (0.88 + 0.09 * Math.sin(u * pi) - 0.057 * Math.cos(u * count * 2 * pi)),
    ]);
  }
  profile(x, 0, rows, flex);
}
function strut(a, b, r, m) {
  const v = new T.Vector3(...b).sub(new T.Vector3(...a));
  const g = new T.CylinderGeometry(r, r, v.length(), 16);
  g.applyQuaternion(
    new T.Quaternion().setFromUnitVectors(
      new T.Vector3(0, 1, 0),
      v.normalize(),
    ),
  );
  part(g, m, ...a.map((n, i) => (n + b[i]) / 2));
}
function conduit(points, r) {
  const path = new T.CatmullRomCurve3(points.map((p) => new T.Vector3(...p)));
  part(new T.TubeGeometry(path, 48, r, 12), rubber, 0, 0, 0);
  for (let i = 0; i < 34; i++) {
    const t = (i + 0.5) / 34;
    const g = new T.TorusGeometry(r, 0.002, 5, 14);
    g.applyQuaternion(
      new T.Quaternion().setFromUnitVectors(
        new T.Vector3(0, 0, 1),
        path.getTangentAt(t),
      ),
    );
    part(g, black, ...path.getPointAt(t).toArray());
  }
}
function bolt(x, y, z, r = 0.008) {
  drum(x, y, z, r * 1.45, 0.006, black, pi / 2);
  part(new T.CylinderGeometry(r, r, 0.009, 6), rim, x, y, z + 0.005, pi / 2);
}
profile(
  0,
  0,
  [
    [0.93, 0.01],
    [0.98, 0.17],
    [1.07, 0.228],
    [1.17, 0.201],
    [1.27, 0.215],
    [1.38, 0.245],
    [1.5, 0.267],
    [1.57, 0.23],
    [1.63, 0.154],
  ],
  canvas,
  0.76,
);
profile(
  0,
  0,
  [
    [1.15, 0.205],
    [1.18, 0.224],
    [1.29, 0.226],
    [1.4, 0.257],
    [1.5, 0.276],
    [1.58, 0.23],
    [1.64, 0.17],
  ],
  ivory,
  0.805,
);
block(0, 1.397, -0.204, 0.461, 0.629, 0.246, rubber, 0.09);
block(0, 1.4, -0.226, 0.451, 0.615, 0.237, ivory, 0.082);
block(0, 1.403, -0.343, 0.364, 0.505, 0.034, rim, 0.056);
block(0, 1.403, -0.361, 0.349, 0.492, 0.027, porcelain, 0.05);
for (const y of [1.25, 1.55])
  for (const s of [-1, 1])
    block(s * 0.183, y, -0.366, 0.089, 0.046, 0.037, rim);
plate(1.402, 0.166, 0.401, 0.31, 0.048, ivory);
plate(1.486, 0.214, 0.349, 0.131, 0.012, porcelain);
plate(1.307, 0.21, 0.224, 0.134, 0.025, ivory);
block(0, 1.329, 0.244, 0.086, 0.043, 0.02, rim);
for (let i = -1; i <= 1; i++)
  block(i * 0.019, 1.329, 0.256, 0.009, 0.021, 0.006, signal, 0.002);
block(0, 1.172, 0.166, 0.199, 0.071, 0.054, ivory);
for (const y of [1.602, 1.628])
  ring(0, y, 0, 0.194, 0.016, y > 1.61 ? rim : rubber, 0.94);
for (const s of [-1, 1]) {
  const x = s * 0.148;
  // Layered boot, ankle socket, tread and toe cap.
  block(x, 0.053, 0.04, 0.213, 0.087, 0.346, rubber, 0.035);
  for (let j = 0; j < 8; j++)
    block(x, 0.025, -0.101 + j * 0.041, 0.221, 0.037, 0.027, black, 0.005);
  block(x, 0.109, 0.044, 0.204, 0.115, 0.331, ivory, 0.048);
  block(x, 0.091, 0.176, 0.202, 0.077, 0.096, flex, 0.027);
  for (const y of [0.146, 0.18, 0.211])
    ring(x, y, 0, 0.098, 0.012, y === 0.18 ? rim : rubber);
  profile(
    x,
    0,
    [
      [0.163, 0.094],
      [0.205, 0.1],
      [0.341, 0.119],
      [0.466, 0.117],
      [0.522, 0.104],
    ],
    ivory,
  );
  for (const [lo, hi, m] of [
    [0.248, 0.297, orange],
    [0.297, 0.331, foil],
    [0.331, 0.38, orange],
  ])
    profile(
      x,
      0,
      [
        [lo, 0.111 + (lo - 0.24) * 0.092],
        [hi, 0.111 + (hi - 0.24) * 0.092],
      ],
      m,
    );
  sealJoint(x, 0.573, 0.104, 0.174, 6);
  profile(
    x,
    0,
    [
      [0.634, 0.101],
      [0.683, 0.115],
      [0.841, 0.126],
      [0.997, 0.116],
      [1.084, 0.094],
    ],
    canvas,
  );
  profile(
    x,
    0,
    [
      [0.629, 0.105],
      [0.658, 0.122],
      [0.734, 0.127],
      [0.752, 0.122],
    ],
    ivory,
  );
  for (const y of [0.207, 0.48, 0.667, 0.75, 0.97])
    ring(x, y, 0, y < 0.3 ? 0.102 : 0.117, 0.007, y === 0.97 ? flex : ivory);
  const outer = s * 0.253;
  for (const [a, b] of [
    [0.182, 0.37],
    [0.37, 0.568],
    [0.568, 0.784],
    [0.784, 1.01],
  ]) {
    strut([outer, a, 0], [outer, b, 0], 0.019, rim);
    strut([outer, a + 0.035, 0], [outer, b - 0.038, 0], 0.023, foil);
    pivot(outer, b, 0, 0.039, s);
  }
  block(
    s * 0.229,
    0.906,
    0.048,
    0.06,
    0.272,
    0.105,
    ivory,
    0.022,
    0,
    0,
    -s * 0.091,
  );
  block(
    s * 0.16,
    1.189,
    0.099,
    0.168,
    0.06,
    0.081,
    ivory,
    0.016,
    0,
    s * 0.58,
    s * 0.146,
  );
  for (const [u, y, z] of [
    [0.085, 1.17, 0.195],
    [0.091, 1.268, 0.244],
    [0.158, 1.495, 0.238],
    [0.135, 1.362, 0.224],
  ])
    bolt(s * u, y, z);
  conduit(
    [
      [s * 0.162, 1.36, 0.145],
      [s * 0.262, 1.241, 0.117],
      [s * 0.267, 1.186, -0.104],
      [s * 0.221, 1.336, -0.216],
    ],
    0.016,
  );
  conduit(
    [
      [s * 0.185, 1.734, -0.092],
      [s * 0.262, 1.668, -0.14],
      [s * 0.265, 1.442, -0.216],
      [s * 0.224, 1.255, -0.234],
    ],
    0.019,
  );
  // Sleeve assembled vertically and rotated as a unit around the shoulder.
  const start = new Map([...bins].map(([m, a]) => [m, a.length]));
  ball(0, 1.502, 0, 0.155, 0.149, 0.156, ivory);
  profile(
    0,
    0,
    [
      [1.39, 0.149],
      [1.454, 0.165],
      [1.511, 0.155],
      [1.581, 0.127],
      [1.619, 0.084],
    ],
    ivory,
  );
  profile(
    0,
    0,
    [
      [1.428, 0.163],
      [1.45, 0.167],
    ],
    foil,
  );
  profile(
    0,
    0,
    [
      [1.45, 0.167],
      [1.48, 0.163],
    ],
    orange,
  );
  ring(0, 1.39, 0, 0.147, 0.009, rim);
  port(-s * 0.051, 1.537, 0.145, 0.062);
  profile(
    0,
    0,
    [
      [1.301, 0.091],
      [1.351, 0.108],
      [1.491, 0.115],
      [1.54, 0.107],
    ],
    ivory,
  );
  drum(0, 1.344, 0, 0.117, 0.086, ivory);
  ring(0, 1.483, 0, 0.113, 0.006, rim);
  sealJoint(0, 1.257, 0.093, 0.138, 5);
  profile(
    0,
    0,
    [
      [0.998, 0.068],
      [1.056, 0.071],
      [1.164, 0.092],
      [1.208, 0.088],
    ],
    ivory,
  );
  ring(0, 1.162, 0, 0.094, 0.006, flex);
  ring(0, 1.04, 0, 0.076, 0.005, flex);
  port(s * 0.069, 1.256, 0.053, 0.043);
  block(0, 1.125, 0.087, 0.099, 0.098, 0.031, porcelain, 0.017);
  for (const y of [1.108, 1.155]) bolt(s * 0.031, y, 0.095, 0.005);
  for (const y of [0.969, 0.998, 1.19])
    ring(0, y, 0, y > 1.1 ? 0.088 : 0.069, 0.009, y < 1 ? black : foil);
  ball(0, 0.932, 0, 0.067, 0.09, 0.052, rubber);
  block(0, 0.921, 0.047, 0.116, 0.085, 0.034, ivory, 0.012);
  for (let i = 0; i < 4; i++) {
    const u = (i - 1.5) * 0.029;
    const tip = 0.794 + 0.012 * Math.abs(i - 1.6);
    strut([u, 0.899, 0], [u, tip, -0.017], 0.014, black);
    for (const y of [0.87, 0.837]) drum(u, y, 0.003, 0.014, 0.025, ivory);
    ball(u, tip, -0.017, 0.014, 0.021, 0.016, rubber);
  }
  strut([-s * 0.042, 0.953, 0.008], [-s * 0.087, 0.87, 0.03], 0.022, flex);
  for (const [m, arr] of bins)
    for (const geo of arr.slice(start.get(m) || 0))
      geo
        .translate(0, -1.502, 0)
        .rotateZ(s * 0.288)
        .translate(s * 0.322, 1.502, 0);
}
// Raised die-cast access covers and recessed circular service ports.
function cover(x, y, z, w, h, d, m, angle = 0) {
  const cut = Math.min(w, h) * 0.212,
    a = w / 2,
    b = h / 2;
  const outline = [
    [-a + cut, b],
    [a - cut, b],
    [a, b - cut],
    [a, -b + cut],
    [a - cut, -b],
    [-a + cut, -b],
    [-a, -b + cut],
    [-a, b - cut],
  ];
  const g = new T.ExtrudeGeometry(
    new T.Shape(outline.map((v) => new T.Vector2(...v))),
    { depth: d, bevelSegments: 2, bevelSize: 0.004, bevelThickness: 0.004 },
  );
  part(g, m, x, y, z, 0, 0, angle);
}
function port(x, y, z, r) {
  for (const [k, d, m] of [
    [1, 0, black],
    [0.94, 0.009, ivory],
    [0.81, 0.017, rim],
    [0.7, 0.024, foil],
    [0.58, 0.027, flex],
    [0.52, 0.03, ivory],
    [0.21, 0.034, rim],
  ])
    drum(x, y, z + d, r * k, 0.012, m, pi / 2);
  for (let j = 0; j < 6; j++)
    bolt(
      x + 0.842 * r * Math.cos((j * pi) / 3),
      y + 0.842 * r * Math.sin((j * pi) / 3),
      z + 0.019,
      0.004,
    );
}
const lightLens = new T.MeshBasicMaterial({ color: 0xfff3d8 });
function searchlight(x, y, z, r) {
  drum(x, y, z, r, 0.128, black, pi / 2);
  for (let j = 0; j < 7; j++)
    drum(x, y, z - 0.054 + j * 0.015, r * 1.092, 0.006, rim, pi / 2);
  for (const [k, d, m] of [
    [1.08, 0.054, ivory],
    [0.98, 0.062, black],
    [0.865, 0.069, foil],
    [0.753, 0.075, lightLens],
  ])
    drum(x, y, z + d, k * r, 0.01, m, pi / 2);
  for (const side of [-1, 1])
    drum(x + side * r, y, z, 0.016, 0.025, brass, 0, pi / 2);
}
cover(0, 1.388, 0.225, 0.211, 0.046, 0.006, orange);
cover(0, 1.286, 0.23, 0.263, 0.102, 0.022, porcelain);
port(0, 1.302, 0.26, 0.052);
cover(0, 1.135, 0.15, 0.224, 0.124, 0.073, black);
cover(0, 1.136, 0.225, 0.173, 0.1, 0.022, ivory);
block(0, 1.127, 0.255, 0.109, 0.064, 0.019, porcelain, 0.008);
part(new T.TorusGeometry(0.032, 0.006, 8, 24), foil, 0, 1.047, 0.206);
plate(1.022, 0.111, 0.171, 0.159, 0.044, ivory);
for (const s of [-1, 1]) {
  const u = s * 0.151;
  // Shell overlaps end above the bellows, leaving the flexible seal visible.
  profile(
    u,
    0,
    [
      [0.655, 0.119],
      [0.684, 0.132],
      [0.809, 0.143],
      [0.892, 0.132],
      [0.923, 0.113],
    ],
    ivory,
    0.99,
  );
  profile(
    u,
    0,
    [
      [0.694, 0.135],
      [0.723, 0.139],
    ],
    orange,
  );
  profile(
    u,
    0,
    [
      [0.723, 0.14],
      [0.738, 0.141],
    ],
    foil,
  );
  block(
    u + s * 0.034,
    0.814,
    0.134,
    0.048,
    0.074,
    0.017,
    rim,
    0.005,
    0,
    s * 0.19,
    -s * 0.14,
  );
  block(u + s * 0.034, 0.814, 0.146, 0.024, 0.051, 0.012, brass, 0.003);
  for (const a of [-1, 1]) bolt(u + a * 0.062, 0.86, 0.118, 0.005);
  cover(u, 0.523, 0.087, 0.153, 0.113, 0.033, rim, s * 0.05);
  cover(u, 0.522, 0.121, 0.134, 0.091, 0.021, porcelain, s * 0.05);
  for (const a of [-1, 1])
    for (const j of [-1, 1])
      bolt(u + a * 0.044, 0.522 + j * 0.027, 0.147, 0.005);
  block(u, 0.421, 0.115, 0.138, 0.071, 0.022, ivory, 0.011);
  ring(u, 0.395, 0, 0.119, 0.007, flex);
  cover(u, 0.216, 0.094, 0.142, 0.057, 0.023, ivory);
  for (const a of [-1, 1]) bolt(u + a * 0.047, 0.216, 0.123, 0.006);
  for (let j = 0; j < 5; j++)
    block(u + (j - 2) * 0.037, 0.058, 0.221, 0.021, 0.051, 0.016, black, 0.004);
  strut([s * 0.204, 1.036, 0.081], [s * 0.243, 0.806, 0.063], 0.023, foil);
  port(s * 0.172, 1.386, 0.224, 0.064);
  for (const a of [-1, 1]) bolt(s * 0.101, 1.285 + a * 0.031, 0.259, 0.006);
  strut([s * 0.077, 1.535, 0.193], [s * 0.177, 1.63, 0.118], 0.033, ivory);
  for (let j = 0; j < 3; j++)
    bolt(s * (0.089 + j * 0.031), 1.545 + j * 0.028, 0.221 - j * 0.022, 0.005);
  block(s * 0.132, 1.194, 0.191, 0.06, 0.039, 0.04, flex, 0.009);
  port(s * 0.218, 1.014, 0.084, 0.034);
  strut([s * 0.119, 1.513, 0.197], [s * 0.206, 1.601, 0.113], 0.02, foil);
  for (let j = 0; j < 3; j++)
    block(
      s * (0.137 + j * 0.021),
      1.542 + j * 0.018,
      0.176 - j * 0.019,
      0.021,
      0.043,
      0.03,
      ivory,
      0.003,
      0,
      0,
      -s * 0.713,
    );
  conduit(
    [
      [s * 0.1, 1.133, 0.195],
      [s * 0.229, 1.132, 0.121],
      [s * 0.259, 1.183, 0.007],
      [s * 0.245, 1.281, -0.054],
    ],
    0.022,
  );
  block(s * 0.104, 1.136, 0.21, 0.026, 0.078, 0.05, rim, 0.005);
  block(s * 0.105, 1.136, 0.238, 0.01, 0.045, 0.009, brass, 0.003);
  // Ribbed work lamps carried by separate shoulder yokes.
  strut([s * 0.281, 1.562, 0], [s * 0.427, 1.763, 0], 0.03, black);
  strut([s * 0.317, 1.614, 0.014], [s * 0.427, 1.728, 0.014], 0.036, ivory);
  searchlight(s * 0.444, 1.765, 0.011, 0.06);
  hose(
    orange,
    0.008,
    [s * 0.447, 1.761, -0.053],
    [s * 0.462, 1.685, -0.083],
    [s * 0.385, 1.649, -0.092],
    [s * 0.362, 1.556, -0.065],
  );
  // Rear air bottles, retaining hoops and inspection plugs.
  drum(s * 0.253, 1.433, -0.213, 0.052, 0.302, foil);
  for (const h of [1.276, 1.329, 1.513, 1.584]) {
    drum(s * 0.253, h, -0.213, 0.057, 0.025, rim);
    drum(s * 0.253, h, -0.213, 0.059, 0.009, brass);
  }
  conduit(
    [
      [s * 0.255, 1.59, -0.213],
      [s * 0.241, 1.712, -0.162],
      [s * 0.13, 1.721, -0.202],
      [0, 1.71, -0.219],
    ],
    0.014,
  );
  for (const y of [1.19, 1.29, 1.491, 1.61])
    drum(s * 0.125, y, -0.383, 0.01, 0.016, rim, pi / 2);
}
profile(
  0,
  0,
  [
    [1.532, 0.195],
    [1.567, 0.239],
    [1.593, 0.234],
    [1.625, 0.214],
    [1.663, 0.197],
    [1.682, 0.164],
  ],
  ivory,
  0.93,
);
for (const y of [1.566, 1.614, 1.642])
  ring(
    0,
    y,
    0,
    y < 1.58 ? 0.234 : 0.213,
    0.007,
    y === 1.614 ? rim : foil,
    0.944,
  );
cover(0, 1.587, 0.19, 0.123, 0.042, 0.034, porcelain);
for (const a of [-1, 1]) bolt(a * 0.046, 1.588, 0.23, 0.006);
const body = assemble();
// Open the stance below the hip, keeping coupled joints on the same axis.
for (const mesh of body.children) {
  const p = mesh.geometry.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i);
    if (y < 1.08 && Math.abs(x) < 0.327)
      p.setX(
        i,
        x + Math.sign(x) * 0.043 * T.MathUtils.smoothstep(1.08 - y, 0, 0.76),
      );
  }
}
const label = document.createElement("canvas");
label.width = 512;
label.height = 96;
const ctx = label.getContext("2d");
ctx.font = "bold 77px sans-serif";
ctx.fillStyle = "#10151a";
ctx.textAlign = "center";
ctx.fillText("AMRITA", 256, 78);
const logo = new T.Mesh(
  new T.PlaneGeometry(0.204, 0.044),
  new T.MeshBasicMaterial({
    map: new T.CanvasTexture(label),
    transparent: true,
  }),
);
logo.position.set(0, 1.486, 0.239);
body.add(logo);
const rearLogo = logo.clone();
rearLogo.position.set(0, 1.537, -0.379);
rearLogo.rotation.y = pi;
body.add(rearLogo);
const X = 1.11;
drum(X, 0.49, 0, 0.065, 0.97, rim);
drum(X, 0.055, 0, 0.29, 0.11, black);
drum(X, 0.992, 0, 0.254, 0.052, rim);
assemble();
const glass = finish(0x213841, 0.55, 0.13);
glass.onBeforeCompile = (shader) => {
  reflectedTubes(shader);
  shader.fragmentShader = shader.fragmentShader.replace(
    "#include <opaque_fragment>",
    `
 vec3 ray=reflect(-normalize(vViewPosition),normal);
 outgoingLight+=vec3(.37,.59,.68)*(.28*max(0.,ray.y)+.7*pow(1.-abs(dot(normal,normalize(vViewPosition))),3.));
 #include <opaque_fragment>`,
  );
};
ball(0, 1.813, -0.024, 0.211, 0.212, 0.211, porcelain);
ball(0, 1.806, 0.081, 0.177, 0.165, 0.158, glass);
for (const [r, w, z, m] of [
  [0.211, 0.011, 0.082, rim],
  [0.197, 0.019, 0.105, porcelain],
  [0.175, 0.009, 0.137, black],
  [0.163, 0.007, 0.148, foil],
  [0.154, 0.007, 0.154, rim],
])
  part(new T.TorusGeometry(r, w, 10, 56).scale(1, 0.923, 1), m, 0, 1.806, z);
for (let i = 0; i < 16; i++) {
  const a = (i * pi) / 8;
  bolt(0.198 * Math.sin(a), 1.806 + 0.183 * Math.cos(a), 0.127, 0.006);
}
block(0, 2.008, 0.059, 0.163, 0.061, 0.146, rim, 0.018);
for (const s of [-1, 0, 1]) searchlight(s * 0.041, 2.044, 0.091, 0.021);
block(0.262, 1.913, 0.074, 0.116, 0.101, 0.094, rim, 0.019);
block(0.262, 1.913, 0.127, 0.098, 0.082, 0.018, black, 0.011);
for (const [r, z, m] of [
  [0.037, 0.14, foil],
  [0.032, 0.152, rubber],
  [0.023, 0.159, glass],
])
  drum(0.262, 1.913, z, r, 0.018, m, pi / 2);
strut([0.179, 1.86, 0], [0.264, 1.909, 0.059], 0.021, black);
hose(
  orange,
  0.008,
  [0.259, 1.902, 0.051],
  [0.269, 1.839, 0.072],
  [0.211, 1.806, 0.073],
);
for (const s of [-1, 1]) {
  pivot(s * 0.195, 1.799, -0.013, 0.059, s);
  hose(
    rubber,
    0.011,
    [s * 0.213, 1.82, -0.022],
    [s * 0.224, 1.761, -0.076],
    [s * 0.177, 1.68, -0.125],
  );
  block(
    s * 0.158,
    1.651,
    0.11,
    0.068,
    0.047,
    0.072,
    ivory,
    0.009,
    0,
    0,
    s * 0.578,
  );
  bolt(s * 0.158, 1.651, 0.15);
}
const helmet = assemble();
helmet.position.set(X, -0.6, 0);
for (const [x, y, z, color, power] of [
  [0, 2.34, 0.36, 0xd2f8ff, 2.5],
  [1.62, 1.43, 0.6, 0xffd29b, 2],
  [-1.2, 1.05, 0.52, 0xabdeff, 2.2],
]) {
  const light = new T.PointLight(color, power, 3);
  light.position.set(x, y, z);
  rig.add(light);
}
export const fieldSuit = body.clone();
const fieldLid = helmet.clone();
fieldLid.position.set(0, 0, 0);
fieldSuit.add(fieldLid);
fieldSuit.position.set(66, 0, -1.56);
if (location.hash === "#pack") fieldSuit.rotation.y = pi;
scene.add(fieldSuit);
// Docked helmets lock into the collar. Only the service unit needs a helmet stand.
crew.forEach(([x, z], i) => {
  const cradle = body.clone(),
    lid = helmet.clone();
  lid.position.set(0, 0, 0);
  cradle.add(lid);
  cradle.rotation.y = pi / 2;
  cradle.position.set(x, 0, z);
  scene.add(cradle);
});
function assemble() {
  const part = new T.Group();
  for (const [m, gs] of bins) part.add(new T.Mesh(mergeGeometries(gs), m));
  bins.clear();
  rig.add(part);
  return part;
}
