import * as T from "three";
import { alloy, rand } from "./surface.js";
export const scene = new T.Scene(),
  overview = location.hash === "#overview";
export const mat = alloy(overview),
  batches = new Map();
export const V = (...p) => new T.Vector3(...p),
  pi = Math.PI,
  tau = 2 * pi;
export const iron = 0x47565b,
  edge = 0x829191,
  dark = 0x222e34,
  oxide = 0x925733,
  paint = 0xb58444,
  rock = 0x383b39;
const cube = new T.BoxGeometry(),
  pipe = new T.CylinderGeometry(1, 1, 1, 12),
  stone = new T.DodecahedronGeometry(1, 0);
export const polar = (r, y, a) => [r * Math.cos(a), y, r * Math.sin(a)];
export function add(geo, p, size, c, rot) {
  const k =
    geo.id +
    "/" +
    Math.floor(p[0] / 40) +
    "/" +
    Math.floor(p[2] / 40) +
    "/" +
    Math.floor(p[1] / 50);
  if (!batches.has(k)) batches.set(k, { geo, items: [] });
  let rgb =
    typeof c === "number"
      ? new T.Color()
          .setRGB((c >> 16) / 255, ((c >> 8) & 255) / 255, (c & 255) / 255)
          .multiplyScalar(c === rock ? 1 : 0.86 + rand() * 0.23)
      : c;
  const q =
    typeof rot === "number"
      ? new T.Quaternion().setFromAxisAngle(V(0, 1, 0), rot)
      : rot;
  batches
    .get(k)
    .items.push([new T.Matrix4().compose(V(...p), q, V(...size)), rgb]);
}
export function box(x, y, z, w, h, d, c = iron, a = 0) {
  add(cube, [x, y, z], [w, h, d], c, a);
}
export function bar(a, b, w, c = iron, rect = false) {
  const v = V(...b).sub(V(...a));
  add(
    rect ? cube : pipe,
    V(...a)
      .lerp(V(...b), 0.5)
      .toArray(),
    [w, v.length(), w],
    c,
    new T.Quaternion().setFromUnitVectors(V(0, 1, 0), v.normalize()),
  );
}
export function rubble(x, y, z, w, h, d) {
  add(
    stone,
    [x, y, z],
    [w, h, d],
    rock,
    new T.Quaternion().setFromEuler(new T.Euler(rand(), rand() * 6, rand())),
  );
}
export function hoop(r, y, w, c, count = 48) {
  for (let i = 0; i < count; i++)
    bar(
      polar(r, y, (tau * i) / count),
      polar(r, y, (tau * (i + 1)) / count),
      w,
      c,
    );
}
export function mesh(geo) {
  scene.add(new T.Mesh(geo, mat));
}
export function flush() {
  for (let { geo, items } of batches.values()) {
    const m = new T.InstancedMesh(geo, mat, items.length);
    items.forEach(([matrix, color], i) => {
      m.setMatrixAt(i, matrix);
      m.setColorAt(i, color);
    });
    scene.add(m);
  }
  batches.clear();
}
const glow = document.createElement("canvas");
glow.width = glow.height = 128;
const ctx = glow.getContext("2d"),
  gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
for (const [r, a] of [
  [0, 1],
  [0.07, 0.66],
  [0.22, 0.24],
  [0.5, 0.065],
  [1, 0],
])
  gradient.addColorStop(r, "rgba(255,255,255," + a + ")");
ctx.fillStyle = gradient;
ctx.fillRect(0, 0, 128, 128);
const tex = new T.CanvasTexture(glow),
  glows = [];
