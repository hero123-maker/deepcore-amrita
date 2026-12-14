import { illuminate } from "./illumination.js";
import { hasDisplay, beginDisplayFrame } from "./kit.js";
import { unlock, toggle, soundFrame } from "./sound.js";
import { yardBuild, yardView } from "./yard.js";
import { useReader } from "./decks.mjs";
import { dispatch, ride, pose } from "./ferry.mjs";
import { interior } from "./finish.js";
import { existing } from "./services.js";
import { belongings } from "./belongings.js";
import { transferGear, personalL1 } from "./layout.mjs";
import { furnish } from "./furnish.js";
import { initialize, deckView, preview } from "./deckview.js";
import * as T from "three";
import "./core.js";
import "./station.js";
import { scene, overview, flush, fade, V, pi } from "./kit.js";
import { doors, moveCage } from "./habitat.js";
import { submerge } from "./water.js";
import { operate, updateLift } from "./lift.mjs";
import { walk } from "./walk.mjs";
transferGear.forEach(furnish);
personalL1.forEach(belongings);
existing();
flush();
initialize();
const camera = new T.PerspectiveCamera(overview ? 41 : 74, 1, 0.055, 670);
yardBuild(camera);
const renderer = new T.WebGLRenderer({
  antialias: true,
  preserveDrawingBuffer: true,
});
const inside = interior(renderer);
document.body.append(renderer.domElement);
scene.background = new T.Color(0x0c232c);
scene.fog = new T.FogExp2(0x0c232c, overview ? 0.002 : 0.017);
const p = { x: 87, y: 0, z: 0 };
let yaw = pi / 2,
  pitch = 0;
