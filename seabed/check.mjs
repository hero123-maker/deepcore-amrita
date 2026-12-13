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
  assert.ok(p.x >= 7.24 && p.x < 7.3);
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

import { lift, operate, updateLift } from "./lift.mjs";
import { indoor } from "./layout.mjs";
function route(p, ...targets) {
  for (const [x, z] of targets) {
    walk(p, x - p.x, z - p.z);
    assert.ok(
      Math.hypot(x - p.x, z - p.z) < 0.001,
      JSON.stringify({ p, x, z }),
    );
  }
}
test("Walk from the suit bay through Berta, both spokes, lab, dining and bunks", () => {
  const p = { x: 93, y: 0, z: 16 };
  route(p, [93, 0], [17.35, 0]);
  for (let i = 1; i <= 200; i++) {
    const a = (-i * Math.PI) / 200;
    route(p, [17.35 * Math.cos(a), 17.35 * Math.sin(a)]);
    if (i === 100) route(p, [0, -53], [0, -70], [0, -17.35]);
  }
  route(p, [-60, 0], [-60, 18], [-60, 0], [-60, -53], [93, -53], [93, 16]);
  assert.ok(indoor(p.x, p.z));
  assert.ok(!indoor(59, 0) && !indoor(-39, 0) && !indoor(0, -32));
  for (const [x, z] of [
    [82, 20],
    [4, -68],
    [-65, -4],
    [-66, 13],
    [132, 184],
    [0, 0],
    [22, 5],
    [-39, 4],
    [4, -31],
  ])
    assert.equal(floor(x, z, 0), null);
});
test("Ride, call from the opposite landing, reject open shaft and escape during travel", () => {
  const p = { x: 17, y: 0, z: 0 };
  route(p, [9, 0]);
  operate(p);
  updateLift(p, 0.5);
  walk(p, 20, 0);
  assert.equal(p.y, -2);
  assert.equal(p.x, 9);
  operate(p);
  assert.equal(lift.target, -48);
  for (let i = 0; i < 120; i++) updateLift(p, 0.1);
  assert.equal(p.y, -48);
  route(p, [13.6, 0]);
  assert.equal(floor(9, 0, 0), null);
  const top = { x: 12.5, y: 0, z: 0 };
  operate(top);
  updateLift(top, 12);
  assert.equal(top.y, 0);
  assert.equal(lift.y, 0);
  walk(p, -6, 0);
  assert.ok(p.x >= 10.43);
  operate(p);
  updateLift(p, 12);
  route(p, [9, 0]);
  operate(p);
  updateLift(p, 12);
  route(p, [23, 0]);
  assert.equal(p.y, 0);
});
test("Berta service door, winch and the two independent suit supports", () => {
  const p = { x: 87, y: 0, z: 0 };
  route(
    p,
    [81, 0],
    [81, 6],
    [70, 6],
    [72, 6],
    [72, 10],
    [72, 6],
    [81, 6],
    [81, 0],
    [93, 0],
    [93, 16],
    [87.45, 16],
    [87.45, 18],
  );
  for (const [x, z] of [
    [68, 7.9],
    [67, 12],
    [76, 4.8],
    [76, 1],
    [87.45, 19.65],
    [86.34, 19.65],
    [88, 8.9],
  ])
    assert.equal(floor(x, z, 0), null);
});
test("Lower landing follows the curved service deck and stops at its rail", () => {
  const p = { x: 13.6, y: -48, z: 0 };
  for (let j = 1; j <= 125; j++) {
    const a = j * 0.01;
    route(p, [13.6 * Math.cos(a), 13.6 * Math.sin(a)]);
    assert.equal(p.y, -48);
  }
  walk(p, -5, 0);
  assert.ok(Math.abs(Math.atan2(p.z, p.x) - 1.36) < 0.01);
});
