import * as T from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { illuminate } from "../seabed/illumination.js";
import { interior } from "../seabed/finish.js";
import { yardBuild, yardView } from "../seabed/yard.js";
import { existing } from "../seabed/services.js";
import { transferGear, personalL1 } from "../seabed/layout.mjs";
import { furnish } from "../seabed/furnish.js";
import { belongings } from "../seabed/belongings.js";
import { initialize, deckView } from "../seabed/deckview.js";
import "../seabed/core.js";
import "../seabed/station.js";
import { scene, flush, fade } from "../seabed/kit.js";
import { doors, moveCage } from "../seabed/habitat.js";
import { submerge } from "../seabed/water.js";

// A separate, frozen instance of the game scene. No interaction or simulation loop.
transferGear.forEach(furnish);
personalL1.forEach(belongings);
existing();
flush();
initialize();
const camera = new T.PerspectiveCamera(52, 16 / 9, 0.055, 670);
yardBuild(camera);
const renderer = new T.WebGLRenderer({
  antialias: true,
  preserveDrawingBuffer: true,
});
renderer.setSize(1280, 720, false);
const inside = interior(renderer);
document.body.append(renderer.domElement);
scene.background = new T.Color(0x0c232c);
scene.fog = new T.FogExp2(0x0c232c, 0.017);
const glb = await new GLTFLoader().loadAsync(
  "./assets/cyber-wall-pipe-duct-kit/cyber-wall-pipe-duct-kit.glb",
);
const pieces = {};
for (const mesh of glb.scene.children) {
  const id = mesh.name.split("_")[0];
  (pieces[id] ??= new T.Group()).add(mesh.clone());
}
const kit = new T.Group();
kit.rotation.y = Math.PI;
kit.position.set(89.36, 0, 21.854);
scene.add(kit);
// Local coordinates of sockets measured from the baked kit. Keep the Z=0 mounting feet flush.
function place(id, x, y, cx, cy, angle = 0, sx = 1, sy = 1) {
  const g = pieces[id].clone();
  g.scale.set(sx, sy, 1);
  g.rotation.z = angle;
  g.position.copy(
    new T.Vector3(x, y, 0).sub(
      new T.Vector3(cx * sx, cy * sy, 0).applyQuaternion(g.quaternion),
    ),
  );
  kit.add(g);
}
place("PE", -0.62, 2.26, -1.85, 1.05);
place("PS", -0.27, 2.71, -2.5, 0.85, -Math.PI / 2, 1, 0.68);
place("PE", 0.76, 2.26, -1.85, 1.05, 0, -1);
place("PS", -0.62, 1.26, -2.5, 0.85);
place("PV", 0.76, 1.58, -0.4, 1.01);
place("PT", 0.76, 0.98, -1.15, 1.05, 0, -1);
place("PS", -0.62, 0.98, -2.5, 0.85, 0, 1, 0.28);
place("PS", 0.46, 1.28, -2.5, 0.85, Math.PI / 2, 1, 0.61);
place("DS", 3.56, 0.98, 0.4, 0.85);
place("DB", 3.56, 1.98, 1.2, 1);
place("VH", 4.39, 1.479, 2.1, 1.35);
place("EO", 4.39, 1.479, 2.85, 1.35);
// Wall penetrations, unions and a flanged duct receiver.
function block(x, y, z, w, h, d, color = 0x39494d) {
  const m = new T.Mesh(
    new T.BoxGeometry(w, h, d),
    new T.MeshStandardMaterial({ color, metalness: 0.38, roughness: 0.54 }),
  );
  m.position.set(x, y, z);
  kit.add(m);
}
for (const x of [-0.62, 0.76]) {
  block(x, 0.932, 0.096, 0.213, 0.127, 0.192);
  block(x, 0.982, 0.13, 0.148, 0.041, 0.14, 0x222a2d);
}
block(-0.252, 1.28, 0.098, 0.217, 0.227, 0.196);
block(-0.252, 1.28, 0.201, 0.179, 0.186, 0.017, 0x20282a);
block(3.56, 0.94, 0.195, 0.433, 0.121, 0.39);
block(3.56, 0.97, 0.196, 0.451, 0.04, 0.394, 0x22292c);
block(4.22, 2.53, 0.194, 0.418, 0.52, 0.388);
block(4.22, 2.53, 0.392, 0.359, 0.445, 0.02, 0x19262c);
for (let i = 0; i < 8; i++)
  block(4.22, 2.35 + i * 0.05, 0.417, 0.314, 0.019, 0.044);
const views = {
  wide: [87.87, 1.68, 16.08, 87.39, 1.42, 21.7],
  valve: [89.43, 1.68, 19.23, 89.34, 1.83, 21.69],
  duct: [85.22, 1.68, 19.19, 85.39, 1.85, 21.7],
};
const cache = new Map();
window.compare = (view, after) => {
  const key = view + after;
  if (!cache.has(key)) {
    const [x, y, z, tx, ty, tz] = views[view],
      p = { x, y: 0, z };
    camera.position.set(x, y, z);
    camera.lookAt(tx, ty, tz);
    yardView(p, 0);
    doors(p);
    moveCage();
    submerge(p, 0);
    fade(camera);
    deckView(p, false);
    illuminate(scene, camera);
    kit.visible = after;
    inside.render(scene, camera);
    cache.set(key, renderer.domElement.toDataURL("image/png"));
  }
  document.querySelector("img").src = cache.get(key);
  return cache.get(key);
};
const view = document.querySelector("select"),
  btn = document.querySelector("button");
let after = true;
function display() {
  window.compare(view.value, after);
  btn.textContent = after
    ? "배치 후 · 클릭하여 이전 보기"
    : "배치 전 · 클릭하여 이후 보기";
}
btn.onclick = () => {
  after = !after;
  display();
};
view.onchange = display;
display();
btn.disabled = view.disabled = false;
