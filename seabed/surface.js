import * as T from "three";
let seed = 709;
export function rand() {
  seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
  return seed / 4294967296;
}
// Seamless, multi-scale corrosion, pitting and rolled metal streaks.
function patina() {
  const n = 512,
    field = new Float32Array(n * n),
    data = new Uint8Array(n * n * 4);
  for (let size = 4; size <= n; size *= 2) {
    const v = Float32Array.from({ length: size * size }, () => rand() - 0.5);
    const get = (x, y) => v[(x % size) + (y % size) * size];
    for (let j = 0; j < n; j++)
      for (let i = 0; i < n; i++) {
        const u = (i * size) / n,
          w = (j * size) / n,
          x = Math.floor(u),
          y = Math.floor(w);
        const mix = T.MathUtils.lerp;
        field[i + j * n] +=
          mix(
            mix(get(x, y), get(x + 1, y), u - x),
            mix(get(x, y + 1), get(x + 1, y + 1), u - x),
            w - y,
          ) * Math.pow(4 / size, 0.33);
      }
  }
  for (let y = 0; y < n; y++) {
    let streak = (rand() - 0.5) * 0.2;
    for (let x = 0; x < n; x++) {
      const i = x + n * y,
        f = field[i],
        r = rand();
      data.set(
        [
          T.MathUtils.clamp(
            128 + 105 * f + 90 * (r - 0.5) + streak * 110,
            0,
            255,
          ),
          T.MathUtils.clamp((f - 0.19 + r * 0.18) * 400, 0, 255),
          r * 255,
          255,
        ],
        i * 4,
      );
    }
  }
  const tex = new T.DataTexture(data, n, n);
  tex.wrapS = tex.wrapT = T.RepeatWrapping;
  tex.generateMipmaps = true;
  tex.minFilter = T.LinearMipMapLinearFilter;
  tex.magFilter = T.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}
export function alloy(overview) {
  return new T.ShaderMaterial({
    uniforms: { grain: { value: patina() }, survey: { value: +overview } },
    vertexShader: `
 varying vec3 P,N,C;
 void main(){
 mat4 m=modelMatrix;
 #ifdef USE_INSTANCING
 m=m*instanceMatrix;
 C=instanceColor;
 #else
 C=vec3(.23,.245,.24);
 #endif
 P=(m*vec4(position,1.)).xyz;
 N=normalize(mat3(m)*(normal/vec3(dot(m[0].xyz,m[0].xyz),dot(m[1].xyz,m[1].xyz),dot(m[2].xyz,m[2].xyz))));
 gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
 }`,
    fragmentShader: `
 uniform sampler2D grain;
 uniform float survey;
 varying vec3 P,N,C;
 float sq(vec2 v){return dot(v,v);}
 void main(){
 vec3 n=normalize(N),v=cameraPosition-P;
 float dist=length(v),r=length(P.xz);
 v/=dist;
 vec3 an=abs(n);
 vec2 uv=an.y>.68?P.xz:vec2(an.x>an.z?P.z:P.x,P.y);
 vec3 m=texture2D(grain,uv*.27).rgb;
 vec3 g=texture2D(grain,uv*vec2(.076,.031)).rgb;
 float rust=m.y*g.y;
 float rock=step(.21,C.r)*step(C.r,.235);
 vec3 base=mix(C,vec3(.42,.23,.12),rust*.88*(1.-rock));
 base*=max(.17,.18+.99*m.r+.59*g.r+(m.b-.5)*.33);
 vec3 key=normalize(vec3(.42,.88,.24));
 float diffuse=max(dot(n,key),0.);
 float shaft=smoothstep(0.,15.,-P.y)*(1.-smoothstep(16.,20.,r));
 vec3 light=vec3(.32,.47,.54)*(.63+diffuse*1.08+n.y*.24+1.1*survey)*(1.-shaft*.7);
 // Station and platform lights repeat along the built structure.
 vec3 q=P;
 q.x=mod(q.x+4.,8.)-4.;
 float bridge=1.-smoothstep(3.,5.,abs(P.z));
 float tunnel=smoothstep(59.,65.,P.x)*(1.-smoothstep(90.,96.,P.x));
 vec3 L=vec3(-q.x,3.6-P.y,sign(P.z)*2.1-P.z);
 float lit=bridge*smoothstep(19.,23.,P.x)*(1.-smoothstep(90.,98.,P.x))*max(0.,1.-length(L)/6.);
 vec3 cold=vec3(.6,1.,1.05),warm=vec3(1.,.55,.22);
 float bay=max(0.,1.-length(vec3(mod(P.x-3.,4.)-2.,3.65-P.y,abs(P.z)-4.))/5.4);
 light+=mix(cold,warm,step(0.,sin((P.x-79.)*.7854)))*bay*bay*2.7*smoothstep(75.,78.,P.x)*(1.-smoothstep(94.,96.,P.x));
 light+=mix(cold,warm,mod(floor(P.x/8.+.5),3.)<1.?1.:0.)*lit*lit*1.72;
 float a=atan(P.z,P.x);
 float da=mod(a+.19635,.392699)-.19635;
 float tier=mod(P.y+4.,8.)-4.;
 vec3 local=vec3(18.-r,3.-tier,da*r);
 float rim=max(0.,1.-length(local)/7.);
 light+=mix(cold,warm,step(0.,sin(a*8.+1.)))*rim*rim*2.36;
 float down=max(0.,1.-length(vec3(r-14.,tier,da*r))/5.5);
 light+=mix(warm,cold,step(0.,sin(P.y*.39+1.)))*down*down*1.22;
 float band=max(0.,1.-abs(tier)/2.);
 light+=cold*band*max(0.,1.-abs(r-3.)/5.)*.93;
 light+=cold*max(0.,1.-abs(r-18.)/7.)*pow(max(0.,cos(P.y*.7854)),6.)*.72;
 float torch=max(0.,1.-dist/14.);
 light+=vec3(.5,.58,.67)*torch*torch*(.3+max(0.,dot(n,v)));
 float gloss=pow(max(dot(reflect(-key,n),v),0.),18.)*(.1+.23*m.b);
 light*=mix(1.,.56,tunnel*bridge);
 float footing=1.-smoothstep(-4.,-.15,P.y);
 float house=min(min(length((P.xz-vec2(94.,-2.))/vec2(22.,36.)),length((P.xz-vec2(-60.,-24.))/vec2(22.,27.))),min(length((P.xz-vec2(42.,-54.))/vec2(19.,22.)),length((P.xz-vec2(88.,128.))/vec2(26.,18.))));
 light*=1.-.76*footing*(1.-smoothstep(.85,1.5,house));
 light*=1.-.52*footing*(1.-smoothstep(17.,27.,r));
 light*=1.-.55*footing*survey;
 vec3 color=base*light+vec3(.46,.72,.82)*gloss*(1.-rock);
 color=color/(.85+color*.83);
 color*=mix(.93,1.25,survey);
 if(C.r>1.)color=C-vec3(2.);
 vec3 water=mix(vec3(.013,.042,.058),vec3(.08,.245,.268),clamp(.46-v.y*.79,0.,1.));
 water*=1.-smoothstep(1.,43.,-P.y)*.88;
 float d=mix(dist,max(0.,dist-175.)*.106,survey);
 vec3 trans=exp(-vec3(.027,.016,.014)*d);
 color=color*trans+water*(1.-trans);
 color+=vec3(.017,.055,.06)*pow(max(0.,1.-abs(dot(n,v))),4.)*trans;
 gl_FragColor=vec4(color,1.);
 }`,
  });
}
