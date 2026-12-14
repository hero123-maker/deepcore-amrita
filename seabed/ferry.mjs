// One reversible journey, measured in seconds. The first two seconds seal
// the gate, the next eight lower the carrier, then the outer gate clears.
export const duration = 25;
export const fleet = [];
for (let i = 0; i < 4; i++) {
  fleet.push({ type: "crawler", x: 26 + i * 6, z: -22, w: 4.65, d: 2.9 });
  fleet.push({ type: "rov", x: 24 + i * 4, z: -14, w: 2.65, d: 2.5 });
  fleet.push({ type: "rack", x: 46, z: -7 - 3 * i, w: 1.48, d: 2.36 });
  fleet.push({ type: "console", x: 31 + i * 4, z: -3, w: 2.96, d: 1.7 });
}
export const progress = (v) => Math.max(0, Math.min(1, v));
const ease = (v) => {
  v = progress(v);
  return v * v * (3 - 2 * v);
};
export function pose(t) {
  return { x: 62 - 36 * ease((t - 13) / 12), y: -8 * ease((t - 2) / 8) };
}
export function dispatch(p) {
  if (p.site || p.travel || p.call) return false;
  if (
    p.y === -8 &&
    Math.abs(p.x - 26) < 1.6 &&
    p.z >= -3.8 &&
    p.z <= -1.7 &&
    !p.trip
  ) {
    p.call = 1;
    p.trip = 0;
    return true;
  }
  if (p.y === 0 && p.x >= 64.35 && p.x < 68 && Math.abs(p.z) < 1.9) {
    p.suited = !p.suited;
    if (p.suited && p.trip === duration) p.call = -1;
    return true;
  }
  if (Math.abs(p.z) > 1.28) return false;
  const back = p.y === -8 && Math.abs(p.x - 26) < 1.42;
  if (!back && !(p.suited && p.y === 0 && Math.abs(p.x - 62) < 1.42))
    return false;
  p.suited = true;
  p.trip = back ? duration : 0;
  p.travel = back ? -1 : 1;
  p.offset = [p.x - (back ? 26 : 62), p.z];
  return true;
}
export function ride(p, dt) {
  if (p.call) {
    p.trip = Math.min(duration, Math.max(0, p.trip + dt * p.call));
    if (p.trip === duration || !p.trip) p.call = 0;
    return true;
  }
  if (!p.travel) return false;
  p.trip = Math.min(duration, Math.max(0, p.trip + dt * p.travel));
  const q = pose(p.trip),
    blend =
      p.travel === 1
        ? 1 - ease(p.trip / 1.5)
        : 1 - ease((duration - p.trip) / 1.5);
  p.x = q.x + p.offset[0] * blend;
  p.z = p.offset[1] * blend;
  p.y = q.y;
  if (p.trip === duration || !p.trip) p.travel = 0;
  return true;
}
export function yard(x, z, last) {
  if (x < 22.1 || x > 48 || z > 1.7 || z < -26) return undefined;
  const stair = Math.abs(z + 8) < 1.29 && x >= 27 && x <= 39;
  if (stair) {
    const h = (-(x - 27) * 2) / 3;
    return Math.abs(last - h) < 0.15 ? h : null;
  }
  if (x >= 24.87 && x <= 27 && z >= -9.29 && z <= -2.31 && last > -0.15)
    return 0;
  if (last > -0.4) return undefined;
  if (
    Math.abs(last + 8) > 0.15 ||
    x < 22.42 ||
    x > 47.59 ||
    z < -25.54 ||
    z > 1.34
  )
    return null;
  if (x >= 27 && x < 39 && Math.abs(z + 8) < 1.62) return null;
  if (z > -1.7 && Math.abs(x - 26) > 1.35) return null;
  if (
    fleet.some(
      (i) =>
        Math.abs(x - i.x) < i.w / 2 + 0.28 &&
        Math.abs(z - i.z) < i.d / 2 + 0.28,
    )
  )
    return null;
  return -8;
}
