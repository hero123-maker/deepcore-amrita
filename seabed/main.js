import * as T from "three";
import "./core.js";
import "./station.js";
import { scene, overview, flush, fade, V, pi } from "./kit.js";
import { rand } from "./surface.js";
import { walk } from "./walk.mjs";
flush();
const camera = new T.PerspectiveCamera(overview ? 38 : 74, 1, 0.055, 670);
const renderer = new T.WebGLRenderer({
  antialias: true,
  preserveDrawingBuffer: true,
});
document.body.append(renderer.domElement);
scene.background = new T.Color(0x0c232c);
scene.fog = new T.FogExp2(0x0c232c, overview ? 0.002 : 0.017);
const dust = [];
for (let i = 0; i < 14500; i++) {
  const x = rand() * 146 - 87,
    z = rand() * 134 - 68,
    y = rand() * 68 - 7;
  if (y > 0 || Math.hypot(x, z) < 16) dust.push(x, y, z);
}
for (let i = 0; i < 1600; i++)
  dust.push(rand() * 26 - 13, -rand() * 60, rand() * 26 - 13);
const particles = new T.BufferGeometry();
particles.setAttribute("position", new T.Float32BufferAttribute(dust, 3));
if (!overview)
  scene.add(
    new T.Points(
      particles,
      new T.PointsMaterial({
        color: 0x94bec1,
        size: 0.037,
        opacity: 0.32,
        transparent: true,
        depthWrite: false,
      }),
    ),
  );
const p = { x: 87, y: 0, z: 0 };
let yaw = pi / 2,
  pitch = 0;
if (location.hash === "#lock") {
  p.x = 58.7;
  p.z = 0.78;
  pitch = 0.316;
  yaw = 1.557;
}
if (location.hash === "#rim") {
  p.x = 11.68;
  p.z = 0.3;
  pitch = -0.795;
  yaw = 1.36;
}
if (overview) {
  camera.position.set(-26, 219, 242);
  camera.lookAt(0, 0, 29);
}
const keys = new Set();
function draw() {
  if (!overview) {
    camera.position.set(p.x, p.y + 1.68, p.z);
    camera.rotation.set(pitch, yaw, 0, "YXZ");
  }
  fade(camera);
  renderer.render(scene, camera);
}
onresize = () => {
  renderer.setSize(innerWidth, innerHeight);
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  draw();
};
onresize();
onclick = () => {
  if (!overview) renderer.domElement.requestPointerLock()?.catch(() => {});
};
let dirty = false;
onmousemove = (e) => {
  if (!document.pointerLockElement && !e.buttons) return;
  yaw -= e.movementX * 0.0024;
  pitch = T.MathUtils.clamp(pitch - e.movementY * 0.0024, -1.54, 1.54);
  dirty = true;
};
onkeydown = (e) => keys.add(e.code);
onkeyup = (e) => keys.delete(e.code);
onblur = () => keys.clear();
document.onpointerlockchange = () => keys.clear();
let last = performance.now();
function frame(now) {
  const dt = Math.min(0.15, (now - last) / 1000);
  last = now;
  const k = (s) => +keys.has(s),
    f = k("KeyW") - k("KeyS"),
    r = k("KeyD") - k("KeyA");
  if ((f || r) && !overview) {
    const v = (dt * (k("ShiftLeft") ? 7 : 3.9)) / Math.hypot(f, r);
    walk(
      p,
      (r * Math.cos(yaw) - f * Math.sin(yaw)) * v,
      (-r * Math.sin(yaw) - f * Math.cos(yaw)) * v,
    );
    dirty = true;
  }
  if (dirty) {
    draw();
    dirty = false;
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
