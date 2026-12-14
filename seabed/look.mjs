// Ignore pointer recenter events across a lock/focus transition. Bound an
// individual driver report, never the sum of a frame's valid mouse events.
export function lookInput() {
  let resume = 0;
  return {
    reset(now) {
      resume = now + 65;
    },
    read(x, y, now) {
      if (
        now < resume ||
        !Number.isFinite(x + y) ||
        Math.max(Math.abs(x), Math.abs(y)) > 220
      )
        return [0, 0];
      const scale = 0.0024 * Math.min(1, 85 / Math.max(1, Math.hypot(x, y)));
      return [x * scale, y * scale];
    },
  };
}
