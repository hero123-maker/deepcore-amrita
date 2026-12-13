import * as T from "three";
const scene = new T.Scene(),
  camera = new T.PerspectiveCamera(72, 1, 0.045, 130),
  renderer = new T.WebGLRenderer({ antialias: false });
document.body.append(renderer.domElement);
const gl = renderer.getContext(),
  debug = gl.getExtension("WEBGL_debug_renderer_info");
const software =
  debug &&
  /swiftshader|llvmpipe/i.test(gl.getParameter(debug.UNMASKED_RENDERER_WEBGL));
onresize = () => {
  renderer.setPixelRatio(Math.min(1, (software ? 640 : 1600) / innerWidth));
  renderer.setSize(innerWidth, innerHeight);
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
};
onresize();
scene.background = new T.Color(0x081c27);
scene.fog = new T.FogExp2(0x102735, 0.032);
scene.add(new T.HemisphereLight(0xdcedff, 0x7998a7, 1.25));
const sun = new T.DirectionalLight(0xc9ebff, 1.45);
sun.position.set(4, 10, 6);
scene.add(sun);
const dark = 0x17232d,
  steel = 0x485c68,
  pale = 0x97abb1,
  gold = 0xe18a31,
  black = 0x091218,
  white = "#daffff",
  amber = "#ffac46";
const cube = new T.BoxGeometry(),
  round = new T.CylinderGeometry(1, 1, 1, 32),
  ball = new T.SphereGeometry(1, 12, 10);
const batches = new Map(),
  materials = new Map();
function part(
  x,
  y,
  z,
  w,
  h,
  d,
  color = steel,
  parent = scene,
  geo = cube,
  angle = 0,
) {
  if (!materials.has(color))
    materials.set(
      color,
      typeof color === "string"
        ? new T.MeshBasicMaterial({ color })
        : new T.MeshLambertMaterial({ color }),
    );
  const mesh = new T.Mesh(geo, materials.get(color));
  mesh.position.set(x, y, z);
  mesh.scale.set(w, h, d);
  mesh.rotation.y = angle;
  if (parent === scene) {
    let key = geo.uuid + color;
    if (!batches.has(key)) batches.set(key, []);
    batches.get(key).push(mesh);
  } else parent.add(mesh);
  return mesh;
}
function group(x, y, z, parent = scene) {
  let g = new T.Group();
  parent.add(g);
  g.position.set(x, y, z);
  return g;
}
function light(x, y, z, power = 24, color = 0xc5ebff, range = 10) {
  if (software) return;
  let l = new T.PointLight(color, power, range);
  scene.add(l);
  l.position.set(x, y, z);
  return l;
}
function sign(x, y, z, text, angle = 0, w = 3) {
  const c = document.createElement("canvas");
  c.width = 768;
  c.height = 128;
  let ctx = c.getContext("2d");
  ctx.fillStyle = "#102029";
  ctx.fillRect(0, 0, 768, 128);
  ctx.fillStyle = amber;
  ctx.fillRect(0, 0, 16, 128);
  ctx.fillStyle = white;
  ctx.font = "bold 82px monospace";
  ctx.textAlign = "center";
  ctx.fillText(text, 390, 92, 710);
  const map = new T.CanvasTexture(c);
  map.colorSpace = T.SRGBColorSpace;
  let m = new T.Mesh(
    new T.PlaneGeometry(w, w / 6),
    new T.MeshBasicMaterial({ map }),
  );
  scene.add(m);
  m.position.set(x, y, z);
  m.rotation.y = angle;
}
const tiles = new Map(),
  blocks = [],
  pi = Math.PI;
