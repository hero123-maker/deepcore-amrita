import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { add } from "./kit.js";

// Reuse a small family of upholstered forms across every deck.
const shell = new RoundedBoxGeometry(1, 1, 1, 1, 0.09);
const cloth = new RoundedBoxGeometry(1, 1, 1, 5, 0.21);
const p = cloth.attributes.position;
cloth.setAttribute(
  "woven",
  new T.BufferAttribute(new Float32Array(p.count).fill(1), 1),
);
for (let i = 0; i < p.count; i++) {
  const x = p.getX(i),
    y = p.getY(i),
    z = p.getZ(i);
  const fold =
    Math.sin(32 * x + 4 * z + Math.cos(z * 9)) * 0.069 +
    Math.sin(15 * z - 8 * x) * 0.047;
  p.setY(i, y + (y + 0.5) * fold - 0.28 * Math.pow(2 * z, 6));
}
cloth.computeVertexNormals();
export function soft(point, w, h, d, c, fabric = false) {
  add(fabric ? cloth : shell, point, [w, h, d], c, 0);
}
