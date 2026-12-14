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
 vec3 q=floor(vSuit*530.);
 float grain=fract(sin(dot(q,vec3(23.1,61.7,11.5)))*1327.);
 diffuseColor.rgb*=.94+.12*grain;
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
  yellow = finish(0xd28332),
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
part(
  new T.LatheGeometry(
    [
      [0.23, 1.27],
      [0.36, 1.41],
      [0.386, 1.62],
      [0.317, 1.794],
      [0.295, 1.79],
      [0.294, 1.4],
    ].map((p) => new T.Vector2(...p)),
    48,
  ).scale(1, 1, 0.84),
  shell,
  0,
  0,
  0,
);
block(0, 1.31, 0, 0.56, 0.44, 0.412, black, 0.097);
ball(0, 1.09, 0, 0.343, 0.21, 0.233, black);
plate(1.09, 0.173, 0.55, 0.22, 0.054, shell);
for (let i = 0; i < 3; i++)
  plate(
    1.235 + i * 0.075,
    0.18 + i * 0.017,
    0.468 + i * 0.037,
    0.095,
    0.052,
    i === 1 ? black : shell,
  );
plate(1.568, 0.215, 0.693, 0.338, 0.072, black);
plate(1.59, 0.264, 0.605, 0.243, 0.047, shell);
plate(1.602, 0.31, 0.345, 0.102, 0.008, black);
const canvas = document.createElement("canvas");
canvas.width = 512;
canvas.height = 104;
const ctx = canvas.getContext("2d");
ctx.font = "bold 83px sans-serif";
ctx.fillStyle = "#d4cbb9";
ctx.fillText("A M R I T A", 24, 83);
part(
  new T.PlaneGeometry(0.266, 0.054),
  new T.MeshBasicMaterial({
    map: new T.CanvasTexture(canvas),
    transparent: true,
  }),
  0,
  1.606,
  0.33,
);
// The entire entry aperture remains clear.
drum(0, 1.48, 0, 0.268, 0.018, rubber);
for (const [h, r, w, m] of [
  [1.78, 0.308, 0.04, shell],
  [1.818, 0.314, 0.017, rim],
  [1.842, 0.305, 0.024, black],
  [1.867, 0.302, 0.009, brass],
  [1.86, 0.291, 0.011, rubber],
])
  ring(0, h, 0, r, w, m, 0.87);