function deck(a, b, c, d, name) {
  for (let i = a; i <= b; i++)
    for (let j = c; j <= d; j++) tiles.set([i, j].join(), name);
}
deck(-5, 5, -4, -4, "연결 통로");
for (let i of [-4, 4]) deck(i, i, -3, -2, "연결 통로");
deck(0, 0, -3, -3, "CORE HUB");
deck(-5, 5, 0, 0, "CORE HUB");
deck(-5, -4, -1, 1, "DELTRA");
deck(4, 5, -1, 1, "BERTA");
deck(-1, 1, -5, -4, "ALPHA");
deck(-2, 2, -2, 2, "CENTRAL");
function solid(x, y, z, w, h, d, color) {
  blocks.push([x, z, w / 2, d / 2]);
  part(x, y, z, w, h, d, color);
}
for (let [id, name] of tiles) {
  const [i, j] = id.split(",").map(Number),
    x = i * 6,
    z = j * 6,
    core = name === "CENTRAL",
    H = core ? 19 : 5;
  if (x || z) {
    part(x, -0.24, z, 6, 0.4, 6, dark);
    for (let a = -2; a <= 2; a++)
      for (let b = -1; b <= 1; b++) {
        part(
          x + a * 1.2,
          -0.065,
          z + b * 2,
          1.18,
          0.13,
          1.97,
          (a + b) % 2 ? 0x354753 : 0x3c4f59,
        );
        for (let s of [-1, 1])
          part(
            x + a * 1.2 + 0.51 * s,
            0.003,
            z + b * 2 + 0.89,
            0.055,
            0.009,
            0.06,
            dark,
          );
      }
    for (let s of [-1, 1]) {
      part(x, 0.008, z + s * 1.54, 6, 0.012, 0.064, gold);
      part(x, 0.008, z + s * 1.68, 6, 0.012, 0.04, pale);
      part(x + s * 2.6, H - 0.24, z, 0.28, 0.42, 6, dark);
      part(x, H - 0.25, z + s * 2.5, 6, 0.3, 0.24, steel);
      for (let k = 0; k < 3; k++)
        part(
          x,
          H - 0.28,
          z + s * (1.55 + 0.29 * k),
          6,
          0.26,
          0.21,
          k === 1 ? gold : steel,
        );
      part(x, H - 0.25, z + s * 1.08, 3, 0.48, 0.36, black);
      part(x, H - 0.5, z + s * 1.08, 2.85, 0.035, 0.23, white);
    }
  }
  part(x, H, z, 6, 0.2, 6, dark);
  for (let [dx, dz] of [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ]) {
    const other = tiles.get([i + dx, j + dz].join());
    if (other && !(core && other !== name)) continue;
    const X = x + dx * 3,
      Z = z + dz * 3;
    function wall(offset, y, width, height, depth, c, inset = 0) {
      part(
        X + dz * offset - dx * inset,
        y,
        Z + dx * offset - dz * inset,
        dx ? depth : width,
        height,
        dx ? width : depth,
        c,
      );
    }
    if (!other) {
      wall(0, 0.5, 6, 1, 0.18, steel);
      wall(0, (H + 3.5) / 2, 6, H - 3.5, 0.2, dark);
      for (let h of [1, 3.5]) wall(0, h, 6, 0.19, 0.36, pale);
      for (let a of [-2.8, 0, 2.8]) wall(a, H / 2, 0.32, H, 0.52, steel);
      for (let a of [-2.4, 2.4]) {
        wall(a, 2.3, 0.4, 3, 0.32, dark);
        wall(a, 2.6, 0.07, 1, 0.04, white, 0.18);
      }
      wall(0, 0.38, 6, 0.16, 0.35, black);
    } else {
      wall(0, 11.4, 6, 15, 0.6, steel);
      wall(0, 3.85, 6, 0.14, 0.7, amber);
    }
    if (core)
      for (let h of [5, 10, 15]) {
        wall(0, h, 6, 0.6, 0.8, black);
        wall(0, h, 4, 0.09, 0.1, white, 0.44);
      }
  }
}
// Exterior pressure modules beyond observation windows
for (let i = 0; i < 56; i++) {
  let a = i * 2.4,
    r = 51 + 9 * Math.sin(i * 5),
    x = Math.cos(a) * r,
    z = Math.sin(a) * r - 7,
    h = 18 + 16 * Math.cos(i);
  part(x, h / 2 - 13, z, 6, h, 7, dark);
  for (let k = 0; k < h; k += 3) {
    part(x, k - 13, z, 6.3, 0.38, 7.3, steel);
    part(x, k - 12.5, z, 6.34, 0.08, 7.34, k % 2 ? amber : white);
  }
}
part(29, -6, 28, 12, 22, 10, dark);
part(32, -3, 20, 5, 12, 6, steel);
sign(29, 2, 22.9, "GERMA / OFFLINE", pi, 6);
sign(-32.85, 2, 0, "ESCAPE  01", pi / 2);
sign(32.85, 2, 0, "AIRLOCK / LOCKED", -pi / 2);
sign(21, 3.42, 0, "01  /  CENTRAL", pi / 2, 4);
sign(0, 3.4, -15, "ALPHA   ↑", 0, 4);
sign(-15, 3.4, 0, "DELTRA", pi / 2);
sign(15, 3.4, 0, "BERTA", -pi / 2);
sign(0, 2.9, -32.8, "ALPHA    /    ANALYSIS", 0, 5);
sign(24, 3.1, -8.8, "BERTA   /   SUITS", 0, 4);
for (let x of [-24, 24, 0]) light(x, 4, x ? 0 : -24, 44);
for (let z of [-6, 6]) for (let x of [-6, 6]) light(x, 5, z, 62);
const rotor = group(0, 0, 0);
for (let k = 0; k < 4; k++) {
  let a = (k * pi) / 2,
    x = Math.sin(a),
    z = Math.cos(a);
  for (let h of [0.12, 0.6, 1.1])
    part(
      x * 3,
      h,
      z * 3,
      z ? 6 : 0.09,
      0.085,
      x ? 6 : 0.09,
      h > 1 ? gold : steel,
    );
  for (let t of [-3, -1, 1])
    part(3 * x + t * z, 0.55, 3 * z + t * x, 0.11, 1.1, 0.11, dark);
  for (let t of [-1, 1]) {
    let X = x * 2.35 + z * t * 1.94,
      Z = z * 2.35 + x * t * 1.94;
    part(X, 1, Z, 0.38, 36, 0.38, steel);
    part(X * 1.06, 1, Z * 1.06, 0.08, 36, 0.08, gold);
    for (let h = -15; h < 18; h += 3) part(X, h, Z, 0.55, 0.43, 0.55, black);
  }
}
part(0, 0, 0, 1.12, 45, 1.12, dark, rotor, round);
for (let h = -19; h < 21; h += 2) {
  part(0, h, 0, 1.48, 0.34, 1.48, steel, rotor, round);
  part(0, h + 0.23, 0, 1.38, 0.08, 1.38, amber, rotor, round);
  for (let i = 0; i < 12; i++) {
    let a = (i * pi) / 6 + h * 0.15;
    part(
      Math.sin(a) * 1.18,
      h + 1,
      Math.cos(a) * 1.18,
      0.32,
      1.55,
      0.32,
      i % 3 ? steel : gold,
      rotor,
      cube,
      a,
    );
  }
}
// Batch all identical moving drill components in the rotor's local frame.
for (const material of materials.values()) {
  const pieces = rotor.children.filter(
    (m) => m.geometry === cube && m.material === material,
  );
  if (!pieces.length) continue;
  const batch = new T.InstancedMesh(cube, material, pieces.length);
  pieces.forEach((o, i) => {
    o.updateMatrix();
    batch.setMatrixAt(i, o.matrix);
    rotor.remove(o);
  });
  rotor.add(batch);
}
for (let h of [-15, -10, -5, -1, 5, 11, 16]) {
  part(0, h, 0, 2.58, 1, 2.58, dark, scene, round);
  part(0, h + 0.46, 0, 2.62, 0.08, 2.62, white, scene, round);
  for (let i = 0; i < 16; i++) {
    let a = (i * pi) / 8;
    part(
      Math.sin(a) * 2.52,
      h,
      Math.cos(a) * 2.52,
      0.5,
      0.75,
      0.4,
      gold,
      scene,
      cube,
      a,
    );
  }
}
light(0, -2, 0, 95, 0xff9933);
sign(2.99, 5, 0, "C  /  07", pi / 2, 3.6);
function consoleAt(x, z, label) {
  solid(x, 0.54, z, 1.55, 1.08, 0.85, dark);
  part(x, 1.1, z, 1.65, 0.12, 0.94, gold);
  part(x, 1.42, z - 0.21, 1.47, 0.67, 0.16, black);
  sign(x, 1.53, z - 0.12, label, 0, 1.35);
  for (let i = 0; i < 12; i++) {
    part(
      x - 0.57 + i * 0.1,
      1.3,
      z - 0.12,
      0.066,
      0.09 + 0.08 * Math.sin(i * 4),
      0.02,
      i % 4 ? white : amber,
    );
    part(
      x - 0.57 + i * 0.1,
      1.18,
      z + 0.22,
      0.07,
      0.045,
      0.12,
      i % 3 ? steel : white,
    );
  }
}
consoleAt(24, -2, "SUIT 02");
consoleAt(5, -2, "DRILL 07");
consoleAt(8, -2, "SCAN");
consoleAt(0, -26, "LAB 01");
for (let i = 0; i < 4; i++) {
  solid(-29, 1, -6 + i * 4, 2, 2, 2.7, steel);
  for (let y of [0.6, 1.55]) part(-28, y, -6 + i * 4, 0.14, 0.72, 2.4, dark);
  solid(-23, 0.46, -6 + i * 4, 2, 0.92, 1.15, pale);
  solid(6, 0.95, -30 + i * 2, 1.5, 1.9, 1.6, steel);
  for (let y = 0; y < 6; y++)
    part(
      5.23,
      0.3 + y * 0.26,
      -30 + i * 2,
      0.05,
      0.05,
      1.3,
      y % 3 ? black : white,
    );
}
function worker(x, z, color, skin = 0xc08c69) {
  let model = group(x, 0, z),
    limbs = [];
  const p = (...args) => part(...args, model);
  p(0, 1.08, 0, 0.49, 0.65, 0.32, color);
  p(0, 1.19, -0.21, 0.38, 0.55, 0.18, dark);
  p(0, 1.22, 0.17, 0.34, 0.2, 0.06, black);
  p(0, 1.25, 0.21, 0.22, 0.04, 0.01, white);
  p(0, 0.85, 0, 0.55, 0.13, 0.38, black);
  part(0, 1.59, 0, 0.18, 0.22, 0.175, skin, model, ball);
  part(0, 1.72, 0, 0.22, 0.14, 0.22, color, model, ball);
  p(0, 1.65, 0.09, 0.43, 0.045, 0.36, color);
  p(0, 1.59, 0.141, 0.295, 0.085, 0.08, dark);
  for (let s of [-1, 1]) {
    const leg = group(s * 0.142, 0.82, 0, model),
      arm = group(s * 0.337, 1.33, 0, model);
    limbs.push(leg, arm);
    part(0, -0.38, 0, 0.23, 0.73, 0.25, dark, leg);
    part(0, -0.71, 0.04, 0.245, 0.21, 0.36, black, leg);
    part(0, -0.43, 0.125, 0.21, 0.18, 0.08, color, leg);
    part(0, -0.22, 0, 0.18, 0.57, 0.22, color, arm);
    part(0, -0.29, 0, 0.19, 0.07, 0.23, pale, arm);
    part(0, -0.56, 0, 0.165, 0.2, 0.18, black, arm);
  }
  model.pose = (walk, work) =>
    limbs.forEach(
      (l, i) =>
        (l.rotation.x =
          i % 2 && work
            ? -1 + 0.24 * Math.sin(time * 6)
            : walk * (i === 0 || i === 3 ? 1 : -1)),
    );
  return model;
}
const max = worker(24, 1, gold);
max.rotation.y = pi / 2;
max.scale.set(1.17, 1.09, 1.1);
part(0, 1.47, 0.1, 0.28, 0.145, 0.16, 0x39251b, max);
const tech = worker(11, -4, 0xc45d32, 0x83523a),
  ella = worker(-1.4, -26, pale);
