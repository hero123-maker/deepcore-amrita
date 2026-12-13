// West, east, north, south limits. A null port means a solid bulkhead.
export const rooms = [
  { bounds: [68, 76, -7, 3], ports: [0, 0, null, null] },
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
  ["chart", -5, -48, 4, 1.63],
  ["scope", 5, -60, 3.9, 1.63],
  ["scope", -5, -60, 3.9, 1.63],
  ["scope", 5, -48, 3.9, 1.63],
  ["lab", -4, -68, 4, 2],
  ["lab", 4, -68, 4, 2],
  ["mess", -65, -4, 4, 2.82],
  ["mess", -55, -5, 4, 2.82],
  ["mess", -55, 5, 4, 2.82],
  ["mess", -65, 4, 4, 2.82],
  ...[-66, -54].flatMap((x) => [13, 17, 20].map((z) => ["bunk", x, z, 3, 1.6])),
  ["suit", 87.45, 19.65, 1.54, 1.18],
  ["work", 82.45, 20.96, 3.75, 1.32],
  ["work", 92.5, 20.96, 4.9, 1.32],
  ["tools", 84, 12, 6, 1.9],
];
export const portals = [
  [76, 6, true, "SERVICE", "BERTA"],
  [76, 0, true, "PRE-DIVE", "BERTA"],
  [68, 0, true, "AIRLOCK", "PRE-DIVE"],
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
        Math.abs(x - a) < w / 2 + 0.26 && Math.abs(z - c) < d / 2 + 0.31,
    );
  }
  return false;
}
// Shared plant schedule. Width and depth include the feet of each rack.
export const gear = [
  ["inspection", 72, -5.96, 6.7, 1.24],
  ["rinse", 71.95, 2.24, 6.46, 0.87],
  ["probe", 71.95, -2.84, 2.1, 1.1],
  ["charge", 89.28, 11.35, 3.4, 1.29],
  ["supply", 78.6, -8.9, 3.76, 1.34],
  ["power", 82.6, -8.9, 3.76, 1.34],
  ["drill", 82.6, 8.9, 3.75, 1.34],
  ["supply", 86.6, 8.9, 3.75, 1.34],
  ["rov", 67, 12, 4.4, 1.32],
  ["drill", 92.5, 20.96, 4.88, 1.32],
  ["supply", 67.16, 3.97, 4.49, 1.21],
  ["power", 72.64, 3.95, 4.84, 1.22],
  ["life", -3.71, -71.92, 6.37, 1.21],
  ["power", 3.69, -71.92, 6.38, 1.21],
  ["relay", -5.2, -44.08, 6.41, 1.19],
  ["life", 5.18, -44.08, 6.4, 1.19],
  ["kitchen", -65.25, -8.88, 6.62, 1.28],
  ["pantry", -54.73, -8.88, 6.59, 1.28],
  ["aid", -65.32, 8.89, 6.52, 1.27],
  ["laundry", -54.75, 8.87, 6.55, 1.27],
  ["lounge", -60, 21.05, 6.4, 1],
  ["game", -60, 19.04, 2.48, 0.94],
  ["desk", -55.93, 11.06, 2.7, 1.22],
];
export const crew = [
  [81.13, 14.59],
  [81.13, 16.62],
  [81.13, 18.65],
];
export function obstructed(x, z) {
  if (Math.abs(x - 71.9) < 0.47 && Math.abs(Math.abs(z) - 1.31) < 0.34)
    return true;
  return (
    crew.some(([a, b]) => Math.abs(x - a) < 0.86 && Math.abs(z - b) < 1.03) ||
    gear.some(
      ([, a, b, w, d]) =>
        Math.abs(x - a) < w / 2 + 0.245 && Math.abs(z - b) < d / 2 + 0.245,
    )
  );
}