export function lamp(x, y, z, w = 1, warm = false, size = 5) {
  box(
    x,
    y,
    z,
    w,
    0.13,
    0.18,
    warm ? new T.Color(3.7, 2.9, 2.31) : new T.Color(3.15, 3.65, 3.72),
  );
  const sprite = new T.Sprite(
    new T.SpriteMaterial({
      map: tex,
      blending: T.AdditiveBlending,
      depthWrite: false,
      color: warm ? 0xff9545 : 0x85edff,
    }),
  );
  sprite.position.set(x, y, z);
  sprite.scale.setScalar(size);
  scene.add(sprite);
  glows.push(sprite);
}
export function fade(camera) {
  for (const s of glows) {
    const d = s.position.distanceTo(camera.position);
    s.visible = overview || d < 100;
    s.material.opacity = overview ? 0.6 : 0.65 * Math.exp(-0.022 * d);
  }
}
let activeDisplay = false;
export function hasDisplay() {
  return activeDisplay;
}
export function beginDisplayFrame() {
  activeDisplay = false;
}
export function panel(
  x,
  y,
  z,
  width,
  height,
  angle,
  paintPanel,
  resolution = 1024,
  live = false,
) {
  const c = document.createElement("canvas");
  c.width = resolution;
  c.height = Math.round((resolution * height) / width);
  const g = c.getContext("2d");
  const redraw = (time) => {
    g.save();
    if (live) g.scale(resolution / 1024, resolution / 1024);
    paintPanel(
      g,
      live ? 1024 : c.width,
      live ? (1024 * height) / width : c.height,
      time,
    );
    g.restore();
  };
  redraw(0);
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 4;
  const m = new T.Mesh(
    new T.PlaneGeometry(width, height),
    new T.MeshBasicMaterial({ map: t }),
  );
  if (live) {
    let last = -1;
    const at = new T.Vector3();
    m.onBeforeRender = (_renderer, _scene, camera) => {
      const d = at
        .setFromMatrixPosition(m.matrixWorld)
        .distanceTo(camera.position);
      if (d > Math.min(22, 14 * width)) return;
      activeDisplay = true;
      const now = performance.now();
      if (now - last < (d < 5 ? 80 : 200)) return;
      last = now;
      redraw(now / 1000 + x * 0.41 + z * 0.27);
      t.needsUpdate = true;
    };
  }
  m.position.set(x, y, z);
  m.rotation.y = angle;
  scene.add(m);
  return m;
}
export function stencil(x, y, z, label, width, angle = 0, badge) {
  const [id, accent] = badge
    ? [badge, { A: "#5ce3e4", D: "#86c6ff", B: "#f6be60" }[badge[0]]]
    : /ALPHA|LAB/.test(label)
      ? ["A1", "#5ce3e4"]
      : /DELTRA|MESS|BUNK/.test(label)
        ? ["D2", "#86c6ff"]
        : /LIFT|CENTRAL|CORE|C —|SHAFT|48 M/.test(label)
          ? ["C7", "#ffad46"]
          : /GERMA/.test(label)
            ? ["G4", "#ad9691"]
            : ["B3", "#f6be60"];
  const w = Math.min(width, width > 6 ? 9 : 1.95);
  const spec = label.replace(/\s+/g, " ");
  const h = w * 0.232;
  const plate = panel(x, y, z, w, h, angle, (g, W, H) => {
    if (width < 10 && !label.startsWith("C —") && !/^C 07/.test(label)) {
      const metal = g.createLinearGradient(0, 0, 0, H);
      metal.addColorStop(0, "#374348");
      metal.addColorStop(0.08, "#202c31");
      metal.addColorStop(1, "#0b1318");
      g.fillStyle = metal;
      g.fillRect(0, 0, W, H);
      g.fillStyle = "#758482";
      g.fillRect(0, 0, W, 4);
      g.fillStyle =
        { A: "#76beba", B: "#e5a759", D: "#91b2cb" }[id[0]] || accent;
      g.fillRect(44, 37, 9, H - 74);
      g.textAlign = "center";
      g.font = "107px Barlow,sans-serif";
      g.fillText(id, 155, 157, 163);
      g.fillStyle = "#687476";
      g.fillRect(261, 39, 3, H - 78);
      g.fillStyle = "#eff0e4";
      g.textAlign = "left";
      const text = spec.toUpperCase().trim();
      g.font = "118px Barlow,sans-serif";
      g.letterSpacing = "3px";
      g.fillText(text, 304, 160, 666);
      for (const u of [18, W - 18])
        for (const v of [19, H - 19]) {
          g.fillStyle = "#090e11";
          g.beginPath();
          g.arc(u, v, 9, 0, tau);
          g.fill();
          g.fillStyle = "#687576";
          g.fillRect(u - 5, v - 2, 10, 3);
        }
      return;
    }
    const grad = g.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, "#536268");
    grad.addColorStop(0.07, "#2c383c");
    grad.addColorStop(1, "#141e22");
    g.fillStyle = grad;
    g.fillRect(0, 0, W, H);
    g.strokeStyle = "#798586";
    g.lineWidth = 3;
    g.strokeRect(7, 7, W - 14, H - 14);
    g.fillStyle = accent;
    g.fillRect(65, 41, 176, 156);
    g.textAlign = "center";
    g.fillStyle = "#101c20";
    g.font = "bold 104px Arial,sans-serif";
    g.fillText(id, 153, 159);
    g.fillStyle = "#d4dbcf";
    g.font = "bold 108px Arial,sans-serif";
    g.fillText(spec, 600, 158, 665);
    for (const x of [31, 993])
      for (const y of [31, H - 31]) {
        g.fillStyle = "#0b0f12";
        g.beginPath();
        g.arc(x, y, 13, 0, tau);
        g.fill();
        g.fillStyle = "#849599";
        g.fillRect(x - 8, y - 2, 16, 4);
      }
  });
  const back = new T.Mesh(
    new T.BoxGeometry(w + 0.018, h + 0.018, 0.055),
    new T.MeshStandardMaterial({ color: 0x3a4243, metalness: 0.5 }),
  );
  back.position.z = -0.029;
  plate.add(back);
  return plate;
}
// Soft scattering lobes under high-output floods.
export function beam(x, y, z, length, radius, amber = false) {
  if (overview) return;
  const cone = new T.ConeGeometry(radius, length, 24, 1, true);
  const shader = new T.ShaderMaterial({
    transparent: true,
    blending: T.AdditiveBlending,
    depthWrite: false,
    uniforms: { tint: { value: amber ? V(1, 0.57, 0.22) : V(0.45, 0.84, 1) } },
    vertexShader: `varying float h,f,d;
 void main(){
 vec4 p=modelViewMatrix*vec4(position,1.);
 h=uv.y;f=max(0.,dot(normalMatrix*normal,normalize(-p.xyz)));d=length(p.xyz);
 gl_Position=projectionMatrix*p;}`,
    fragmentShader: `uniform vec3 tint;varying float h,f,d;
 void main(){gl_FragColor=vec4(tint,.24*pow(h,2.)*f*exp(-d*.021));}`,
  });
  let m = new T.Mesh(cone, shader);
  m.position.set(x, y - length / 2, z);
  scene.add(m);
}