const guards = [
  worker(7, 4, steel),
  worker(-25, -3, gold),
  worker(26, 3, pale),
];
for (let x of [26, 28, 30]) {
  const suit = worker(x, -7, steel, black);
  suit.scale.setScalar(1.45);
  solid(x, 1.35, -7.6, 1.65, 2.7, 0.44, dark);
  blocks.push([x, -7, 0.66, 0.5]);
}
const cart = group(11, 0, 2);
part(0, 0.39, 0, 1.7, 0.46, 1, gold, cart);
part(-0.67, 0.85, 0, 0.34, 0.6, 0.9, pale, cart);
part(-0.85, 0.98, 0, 0.04, 0.12, 0.7, white, cart);
for (let x of [-0.6, 0.6])
  for (let z of [-0.45, 0.45]) part(x, 0.2, z, 0.3, 0.38, 0.2, black, cart);
let sample = group(0, 0.76, 0, cart);
part(0, 0, 0, 0.68, 0.29, 0.48, steel, sample);
part(0, 0, 0, 0.18, 0.3, 0.49, amber, sample);
for (let arr of batches.values()) {
  const m = new T.InstancedMesh(arr[0].geometry, arr[0].material, arr.length);
  arr.forEach((o, i) => {
    o.updateMatrix();
    m.setMatrixAt(i, o.matrix);
  });
  scene.add(m);
}
batches.clear();
const pos = camera.position;
pos.set(26, 1.65, 0);
let yaw = pi / 2,
  pitch = 0,
  time = 0,
  phase = 0,
  elapsed = 0,
  depth = 0,
  heart = 72,
  active = false;