for (let j = 0; j < 12; j++) {
  const a = (j * pi) / 6;
  block(
    0.326 * Math.sin(a),
    1.817,
    0.286 * Math.cos(a),
    0.061,
    0.07,
    0.037,
    shell,
    0.006,
    0,
    a,
  );
  drum(0.327 * Math.sin(a), 1.854, 0.287 * Math.cos(a), 0.01, 0.009, brass);
}
for (const s of [-1, 1]) {
  const x = s * 0.195;
  for (const h of [0.395, 0.523, 0.812, 0.928, 1.4, 1.462]) {
    const leg = h < 1;
    const u = leg ? s * 0.195 : s * 0.47;
    ring(u, h, 0, leg ? (h < 0.6 ? 0.152 : 0.169) : 0.143, 0.009, black);
    for (let i = -1; i <= 1; i += 2)
      drum(
        u + i * (leg ? 0.081 : 0.07),
        h,
        leg ? 0.177 : 0.126,
        0.008,
        0.012,
        brass,
        pi / 2,
      );
  }
  for (let i = 0; i < 3; i++)
    block(
      s * 0.452,
      1.653 + i * 0.033,
      0.209 - i * 0.009,
      0.142,
      0.018,
      0.026,
      rim,
      0.006,
    );
  block(s * 0.69, 1.28, -0.49, 0.104, 2.54, 0.174, shell);
  block(s * 0.69, 1.28, -0.39, 0.034, 2.36, 0.03, rim);
  block(s * 0.69, 1.024, -0.47, 0.185, 0.21, 0.24, yellow);
  block(s * 0.46, 1.02, -0.46, 0.49, 0.12, 0.145, rim);
  block(s * 0.239, 0.991, -0.24, 0.12, 0.119, 0.5, yellow);
  block(s * 0.222, 0.123, 0.012, 0.367, 0.056, 0.547, rim);
  hose(
    rubber,
    0.024,
    [s * 0.7, 2.43, -0.46],
    [s * 0.77, 1.82, -0.4],
    [s * 0.72, 1.28, -0.26],
    [s * 0.48, 1.26, -0.24],
    [s * 0.31, 1.45, -0.186],
  );
  hose(
    brass,
    0.009,
    [s * 0.71, 2.43, -0.46],
    [s * 0.79, 1.82, -0.4],
    [s * 0.74, 1.28, -0.26],
    [s * 0.48, 1.23, -0.24],
    [s * 0.31, 1.45, -0.18],
  );
  for (let i = 0; i < 4; i++)
    drum(
      s * (0.194 + i * 0.026),
      1.494 + i * 0.052,
      0.299,
      0.009,
      0.019,
      rim,
      pi / 2,
    );
  block(
    s * 0.32,
    1.659,
    0.164,
    0.088,
    0.267,
    0.116,
    black,
    0.024,
    0,
    s * 0.45,
    -s * 0.48,
  );
  block(
    s * 0.32,
    1.657,
    0.224,
    0.023,
    0.143,
    0.021,
    rim,
    0.005,
    0,
    0,
    -s * 0.48,
  );
  // segmented hip, femur, knee bearing, greave and tread
  drum(x, 0.887, 0, 0.154, 0.331, shell, 0, 0, 0.18);
  for (const y of [0.757, 0.97, 1.017])
    ring(x, y, 0, y > 0.9 ? 0.169 : 0.151, 0.014, black);
  block(x, 0.874, 0.107, 0.256, 0.233, 0.131, shell, 0.049, -0.09);
  ball(x, 0.681, 0.013, 0.15, 0.145, 0.144, rubber);
  pivot(x + s * 0.126, 0.676, 0.01, 0.103, s);
  block(x, 0.674, 0.146, 0.218, 0.179, 0.103, black, 0.048);
  block(x, 0.678, 0.194, 0.157, 0.122, 0.022, rim);
  drum(x, 0.456, 0, 0.131, 0.309, black, 0, 0, 0.163);
  block(x, 0.454, 0.106, 0.221, 0.273, 0.123, shell, 0.044, 0.09);
  for (const y of [0.314, 0.348, 0.572])
    ring(x, y, 0, y > 0.5 ? 0.159 : 0.138, 0.016, rim);
  block(x, 0.239, 0.061, 0.31, 0.196, 0.46, black, 0.062);
  block(x, 0.236, 0.195, 0.304, 0.133, 0.232, shell, 0.047);
  block(x, 0.18, 0.065, 0.327, 0.066, 0.496, rubber);
  for (let i = 0; i < 7; i++)
    block(x, 0.166, -0.136 + i * 0.066, 0.338, 0.042, 0.036, black);
  // Shoulder shell over elbow bellows. Wrist slightly forward.
  ball(s * 0.432, 1.628, 0, 0.195, 0.194, 0.211, black);
  ball(s * 0.445, 1.692, 0, 0.194, 0.136, 0.223, shell);
  pivot(s * 0.585, 1.629, 0, 0.136, s);
  drum(s * 0.47, 1.435, 0, 0.126, 0.24, shell, 0, 0, 0.151);
  for (let j = 0; j < 5; j++)
    ring(s * 0.47, 1.26 + j * 0.021, 0, 0.111, 0.014, j === 4 ? rim : rubber);
  pivot(s * 0.563, 1.289, 0, 0.084, s);
  drum(s * 0.468, 1.103, 0.069, 0.104, 0.299, shell, -0.35, 0, 0.136);
  block(s * 0.473, 1.107, 0.148, 0.192, 0.239, 0.09, black, 0.029, -0.35);
  for (const y of [0.963, 1.003, 1.194])
    drum(
      s * 0.468,
      y,
      (1.3 - y) * 0.36,
      y > 1.1 ? 0.143 : 0.118,
      0.028,
      y === 0.963 ? rim : black,
      -0.35,
    );
  ball(s * 0.46, 0.88, 0.153, 0.081, 0.108, 0.083, rubber);
  for (let i = 0; i < 4; i++) {
    const z = 0.098 + 0.037 * i;
    block(
      s * 0.461,
      0.807,
      z,
      0.068,
      0.104,
      0.034,
      shell,
      0.015,
      0,
      0,
      -s * 0.19,
    );
    block(
      s * 0.435,
      0.757,
      z,
      0.064,
      0.046,
      0.033,
      black,
      0.013,
      0,
      0,
      -s * 0.61,
    );
  }
  block(
    s * 0.397,
    0.86,
    0.204,
    0.059,
    0.114,
    0.053,
    shell,
    0.024,
    -0.31,
    0,
    -s * 0.45,
  );
}
// Free-standing removable helmet, resting on its own matching flange
function assemble() {
  const part = new T.Group();
  for (const [m, gs] of bins) part.add(new T.Mesh(mergeGeometries(gs), m));
  bins.clear();
  rig.add(part);
  return part;
}
// Flexible joint shields, shaped shin guards and load straps.
for (const s of [-1, 1]) {
  const x = s * 0.195;
  for (let i = 0; i < 5; i++) {
    const y = 0.606 + i * 0.032;
    ring(x, y, 0, 0.139 + 0.01 * Math.sin(i * 0.76), 0.011, rubber);
  }
  for (const [y, z, r] of [
    [0.665, 0.175, 0.106],
    [0.453, 0.151, 0.09],
    [0.868, 0.161, 0.102],
  ]) {
    ball(x, y, z, r, y === 0.665 ? 0.091 : 0.121, 0.051, shell);
    for (const side of [-1, 1])
      drum(x + side * r * 0.8, y, z + 0.035, 0.009, 0.012, brass, pi / 2);
  }
  for (const side of [-1, 1])
    hose(
      black,
      0.014,
      [x + side * 0.077, 0.566, 0.161],
      [x + side * 0.092, 0.456, 0.163],
      [x + side * 0.062, 0.327, 0.155],
    );
  for (let i = 0; i < 4; i++)
    block(
      x,
      0.211 + i * 0.018,
      0.311 - i * 0.003,
      0.219,
      0.01,
      0.012,
      rubber,
      0.004,
    );
  hose(
    rim,
    0.012,
    [s * 0.435, 1.76, 0.18],
    [s * 0.536, 1.682, 0.195],
    [s * 0.57, 1.56, 0.122],
  );
  for (let j = 0; j < 2; j++)
    hose(
      j ? black : rim,
      0.013,
      [s * (0.126 + 0.039 * j), 1.784, 0.237],
      [s * (0.219 + 0.039 * j), 1.691, 0.322],
      [s * (0.215 + 0.039 * j), 1.505, 0.331],
      [s * 0.145, 1.392, 0.265],
    );
  block(
    s * 0.229,
    1.516,
    0.335,
    0.089,
    0.126,
    0.025,
    rim,
    0.009,
    0,
    0,
    -s * 0.12,
  );
  block(
    s * 0.229,
    1.516,
    0.35,
    0.061,
    0.091,
    0.018,
    rubber,
    0.006,
    0,
    0,
    -s * 0.12,
  );
  for (let i = 0; i < 4; i++)
    block(
      s * 0.466,
      1.045 + i * 0.035,
      0.234 - i * 0.012,
      0.139,
      0.018,
      0.012,
      rim,
      0.007,
      -0.35,
    );
  for (let j = 0; j < 2; j++) {
    const u = s * (0.116 + j * 0.117);
    block(u, 1.149, 0.229, 0.108, 0.152, 0.075, black, 0.024);
    block(u, 1.177, 0.273, 0.103, 0.073, 0.02, shell, 0.013);
    block(u, 1.144, 0.287, 0.031, 0.044, 0.013, brass, 0.006);
  }
}
const body = assemble();
// Reprofile the continuous pressure envelope, keeping the boot soles on the tray.
for (const mesh of body.children) {
  const geo = mesh.geometry,
    p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i);
    const shin = Math.max(0, 1 - Math.abs(y - 0.43) / 0.24);
    const flex = Math.max(0, 1 - Math.abs(y - 0.68) / 0.18);
    const waist = Math.max(0, 1 - Math.abs(y - 1.22) / 0.28);
    const leg = y < 1.04 && Math.abs(x) < 0.397;
    const offset = leg ? Math.sign(x) * (0.024 * flex + 0.013 * shin) : 0;
    p.setXYZ(
      i,
      x * 0.81 + offset,
      y +
        0.112 *
          Math.max(0, Math.min(1, (y - 0.26) / 0.82)) *
          Math.max(0, Math.min(1, (1.83 - y) / 0.75)),
      z * (0.91 - 0.08 * waist) + 0.034 * flex,
    );
  }
  geo.computeVertexNormals();
}

