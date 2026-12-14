import * as T from "three";
// Indoor contact shading. Reconstruct distances in metres so the halo radius
// shrinks with perspective. Sample opposite pairs to reject flat slopes.
export function interior(renderer) {
  const depth = new T.DepthTexture(1, 1);
  const target = new T.WebGLRenderTarget(1, 1, {
    depthTexture: depth,
    colorSpace: T.SRGBColorSpace,
    samples: 2,
  });
  const quad = new T.Scene(),
    lens = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const res = new T.Vector2();
  const shader = new T.ShaderMaterial({
    uniforms: {
      frame: { value: target.texture },
      depth: { value: depth },
      res: { value: res },
    },
    vertexShader: `varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader: `varying vec2 st;
 uniform sampler2D frame,depth;
 uniform vec2 res;
 float metres(vec2 p){return .055/(1.-texture2D(depth,p).r*(1.-.055/670.));}
 float horizon(vec2 d,float z,float r){
 float dz=z-metres(st+d);
 return clamp((dz-.002)/sqrt(dz*dz+r*r),-1.,1.)*(1.-smoothstep(.16,.62,abs(dz)));
 }
 void main(){
 float z=metres(st);
 float pixel=1.507*z/res.y;
 float occ=0.;
 vec3 c=texture2D(frame,st).rgb,halo=vec3(0.);
 vec2 dir=vec2(.974,.226);
 for(int i=0;i<12;i++){
 float t=(float(i)+.5)/12.;
 float r=max(pixel*1.35,.24*t*t);
 vec2 d=dir*r/pixel/res;
 occ+=max(0.,horizon(d,z,r)+horizon(-d,z,r));
 vec2 h=dir*(1.+t*t*res.y*.032)/res;
 halo+=max(vec3(0.),texture2D(frame,st+h).rgb-.54);
 dir=mat2(.362,.932,-.932,.362)*dir;
 }
 c*=exp(-.125*occ);
 c+=halo*.047;
 vec2 q=st-.5;
 c*=1.-.85*dot(q,q);
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`,
  });
  quad.add(new T.Mesh(new T.PlaneGeometry(2, 2), shader));
  return {
    render(scene, camera) {
      renderer.getDrawingBufferSize(res);
      target.setSize(res.x, res.y);
      renderer.setRenderTarget(target);
      renderer.render(scene, camera);
      renderer.setRenderTarget(null);
      renderer.render(quad, lens);
    },
  };
}