const steps = [
  [
    24,
    1,
    "맥스 반장에게 작업 지시 받기",
    "맥스",
    "중앙 7번 설비로 간다. 먼저 슈트 챙겨.",
  ],
  [
    24,
    -2,
    "작업 슈트 장착",
    "장비실",
    "슈트 연결 완료. 중앙으로 이동하십시오.",
  ],
  [
    8,
    -2,
    "중앙 센서로 반응 측정",
    "에이든",
    "7번 아래에서 반응 잡혔어. 강도 64%.",
  ],
  [5, -2, "굴착기 점검 요청", "정비반", "지금 패널 쪽으로 갈게요."],
  [5, -2, "정비반 점검 중", "정비반", "구동부 확인했어요. 시추 시작하세요."],
  [5, -2, "공동 시추 시작", "맥스", "내가 부하 볼게. 거기서 제어해."],
  [5, -2, "시추 중 · E 일시 중단", "맥스", "멈췄다. 준비되면 다시 돌려."],
  [5, -2, "시추 재개", "정비반", "재가동 확인했습니다."],
  [5, 2, "테오의 시료 카트 대기", "테오", "도착했어. 밀봉 용기 받아 가."],
  [5, 2, "카트에서 코어 샘플 회수", "엘라", "알파 분석대에 넣어 주세요."],
  [
    0,
    -26,
    "알파 분석대에 샘플 인계",
    "엘라",
    "시료 받았어요. 성분 확인은 좀 걸려요.",
  ],
  [24, 1, "베르타 복귀 후 근무 보고", "맥스", "분석 결과 나올 때까진 대기해."],
  [24, 1, "근무 완료 · 분석 대기  /  새 근무", "맥스", "다음 교대 준비해."],
];
const el = (id) => document.getElementById(id),
  keys = new Set();