// Baked relief for the sliding leaves, shared across gates.
let skin;
export function leafSkin() {
  if (skin) return skin;
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 1024;
  const g = canvas.getContext("2d");
  const gradient = g.createLinearGradient(0, 0, 512, 100);
  for (const [t, c] of [
    [0, "#485158"],
    [0.08, "#939c9e"],
    [0.5, "#b2bdc0"],
    [0.91, "#868e92"],
    [1, "#353b43"],
  ])
    gradient.addColorStop(t, c);
  g.fillStyle = gradient;
  g.fillRect(0, 0, 512, 1024);
  for (const [y, h] of [
    [36, 172],
    [385, 261],
    [690, 294],
  ]) {
    g.beginPath();
    g.moveTo(54, y + 37);
    g.lineTo(91, y);
    g.lineTo(421, y);
    g.lineTo(458, y + 37);
    g.lineTo(458, y + h - 37);
    g.lineTo(421, y + h);
    g.lineTo(91, y + h);
    g.lineTo(54, y + h - 37);
    g.closePath();
    g.lineWidth = 16;
    g.strokeStyle = "#525a60";
    g.stroke();
    g.lineWidth = 5;
    g.strokeStyle = "#232d33";
    g.stroke();
    g.fillStyle = "#24282948";
    g.fill();
    for (const x of [32, 480])
      for (const v of [y + 27, y + h - 27]) {
        g.fillStyle = "#22282e";
        g.beginPath();
        g.arc(x, v, 13, 0, tau);
        g.fill();
        g.fillStyle = "#bac3c2";
        g.fillRect(x - 6, v - 5, 12, 10);
      }
  }
  for (let i = 0; i < 11; i++) {
    g.fillStyle = "#283039";
    g.fillRect(119, 744 + i * 17, 274, 9);
    g.fillStyle = "#d5d6d0";
    g.fillRect(119, 753 + i * 17, 274, 2);
  }
  for (let i = 0; i < 3200; i++) {
    g.fillStyle = i % 3 ? "#131d220f" : "#fff8e611";
    g.fillRect(
      256 + 255 * Math.sin(i * 38.71),
      512 + 511 * Math.sin(i * 78.135),
      1,
      4 + (i % 68),
    );
  }
  skin = new T.CanvasTexture(canvas);
  skin.anisotropy = 4;
  return skin;
}
