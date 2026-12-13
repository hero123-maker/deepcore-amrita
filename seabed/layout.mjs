// West, east, north, south limits. A null port means a solid bulkhead.
export const rooms = [
  { bounds: [64, 76, 3, 13], ports: [null, 6, null, null] },
  { bounds: [-10, 10, -63, -43], ports: [-53, -53, 0, 0] },
  { bounds: [-8, 8, -73, -63], ports: [null, null, null, 0] },
  { bounds: [-70, -50, -10, 10], ports: [null, 0, -60, -60] },
  { bounds: [-68, -52, 10, 22], ports: [null, null, -60, null] },
  { bounds: [80, 96, 10, 22], ports: [null, null, 93, null] },
];
// Shared footprints for furnishings and walking limits.
export const fittings = [
  ["work", 67, 12, 4.5, 1.32],
  ["work", 72.7, 12, 5.4, 1.32],
  ["winch", 68, 7.9, 4, 2],
  ["suit", 86.34, 19.65, 0.7, 0.7],
  ["chart", -5, -48, 5, 3],
  ["scope", 5, -60, 6, 2],
  ["scope", -5, -60, 6, 2],
  ["scope", 5, -48, 6, 2],
  ["lab", -4, -68, 4, 2],
  ["lab", 4, -68, 4, 2],
  ["mess", -65, -4, 4, 2],
  ["mess", -55, -5, 4, 2],
  ["mess", -55, 5, 4, 2],
  ["mess", -65, 4, 4, 2],
  ...[-66, -54].flatMap((x) => [13, 17, 20].map((z) => ["bunk", x, z, 3, 1.6])),
  ["suit", 87.45, 19.65, 1.88, 1.73],
  ["work", 82.45, 20.96, 3.75, 1.32],
  ["work", 92.5, 20.96, 4.9, 1.32],
  ["tools", 84, 12, 6, 2],
];
export const portals = [
  [76, 6, true, "SERVICE", "BERTA"],
  [76, 0, true, "CENTRAL", "BERTA"],
  [60, 0, true, "OUTER LOCK", "BERTA"],
  [93, 10, false, "BERTA", "SUIT BAY"],
  [93, -10, false, "ALPHA  /  DELTRA", "BERTA"],
  [0, -33, false, "ALPHA", "CENTRAL"],
  [0, -43, false, "ALPHA", "AIRLOCK"],
  [-40, 0, true, "DELTRA", "CENTRAL"],
  [-50, 0, true, "DELTRA", "AIRLOCK"],
  [0, -63, false, "LAB  01", "ALPHA"],
  [-60, 10, false, "DELTRA", "BUNKS"],
  [-10, -53, true, "DELTRA", "ALPHA"],
  [10, -53, true, "ALPHA", "BERTA"],
  [-60, -10, false, "ALPHA", "DELTRA"],
];
export function indoor(x, z) {
  return x >= 60 || x <= -40 || z <= -33;
}
export function roomFloor(x, z) {
  for (const {
    bounds: [l, r, t, b],
    ports,
  } of rooms) {
    if (x < l || x > r || z < t || z > b) continue;
    if (
      [x - l, r - x, z - t, b - z].some(
        (v, i) =>
          v < 0.54 &&
          (ports[i] === null || Math.abs((i < 2 ? z : x) - ports[i]) > 1.48),
      )
    )
      return false;
    return !fittings.some(
      ([, a, c, w, d]) =>
        Math.abs(x - a) < w / 2 + 0.32 && Math.abs(z - c) < d / 2 + 0.32,
    );
  }
  return false;
}