function say(who, line) {
  el("radio").innerHTML = "<small>CH 07　/　" + who + "</small>\n" + line;
}
say("맥스", "7번 작업조, 베르타로 모여.");
function advance(next = phase + 1) {
  say(...steps[phase].slice(3));
  phase = next;
  elapsed = 0;
  if (!phase) depth = 0;
}
function distance() {
  let [x, z] = steps[phase];
  return Math.hypot(x - pos.x, z - pos.z);
}
function canUse() {
  return distance() < 2.65 && phase !== 4 && phase !== 8;
}
let audio, gain, tone;
function start() {
  active = true;
  el("help").hidden = true;
  if (!audio) {
    audio = new AudioContext();
    tone = audio.createOscillator();
    gain = audio.createGain();
    gain.gain.value = 0.025;
    tone.connect(gain).connect(audio.destination);
    tone.start();
  }
  audio.resume();
  renderer.domElement.requestPointerLock()?.catch(() => {});
}
function pause() {
  active = false;
  keys.clear();
  audio?.suspend();
  el("help").hidden = false;
  el("help").querySelector("b").textContent = "일시 정지　 /　 클릭하여 계속";
}
onclick = start;
document.onpointerlockchange = () => {
  if (!document.pointerLockElement) pause();
};
onblur = pause;
onkeydown = (e) => {
  if (e.code === "Escape") pause();
  if (!active) return;
  keys.add(e.code);
  if (e.code === "KeyE" && !e.repeat && canUse())
    advance(phase === 7 ? 6 : phase === 12 ? 0 : phase + 1);
};
onkeyup = (e) => keys.delete(e.code);
onmousemove = (e) => {
  if (!active || (!document.pointerLockElement && !e.buttons)) return;
  yaw -= e.movementX * 0.0025;
  pitch = T.MathUtils.clamp(pitch - e.movementY * 0.0025, -1.48, 1.48);
};
function area(x, z) {
  return tiles.get([Math.round(x / 6), Math.round(z / 6)].join());
}
function free(x, z) {
  for (let a of [-0.36, 0.36])
    for (let b of [-0.36, 0.36]) if (!area(x + a, z + b)) return false;
  if (Math.abs(x) < 3.43 && Math.abs(z) < 3.43) return false;
  return !blocks.some(
    ([X, Z, w, d]) => Math.abs(X - x) < w + 0.32 && Math.abs(Z - z) < d + 0.32,
  );
}
function move(dt) {
  const down = (k) => +keys.has(k),
    forward = down("KeyW") - down("KeyS"),
    right = down("KeyD") - down("KeyA");
  let speed = down("ShiftLeft") ? 6 : 3.7,
    v = (dt * speed) / Math.max(1, Math.hypot(forward, right));
  let x = pos.x + v * (right * Math.cos(yaw) - forward * Math.sin(yaw)),
    z = pos.z - v * (forward * Math.cos(yaw) + right * Math.sin(yaw));
  if (free(x, pos.z)) pos.x = x;
  if (free(pos.x, z)) pos.z = z;
  heart += ((forward || right ? 72 + speed * 5 : 72) - heart) * dt * 2;
}
function tick(dt) {
  time += dt;
  elapsed += dt;
  move(dt);
  const target = phase >= 4 && phase <= 8 ? 5 : 11;
  function travel(o, x, speed) {
    const diff = x - o.position.x;
    o.position.x += Math.sign(diff) * Math.min(Math.abs(diff), dt * speed);
    return Math.abs(diff) > 0.01;
  }
  const walking = travel(tech, target, 2);
  tech.rotation.y = walking ? (target === 5 ? -pi / 2 : pi / 2) : 0;
  tech.pose(
    walking ? 0.5 * Math.sin(time * 9) : 0,
    !walking && phase >= 4 && phase < 8,
  );
  if (phase === 4 && !walking && elapsed > 4.5) advance();
  if (phase === 6) {
    depth = Math.min(1, depth + dt / 9);
    rotor.rotation.y += dt * 2.8;
    rotor.position.y = -depth * 2;
    if (depth >= 1) {
      phase = 8;
      elapsed = 0;
      say("정비반", "코어 분리 완료. 테오, 가져가.");
    }
  }
  const rolling = travel(cart, phase === 8 || phase === 9 ? 5 : 11, 1.65);
  sample.visible = phase === 8 || phase === 9;
  if (phase === 8 && !rolling) advance();
  ella.pose(0, phase === 11);
  max.pose(0, phase === 6);
  guards.forEach((o, i) => {
    let t = time * 0.52 + i;
    o.position.z = [7, 0, 4][i] + Math.sin(t) * [4, 5, 2][i];
    o.rotation.y = Math.cos(t) > 0 ? 0 : pi;
    o.pose(Math.sin(time * 8) * 0.4, false);
  });
  tone.frequency.value = phase === 6 ? 58 + Math.sin(time * 11) * 3 : 43;
  gain.gain.value =
    0.018 + (phase === 6 ? 0.1 : 0.01) / (1 + Math.hypot(pos.x, pos.z) * 0.15);
}
const ctx = el("map").getContext("2d");
function hud() {
  el("zone").textContent = area(pos.x, pos.z) + "　/　15,000 M";
  el("stats").innerHTML = [
    ["O₂", 100],
    ["PWR", 100 - Math.round(depth * 14)],
    ["♥", Math.round(heart)],
  ]
    .map(
      ([k, v]) =>
        "<span>" +
        k +
        "　" +
        v +
        '<i><u style="width:' +
        Math.min(v, 100) +
        '%"></u></i></span>',
    )
    .join("");
  const [x, z, action] = steps[phase];
  let tx = x,
    tz = z;
  // Route around the shaft and through the narrow hub entrance.
  if (phase === 11 && pos.z < -3 && pos.x < 11) {
    if (pos.z < -13) {
      tx = 0;
      tz = -9;
    } else {
      tx = 12;
      tz = -6;
    }
  } else if (phase === 11 && pos.z < -2.3 && pos.x < 15) {
    tx = 12;
    tz = 0;
  }
  if (phase === 10 && pos.z > -13) {
    tx = pos.z > -5 ? 6.5 : 0;
    tz = pos.z > -5 ? (pos.z > -0.7 ? -0.8 : -8) : -16;
  }
  const angle = Math.atan2(tx - pos.x, pos.z - tz) + yaw;
  el("task").innerHTML =
    "<small>BEATIUM　 /　 07　" +
    (phase === 10
      ? "시료 운반 중"
      : phase >= 11
        ? "분석 대기"
        : phase >= 3
          ? "반응 후보 64%"
          : "탐사 준비") +
    "</small><br>" +
    action +
    "　" +
    (phase === 6 || phase === 7
      ? Math.floor(depth * 100) + "%"
      : Math.ceil(distance()) + " m");
  el("hint").hidden = !active;
  el("hint").innerHTML = canUse()
    ? "<b>[ E ]</b>　" + action
    : distance() < 2.65
      ? action
      : '<b style="display:inline-block;transform:rotate(' +
        angle +
        'rad)">↑</b>　' +
        (tx !== x || tz !== z ? "경유지 " : "") +
        Math.ceil(Math.hypot(tx - pos.x, tz - pos.z)) +
        " m";
  ctx.clearRect(0, 0, 208, 180);
  ctx.save();
  ctx.translate(104, 108);
  ctx.scale(2.6, 2.6);
  ctx.fillStyle = "#b6d5df70";
  for (let id of tiles.keys()) {
    let [i, j] = id.split(",");
    ctx.fillRect(i * 6 - 2.9, j * 6 - 2.9, 5.8, 5.8);
  }
  ctx.fillStyle = "#0b1822";
  ctx.fillRect(-3, -3, 6, 6);
  ctx.font = "bold 4px monospace";
  ctx.fillStyle = white;
  ctx.textAlign = "center";
  for (let [label, X, Z] of [
    ["ALPHA", 0, -35],
    ["BERTA", 26, 14],
    ["DELTRA", -26, 14],
    ["CORE", 0, 20],
  ])
    ctx.fillText(label, X, Z);
  ctx.fillStyle = "#ffd06e";
  ctx.fillRect(x - 1.3, z - 1.3, 2.6, 2.6);
  if (phase >= 3) {
    ctx.strokeStyle = amber;
    ctx.lineWidth = 0.75;
    ctx.beginPath();
    ctx.arc(0, 0, 2 + Math.sin(time * 3) * 0.5, 0, pi * 2);
    ctx.stroke();
  }
  ctx.translate(pos.x, pos.z);
  ctx.rotate(-yaw);
  ctx.fillStyle = white;
  ctx.fill(new Path2D("M0 -3 L2 2 L0 1 L-2 2Z"));
  ctx.restore();
}
let last = performance.now(),
  painted = false;
addEventListener("resize", () => (painted = false));
function frame(now) {
  let dt = Math.min((now - last) / 1000, 0.25);
  last = now;
  if (active)
    while (dt > 0) {
      let step = Math.min(dt, 0.025);
      tick(step);
      dt -= step;
    }
  camera.rotation.set(pitch, yaw, 0, "YXZ");
  if (active || !painted) {
    hud();
    renderer.render(scene, camera);
    painted = true;
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
