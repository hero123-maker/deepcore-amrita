import { warmPA, announce } from "./announcer.js";
// Local synthesis. No samples, network fetches or timers on inactive decks.
import { indoor } from "./layout.mjs";
import { lift } from "./lift.mjs";
let ctx,
  drivePitch,
  lug = -1,
  master,
  noise,
  vent,
  motor,
  low,
  muted = false,
  step = 0,
  phase = "",
  wet = false,
  armored = false;
function voice(hz, level, delay = 0, life = 0, end = hz, noisy = false) {
  const t = ctx.currentTime + delay;
  const source = noisy ? ctx.createBufferSource() : ctx.createOscillator();
  const amp = ctx.createGain();
  if (noisy) {
    source.buffer = noise;
    source.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.Q.value = 0.78;
    filter.frequency.setValueAtTime(hz, t);
    filter.frequency.exponentialRampToValueAtTime(end, t + (life || 1));
    source.connect(filter).connect(amp);
  } else {
    source.frequency.setValueAtTime(hz, t);
    source.frequency.exponentialRampToValueAtTime(end, t + (life || 1));
    source.connect(amp);
  }
  amp.connect(master);
  amp.gain.setValueAtTime(0.00001, t);
  amp.gain.linearRampToValueAtTime(level, t + 0.012);
  source.start(t);
  if (hz === 83 && !life) drivePitch = source.frequency;
  if (life) {
    amp.gain.exponentialRampToValueAtTime(0.00001, t + life);
    source.stop(t + life + 0.02);
  }
  return amp.gain;
}
function volume() {
  if (ctx)
    master.gain.setTargetAtTime(
      muted || document.hidden ? 0 : 0.42,
      ctx.currentTime,
      0.025,
    );
}
export function unlock() {
  if (!window.AudioContext) return;
  if (!ctx) {
    ctx = new AudioContext();
    warmPA(ctx);
    master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);
    noise = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate);
    const a = noise.getChannelData(0);
    for (let j = 0; j < a.length; j++) a[j] = Math.random() * 2 - 1;
    low = voice(51, 0.044);
    voice(102.7, 0.009);
    vent = voice(470, 0.066, 0, 0, 470, true);
    motor = voice(83, 0);
    document.addEventListener("visibilitychange", volume);
    volume();
  }
  if (ctx.state === "suspended") ctx.resume().catch(() => {});
}
export function toggle() {
  muted = !muted;
  volume();
}
const gates = new WeakMap();
export function gateSound(leaf, amount) {
  const before = gates.get(leaf) ?? false;
  const open = amount > (before ? 0.06 : 0.28);
  gates.set(leaf, open);
  if (!ctx || muted || open === before) return;
  voice(open ? 152 : 230, 0.087, 0, 0.42, open ? 286 : 79);
  voice(1840, 0.26, 0, 0.56, 490, true);
  voice(113, 0.27, 0.21, 0.18, 48);
  voice(820, 0.08, 0.21, 0.125, 237, true);
}
export function soundFrame(p, travelled, dt) {
  announce(p, ctx, master, dt);
  if (!ctx || muted || document.hidden) return;
  drivePitch.setTargetAtTime(
    lift.busy ? 44 + lift.speed * 14 : 83,
    ctx.currentTime,
    0.07,
  );
  const rack = lift.busy ? Math.floor(-lift.y / 4) : -1;
  if (rack !== lug) {
    voice(128, 0.16, 0, 0.18, 47);
    voice(638, 0.12, 0.048, 0.14, 192, true);
    lug = rack;
  }
  const underwater = !p.site && (p.y < -2.6 || !indoor(p.x, p.z));
  const state = lift.busy
    ? "lift"
    : p.travel || p.call
      ? p.trip < 10
        ? "hoist"
        : p.trip < 13
          ? "seal"
          : "rail"
      : "";
  if (phase !== state) {
    motor.setTargetAtTime(
      state === "rail" ? 0.088 : state ? 0.051 : 0,
      ctx.currentTime,
      0.16,
    );
    voice(state ? 345 : 546, 0.073, 0, 0.32, state ? 288 : 546);
    if (!state) voice(818, 0.064, 0.125, 0.48);
    phase = state;
  }
  if (underwater !== wet) {
    wet = underwater;
    vent.setTargetAtTime(wet ? 0.018 : 0.066, ctx.currentTime, 0.35);
    low.setTargetAtTime(wet ? 0.108 : 0.044, ctx.currentTime, 0.35);
    voice(850, 0.34, 0, 1.63, wet ? 126 : 1680, true);
  }
  if (!!p.suited !== armored) {
    armored = !!p.suited;
    voice(214, 0.19, 0, 0.24, 71);
    voice(1660, 0.16, 0.075, 0.46, 660, true);
    voice(740, 0.043, 0.24, 0.18);
  }
  step += travelled;
  if (step > 0.9) {
    step %= 0.9;
    voice(armored ? 95 : 132, 0.17, 0, 0.187, 53);
    voice(wet ? 315 : 1040, 0.123, 0, 0.126, 291, true);
    voice(armored ? 266 : 484, 0.031, 0.031, 0.21, 215);
  }
}
