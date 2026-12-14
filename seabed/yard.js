import { fitCarrier } from "./hoist.js";
let animateCarrier;
import * as T from "three";
import {
  box,
  bar,
  lamp,
  stencil,
  iron,
  dark,
  edge,
  paint,
  oxide,
  scene,
  flush,
  pi,
  tau,
} from "./kit.js";
import { fieldSuit } from "./pressure.js";
import { fleet, pose, progress } from "./ferry.mjs";
import { white, amber, led } from "./furnish.js";
import { fascia } from "./outfit.js";
const ink = 0x101920,
  blue = 0x354b59,
  sides = [-1, 1];
const car = new T.Group();
const gauge = new T.Group();
const wall = new T.Mesh(
  new T.BoxGeometry(0.16, 4.45, 4.2),
  new T.MeshStandardMaterial({ color: 0x334449 }),
);
const water = new T.Mesh(
  new T.PlaneGeometry(3.95, 4.18, 28, 28),
  new T.ShaderMaterial({
    uniforms: { clock: { value: 0 } },
    vertexShader: `uniform float clock;varying vec3 wp;
    void main(){
      vec3 p=position;
      p.z=.057*sin(p.x*7.+clock)*cos(p.y*5.-clock*.65)+.022*sin(p.y*15.+clock*1.4+p.x*9.);
      wp=(modelMatrix*vec4(p,1.)).xyz;
      gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
    }`,
    fragmentShader: `varying vec3 wp;
    void main(){
      vec3 n=normalize(cross(dFdx(wp),dFdy(wp)));
      vec3 eye=normalize(cameraPosition-wp);
      float reflectivity=pow(1.-abs(dot(eye,n)),3.);
      float glint=pow(max(0.,dot(reflect(-eye,n),normalize(vec3(.24,.93,.18)))),14.);
      gl_FragColor=vec4(mix(vec3(.05,.28,.34),vec3(.41,.73,.74),reflectivity)+glint*.62,.19+.49*reflectivity+.14*glint);
    }`,
    transparent: true,

    side: T.DoubleSide,
    depthWrite: false,
  }),
);
const visor = new T.Group();
function crawler(x, z, i) {
  const tone = i % 2 ? oxide : paint;
  box(x, -7.36, z, 4.16, 0.62, 1.86, dark);
  box(x, -6.89, z, 4.06, 0.44, 2.41, tone);
  for (const s of sides) {
    const Z = z + s * 1.17;
    for (let q = -1; q <= 1; q++) {
      const X = x + q * 1.54;
      bar([X, -7.46, Z - s * 0.2], [X, -7.46, Z + s * 0.2], 0.491, ink);
      bar([X, -7.46, Z + s * 0.2], [X, -7.46, Z + s * 0.226], 0.32, iron);
      bar([X, -7.46, Z + s * 0.226], [X, -7.46, Z + s * 0.25], 0.169, tone);
      for (let a = 0; a < 16; a++) {
        const h = (a * pi) / 8;
        bar(
          [X + 0.475 * Math.cos(h), -7.46 + 0.475 * Math.sin(h), Z - 0.19],
          [X + 0.475 * Math.cos(h), -7.46 + 0.475 * Math.sin(h), Z + 0.19],
          0.055,
          dark,
        );
      }
    }
    box(x + 1.02, -6.31, z + s * 0.89, 1.78, 0.8, 0.13, tone);
    box(x - 1.31, -6.03, z + s * 0.756, 1.08, 0.64, 0.062, 0x143444);
    box(x - 2.05, -6.71, z + s * 0.68, 0.105, 0.14, 0.29, white);
    for (let j = 0; j < 6; j++)
      box(x + 0.26 + j * 0.292, -6.25, z + s * 0.987, 0.065, 0.9, 0.063, iron);
  }
  for (const s of sides) {
    for (let j = 0; j < 3; j++) {
      const X = x - 1.54 + j * 1.54;
      for (let a = 0; a < 8; a++) {
        const h = (tau * a) / 8,
          dx = X + Math.cos(h) * 0.23,
          Y = -7.46 + Math.sin(h) * 0.23;
        bar([dx, Y, z + s * 1.39], [dx, Y, z + s * 1.422], 0.033, edge);
      }
      box(X, -6.929, z + s * 1.26, 1.23, 0.064, 0.36, dark);
    }
    for (let j = 0; j < 3; j++)
      box(x - 1.85 + j * 0.53, -6.08, z + s * 0.79, 0.057, 0.84, 0.058, iron);
    box(x - 1.31, -6.414, z + s * 0.79, 1.38, 0.072, 0.069, edge);
    box(x - 0.6, -6.46, z + s * 0.82, 0.19, 1.53, 0.14, iron);
    for (let j = 0; j < 4; j++)
      box(x - 0.61, -7.13 + j * 0.169, z + s * 1.039, 0.42, 0.048, 0.26, edge);
    bar(
      [x + 0.08, -7.19, z + s * 1.23],
      [x + 2, -6.65, z + s * 1.23],
      0.051,
      iron,
    );
  }
  stencil(x + 1.06, -6.21, z + 1.05, "HAUL  0" + (i + 1), 1.32);
  box(x - 1.32, -6.13, z, 1.34, 1.15, 1.47, blue);
  box(x - 2.009, -6.04, z, 0.043, 0.61, 1.31, ink);
  box(x - 1.32, -5.51, z, 1.66, 0.13, 1.81, tone);
  bar([x - 1, -5.46, z], [x - 1, -5.27, z], 0.088, amber);
  if (i % 2)
    for (let d of [-0.46, 0.46])
      bar([x + 0.17, -6.2, z + d], [x + 1.93, -6.2, z + d], 0.37, edge);
  else
    for (let q = 0; q < 3; q++)
      box(x + 0.43 + 0.54 * q, -6.11, z, 0.47, 1.1, 1.4, dark);
}
function drone(x, z, i) {
  const y = -6.73;
  box(x, -7.8, z, 2.62, 0.4, 2.37, dark);
  for (const s of sides) {
    bar([x, y - 0.84, z + s * 0.53], [x, y - 0.31, z + s * 0.53], 0.067, edge);
    bar([x - 0.93, y, z + s * 0.54], [x + 0.91, y, z + s * 0.54], 0.243, paint);
    for (const d of sides) {
      const X = x + 0.79 * d,
        Z = z + 0.88 * s;
      bar([X, y - 0.22, Z], [X, y + 0.22, Z], 0.288, edge);
      bar([X, y + 0.22, Z], [X, y + 0.235, Z], 0.226, ink);
      for (let j = 0; j < 5; j++)
        bar(
          [X, y + 0.24, Z],
          [
            X + 0.191 * Math.cos((tau * j) / 5),
            y + 0.24,
            Z + 0.191 * Math.sin((tau * j) / 5),
          ],
          0.028,
          iron,
        );
      bar(
        [X, y - 0.37, z + s * 0.37],
        [X, y + 0.38, z + s * 0.37],
        0.046,
        dark,
      );
    }
    bar(
      [x - 0.85, y + 0.38, z + s * 0.37],
      [x + 0.85, y + 0.38, z + s * 0.37],
      0.049,
      edge,
    );
    box(x + s * 0.49, y - 0.23, z + 0.67, 0.19, 0.098, 0.1, white);
  }
  for (const s of sides) {
    for (const a of sides) {
      const X = x + 0.79 * a,
        Z = z + 0.88 * s;
      for (let j = 0; j < 3; j++)
        bar(
          [X, y - 0.211 + j * 0.186, Z],
          [X, y - 0.171 + j * 0.186, Z],
          0.313,
          ink,
        );
      bar(
        [X, y - 0.15, Z],
        [x + 0.37 * a, y - 0.35, z + s * 0.31],
        0.052,
        iron,
      );
    }
    bar(
      [x + s * 0.49, y - 0.084, z + 0.56],
      [x + s * 0.61, y - 0.31, z + 0.72],
      0.04,
      dark,
    );
    bar(
      [x + s * 0.61, y - 0.31, z + 0.72],
      [x + s * 0.32, y - 0.42, z + 1.06],
      0.042,
      edge,
    );
    for (const a of sides)
      bar(
        [x + s * 0.32, y - 0.42, z + 1.06],
        [x + s * 0.32 + a * 0.066, y - 0.45, z + 1.19],
        0.023,
        ink,
      );
    for (let j = 0; j < 5; j++)
      bar(
        [x - 0.49 + 0.24 * j, y + 0.38, z - 0.37],
        [x - 0.49 + 0.24 * j, y + 0.38, z + 0.37],
        0.021,
        iron,
      );
  }
  box(x, y, z, 1.62, 0.46, 0.89, blue);
  bar([x, y, z + 0.36], [x, y, z + 0.8], 0.239, ink);
  bar([x, y, z + 0.801], [x, y, z + 0.827], 0.17, edge);
  bar([x, y, z + 0.827], [x, y, z + 0.838], 0.138, ink);
  bar([x, y, z + 0.838], [x, y, z + 0.846], 0.062, led);
  stencil(x, -7.79, z + 1.192, "ROV  0" + (i + 1), 1.2);
}
function service({ x, z, type }, i) {
  if (type === "crawler") return crawler(x, z, i >> 2);
  if (type === "rov") return drone(x, z, i >> 2);
  if (type === "rack") {
    box(x, -6.5, z, 1.29, 3, 2.31, dark);
    for (let j = 0; j < 13; j++) {
      box(x - 0.677, -7.81 + 0.218 * j, z, 0.074, 0.169, 2.06, iron);
      box(
        x - 0.72,
        -7.81 + 0.218 * j,
        z + 0.68,
        0.016,
        0.04,
        0.2,
        j % 3 ? led : amber,
      );
    }
    return;
  }
  box(x, -7.45, z, 2.88, 1.1, 1.44, blue);
  for (let a of sides) {
    const X = x + a * 0.705;
    box(X, -6.47, z + 0.19, 1.36, 0.862, 0.2, ink);
    fascia(
      X,
      -6.47,
      z + 0.082,
      1.29,
      -1,
      ["HAUL", "SONAR", "TETHER", "COOLANT"][i >> 2],
      i + a + 1,
    );
    for (let j = 0; j < 9; j++)
      box(
        X + 0.113 * j - 0.45,
        -6.86,
        z - 0.41,
        0.088,
        0.084,
        0.19,
        j === 2 ? led : edge,
      );
  }
}
export function yardBuild(camera) {
  // Guideway below the original elevated walkway.
  box(62, -8.34, 0, 4.1, 0.31, 4.5, dark);
  box(60, 2.19, 0, 0.21, 4.55, 4.78, iron);
  box(60, -1.95, 0, 0.23, 4.01, 4.46, dark);
  box(64, -3.99, 0, 0.22, 8, 4.51, iron);
  for (const s of sides) {
    box(62, -4.1, 2.2 * s, 4.07, 8.35, 0.19, iron);
    for (let j = 0; j < 7; j++)
      box(62, -j * 1.2, 2.05 * s, 3.87, 0.086, 0.107, j % 2 ? edge : led);
    bar([26, -8.27, s * 1.01], [62, -8.27, s * 1.01], 0.104, edge);
    for (let j = 0; j <= 12; j++) {
      const x = 26 + 3 * j;
      box(x, -8.52, 0, 0.38, 0.28, 3.68, dark);
      bar([x, -12, s * 1.79], [x, -8.44, s * 1.79], 0.146, iron);
      box(x, -8.33, s * 1.61, 0.29, 0.17, 0.2, j % 3 ? led : amber);
      if (j > 0 && j < 12 && j % 2 === 0) {
        bar([x, -8.4, s * 2.09], [x, -4.51, s * 2.09], 0.11, iron);
        box(x, -5.27, s * 2.09, 0.118, 0.63, 0.13, amber);
      }
    }
  }
  for (const side of sides)
    box(66 + side * 0.47, 2.57, -1.15, 0.05, 0.17, 0.063, dark);
  stencil(66, 2.68, -1.109, "SUIT    /    E", 1.18, 0, "B3");
  stencil(60.13, 1.78, 0, "DIVE    /    E", 1.86, pi / 2, "B3");
  stencil(66, 2.67, 1.88, "SUIT    /    E", 1.84, pi, "B3");
  stencil(25.97, -5.94, -1.59, "BERTA    /    E", 1.84, pi, "B3");
  for (const a of sides)
    bar([26 + a * 1.32, -8, -1.52], [26 + a * 1.32, -5.61, -1.52], 0.061, edge);
  box(26, -5.64, -1.52, 2.8, 0.13, 0.145, dark);

  for (let x = 23; x < 48; x += 2)
    for (let z = -25; z <= -3; z += 2)
      box(x, -8.14, z, 1.991, 0.28, 1.992, iron);
  box(26, -8.14, -1.81, 2.95, 0.28, 0.39, edge);
  for (const [x, z, dx, dz] of [
    [22, -26, 0, 24],
    [48, -26, 0, 24],
    [22, -26, 26, 0],
    [22, -2, 2.45, 0],
    [27.55, -2, 20.45, 0],
  ]) {
    for (const h of [-7.45, -6.94])
      bar([x, h, z], [x + dx, h, z + dz], 0.048, h === -6.94 ? paint : iron);
    for (let j = 0; j <= 10; j++)
      bar(
        [x + (dx * j) / 10, -8, z + (dz * j) / 10],
        [x + (dx * j) / 10, -6.94, z + (dz * j) / 10],
        0.047,
        iron,
      );
  }
  for (const z of [-24, -17, -11, -4])
    for (const x of [22.28, 47.77]) {
      bar([x, -8, z], [x, -3.8, z], 0.103, iron);
      box(x, -3.85, z, 1.79, 0.16, 0.49, white);
      lamp(x, -4.04, z, 0.87, false, 4);
    }
  for (let j = 0; j < 40; j++) {
    const x = 27 + 0.3 * (j + 0.5),
      y = -j * 0.2;
    box(x, y - 0.08, -8, 0.303, 0.16, 2.82, dark);
    box(x + 0.129, y, -8, 0.043, 0.018, 2.78, j % 5 ? edge : paint);
  }
  for (const s of sides) {
    const z = -8 + s * 1.41;
    for (let j = 0; j < 11; j++)
      bar(
        [27 + 1.2 * j, -j * 0.8, z],
        [27 + 1.2 * j, 1.11 - j * 0.8, z],
        0.048,
        edge,
      );
    bar([27, 1.12, z], [39, -6.88, z], 0.064, paint);
    bar([27, -0.14, z], [39, -8.14, z], 0.154, iron);
  }
  box(25.94, -0.132, -6.1, 2.16, 0.264, 6.8, iron);
  stencil(38.91, -6.48, -6.44, "CORE   /   UP", 1.67, pi, "C7");
  fleet.forEach(service);
  // Continuous route to the stair foot, between the storage and vehicle lanes.
  for (const s of sides) {
    box(26 + s * 0.86, -7.992, -6.35, 0.056, 0.016, 9.34, paint);
    box(33, -7.992, -11 + s * 0.86, 14, 0.016, 0.056, paint);
    box(40 + s * 0.86, -7.992, -9.46, 0.056, 0.016, 3.18, paint);
    for (let i = 0; i < 4; i++) {
      const x = 28 + i * 3;
      bar(
        [x, -7.968, -11 + s * 0.36],
        [x + 0.41, -7.968, -11],
        0.026,
        paint,
        true,
      );
    }
    for (let i = 0; i < 3; i++) {
      const z = -3 - i * 2.5;
      bar(
        [26 + s * 0.36, -7.968, z],
        [26, -7.968, z - 0.41],
        0.026,
        paint,
        true,
      );
    }
    bar([25 + s * 0.14, 0, -9.34], [25 + s * 0.14, 1.06, -9.34], 0.04, iron);
  }
  bar([24.89, 1.06, -9.34], [27, 1.06, -9.34], 0.048, paint);
  bar([24.89, 1.06, -9.34], [24.89, 1.06, -2.7], 0.048, paint);
  bar([27, 1.06, -6.59], [27, 1.06, -2.7], 0.048, paint);
  for (let x of [24.89, 27])
    for (let z of [-6.45, -4.66, -2.7])
      bar([x, 0, z], [x, 1.06, z], 0.041, iron);
  flush();
  const first = scene.children.length;
  box(0, -0.11, 0, 3.72, 0.22, 3.11, dark);
  for (const s of sides) {
    box(0, 0.019, s * 1.28, 3.7, 0.038, 0.086, paint);
    for (const a of sides)
      bar([a * 1.71, 0, s * 1.43], [a * 1.71, 2.77, s * 1.43], 0.074, iron);
    box(0, 2.73, s * 1.43, 3.57, 0.176, 0.17, iron);
    box(0, 2.63, s * 1.43, 1.37, 0.049, 0.106, white);
    if (s > 0)
      for (let y of [0.51, 1.09])
        bar([-1.73, y, 1.42], [1.73, y, 1.42], 0.051, paint);
  }
  box(-1.53, 1.03, 0, 0.26, 0.42, 1.31, ink);
  for (let i = -4; i <= 4; i++) {
    box(-1.386, 1.009, i * 0.122, 0.052, 0.192, 0.089, iron);
    box(-1.354, 1.036, i * 0.122, 0.028, 0.056, 0.049, i === -4 ? amber : edge);
  }
  flush();
  car.add(...scene.children.slice(first));
  animateCarrier = fitCarrier(car);
  for (let i = 0; i < 12; i++) {
    const m = new T.Mesh(
      new T.BoxGeometry(0.042, 0.059, 0.054),
      new T.MeshBasicMaterial({ color: 0x6df1dc }),
    );
    m.position.set(-1.37, 1.224, -0.55 + i * 0.1);
    gauge.add(m);
  }
  car.add(gauge);
  water.rotation.x = -pi / 2;
  water.position.set(62, -0.92, 0);
  scene.add(car, wall, water);
  // The inside rim stays outside the central field at any aspect ratio.
  const rim = new T.Mesh(
    new T.PlaneGeometry(2, 2),
    new T.ShaderMaterial({
      transparent: true,
      depthTest: false,
      depthWrite: false,
      vertexShader: `varying vec2 q;void main(){q=position.xy;gl_Position=vec4(q,0.,1.);}`,
      fragmentShader: `varying vec2 q;void main(){
 float r=length(q*vec2(.64,.905));
 float edge=smoothstep(.945,.955,r);
 float gasket=1.-smoothstep(.001,.005,abs(r-.964));
 vec3 rim=vec3(.028,.049,.061)+vec3(.094,.103,.112)*gasket;
 gl_FragColor=vec4(rim,edge*.95+smoothstep(.79,.968,r)*.05);}`,
    }),
  );
  rim.frustumCulled = false;
  rim.renderOrder = 200;
  visor.add(rim);
  camera.add(visor);
  scene.add(camera);
}
export function yardView(p, t) {
  const q = pose(p.trip || 0);
  car.position.set(q.x, q.y, 0);
  animateCarrier(p);
  gauge.position.y = 0.01;
  fieldSuit.visible = !p.suited;
  visor.visible = !!p.suited;
  wall.position.set(60, -6.16 + 4.51 * progress(((p.trip || 0) - 10) / 3), 0);
  water.material.uniforms.clock.value = t * 0.002;
  water.position.y = -0.92 + Math.sin(t * 0.004) * 0.047;
  gauge.children.forEach(
    (m, i) => (m.visible = i < 1 + 11 * progress(-q.y / 8)),
  );
}
