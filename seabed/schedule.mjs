// Mirrored pairs share the same envelope, not the same contents.
export const sides = [-1, 1];
export const stalls = sides.flatMap((s) =>
  Array.from({ length: 5 }, (_, j) => ({
    s,
    x: -35.04 - 1.89 * j,
    open: j !== (s === 1 ? 1 : 3),
  })),
);
export function sanitaryFloor(x, z) {
  const v = Math.abs(z);
  if (x > -34.46) return v < 0.915;
  if (x < -43.27 || v > 5.86) return false;
  if (x < -42.83 && v > 2.35) return false;
  if (v < 2.96) return true;
  const c = stalls.find((i) => i.s * z > 0 && Math.abs(x - i.x) < 0.635);
  if (!c || !c.open || v > 4.68) return false;
  return v > 3.65 || Math.abs(x - c.x) < 0.323;
}
export function hash(t) {
  let h = 2166136261;
  for (const c of t) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return h >>> 0;
}
export function fitRoom(r, items) {
  const list = items.filter((it) => it.zone === r.zone);
  const seed = hash(r.zone),
    s = r.s;
  const splits = {
    bunk: [3.44, 6.58, 9.72],
    med: [2.68, 4.96, 7.24, 9.52],
    meal: [3.22, 9.22],
    desk: [3.04, 6, 8.96],
    lab: [3.04, 6, 8.96],
    cook: [6],
    shop: [3.98, 7.8],
    rov: [3.98, 7.8],
    gym: [4.3, 8.38],
    rest: [4.04, 7.8],
    brief: [5.27],
  };
  r.lane = seed % 4;
  for (const a of sides) {
    const group = list.filter((i) => i.a === a && i.type === r.kind);
    group.forEach((it, j) => {
      it.seed = hash(r.zone + "|" + a + "|" + j);
      if (it.type === "bunk") {
        it.pair = (a === -1 ? 0 : 8) + j;
        items.push({
          type: "personal",
          zone: r.zone,
          x: it.x - a * 1.557,
          z: it.z + s * (j % 2 ? 0.24 : -0.24),
          a,
          s,
          w: 0.655,
          d: 0.548,
          pair: it.pair,
          seed: it.seed,
        });
      }
    });
    if (r.annex) continue;
    const cuts = splits[r.kind] || [2.997, 5.91, 8.83];
    cuts.forEach((v, j) => {
      if (
        !["bunk", "med"].includes(r.kind) &&
        (j + (a + 1) / 2 + seed) % 3 === 1
      )
        return;
      const end =
        r.kind === "brief"
          ? 1.65
          : r.kind === "med"
            ? 1.75
            : 1.65 + ((j + seed + (a + 1)) % 3) * 0.32;
      const full = !!splits[r.kind];
      const w = full ? 5.16 - end : 1.44;
      items.push({
        zone: r.zone,
        type: "partition",
        kind: r.kind,
        a,
        s,
        x: r.x + a * (5.16 - w / 2),
        z: s * (v + 2),
        w,
        d: 0.097,
        seed: hash(r.zone + a + ":" + j),
      });
    });
  }
}
// Each bill of materials specifies real geometry. Colour, placement, scale and serial numbers are excluded.
export const heads = [
  "extractor",
  "twin rotor",
  "louvre",
  "HEPA cassette",
  "cooling coil",
  "diverter",
  "manifold",
  "flow gauge",
  "compressor",
  "water trap",
  "pressure regulator",
  "valve block",
  "filter bank",
  "hose reel",
  "cable spool",
  "pump head",
  "rectifier",
  "electrical isolator",
  "bus coupler",
  "cell charger",
  "insulation meter",
  "transformer",
  "relay box",
  "motor drive",
  "network switch",
  "call point",
  "waveform monitor",
  "speaker",
  "tape drive",
  "patch bay",
  "sensor turret",
  "signal repeater",
  "oxygen outlet",
  "wash dispenser",
  "first aid station",
  "glove holder",
  "sample tubes",
  "drip set",
  "instrument tray",
  "steriliser",
  "parcel cubbies",
  "key rack",
  "personal terminal",
  "handset",
  "drying rail",
  "linen bin",
  "bookcase",
  "station clock",
  "chain hoist",
  "rail motor",
  "inspection light",
  "shower head",
  "air curtain",
  "plenum",
  "cable tray",
  "downlight",
];
export const frames = [
  "suspension rods",
  "channel cradle",
  "perforated cage",
  "open chassis",
  "double flange",
  "braced plate",
  "pipe guard",
  "heat fins",
  "swing brackets",
  "armoured pod",
  "roller track",
  "latched case",
];
export const addons = [
  "double gauge",
  "isolator",
  "cable drop",
  "return line",
  "control pad",
  "test ports",
  "signal tower",
  "junction",
  "inspection window",
  "hose pair",
  "strip light",
  "cooler",
  "grab handles",
  "rocker switches",
  "circuit panel",
  "locking wheel",
];
const groups = {
  pump: [0, 1, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15, 20, 23, 32],
  shop: [4, 6, 7, 8, 10, 11, 13, 14, 15, 17, 18, 20, 21, 23, 38, 48, 49],
  lab: [3, 4, 6, 9, 12, 20, 26, 30, 32, 33, 35, 36, 37, 38, 39],
  med: [1, 3, 7, 10, 25, 26, 30, 32, 33, 34, 35, 36, 37, 38, 39, 45],
  bunk: [2, 3, 19, 25, 27, 33, 40, 41, 42, 43, 44, 45, 46, 47],
  desk: [
    14, 16, 17, 18, 19, 20, 22, 24, 25, 26, 27, 28, 29, 30, 31, 42, 43, 47,
  ],
  store: [0, 2, 5, 13, 14, 19, 22, 25, 27, 30, 33, 34, 35, 38, 40, 41, 44],
};
const family = {
  rov: "shop",
  power: "shop",
  data: "desk",
  aid: "med",
  cook: "lab",
  meal: "bunk",
  brief: "desk",
  rest: "bunk",
  cycle: "store",
  gym: "bunk",
  gear: "store",
  wash: "pump",
  shower: "pump",
};
export function recipeBook() {
  const used = new Uint16Array(heads.length);
  return function (kind, seed) {
    const pool = groups[family[kind] || kind] || groups.store;
    return Array.from({ length: 32 }, (_, i) => {
      const h = hash(seed + ":" + i);
      let part = pool[h % pool.length];
      if (i < 12 && i % 3 === 0) part = h % 6;
      if (i >= 24)
        part = [0, 1, 2, 3, 4, 5, 48, 49, 50, 52, 53, 54, 55, 50][h % 14];
      if (i === 24) part = kind === "med" ? 3 : 0;
      if (i === 25) part = kind === "shop" ? 48 : 53;
      if (i === 26) part = 55;
      if (i === 27) part = kind === "shower" ? 51 : 52;
      if (i === 16 && kind === "bunk") part = 44;
      if (i === 17 && kind === "med") part = 34;
      if (i === 14 && kind === "desk") part = 26;
      const order =
        (used[part]++ * 79 + part * 37) % (frames.length * addons.length);
      return {
        part,
        frame: order % frames.length,
        addon: Math.floor(order / frames.length),
      };
    });
  };
}
