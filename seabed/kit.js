import * as T from "three";
import { alloy, rand } from "./surface.js";
export const scene = new T.Scene(),
  overview = location.hash === "#overview";
const mat = alloy(overview),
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
function add(geo, p, size, c, rot) {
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
export function stencil(x, y, z, label, width, angle = 0) {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 220;
  const g = c.getContext("2d");
  g.font = "bold 174px monospace";
  g.fillStyle = "#c3c9b7";
  g.textAlign = "center";
  g.fillText(label, 512, 170, 990);
  for (let i = 0; i < 9000; i++)
    g.clearRect(rand() * 1024, rand() * 220, rand() * 5, rand() * 4);
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  const m = new T.Mesh(
    new T.PlaneGeometry(width, width * 0.215),
    new T.MeshBasicMaterial({
      map: t,
      transparent: true,
      opacity: 0.76,
      depthWrite: false,
    }),
  );
  m.position.set(x, y, z);
  m.rotation.y = angle;
  scene.add(m);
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
