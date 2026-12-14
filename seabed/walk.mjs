import { portalScale } from "./layout.mjs";
import { doorMode, transit } from "./decks.mjs";
import {
  entryRooms,
  sealedSpoke,
  obstructed,
  roomFloor,
  portals,
} from "./layout.mjs";
import { lift, aboard } from "./lift.mjs";
import { yard } from "./ferry.mjs";
const tau = 2 * Math.PI;
export function floor(x, z, last) {
  const landing = yard(x, z, last);
  if (landing !== undefined) return landing;
  const r = Math.hypot(x, z);
  if (r < 11.66) {
    if (Math.abs(z) > 0.82 || x < 10.43) {
      if (
        aboard(x, z) &&
        lift.y === lift.target &&
        Math.abs(last - lift.y) < 0.4
      )
        return lift.y;
      return null;
    }
    if (last > -0.4) return 0;
    if (last < -47.6) return -48;
    return null;
  }
  if (r < 16.32) {
    const a = Math.atan2(z, x);
    const turn = Math.round(-last / 24 - a / tau);
    const angle = a + turn * tau;
    if (
      angle < -0.088 ||
      angle > 2 * tau + 1.36 ||
      (r > 15.55 && Math.abs(angle) > 0.098)
    )
      return null;
    const h = Math.min(0, Math.max(-48, (-angle * 24) / tau));
    return Math.abs(h - last) < 0.4 ? h : null;
  }
  if (last < -0.4) return null;
  if (r <= 21.64) {
    if (
      Math.abs(Math.abs(x) - 15.1) < 2.38 &&
      Math.abs(Math.abs(z) - 14.8) < 2.38
    )
      return null;
    return 0;
  }
  if (obstructed(x, z)) return null;
  for (const [a, b, turn] of portals) {
    const u = Math.abs(x - a),
      v = Math.abs(z - b);
    if (sealedSpoke(a, b) && (turn ? u : v) < 0.53 && (turn ? v : u) < 2.73)
      return null;
    if (
      (turn ? u : v) < 0.64 &&
      (turn ? v : u) > 1.15 * portalScale(a, b) - 0.26 &&
      (turn ? v : u) < 2.73
    )
      return null;
  }
  if (Math.abs(x - 76) < 0.7 && (Math.abs(z - 6) < 1.14 || Math.abs(z) < 1.14))
    return 0;
  if (roomFloor(x, z)) return 0;
  if (x <= -21 && x >= -50 && Math.abs(z) < (x > -39.5 ? 2.25 : 1.47)) return 0;
  if (z <= -21 && z >= -43 && Math.abs(x) < (z > -32.5 ? 2.25 : 1.47)) return 0;
  if (x >= 21 && x < 60 && Math.abs(z) < 2.34) return 0;
  if (x >= 59.5 && x <= 68 && Math.abs(z) < 1.65) return 0;
  if (
    x >= 76.6 &&
    x < 95.45 &&
    Math.abs(z) < 9.45 &&
    !(x < 90 && Math.abs(z) > 7.98)
  )
    return 0;
  if (Math.abs(x - 93) < 2.22 && z <= 10 && z >= -55.25) return 0;
  if (x >= -62.2 && x <= 93 && Math.abs(z + 53) < 2.23) return 0;
  if (Math.abs(x + 60) < 2.22 && z >= -53 && z < -10) return 0;
  return null;
}
export function walk(p, dx, dz) {
  if (lift.riding || p.travel) return;
  const count = Math.max(1, Math.ceil(Math.hypot(dx, dz) / 0.055));
  for (let i = 0; i < count; i++)
    for (let axis of [0, 1]) {
      const x = p.x + (axis ? 0 : dx / count),
        z = p.z + (axis ? dz / count : 0);
      if (!p.site && p.y === 0 && Math.abs(z) < 3) {
        if (x >= 59.53 && x <= 60.48) continue;
        if (x > 60 && x < 64.42 && (!p.suited || p.trip || Math.abs(z) > 1.2))
          continue;
        if (x > 64.3 && x < 67.72 && Math.abs(z) > 1.0) continue;
      }
      if (p.y === -8 && z > -1.7 && x > 22 && p.trip !== 25) continue;
      if (!p.site && p.y === 0) {
        const room = entryRooms.find(
          (r) => Math.abs(x - r.x) < 2.7 && Math.abs(z - r.z) < 0.53,
        );
        if (
          room &&
          doorMode(room, p, p.x, p.z) !== "OPEN" &&
          Math.abs(p.z - room.z) >= 0.53
        )
          continue;
        if (
          p.permission &&
          !entryRooms.some(
            (r) =>
              p.permission === r.zone &&
              Math.abs(x - r.x) < 3 &&
              Math.abs(z - r.z) < 3,
          )
        )
          delete p.permission;
      }
      if (transit(p, x, z)) continue;
      const y = floor(x, z, p.y);
      if (y !== null) Object.assign(p, { x, y, z });
    }
}
