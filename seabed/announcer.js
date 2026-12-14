import lines from "./pa/lines.json";
import { lift } from "./lift.mjs";
import pa_warning from "./pa/warning.mp3";
import pa_down from "./pa/down.mp3";
import pa_up from "./pa/up.mp3";
import pa_brake from "./pa/brake.mp3";
import pa_bottom from "./pa/bottom.mp3";
import pa_top from "./pa/top.mp3";
import pa_seal from "./pa/seal.mp3";
import pa_dive from "./pa/dive.mp3";
import pa_equal from "./pa/equal.mp3";
import pa_rail from "./pa/rail.mp3";
import pa_mine from "./pa/mine.mp3";
import pa_return from "./pa/return.mp3";
import pa_rise from "./pa/rise.mp3";
import pa_home from "./pa/home.mp3";
import pa_call from "./pa/call.mp3";
import pa_ready from "./pa/ready.mp3";
const clips = {
  warning: pa_warning,
  down: pa_down,
  up: pa_up,
  brake: pa_brake,
  bottom: pa_bottom,
  top: pa_top,
  seal: pa_seal,
  dive: pa_dive,
  equal: pa_equal,
  rail: pa_rail,
  mine: pa_mine,
  return: pa_return,
  rise: pa_rise,
  home: pa_home,
  call: pa_call,
  ready: pa_ready,
};
const caption = document.createElement("div");
caption.setAttribute("role", "status");
caption.style.cssText =
  "position:fixed;bottom:9%;left:50%;transform:translateX(-50%);background:#041119ed;color:#def5f4;padding:11px 22px;font:600 clamp(14px,1.8vw,22px) Barlow,sans-serif;letter-spacing:.035em;pointer-events:none;width:max-content;max-width:78vw;text-align:center";
caption.hidden = true;
document.body.append(caption);
let previous = "",
  source,
  ttl = 0;
const buffers = new Map();
export function warmPA(ctx) {
  if (buffers.size) return;
  for (const [name, url] of Object.entries(clips)) {
    const bytes = Uint8Array.from(atob(url.split(",")[1]), (c) =>
      c.charCodeAt(0),
    );
    buffers.set(
      name,
      ctx.decodeAudioData(bytes.buffer).catch(() => null),
    );
  }
}
function cue(p) {
  if (lift.busy) {
    if (!lift.riding) return "call";
    return lift.elapsed < 3
      ? "warning"
      : lift.elapsed < 12
        ? "travel" + lift.target
        : "brake";
  }
  if (p.travel === 1)
    return p.trip < 2.35
      ? "seal"
      : p.trip < 10
        ? "dive"
        : p.trip < 13
          ? "equal"
          : "rail";
  if (p.travel === -1)
    return p.trip > 13 ? "return" : p.trip > 10 ? "equal" : "rise";
  return "";
}
export function announce(p, ctx, master, dt) {
  const next = cue(p);
  ttl -= dt;
  if (ttl <= 0) caption.hidden = true;
  if (next === previous) return;
  const key =
    next === "travel0"
      ? "up"
      : next === "travel-48"
        ? "down"
        : next ||
          (previous === "call"
            ? "ready"
            : previous === "brake"
              ? lift.y === 0
                ? "top"
                : "bottom"
              : previous === "rail"
                ? "mine"
                : "home");
  previous = next;
  caption.textContent = lines[key];
  caption.style.borderLeft =
    "4px solid " +
    (["warning", "seal", "return", "call"].includes(key)
      ? "#ff993f"
      : "#60e4d9");
  caption.hidden = false;
  ttl = next ? 30 : 3.5;
  source?.stop();
  if (!ctx) return;
  buffers.get(key)?.then((buffer) => {
    if (!buffer || next !== previous) return;
    source = ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(master);
    source.start();
  });
}
