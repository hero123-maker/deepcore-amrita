import { entryRooms } from "./layout.mjs";
import { wingFloor, cabins } from "./wing.mjs";
import { recipeBook, fitRoom, sanitaryFloor } from "./schedule.mjs";
// Local +X leads from a pressure landing into the two-flight stair core.
export const sites = [
  { id: "D", name: "DELTRA", x: -56.75, z: -28 },
  { id: "B", name: "BERTA", x: 96.25, z: -44 },
  { id: "A", name: "ALPHA", x: 32, z: -56.25, turn: true },
];
export const levels = [-4, -3, -2, -1, 0, 1, 2],
  rise = 4.8;
export const code = (k) => (k < 0 ? "B" + -k : "L" + (k + 1));
export function local(s, x, z) {
  return s.turn ? [s.z - z, x - s.x] : [x - s.x, z - s.z];
}
export function world(s, u, v) {
  return s.turn ? [s.x + v, s.z - u] : [s.x + u, s.z + v];
}
const plans = {
  D: [
    "Water:pump Cold:store Reserve:store Laundry:wash Waste:pump Escape:aid",
    "Kitchen:cook Dining:meal Dining:meal Bakery:cook Dining:meal Pantry:store",
    "Crew:bunk Crew:bunk Showers:shower Crew:bunk Crew:bunk Suites:rest",
    "Crew:bunk Crew:bunk Laundry:wash Crew:bunk Crew:bunk Suites:rest",
    "",
    "Crew:bunk Crew:bunk Lounge:rest Crew:bunk Crew:bunk Suites:rest",
    "Clinic:med Fitness:gym Cinema:rest Library:desk Recovery:med Suites:rest",
  ],
  B: [
    "Drain:pump Turbines:pump Spares:store Ballast:pump Filters:pump Salvage:shop",
    "Ore:store Motors:shop Bearings:shop Conveyor:shop Crates:store Freight:store",
    "ROV:rov Dock:rov Tether:shop Sonar:desk Cells:power Recovery:rov",
    "Suit:gear Assembly:shop Boots:gear Charging:power Seals:shop Harness:gear",
    "",
    "Dispatch:desk Briefing:brief Logistics:desk Radio:desk Kits:aid Training:brief",
    "Standby:bunk Showers:shower Crew:rest Field:med Dispatch:desk Reserve:store",
  ],
  A: [
    "Intake:pump Oxygen:pump Scrubbers:pump Water:pump Waste:pump Reserve:power",
    "Grid:power Backup:power Coolant:pump Storage:power Relays:data Aegis:data",
    "Core:lab Geology:lab Archive:store Chemistry:lab Assay:lab Robotics:rov",
    "Triage:med Ward:med Isolation:med Pharmacy:aid Sterile:lab Supplies:store",
    "",
    "Control:desk Currents:desk Radar:desk Sensors:desk Data:data Signals:desk",
    "Command:brief Network:data Planning:brief Records:store Office:desk Rest:rest",
  ],
};
const recipes = new Map(),
  next = recipeBook();
for (const st of sites)
  for (const h of levels)
    if (h)
      plans[st.id][h + 4].split(" ").forEach((word, i) => {
        const id = st.id + code(h) + "-" + (i + 1);
        recipes.set(id, next(word.split(":")[1], id));
      });
