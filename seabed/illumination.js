import * as T from "three";
const resolution = 768,
  span = 32,
  density = resolution / span;
const pixels = new Uint8Array(resolution ** 2);
const map = new T.DataTexture(pixels, resolution, resolution, T.RedFormat);
map.magFilter = map.minFilter = T.LinearFilter;
const center = new T.Vector3();
const lamps = Array.from({ length: 12 }, () => new T.Vector4(0, 0, 0, 0));
const axes = lamps.map(() => new T.Vector3());
export const lighting = {
  lamps: { value: lamps },
  axes: { value: axes },
  deckCenter: { value: center },
  contactMap: { value: map },
};

export function record(mesh, matrix, color, box) {
  const a = matrix.elements;
  const w = Math.abs(a[0]) + Math.abs(a[4]) + Math.abs(a[8]),
    h = Math.abs(a[5]),
    d = Math.abs(a[2]) + Math.abs(a[6]) + Math.abs(a[10]);
  if (color.r > 2.7 && Math.max(w, d) > 0.21) {
    const axis = new T.Vector3().fromArray(
      a,
      [0, 4, 8].sort(
        (i, j) => Math.hypot(a[j], a[j + 2]) - Math.hypot(a[i], a[i + 2]),
      )[0],
    );
    (mesh.userData.tubes ??= []).push({
      pos: new T.Vector3().setFromMatrixPosition(matrix),
      axis,
      warm: color.r > color.b,
    });
  }
  const bottom = a[13] - h / 2;
  if (
    box &&
    bottom >= -0.08 &&
    bottom < 0.91 &&
    h > 0.06 &&
    h < 4.4 &&
    w * d < 23 &&
    Math.min(w, d) > 0.028
  )
    (mesh.userData.feet ??= []).push([a[12], bottom, a[14], w, d]);
}
// Project a soft footprint with a wider, lighter penumbra for elevated objects.
function stamp(x, y, z, w, d) {
  x = (x - center.x) * density + resolution / 2;
  z = (z - center.z) * density + resolution / 2;
  const blur = 2.4 + Math.max(0, y) * 8;
  const u = (w * density) / 2,
    v = (d * density) / 2;
  const width = u + blur * 2,
    height = v + blur * 2;
  if (
    x < -width ||
    x > resolution + width ||
    z < -height ||
    z > resolution + height
  )
    return;
  for (
    let j = Math.max(0, Math.floor(z - height));
    j < Math.min(resolution, z + height);
    j++
  ) {
    const dz = Math.max(0, Math.abs(j + 0.5 - z) - v);
    for (
      let i = Math.max(0, Math.floor(x - width));
      i < Math.min(resolution, x + width);
      i++
    ) {
      const dx = Math.max(0, Math.abs(i + 0.5 - x) - u),
        k = j * resolution + i;
      const shade =
        (210 * Math.exp(-(dx * dx + dz * dz) / (blur * blur))) /
        (1 + Math.max(0, y) * 1.8);
      pixels[k] = Math.max(pixels[k], shade);
    }
  }
}
let last = "",
  sources = [];
export function illuminate(scene, camera) {
  const p = camera.position,
    floor = Math.round((p.y - 1.6) / 4.8) * 4.8;
  const groups = [];
  scene.traverseVisible((o) => {
    if (o.userData.tubes || o.userData.feet) groups.push(o);
  });
  const key = [
    floor,
    Math.round(p.x / 6),
    Math.round(p.z / 6),
    ...groups.map((o) => o.id),
  ].join("/");
  if (key !== last) {
    last = key;
    center.set(Math.round(p.x / 6) * 6, floor, Math.round(p.z / 6) * 6);
    pixels.fill(0);
    sources = [];
    const point = new T.Vector3();
    for (const o of groups) {
      o.updateWorldMatrix(true, false);
      const m = o.matrixWorld,
        e = m.elements;
      for (const [x, y, z, w, d] of o.userData.feet ?? []) {
        point.set(x, y, z).applyMatrix4(m);
        if (Math.abs(point.y - floor) < 1)
          stamp(
            point.x,
            point.y - floor,
            point.z,
            Math.abs(e[0]) * w + Math.abs(e[8]) * d,
            Math.abs(e[2]) * w + Math.abs(e[10]) * d,
          );
      }
      for (const { pos, axis, warm } of o.userData.tubes ?? []) {
        const world = pos.clone().applyMatrix4(m);
        if (
          world.y - floor > 1.1 &&
          world.y - floor < 4.76 &&
          world.distanceTo(center) < 28
        )
          sources.push({
            world,
            dir: axis.clone().transformDirection(m),
            length: axis.length() * (warm ? -1 : 1),
          });
      }
    }
    map.needsUpdate = true;
  }
  for (const s of sources) s.range = s.world.distanceTo(p);
  sources.sort((a, b) => a.range - b.range);
  const limit = Math.min(13, sources[12]?.range ?? 13);
  lamps.forEach((l, i) => {
    const s = sources[i];
    if (!s) {
      l.set(0, 0, 0, 0);
      return;
    }
    l.copy(s.world);
    l.w = s.length;
    axes[i]
      .copy(s.dir)
      .multiplyScalar(T.MathUtils.smoothstep(limit - s.range, 0, 1.2));
  });
}

// Match highlights on the pressure shell and door hardware to the same
// fluorescent strips. Transform the lamp into view space for standard materials.
export function reflectedTubes(shader) {
  Object.assign(shader.uniforms, lighting);
  shader.fragmentShader =
    "uniform vec3 axes[12];uniform vec4 lamps[12];\n" +
    shader.fragmentShader.replace(
      "#include <opaque_fragment>",
      `
 vec3 mirrorRay=reflect(-normalize(vViewPosition),normal);
 float rimLight=pow(clamp(1.-dot(normal,normalize(vViewPosition)),0.,1.),4.);
 for(int i=0;i<12;i++){
   float gain=length(axes[i]);
   if(gain<.001)continue;
   vec3 axis=mat3(viewMatrix)*axes[i]/gain;
   vec3 ray=(viewMatrix*vec4(lamps[i].xyz,1.)).xyz+vViewPosition;
   float d2=dot(ray,ray);
   if(d2>25.)continue;
   float span=abs(lamps[i].w)*.5;
   vec3 offset=ray-mirrorRay*max(0.,dot(ray,mirrorRay));
   offset-=axis*clamp(dot(axis,offset),-span,span);
   float sheen=exp(-dot(offset,offset)/(.009+d2*roughnessFactor*roughnessFactor*.39));
   vec3 hue=lamps[i].w<0.?vec3(1.,.53,.21):vec3(.62,.86,1.);
   float ndl=max(0.,dot(normal,normalize(ray)));
   outgoingLight+=hue*gain*min(.85,span)*ndl*(1.-smoothstep(10.,25.,d2))*
   (diffuseColor.rgb*.67/(1.+d2*.5)+sheen*(.18+.5*metalnessFactor+rimLight)*(.96-roughnessFactor*.8));
 }
 #include <opaque_fragment>`,
    );
}
