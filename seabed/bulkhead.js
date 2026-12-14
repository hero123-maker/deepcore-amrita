import { reflectedTubes } from "./illumination.js";
// Sliding plug leaf. Millimetre clearances are modelled in metres.
// One local model per hand is shared by the pressure frames on every deck.
import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { mat } from "./kit.js";
const alloy = 0x63757a,
  steel = 0x93a0a0,
  coat = 0x40555b,
  shadow = 0x162125,
  seal = 0x0d1417,
  bronze = 0xb68852;
// Screen-printed identification and witness marks, projected only on the recess.
const film = document.createElement("canvas");
film.width = 512;
film.height = 640;
const ink = film.getContext("2d");
ink.fillStyle = "#d4cfc0";
ink.font = "bold 56px Barlow,sans-serif";
ink.fillText("AMRITA", 44, 147);
ink.fillRect(44, 171, 416, 4);
ink.font = "bold 27px monospace";
ink.fillText("PRESSURE BARRIER", 46, 220);
ink.font = "bold 105px Barlow,sans-serif";
ink.fillText("WT–06", 40, 382, 425);
ink.fillStyle = "#cd9556";
for (let i = 0; i < 8; i++) ink.fillRect(44 + i * 54, 478, 32, 13);
ink.font = "bold 32px monospace";
ink.fillText("KEEP CLEAR", 44, 554);
const markings = new T.CanvasTexture(film);
const material = new T.MeshStandardMaterial({
  vertexColors: true,
  metalness: 0.27,
  roughness: 0.52,
});
material.onBeforeCompile = (shader) => {
  reflectedTubes(shader);
  shader.uniforms.printMap = { value: markings };
  shader.uniforms.grain = mat.uniforms.grain;
  shader.vertexShader =
    "varying vec3 localP;\n" +
    shader.vertexShader.replace(
      "#include <begin_vertex>",
      "#include <begin_vertex>\nlocalP=position;",
    );
  shader.fragmentShader =
    "uniform sampler2D grain,printMap; varying vec3 localP;\n" +
    shader.fragmentShader.replace(
      "#include <color_fragment>",
      `
 #include <color_fragment>
 vec2 uv=localP.xy+localP.z*vec2(.57,.73);
 vec3 patina=texture2D(grain,uv*.83).rgb;
 float abrasion=texture2D(grain,uv*vec2(.13,8.)).r;
 diffuseColor.rgb*=.58+patina.r*.87+abrasion*.33;
 vec2 textUV=vec2(localP.x*sign(localP.z)/.41,(localP.y-1.77)/.53)+.5;
 vec4 printInk=texture2D(printMap,clamp(textUV,0.,1.));
 diffuseColor.rgb=mix(diffuseColor.rgb,printInk.rgb,printInk.a*min(.8,.22+patina.r)*step(.267,abs(localP.z)));
 // Worn high-visibility paint on the strike plates, clear of the fasteners.
 float stripe=step(.11,abs(localP.x))*step(abs(localP.x),.379)*step(abs(localP.y-.966),.036)*step(.269,abs(localP.z));
 float chevron=smoothstep(.47,.54,fract((abs(localP.x)+localP.y*.64)*9.));
 diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.015),vec3(.83,.45,.09),chevron),stripe*smoothstep(.19,.55,patina.r));
 diffuseColor.rgb+=vec3(.055,.029,.014)*patina.g*patina.g;
 `,
    );
};
const cache = new Map();
function assembly(hand, lock) {
  const parts = [];
  function put(g, c, x, y, z) {
    const geo = g.index ? g.toNonIndexed() : g;
    geo.translate(x, y, z);
    const color = new T.Color(c),
      rgb = new Float32Array(geo.attributes.position.count * 3);
    for (let i = 0; i < rgb.length; i += 3) color.toArray(rgb, i);
    geo.setAttribute("color", new T.BufferAttribute(rgb, 3));
    parts.push(geo);
  }
  // Clipped corners on the forged bosses, rounded bevel at plate edges.
  function plate(x, y, z, w, h, d, cut, c, b = 0.005) {
    const a = w / 2 - b,
      k = h / 2 - b,
      r = Math.min(a * 0.85, k * 0.85, cut);
    const shape = new T.Shape(
      [
        [-a + r, -k],
        [a - r, -k],
        [a, -k + r],
        [a, k - r],
        [a - r, k],
        [-a + r, k],
        [-a, k - r],
        [-a, -k + r],
      ].map((p) => new T.Vector2(...p)),
    );
    put(
      new T.ExtrudeGeometry(shape, {
        depth: d - 2 * b,
        bevelThickness: b,
        bevelSize: b,
        bevelSegments: 1,
      }),
      c,
      x,
      y,
      z - d / 2 + b,
    );
  }
  function stud(x, y, z, r, d, c, sides = 8) {
    put(
      new T.CylinderGeometry(r, r, d, sides).rotateX(Math.PI / 2),
      c,
      x,
      y,
      z,
    );
  }
  if (lock) {
    // Two vertical shoes sink into the matching striker recesses.
    for (const u of [0.235, 0.9]) {
      const x = hand * (u - 0.594);
      plate(x, 0.136, 0, 0.13, 0.18, 0.108, 0.016, steel);
      plate(x, 0.067, 0, 0.098, 0.066, 0.119, 0.009, bronze);
    }
  } else {
    plate(hand * 0.038, 1.257, 0, 1.112, 2.286, 0.366, 0.023, coat, 0.012);
    // A stepped lap. Opposing lips cross the centreline on different depth planes.
    for (const s of [-1, 1]) {
      const front = hand === s;
      plate(
        -hand * (front ? 0.584 : 0.446),
        1.255,
        s * 0.091,
        0.156,
        2.286,
        0.18,
        0.014,
        alloy,
      );
      plate(
        -hand * (front ? 0.654 : 0.516),
        1.251,
        s * 0.091,
        0.022,
        2.256,
        0.131,
        0.003,
        seal,
        0.002,
      );
      plate(0, 1.253, s * 0.19, 1.119, 2.238, 0.025, 0.098, shadow);
      plate(0, 1.253, s * 0.205, 1.073, 2.195, 0.021, 0.106, alloy);
      plate(0, 1.253, s * 0.217, 1.009, 2.137, 0.019, 0.094, coat);
      for (const [h, H] of [
        [0.666, 0.74],
        [1.766, 0.757],
      ]) {
        plate(0, h, s * 0.231, 0.882, H, 0.031, 0.101, shadow);
        plate(0, h, s * 0.25, 0.825, H - 0.052, 0.025, 0.099, alloy);
        plate(0, h, s * 0.263, 0.763, H - 0.119, 0.019, 0.077, coat);
        if (h < 1)
          for (let i = -2; i <= 2; i++) {
            plate(
              0,
              h + i * 0.079,
              s * 0.276,
              0.364,
              0.042,
              0.012,
              0.014,
              shadow,
              0.002,
            );
            plate(
              0,
              h + i * 0.079 + 0.013,
              s * 0.286,
              0.324,
              0.011,
              0.014,
              0.003,
              steel,
              0.002,
            );
          }
        for (const i of [-1, 1]) {
          plate(
            i * 0.248,
            h,
            s * 0.278,
            0.054,
            H - 0.216,
            0.021,
            0.023,
            ironTone,
          );
          for (const j of [-1, 1])
            stud(
              i * 0.434,
              h + j * (H * 0.5 - 0.035),
              s * 0.237,
              0.019,
              0.022,
              steel,
              6,
            );
        }
      }
      // Vertical actuator barrels, exposed rods and crimped end fittings.
      for (const side of [-1, 1]) {
        const x = side * 0.324;
        const shaft = (low, high, r, c) =>
          put(
            new T.CylinderGeometry(r, r, high - low, 12),
            c,
            x,
            (low + high) / 2,
            s * 0.307,
          );
        shaft(1.423, 2.108, 0.017, steel);
        shaft(1.485, 1.854, 0.033, ironTone);
        for (const y of [1.442, 2.076]) {
          plate(x, y, s * 0.291, 0.121, 0.102, 0.054, 0.018, shadow);
          stud(x, y, s * 0.324, 0.044, 0.035, alloy, 16);
          stud(x, y, s * 0.345, 0.023, 0.014, steel, 6);
        }
        for (const y of [1.51, 1.813, 1.85]) {
          shaft(y - 0.011, y + 0.011, 0.04, alloy);
          shaft(y - 0.004, y + 0.004, 0.041, seal);
        }
      }
      // Forged transverse keeper and cam with a recessed hex drive.
      plate(0, 1.213, s * 0.243, 1.102, 0.258, 0.063, 0.065, shadow);
      plate(0, 1.213, s * 0.278, 1.063, 0.185, 0.037, 0.047, alloy);
      plate(
        -hand * 0.273,
        1.213,
        s * 0.303,
        0.394,
        0.081,
        0.021,
        0.027,
        bronze,
      );
      for (let i = 0; i < 8; i++) {
        const angle = i * Math.PI * 0.25;
        stud(
          hand * 0.089 + 0.128 * Math.sin(angle),
          1.213 + 0.128 * Math.cos(angle),
          s * 0.325,
          0.011,
          0.015,
          ironTone,
          6,
        );
      }
      for (const [r, d, c, n] of [
        [0.159, 0.295, shadow, 24],
        [0.137, 0.31, steel, 24],
        [0.113, 0.324, ironTone, 20],
        [0.079, 0.336, bronze, 12],
        [0.046, 0.347, seal, 6],
      ])
        stud(hand * 0.089, 1.213, s * d, r, 0.021, c, n);
      for (const i of [-1, 1]) {
        for (const h of [0.242, 0.873, 1.526, 2.245]) {
          stud(i * 0.492, h, s * 0.228, 0.033, 0.015, seal);
          stud(i * 0.492, h, s * 0.241, 0.022, 0.017, steel, 6);
        }
      }
      for (const u of [0.235, 0.9]) {
        const x = hand * (u - 0.594);
        plate(x, 0.205, s * 0.242, 0.174, 0.171, 0.06, 0.027, shadow);
        plate(x, 0.205, s * 0.277, 0.129, 0.133, 0.019, 0.022, steel);
        stud(x, 0.204, s * 0.293, 0.035, 0.016, ironTone, 6);
      }
    }
  }
  const geometry = mergeGeometries(parts);
  geometry.computeBoundingBox();
  return geometry;
}
const ironTone = 0x344248;
export function fitLeaf(group, hand) {
  for (const lock of [false, true]) {
    const key = hand * (lock ? 2 : 1);
    if (!cache.has(key)) cache.set(key, assembly(hand, lock));
    const mesh = new T.Mesh(cache.get(key), material);
    mesh.userData.sharedDoor = true;
    group.add(mesh);
  }
}
export function engage(group, t) {
  // Unlock before lateral travel. The sill stays at the same height on tall gates.
  group.children[1].position.y = 0.089 * T.MathUtils.smoothstep(t, 0, 0.1);
  return T.MathUtils.clamp((t - 0.1) / 0.9, 0, 1);
}