const X = 1.11;
drum(X, 0.092, 0, 0.338, 0.135, black);
drum(X, 0.539, 0, 0.085, 0.89, rim);
drum(X, 0.964, 0, 0.348, 0.095, shell);
assemble();
ring(X, 1.018, 0, 0.307, 0.019, brass, 0.87);
ball(X, 1.23, -0.032, 0.307, 0.271, 0.266, shell);
const glass = finish(0x10212b, 0.48, 0.14);
glass.onBeforeCompile = (shader) => {
  reflectedTubes(shader);
  shader.fragmentShader = shader.fragmentShader.replace(
    "#include <opaque_fragment>",
    `
vec3 R=reflect(-normalize(vViewPosition),normal);
outgoingLight+=vec3(.54,.77,.82)*(pow(1.-abs(dot(normal,normalize(vViewPosition))),3.)+.14*max(0.,R.y));
#include <opaque_fragment>`,
  );
};
ball(X, 1.223, 0.07, 0.294, 0.222, 0.259, glass);
for (let j = 0; j < 3; j++)
  ring(X, 1.05 + j * 0.024, 0, 0.307, 0.018, j === 1 ? rim : black, 0.9);
for (let s of [-1, 1]) {
  pivot(X + s * 0.287, 1.21, 0, 0.096, s);
  drum(X + s * 0.262, 1.155, 0.181, 0.047, 0.084, black, pi / 2);
  drum(X + s * 0.262, 1.155, 0.225, 0.032, 0.01, white, pi / 2);
  hose(
    black,
    0.023,
    [X + s * 0.295, 1.205, 0],
    [X + s * 0.247, 1.4, 0],
    [X + s * 0.113, 1.489, 0],
    [X, 1.497, 0],
  );
}
const helmet = assemble();
for (const mesh of helmet.children) {
  mesh.geometry
    .translate(-X, -1.018, 0)
    .scale(0.81, 0.85, 0.89)
    .translate(X, 1.018, 0);
}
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
fieldLid.position.set(-X, 0.827, 0);
fieldSuit.add(fieldLid);
fieldSuit.position.set(66, 0, -1.56);
scene.add(fieldSuit);
// Docked helmets lock into the collar. Only the service unit needs a helmet stand.
crew.forEach(([x, z], i) => {
  const cradle = body.clone(),
    lid = helmet.clone();
  lid.position.set(-X, 0.827, 0);
  cradle.add(lid);
  cradle.rotation.y = pi / 2;
  cradle.position.set(x, 0, z);
  const stripe = new T.Mesh(
    new T.BoxGeometry(0.182, 0.039, 0.02),
    finish([0xcc682a, 0x428e94, 0xc6bea9][i]),
  );
  stripe.position.set(0, 1.55, 0.297);
  cradle.add(stripe);
  scene.add(cradle);
});
