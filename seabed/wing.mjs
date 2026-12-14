// Metres relative to the rear hatch of room 06.
export const cabins = Array.from({ length: 12 }, (_, i) => ({
  i,
  s: i % 2 ? 1 : -1,
  z: 3 + 6 * Math.floor(i / 2),
}));
export const racks = [-1, 1].flatMap((s) =>
  [10, 14, 18].flatMap((x) =>
    [6, 12, 18, 24, 30].map((z) => ({ x: x * s, z })),
  ),
);
export function wingFloor(site, x, z) {
  const u = Math.abs(x);
  if (z < 0.42) return u < 1.37;
  if (site.id === "A") {
    if (u > 21.55 || z > 37.55 || Math.hypot(x, z - 19) < 5.16) return false;
    if (z < 3.6 && u > 5.1) return false;
    if (z < 4.39 && u > 1.56 && z >= 3.6) return false;
    return !racks.some(
      (p) => Math.abs(p.x - x) < 1.11 && Math.abs(p.z - z) < 2.29,
    );
  }
  if (z > 49.55) return false;
  if (z > 36.42) {
    if (u > 11.55) return false;
    return !(
      (Math.abs(u - 6) < 2.5 && Math.abs(z - 43) < 2.1) ||
      (z > 48.35 && u < 5.5)
    );
  }
  if ([12, 24, 36].some((v) => Math.abs(z - v) < 0.42 && u > 1.22))
    return false;
  if (u < 2.08) return true;
  const d = (z % 6) - 3;
  if (u < 2.92) return Math.abs(d) < 0.9;
  if (u > 9.54 || Math.abs(d) > 2.57) return false;
  return !(
    (u > 6.5 && d < -0.47) ||
    (u > 7.98 && d > 0.51) ||
    (u > 8.23 && d < 0.27) ||
    (u > 4.4 && u < 6.18 && d > 1.55)
  );
}