export function ramp(site, k, i) {
  return (
    i === 5 &&
    ((site.id === "D" && [1, 2, -1, -2].includes(k)) ||
      (site.id === "A" && k === -3))
  );
}
export function plan(site, k) {
  const id = site.id + code(k);
  const rooms = [],
    items = [],
    doors = [],
    cuts = [];
  if (!k) return { rooms, items, doors, cuts };
  plans[site.id][k + 4].split(" ").forEach((word, i) => {
    const [label, kind] = word.split(":");
    const x = -6 - 11 * Math.floor(i / 2),
      s = i % 2 ? 1 : -1;
    const zone = id + "-" + (i + 1);
    rooms.push({
      annex: ramp(site, k, i),
      label: ramp(site, k, i) ? (site.id === "A" ? "AEGIS" : "SUITES") : label,
      kind,
      x,
      s,
      zone,
      kits: recipes.get(zone),
    });
    doors.push({ x, z: s * 3, zone, label, turn: false });
    const put = (type, u, v, w, d, a) =>
      items.push({ type, x: x + u, z: s * (v + 2), w, d, a, zone, s });
    for (const a of [-1, 1]) {
      const row = (type, offset, w, d, dist, n, start) => {
        for (let j = 0; j < n; j++)
          put(type, a * offset, start + j * dist, w, d, a);
      };
      if (ramp(site, k, i)) {
        put("desk", a * 3.47, 2.16, 2.8, 2.1, a);
        if (site.id === "A") row("data", 4.1, 1.32, 2.62, 3.08, 3, 5.3);
        else {
          put("couch", a * 3.38, 6.53, 2.8, 3.76, a);
          put("gear", a * 4.16, 10.94, 1.32, 2.62, a);
        }
        continue;
      }
      switch (kind) {
        case "bunk":
          // Four pairs open onto shared cross aisles. Privacy screens separate the backs.
          for (let j = 0; j < 4; j++)
            for (const side of [-1, 1])
              put(
                "bunk",
                a * 3.69,
                1.87 + j * 3.14 + side * 0.952,
                2.51,
                1.14,
                a,
              );
          break;
        case "meal":
          row("meal", 3.38, 3.27, 2.37, 3, 4, 1.72);
          break;
        case "brief":
          row("chairs", 3.32, 3.46, 1.03, 1.56, 6, 1.37);
          break;
        case "med":
          row("bed", 3.47, 2.86, 1.32, 2.28, 5, 1.54);
          break;
        case "gym":
          row("cycle", 3.39, 2.32, 1.22, 2.04, 6, 1.24);
          break;
        case "rest":
          row("couch", 3.26, 3.02, 2.8, 3.76, 3, 2.16);
          break;
        case "shop":
        case "rov":
          row(kind, 3.45, 3.17, 2.32, 3.83, 3, 2.06);
          break;
        case "desk":
        case "lab":
        case "cook":
          row(kind, 3.47, 2.8, 2.1, 2.96, 4, 1.56);
          break;
        default:
          row(kind, 4.35, 1.32, 2.62, 2.92, 4, 1.59);
          row(
            kind === "wash" || kind === "shower" ? "gear" : kind,
            2.34,
            1.07,
            2.62,
            2.92,
            3,
            2.15,
          );
      }
    }
    if (!ramp(site, k, i))
      put(
        {
          bunk: "locker",
          brief: "screen",
          rest: "screen",
          desk: "screen",
          gym: "screen",
          lab: "shelf",
          med: "shelf",
          meal: "shelf",
          rov: "shelf",
          shop: "shelf",
        }[kind] || "plantEnd",
        0,
        13.32,
        8.9,
        0.88,
        1,
      );
  });
  for (let i = 1; i <= 2; i++)
    cuts.push({
      x: -0.5 - i * 11,
      z: 0,
      turn: true,
      label: "SECTOR " + (i + 1),
      zone: id + "-C" + i,
    });
  for (const r of rooms) fitRoom(r, items);
  return { id, rooms, items, doors, cuts };
}
const cache = new Map();
export function getPlan(site, k) {
  const key = site.id + k;
  if (!cache.has(key)) cache.set(key, plan(site, k));
  return cache.get(key);
}
export function landing(s, u, v, y) {
  const k = Math.round(y / rise),
    base = k * rise;
  if (k < -4 || k > 2 || Math.abs(y - base) > 0.23) return null;
  if (Math.abs(u) < 0.48 && Math.abs(v) > 1.16) return null;
  if (u >= 0) return base;
  if (!k) return u >= -1.2 && Math.abs(v) < 1.28 ? 0 : null;
  // Rooms use design coordinates measured from the original 4 m aisle.
  if (u < -33.58 && v <= 16.57) return sanitaryFloor(u, v) ? base : null;
  if (Math.abs(v) < 2.6) {
    const { cuts } = getPlan(s, k);
    return Math.abs(v) > 1.39 && cuts.some((r) => Math.abs(r.x - u) < 0.56)
      ? null
      : base;
  }
  v -= Math.sign(v);
  if (v > 15.57 && ramp(s, k, 5))
    return wingFloor(s, u + 28, v - 16) ? base : null;
  if (Math.abs(v) > 15.57) return null;
  const { rooms, items, cuts } = getPlan(s, k);
  if (Math.abs(v) < 2.38) {
    if (Math.abs(v) > 1.6 && !rooms.some((r) => Math.abs(r.x - u) < 1.37))
      return null;
    if (Math.abs(v) > 1.22 && cuts.some((r) => Math.abs(r.x - u) < 0.47))
      return null;
  } else if (!rooms.some((r) => Math.abs(u - r.x) < 5.08)) return null;
  if (
    items.some(
      (it) =>
        Math.abs(u - it.x) < it.w / 2 + 0.245 &&
        Math.abs(v - it.z) < it.d / 2 + 0.245,
    )
  )
    return null;
  return base;
}
export function coreFloor(s, u, v, y) {
  if (u < 0) return landing(s, u, v, y);
  if (u > 9.49 || Math.abs(v) > 2.32) return null;
  if (u < 3) return landing(s, u, v, y);
  if (u >= 7.2) {
    const mid = Math.floor(y / rise) * rise + rise / 2;
    return mid > -4 * rise && mid < 2 * rise && Math.abs(y - mid) < 0.23
      ? mid
      : null;
  }
  if (Math.abs(v) < 0.29) return null;
  const offset = (((u - 3) * rise) / 8.4) * (v < 0 ? 1 : -1);
  const h = rise * Math.round((y - offset) / rise) + offset;
  return h >= -4 * rise && h <= 2 * rise && Math.abs(y - h) < 0.23 ? h : null;
}
export const interlocks = new Set();
export function useReader(p, yaw = 0) {
  if (!p.site) {
    if (p.y !== 0) return false;
    const r = entryRooms.find(
      (r) =>
        Math.abs(p.x - r.x) < 2.55 &&
        r.s * (p.z - r.z) < 0 &&
        r.s * (p.z - r.z) > -2.65,
    );
    if (!r) return false;
    if (!interlocks.has(r.zone)) p.permission = r.zone;
    return true;
  }
  const k = Math.round(p.y / rise),
    [x, z] = local(p.site, p.x, p.z);
  const room = getPlan(p.site, k).rooms.find(
    (r) =>
      r.s *
        (Math.abs(z) < 0.05
          ? p.site.turn
            ? -Math.sin(yaw)
            : -Math.cos(yaw)
          : z) >
        0 &&
      r.s * z < 2.8 &&
      Math.abs(x - r.x) <= 2.95,
  );
  if (!room) return false;
  if (!interlocks.has(room.zone)) p.permission = room.zone;
  return true;
}
export function doorMode(r, p, x, z) {
  if (interlocks.has(r.zone)) return "SEALED";
  return p.permission === r.zone ||
    (r.s * z >= r.s * (r.z ?? r.s * 2) && Math.abs(x - r.x) < 2.8)
    ? "OPEN"
    : "READY";
}
export function transit(p, x, z) {
  const s =
    p.site ||
    sites.find((a) => {
      const [u, v] = local(a, x, z);
      return p.y === 0 && u >= -1.16 && u <= -0.45 && Math.abs(v) < 1.23;
    });
  if (!s) return false;
  const [u, v] = local(s, x, z);
  if (u < -1.16 && p.y === 0) {
    delete p.site;
    return false;
  }
  if (u < -0.48 && p.y === 0 && Math.abs(v) >= 1.22) {
    delete p.site;
    return false;
  }
  const k = Math.round(p.y / rise);
  if (k && u < 0) {
    const rooms = getPlan(s, k).rooms;
    const [px, pz] = local(s, p.x, p.z);
    const r = rooms.find(
      (r) => Math.abs(u - r.x) < 1.8 && Math.abs(v - r.s * 3) < 0.42,
    );
    if (r && doorMode(r, p, px, pz - r.s) !== "OPEN") {
      // Permit egress across the whole sill and never trap someone in it.
      if (Math.abs(pz - r.s * 3) >= 0.42) return true;
    }
    if (
      p.permission &&
      !rooms.some(
        (r) =>
          r.zone === p.permission &&
          Math.abs(u - r.x) < 3.25 &&
          r.s * v > -0.06 &&
          r.s * v < 4.5,
      )
    )
      delete p.permission;
  }
  const h = coreFloor(s, u, v, p.y);
  if (h !== null) Object.assign(p, { x, z, y: h, site: s });
  return true;
}

