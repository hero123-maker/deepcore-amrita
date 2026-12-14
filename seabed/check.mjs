import { test } from "node:test";
import assert from "node:assert/strict";
import { walk, floor } from "./walk.mjs";
test("Berta to bore, two turns down and back, rim and wall collision", () => {
  const p = { x: 87, y: 0, z: 0 };
  deploy(p);
  route(p, [13.6, 0]);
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
  route(p, ...approach.slice().reverse());
  assert.ok(dispatch(p));
  ride(p, 25);
  route(p, [66, 0]);
  dispatch(p);
  assert.equal(p.suited, false);
  route(p, [87, 0]);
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
test("Reach both sealed spokes from the bore and visit quarters and lab via the dry gallery", () => {
  const p = { x: 93, y: 0, z: 16 };
  route(p, [93, 0]);
  deploy(p);
  route(p, [17.35, 0]);
  for (let i = 1; i <= 200; i++) {
    const a = (-i * Math.PI) / 200;
    route(p, [17.35 * Math.cos(a), 17.35 * Math.sin(a)]);
    if (i === 100) route(p, [0, -32], [0, -17.35]);
  }
  route(p, [-39, 0]);
  const crew = { x: -60, y: 0, z: 0 };
  const enter = (q, x, z) => {
    route(q, [x, z]);
    assert.ok(useReader(q));
  };

  route(crew, [-41, 0], [-60, 0]);
  enter(crew, -60, 9);
  route(crew, [-60, 18], [-60, 0], [-60, -53], [0, -53]);
  enter(crew, 0, -62);
  route(crew, [0, -70], [0, -34], [0, -53], [93, -53]);
  enter(crew, 93, 9);
  route(crew, [93, 16]);
  assert.ok(indoor(crew.x, crew.z));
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
  assert.equal(p.y, 0);
  updateLift(p, 3);
  assert.ok(lift.gate === 1 && lift.speed > 0 && lift.speed < 4.8);
  assert.equal(p.x, 9);
  operate(p);
  assert.equal(lift.target, -48);
  for (let i = 0; i < 130; i++) updateLift(p, 0.1);
  assert.equal(p.y, -48);
  route(p, [13.6, 0]);
  assert.equal(floor(9, 0, 0), null);
  const top = { x: 12.5, y: 0, z: 0 };
  operate(top);
  updateLift(top, 16);
  assert.equal(top.y, 0);
  assert.equal(lift.y, 0);
  walk(p, -6, 0);
  assert.ok(p.x >= 10.43);
  operate(p);
  updateLift(p, 16);
  route(p, [9, 0]);
  operate(p);
  updateLift(p, 16);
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
    [93, 9],
  );
  assert.ok(useReader(p));
  route(p, [93, 16], [87.45, 16], [87.45, 18]);
  for (const [x, z] of [
    [68, 7.9],
    [67, 12],
    [76, 4.8],
    [76, 1.2],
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
import {
  entryRooms,
  sealedSpoke,
  gear,
  crew,
  portals,
  portalScale,
} from "./layout.mjs";
test("Check automatic gates and sealed non-Berta spokes both ways", () => {
  for (const [x, z, turn] of portals) {
    const pt = (along, across) =>
      turn ? [x + along, z + across] : [x + across, z + along];
    for (const offset of [-0.8, 0, 0.8]) {
      const [a, b] = pt(-2, offset);
      const p = { x: a, y: 0, z: b, suited: x === 64 };
      if (sealedSpoke(x, z)) {
        for (const direction of [-1, 1]) {
          const [x0, z0] = pt(direction * 2, offset);
          const q = { x: x0, z: z0, y: 0, suited: true };
          walk(q, (x - x0) * 2, (z - z0) * 2);
          assert.ok(direction * (turn ? q.x - x : q.z - z) > 0.5);
        }
      } else if (entryRooms.some((r) => r.x === x && r.z === z)) {
        const r = entryRooms.find((r) => r.x === x && r.z === z);
        const [X, Z] = pt(-2 * r.s, offset);
        const player = { x: X, y: 0, z: Z };
        walk(player, 0, 4 * r.s);
        assert.ok((player.z - z) * r.s < -0.5);
        assert.ok(useReader(player));
        route(player, pt(2 * r.s, offset), [X, Z]);
      } else route(p, pt(2, offset), [a, b]);
    }
    for (const side of [-1, 1])
      for (const d of [1.18 * portalScale(x, z), 1.9, 2.3])
        assert.equal(floor(...pt(0, side * d), 0), null);
  }
});
test("Workstations have physical footprints, open aisles and a route around the inspection table", () => {
  for (const [, x, z] of gear) assert.equal(floor(x, z, 0), null);
  for (const [x, z] of crew) assert.equal(floor(x, z, 0), null);
  route(
    { x: 87, y: 0, z: 0 },
    [74.4, 0],
    [74.4, -4.15],
    [69.62, -4.15],
    [69.62, 0],
    [66, 0],
  );
  route(
    { x: 93, y: 0, z: 9, permission: "B1-SUIT" },
    [93, 15],
    [83, 15],
    [83, 18.4],
    [89.5, 18.4],
    [89.5, 13.6],
    [93, 13.6],
    [93, 0],
  );
  route(
    { x: 0, y: 0, z: -53 },
    [2.43, -53],
    [2.43, -61],
    [2.43, -46],
    [2.43, -53],
    [0, -53],
  );
  route(
    { x: -60, y: 0, z: 9, permission: "D1-CREW" },
    [-60, 17.9],
    [-63.8, 17.9],
    [-63.8, 20.2],
    [-63.8, 16],
    [-60, 16],
    [-60, 0],
  );
});
import { useReader, interlocks } from "./decks.mjs";
import { sites, world, levels, getPlan, rise } from "./decks.mjs";
test("Enter from all three galleries, traverse all 108 rooms and return via both stair flights", () => {
  let count = 0;
  for (const site of sites) {
    const [x, z] = world(site, -3.25, 0),
      p = { x, y: 0, z };
    const to = (u, v) => route(p, world(site, u, v));
    to(1.56, 0);
    assert.equal(p.site, site);
    function climb(dir) {
      to(1.56, -dir * 1.21);
      to(8.3, -dir * 1.21);
      to(8.3, dir * 1.21);
      to(1.56, dir * 1.21);
      to(1.56, 0);
    }
    for (let j = 0; j < 4; j++) climb(-1);
    for (const k of levels) {
      assert.ok(Math.abs(p.y - rise * k) < 1e-5);
      if (k) {
        const plan = getPlan(site, k);
        for (const r of plan.rooms) {
          to(r.x, 0);
          to(r.x, r.s);
          const target = world(site, r.x, r.s * 4);
          const push = () => walk(p, target[0] - p.x, target[1] - p.z);
          push();
          assert.ok(Math.hypot(p.x - target[0], p.z - target[1]) > 1);
          interlocks.add(r.zone);
          useReader(p);
          push();
          assert.ok(Math.hypot(p.x - target[0], p.z - target[1]) > 1);
          interlocks.delete(r.zone);
          assert.ok(useReader(p));
          to(r.x, r.s * 14.94);
          if (r.kind === "bunk") {
            for (let i = 0; i < 4; i++) {
              const v = r.s * (4.87 + 3.14 * i);
              to(r.x, v);
              for (const side of [-1, 1]) {
                to(r.x + side * 4.65, v);
                to(r.x, v);
              }
            }
          }
          to(r.x, 0);
          count++;
        }
        to(1.56, 0);
      }
      if (k < 2) climb(1);
    }
    climb(-1);
    climb(-1);
    to(-3.25, 0);
    assert.equal(p.site, undefined);
  }
  assert.equal(count, 108);
});
import { boundaries } from "./decks.mjs";
test("Every new room has one unique boundary and one valid corridor segment", () => {
  const seen = new Set();
  let beds = 0,
    seats = 0;
  for (const site of sites)
    for (const k of levels) {
      const edges = boundaries(site, k);
      for (const e of edges) {
        assert.ok(!seen.has(e.id));
        seen.add(e.id);
      }
      const { rooms, items } = getPlan(site, k);
      for (const r of rooms) {
        const links = edges.filter((e) => e.to === r.zone);
        assert.equal(links.length, 1);
        assert.ok(edges.some((e) => e.to === links[0].from));
      }
      for (const item of items) {
        assert.ok(rooms.some((r) => r.zone === item.zone));
        if (site.id === "D" && item.type === "bunk") beds += 2;
        if (site.id === "D" && item.type === "meal") seats += 6;
      }
    }
  assert.equal(seen.size, 249);
  assert.equal(beds, 384);
  assert.equal(seats, 144);
});
import { stalls } from "./schedule.mjs";
import { coreFloor } from "./decks.mjs";
test("All washroom entrances, open stalls, closed doors and basins", () => {
  for (const site of sites)
    for (const k of levels) {
      if (k === 0) continue;
      const [x, z] = world(site, -30, 0),
        y = k * rise,
        p = { site, x, z, y };
      const to = (u, v) => route(p, world(site, u, v));
      to(-43, 0);
      assert.equal(coreFloor(site, -43.6, 0, y), null);
      assert.equal(coreFloor(site, -34, 1.35, y), null);
      for (const c of stalls) {
        to(c.x, 0);
        if (c.open) {
          to(c.x, c.s * 4.33);
          to(c.x, 0);
        } else assert.equal(coreFloor(site, c.x, c.s * 4.33, y), null);
      }
      to(-30, 0);
    }
});
import { lookInput } from "./look.mjs";
import { cabins } from "./wing.mjs";
test("Ignore pointer reentry and implausible reports, retain fine movements", () => {
  const m = lookInput();
  m.reset(100);
  assert.deepEqual(m.read(181, -59, 132), [0, 0]);
  assert.deepEqual(m.read(-960, 540, 300), [0, 0]);
  assert.deepEqual(m.read(1, 2, 301), [0.0024, 0.0048]);
  assert.ok(Math.hypot(...m.read(200, 200, 301)) < 0.205);
});
test("Walk to each of 48 cabins, four clubs, and round AEGIS via both service aisles", () => {
  for (const [id, ks] of [
    ["D", [1, 2, -1, -2]],
    ["A", [-3]],
  ]) {
    const site = sites.find((s) => s.id === id);
    for (const k of ks) {
      const [x, z] = world(site, -28, 0),
        p = { site, x, z, y: k * rise };
      const go = (u, v) => route(p, world(site, u - 28, v + 17));
      go(0, -15);
      assert.ok(useReader(p));
      go(0, 1);
      if (id === "D") {
        for (const c of cabins) {
          go(0, c.z);
          go(6 * c.s, c.z);
          go(0, c.z);
        }
        go(0, 46);
        go(0, 0);
      } else {
        go(0, 10);
        go(7, 10);
        go(7, 33);
        go(-7, 33);
        go(-7, 10);
        go(0, 10);
      }
      go(0, -17);
    }
  }
});

import { dispatch, ride, fleet } from "./ferry.mjs";
const approach = [
  [26, 0],
  [26, -11],
  [40, -11],
  [40, -8],
  [26, -8],
  [26, 0],
];
function deploy(p) {
  route(p, [66, 0]);
  assert.ok(dispatch(p));
  route(p, [62, 0]);
  assert.ok(dispatch(p));
  ride(p, 6);
  assert.equal(p.x, 62);
  assert.equal(p.y, -4);
  walk(p, 10, 10);
  assert.equal(p.x, 62);
  ride(p, 6);
  assert.equal(p.y, -8);
  assert.equal(p.x, 62);
  ride(p, 6);
  assert.ok(p.x < 62 && p.x > 26);
  ride(p, 7);
  assert.equal(p.x, 26);
  assert.equal(p.travel, 0);
  route(p, ...approach);
  assert.equal(p.y, 0);
}
test("No bypass at Berta and all mining equipment has a footprint", () => {
  const p = { x: 66, y: 0, z: 0 };
  walk(p, -28, 0);
  assert.ok(p.x >= 64.4);
  dispatch(p);
  walk(p, -28, 0);
  assert.ok(p.x > 60.47);
  for (const i of fleet) assert.equal(floor(i.x, i.z, -8), null);
});
test("Call the empty carrier from the lower pier and recover it upstairs", () => {
  const p = { x: 26, y: -8, z: -3 };
  walk(p, 0, 3);
  assert.ok(p.z <= -1.7);
  dispatch(p);
  ride(p, 25);
  assert.equal(p.trip, 25);
  route(p, [26, 0]);
  Object.assign(p, { x: 66, y: 0, z: 0 });
  dispatch(p);
  walk(p, -4, 0);
  assert.ok(p.x >= 64.4);
  ride(p, 25);
  assert.equal(p.trip, 0);
  route(p, [62, 0]);
});

test("Expanded lanes allow side-by-side traffic but retain the jambs and reader lock", () => {
  for (const site of sites)
    for (const k of levels.filter(Boolean)) {
      const y = k * rise;
      for (const side of [-1, 1]) {
        assert.equal(coreFloor(site, -3.8, side * 2.15, y), y);
        assert.equal(coreFloor(site, -11.5, side * 1.33, y), y);
        assert.equal(coreFloor(site, -11.5, side * 1.52, y), null);
        const [x, z] = world(site, -6, side * 2.12);
        const p = { site, x, z, y };
        const [tx, tz] = world(site, -6, side * 4);
        walk(p, tx - x, tz - z);
        assert.ok(Math.hypot(p.x - tx, p.z - tz) > 1.3);
        assert.ok(useReader(p));
        walk(p, tx - p.x, tz - p.z);
        assert.ok(Math.hypot(p.x - tx, p.z - tz) < 0.001);
      }
    }
  assert.equal(floor(76, 1, 0), 0);
  assert.equal(floor(76, 1.2, 0), null);
});

test("Both directions interlock before smooth acceleration and only open at rest", () => {
  const p = { x: 9, y: 0, z: 0 };
  for (const direction of [-1, 1]) {
    operate(p);
    let speed = 0;
    for (let frame = 1; frame <= 320; frame++) {
      const last = p.y;
      updateLift(p, 0.05);
      assert.ok(direction * (p.y - last) >= -1e-10);
      assert.ok(Math.abs(lift.speed - speed) <= 0.181);
      assert.equal(p.y, lift.y);
      if (lift.speed > 0) assert.equal(lift.gate, 1);
      if (frame < 60 || frame > 300) assert.equal(lift.speed, 0);
      if (frame < 320) assert.ok(lift.riding);
      speed = lift.speed;
    }
    assert.equal(p.y, direction < 0 ? -48 : 0);
    assert.equal(lift.gate, 0);
    assert.equal(lift.riding, false);
  }
});
