const tau = 2 * Math.PI;
export function floor(x, z, last) {
  const r = Math.hypot(x, z);
  if (r < 11.66) return null;
  if (r < 16.32) {
    const a = Math.atan2(z, x);
    const turn = Math.round(-last / 24 - a / tau);
    const angle = a + turn * tau;
    if (
      angle < -0.088 ||
      angle > 2 * tau + 0.18 ||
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
  if (x >= 21 && x < 60 && Math.abs(z) < 2.34) return 0;
  if (x >= 59.5 && x <= 76.6 && Math.abs(z) < 1.48) return 0;
  if (
    x >= 76.6 &&
    x < 95.45 &&
    Math.abs(z) < 9.45 &&
    !(x < 90 && Math.abs(z) > 6.4)
  )
    return 0;
  if (Math.abs(x - 93) < 2.22 && z <= 0 && z >= -55.25) return 0;
  if (x >= -62.2 && x <= 93 && Math.abs(z + 53) < 2.23) return 0;
  if (Math.abs(x + 60) < 2.22 && z >= -53 && z < -16.5) return 0;
  return null;
}
export function walk(p, dx, dz) {
  const count = Math.max(1, Math.ceil(Math.hypot(dx, dz) / 0.055));
  for (let i = 0; i < count; i++)
    for (let axis of [0, 1]) {
      const x = p.x + (axis ? 0 : dx / count),
        z = p.z + (axis ? dz / count : 0);
      const y = floor(x, z, p.y);
      if (y !== null) Object.assign(p, { x, y, z });
    }
}