// Persistent spatial references for sealed doors and corridor sections.
// Geometry unloads between floors. These identifiers do not depend on mesh order.
export function boundaries(site, k) {
  const landing = site.id + code(k),
    core = site.id + "-STAIR";
  const edges = [
    {
      id: landing + "-GATE",
      from: core,
      to: k ? landing + "-C1" : site.id + "-TRANSFER",
    },
  ];
  if (!k) return edges;
  const { rooms, cuts } = getPlan(site, k);
  cuts.forEach((cut, i) =>
    edges.push({
      id: cut.zone + "-END",
      from: landing + "-C" + (i + 1),
      to: landing + "-C" + (i + 2),
    }),
  );
  rooms.forEach((r, i) =>
    edges.push({
      id: r.zone + "-DOOR",
      from: landing + "-C" + (1 + Math.floor(i / 2)),
      to: r.zone,
    }),
  );
  edges.push({
    id: landing + "-WC",
    from: landing + "-C3",
    to: landing + "-WCROOM",
  });
  if (ramp(site, k, 5)) {
    let from = landing + "-6";
    const connect = (id, to) =>
      edges.push({ id: landing + "-" + id, from, to: landing + "-" + to });
    connect("INNER", "W0");
    if (site.id === "D") {
      for (let i = 0; i < 3; i++) {
        from = landing + "-W" + i;
        for (const c of cabins.slice(i * 4, i * 4 + 4))
          connect("SUITE" + c.i, "P" + c.i);
        connect("CUT" + i, "W" + (i + 1));
      }
    } else {
      from = landing + "-W0";
      connect("VAULT", "AEGIS");
    }
  }
  return edges;
}
