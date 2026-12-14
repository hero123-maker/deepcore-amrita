import * as T from "three";
import { scene, mat, overview } from "./kit.js";
import { indoor } from "./layout.mjs";
import { rand } from "./surface.js";
// Suspended silt and rising strings of gas from the conduit joints.
const clouds = new T.Group();
if (!overview) scene.add(clouds);
function cloud(gas) {
  const coords = [];
  if (gas) {
    for (const [x, z] of [
      [56, 3.2],
      [48, -3.4],
      [31, 3.28],
      [-28, 3.2],
      [3, -29],
      [12, 6],
      [-11, -5],
    ]) {
      for (let j = 0; j < 68; j++)
        coords.push(x + rand() * 0.45, rand() * 14, z + rand() * 0.6);
    }
  } else
    for (let j = 0; j < 28000; j++)
      coords.push(rand() * 110 - 50, rand() * 64 - 4, rand() * 84 - 48);
  if (!gas)
    for (let j = 0; j < 2600; j++)
      coords.push(rand() * 28 - 14, rand() * 56 - 54, rand() * 28 - 14);
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(coords, 3));
  const m = new T.ShaderMaterial({
    uniforms: { time: { value: 0 }, gas: { value: +gas } },
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    vertexShader: `uniform float time,gas;
 varying float visibility;
 void main(){
 vec3 p=position;
 if(gas>.5){
 p.y=mod(position.y+time*(.42+.24*fract(p.x*53.)),14.)-1.;
 p.x+=.13*sin(3.*p.y+position.x)+.04*p.y;
 p.z+=.12*cos(2.*p.y+position.z);
 }else{p+=vec3(sin(time*.22+p.x)*.53,cos(time*.18+p.z)*.44,sin(time*.24+p.y)*.62);}
 vec4 eye=modelViewMatrix*vec4(p,1.);
 gl_Position=projectionMatrix*eye;
 visibility=exp(-length(eye.xyz)*.067)*smoothstep(.1,1.,-eye.z);
 visibility*=1.+1.8*max(0.,1.-length(vec3(mod(p.x+3.,6.)-3.,p.y-2.,abs(p.z)-2.4))/3.);
 gl_PointSize=clamp((8.+gas*48.)*(.45+fract(p.x*4.))/max(1.,-eye.z),1.,24.);
 }`,
    fragmentShader: `uniform float gas; varying float visibility;
 void main(){
 vec2 uv=gl_PointCoord-.5;float d=length(uv)*2.;
 float a=gas>.5?(.64*smoothstep(.5,.9,d)+.9*(1.-smoothstep(0.,.16,length(uv+vec2(.19,.22))))):.67;
 gl_FragColor=vec4(.55,.86,.89,visibility*a*(1.-smoothstep(.78,1.,d)));
 }`,
  });
  const o = new T.Points(g, m);
  o.frustumCulled = false;
  clouds.add(o);
}
cloud(true);
cloud(false);
export function submerge(p, t) {
  const wet =
    !overview &&
    !p.site &&
    (p.travel ? p.y < -2.6 : p.y < -2.6 || !indoor(p.x, p.z));
  mat.uniforms.wet.value = +wet;
  clouds.visible = wet;
  for (const o of clouds.children) o.material.uniforms.time.value = t;
  scene.fog.density = overview ? 0.0018 : wet ? 0.024 : 0.006;
  return wet;
}
