export const lift = { y: 0, target: 0, riding: false };
export function aboard(x, z) {
  return x >= 7.24 && x < 10.43 && Math.abs(z) < 1.18;
}
export function operate(p) {
  if (lift.y !== lift.target) return;
  if (aboard(p.x, p.z) && p.y === lift.y) {
    lift.riding = true;
    lift.target = lift.y === 0 ? -48 : 0;
  } else if (
    p.x >= 10.43 &&
    p.x < 14.8 &&
    Math.abs(p.z) < 1 &&
    (p.y > -0.4 || p.y < -47.6)
  ) {
    lift.target = p.y > -0.4 ? 0 : -48;
  }
}
export function updateLift(p, dt) {
  if (lift.y === lift.target) return false;
  const delta = lift.target - lift.y;
  lift.y =
    Math.abs(delta) <= dt * 4
      ? lift.target
      : lift.y + Math.sign(delta) * dt * 4;
  if (lift.riding) p.y = lift.y;
  if (lift.y === lift.target) lift.riding = false;
  return true;
}
