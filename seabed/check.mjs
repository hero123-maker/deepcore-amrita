import { test } from "node:test";
import assert from "node:assert/strict";
import { walk, floor } from "./walk.mjs";
test("Berta to bore, two turns down and back, rim and wall collision", () => {
  const p = { x: 87, y: 0, z: 0 };
  walk(p, -73.4, 0);
  assert.ok(Math.abs(p.x - 13.6) < 0.01);
  for (const dir of [1, -1]) {
    for (let i = 1; i <= 800; i++) {
      const a = Math.PI * 4 * (dir === 1 ? i / 800 : 1 - i / 800);
      walk(p, 13.6 * Math.cos(a) - p.x, 13.6 * Math.sin(a) - p.z);
      assert.ok(Math.abs(p.y + (24 * a) / (2 * Math.PI)) < 0.02);
    }
    if (dir === 1) {
      assert.equal(p.y, -48);
      assert.equal(floor(17, 0, p.y), null);
    }
  }
  walk(p, -12, 0);
  assert.ok(p.x >= 11.66 && p.x < 11.72);
  walk(p, 40, 0);
  walk(p, 0, 13);
  assert.ok(p.z < 2.35 && p.z > 2.28);
  walk(p, 0, -p.z);
  walk(p, 87 - p.x, 0);
  assert.equal(p.y, 0);
});
test("rear gallery links Berta, Alpha and Deltra", () => {
  const p = { x: 87, y: 0, z: 0 };
  for (const [x, z] of [
    [93, 0],
    [93, -53],
    [42, -53],
    [-60, -53],
    [-60, -17],
  ]) {
    walk(p, x - p.x, z - p.z);
    assert.ok(Math.hypot(p.x - x, p.z - z) < 0.01);
  }
  assert.equal(floor(88, 128, 0), null);
});