if (location.hash === "#lock") {
  p.x = 58.7;
  p.z = 0.78;
  pitch = 0.316;
  yaw = 1.557;
}
if (location.hash === "#stairs") {
  p.x = 4.5;
  p.z = 11.45;
  p.y = (-Math.atan2(p.z, p.x) * 12) / Math.PI;
  pitch = -0.795;
  yaw = 0.46;
}
if (overview) {
  camera.position.set(7, 291, 310);
  camera.lookAt(14, 0, 57);
}
const views = {
  "#seal": [-52, 0, -pi / 2, -0.21],
  "#aseal": [0, -45, pi, -0.21],
  "#cases": [-54.73, 7.64, pi, -0.23],
  "#wall": [-67.6, 1, pi / 2, -0.03],
  "#leads": [87.25, -7.95, 0, -0.49],
  "#overhead": [49, -53, -pi / 2, 0.69],
  "#acoustic": [-65, 2.36, pi, -0.14],
  "#sill": [-51.13, 0, -pi / 2, -0.93],
  "#isolate": [0, -36.2, pi, -0.085],
  "#joint": [0.74, -34.28, Math.PI + 0.48, -0.39],
  "#pocket": [-50.7, 0.16, -2.59, -0.48],
  "#crack": [-52.78, 0, -pi / 2, -0.2],
  "#don": [66.4, 0.49, 0.15, -0.12],
  "#shell": [66, -0.03, 0, -0.328],
  "#pack": [66, -0.03, 0, -0.328],
  "#oblique": [67.51, 0.09, 0.74, -0.22],
  "#profile": [89.53, 19.48, 1.66, -0.24],
  "#pod": [62, 0, pi / 2, -0.3],
  "#terminal": [35, -5.61, pi, -0.155],
  "#yard": [30, -10, 0, -0.12],
  "#crawler": [31, -17, 0, -0.13],
  "#drone": [28, -11, 0, -0.19],
  "#rail": [51, 0, pi / 2, -0.19],
  "#flood": [62, 0, pi / 2, -0.23],
  "#sign": [92, 1.15, -Math.PI / 2, 0.19],
  "#Dgate": [-61, -28, -pi / 2, -0.09],
  "#Bgate": [92, -44, -pi / 2, -0.09],
  "#Agate": [32, -52, 0, -0.09],
  "#transfer": [91, 1.55, 1.13, -0.166],
  "#prep": [74.71, 0.41, 0.49, -0.14],
  "#rack": [85.46, 17, 1.34, -0.12],
  "#rov": [73, 7, 2.39, -0.18],
  "#power": [4, -65, 0, -0.17],
  "#galley": [-60, -3, 0.65, -0.12],
  "#rest": [-59, 17, 3.14, -0.16],
  "#supply": [86, 3.7, 3.52, -0.13],
  "#control": [2, -54, -0.55, -0.12],
  "#rim": [11.68, 0.3, 1.36, -0.795],
  "#side": [89.22, 19.65, pi / 2, -0.31],
  "#quarter": [88.97, 18.13, 2.48, -0.26],
  "#hangar": [74.5, 6, 2.24, -0.14],
  "#deltra": [-60, 0, pi / 2, 0],
  "#service": [81, 1.4, 2.28, -0.09],
  "#close": [87.45, 17.42, 3.14, -0.23],
  "#bench": [84, 2.6, 3.14, -0.19],
  "#lower": [12.7, 0.36, 3.0, -0.1],
  "#suits": [85.3, 16.5, 3.73, -0.045],
  "#lab": [-1, -50, 2.02, -0.15],
  "#mess": [-62, 1, -0.46, -0.06],
  "#lift": [15, 0, Math.PI / 2, -0.05],
  "#cage": [9.42, 0, Math.PI / 2, -0.16],
  "#north": [0, -23, 0, 0.06],
  "#bunks": [-60, 15, Math.PI / 2, 0],
};
if (views[location.hash]) {
  [p.x, p.z, yaw, pitch] = views[location.hash];
}
if (location.hash === "#lower") p.y = -48;
if (
  [
    "#terminal",
    "#yard",
    "#crawler",
    "#drone",
    "#rail",
    "#flood",
    "#pod",
  ].includes(location.hash)
) {
  p.suited = true;
  p.trip =
    location.hash === "#pod"
      ? 0
      : location.hash === "#rail"
        ? 17
        : location.hash === "#flood"
          ? 5
          : 25;
  const q = pose(p.trip);
  p.y = q.y;
  if (location.hash === "#rail") p.x = q.x;
}
const initial = preview(p, location.hash);
if (initial !== undefined) {
  yaw = initial;
  pitch = p.tilt ?? -0.12;
}
const keys = new Set();
function draw() {
  if (!overview) {
    camera.position.set(p.x, p.y + 1.68, p.z);
    camera.rotation.set(pitch, yaw, 0, "YXZ");
  }
  beginDisplayFrame();
  yardView(p, performance.now());
  doors(p);
  moveCage();
  const wet = submerge(p, performance.now() * 0.001);
  fade(camera);
  deckView(p, overview);
  if (!overview && !wet) illuminate(scene, camera);
  if (!overview && !wet) inside.render(scene, camera);
  else renderer.render(scene, camera);
}
onresize = () => {
  renderer.setSize(innerWidth, innerHeight);
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  draw();
};
onresize();
onclick = () => {
  if (!overview) unlock();
  if (!overview) renderer.domElement.requestPointerLock()?.catch(() => {});
};
import { lookInput } from "./look.mjs";
const mouse = lookInput();
let dirty = false;
onmousemove = (e) => {
  if (!document.pointerLockElement && !e.buttons) return;
  const [dx, dy] = mouse.read(e.movementX, e.movementY, performance.now());
  yaw -= dx;
  pitch = T.MathUtils.clamp(pitch - dy, -1.54, 1.54);
  dirty = true;
};
onkeydown = (e) => {
  if (!overview && !e.repeat) {
    if (e.code === "KeyM") toggle();
    if (["KeyW", "KeyA", "KeyS", "KeyD", "KeyE", "KeyM"].includes(e.code))
      unlock();
  }
  keys.add(e.code);
  if (e.code === "KeyE" && !e.repeat && !overview) {
    if (!useReader(p, yaw) && !dispatch(p)) operate(p);
    dirty = true;
  }
};
onkeyup = (e) => keys.delete(e.code);
onblur =
  onfocus =
  document.onpointerlockchange =
    () => {
      keys.clear();
      mouse.reset(performance.now());
    };
let last = performance.now();
let nextScreen = 0;
function frame(now) {
  const dt = Math.min(0.15, (now - last) / 1000);
  last = now;
  const oldX = p.x,
    oldZ = p.z;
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
  const distance = Math.hypot(p.x - oldX, p.z - oldZ);
  if (ride(p, dt) || updateLift(p, dt)) dirty = true;
  if (!overview && document.pointerLockElement && submerge(p, now * 0.001))
    dirty = true;
  if (!overview && !document.hidden && hasDisplay() && now >= nextScreen) {
    dirty = true;
    nextScreen = now + 100;
  }
  soundFrame(p, distance, dt);
  if (dirty) {
    draw();
    dirty = false;
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
