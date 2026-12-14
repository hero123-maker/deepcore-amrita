export const lift = {
  y: 0,
  target: 0,
  riding: false,
  elapsed: 0,
  busy: false,
  gate: 0,
  speed: 0,
};
export function aboard(x, z) {
  return x >= 7.24 && x < 10.43 && Math.abs(z) < 1.18;
}
export function operate(p) {
  if (lift.busy || p.site) return;
  const on = aboard(p.x, p.z) && p.y === lift.y;
  if (on) lift.target = lift.y === 0 ? -48 : 0;
  else if (
    p.x >= 10.43 &&
    p.x < 14.8 &&
    Math.abs(p.z) < 1 &&
    (p.y > -0.4 || p.y < -47.6)
  )
    lift.target = p.y > -0.4 ? 0 : -48;
  else return;
  if (lift.target === lift.y) return;
  Object.assign(lift, { busy: true, elapsed: 0, riding: on, entry: p.x });
}
const smooth = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));
export function updateLift(p, dt) {
  if (!lift.busy) return false;
  const t = (lift.elapsed = Math.min(16, lift.elapsed + dt));
  lift.gate = smooth((t - 1.2) / 1.5) * (1 - smooth(t - 15));
  // Integrate a two-second smooth velocity ramp at both ends of a 48 m run.
  const u = Math.max(0, Math.min(12, t - 3)),
    edge = Math.min(u, 12 - u) / 2;
  const ramp = 2 * edge ** 3 * (1 - edge * 0.5);
  const metres = 4.8 * (u < 2 ? ramp : u > 10 ? 10 - ramp : u - 1);
  lift.speed = 4.8 * smooth(edge);
  lift.y = lift.target === 0 ? metres - 48 : 0 - metres;
  if (lift.riding) {
    p.y = lift.y;
    if (lift.entry > 9.89) p.x = lift.entry - (lift.entry - 9.89) * smooth(t);
  }
  if (t >= 16 - 1e-7)
    Object.assign(lift, {
      busy: false,
      riding: false,
      gate: 0,
      y: lift.target,
      speed: 0,
    });
  return true;
}
