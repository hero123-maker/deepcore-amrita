import { lighting } from "./illumination.js";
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
    defaultAttributeValues: { woven: [0] },
    uniforms: {
      ...lighting,
      wet: { value: 0 },
      inDeck: { value: 0 },
      grain: { value: patina() },
      survey: { value: +overview },
    },
    vertexShader: `attribute float woven; varying float fabric;
 varying vec3 P,N,C,coord,dim,axisX,axisY;
 void main(){
 fabric=woven;mat4 m=modelMatrix;
 #ifdef USE_INSTANCING
 m=m*instanceMatrix;
 C=instanceColor;
 #else
 C=vec3(.23,.245,.24);
 #endif
 axisX=normalize(m[0].xyz);axisY=normalize(m[1].xyz);
 coord=position;dim=vec3(length(m[0].xyz),length(m[1].xyz),length(m[2].xyz));
 P=(m*vec4(position,1.)).xyz;
 N=normalize(mat3(m)*(normal/vec3(dot(m[0].xyz,m[0].xyz),dot(m[1].xyz,m[1].xyz),dot(m[2].xyz,m[2].xyz))));
 gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
 }`,
    fragmentShader: `
 uniform sampler2D grain,contactMap;
 varying float fabric;
 uniform vec3 deckCenter,axes[12];
 uniform vec4 lamps[12];
 uniform float survey,wet,inDeck;
 varying vec3 P,N,C,coord,dim,axisX,axisY;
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
 float fixtures=max(0.,1.-length(vec3(mod(P.x+3.,6.)-3.,4.-P.y,mod(P.z+3.,6.)-3.))/6.);
 light+= (1.-wet)*(1.-survey)*(mix(vec3(.61,.93,1.),vec3(1.,.64,.34),step(8.,P.z))*fixtures*fixtures*1.53+vec3(.08,.08,.06));
 light+=vec3(.67,.94,1.)*max(0.,1.-length(vec3(mod(P.x-80.5,3.)-1.5,2.95-P.y,P.z-20.))/3.)*step(80.,P.x)*step(P.x,96.)*2.2;
 float gloss=pow(max(dot(reflect(-key,n),v),0.),18.)*(.1+.23*m.b);
 light*=mix(1.,.56,tunnel*bridge);
 float footing=1.-smoothstep(-4.,-.15,P.y);
 float house=min(min(length((P.xz-vec2(94.,-2.))/vec2(22.,36.)),length((P.xz-vec2(-60.,0.))/vec2(22.,27.))),min(length((P.xz-vec2(0.,-56.))/vec2(19.,22.)),length((P.xz-vec2(132.,184.))/vec2(26.,18.))));
 light*=1.-.76*footing*(1.-smoothstep(.85,1.5,house));
 light*=1.-.52*footing*(1.-smoothstep(17.,27.,r));
 light*=1.-.55*footing*survey;
 vec3 color=base*light+vec3(.46,.72,.82)*gloss*(1.-rock);
 float dry=(1.-wet)*(1.-survey);
 color*=1.-.36*dry;
 if(dry>.5){
 // True distance from a box edge, interpolating signed local coordinates first.
 vec3 e=abs(dim*(.5-abs(coord)));
 float lip=max(min(e.x,e.y),min(e.z,max(e.x,e.y)));
 float edge=(1.-smoothstep(.0005,.009,lip))*step(max(max(abs(coord.x),abs(coord.y)),abs(coord.z)),.501);
 // Roll the normal around the edge in object coordinates, with radius in metres.
 if(edge>0. && dist<14.){
   float radius=min(.012,min(dim.x,min(dim.y,dim.z))*.23);
   vec3 blend=sign(coord)*(1.-smoothstep(vec3(0.),vec3(max(.0001,radius)),e));
   vec3 rolled=mat3(axisX,axisY,cross(axisX,axisY))*blend;
   n=normalize(n+rolled*edge*1.78*(1.-smoothstep(7.,14.,dist)));
 }
 float height=mod(P.y+.12,4.8)-.12;
 vec3 steel=vec3(.68,.84,.94);
  vec3 scratch=texture2D(grain,uv*vec2(.21,5.)).rgb;
 vec3 alloyColor=pow(max(C,vec3(.001)),vec3(1.31));
 alloyColor=mix(alloyColor,vec3(.21,.105,.049),rust*.36);
 alloyColor*=.68+.32*m.r+.21*g.r+.11*scratch.r;
 float rough=smoothstep(.18,.88,m.r*.64+g.r*.36);
 float fres=pow(max(0.,1.-abs(dot(v,n))),3.);
 vec3 lighting=vec3(.095,.137,.169)*(.84+.38*n.y);
 lighting+=steel*.16*torch*torch*(.24+max(0.,dot(n,v)));
 vec3 R=reflect(-v,normalize(n+vec3(m.r-.5,0.,scratch.r-.5)*.115));
 vec3 highlights=vec3(0.);
 for(int i=0;i<12;i++){
   float fade=length(axes[i]);
   if(fade<.001)continue;
   vec3 axis=axes[i]/fade;
   vec3 delta=lamps[i].xyz-P;
   float halfSpan=abs(lamps[i].w)*.5;
   vec3 ray=delta-axis*clamp(dot(delta,axis),-halfSpan,halfSpan);
   float d2=dot(ray,ray);
   if(d2>36.)continue;
   vec3 bulb=lamps[i].w<0.?vec3(1.,.56,.255):vec3(.65,.87,1.);
   float incidence=max(0.,dot(n,ray)*inversesqrt(.001+d2));
   float flux=fade*clamp(halfSpan,.21,.87)*(1.-smoothstep(11.,36.,d2));
   lighting+=bulb*flux*(.115+2.44*incidence)/(1.+.58*d2);
   vec3 miss=delta-R*max(0.,dot(delta,R));
   miss-=axis*clamp(dot(miss,axis),-halfSpan,halfSpan);
   float spread=.027+d2*mix(.14,.017,rough);
   highlights+=bulb*flux*incidence*exp(-dot(miss,miss)/spread)*(.24+rough*.95);
 }
 if(fabric>.5){
   float thread=sin(uv.x*880.)*sin(uv.y*770.);
   alloyColor=pow(C,vec3(1.23))*(.8+.44*m.r+.2*thread*(1.-smoothstep(.35,1.4,dist)));
   lighting+=vec3(.16+.26*fres);
   edge=0.;
 }
 color=alloyColor*lighting;
  // Folded edges and captive screws on flat enclosure faces, fading at distance.
 vec3 face=step(abs(abs(coord)-.5),vec3(.00005));
 if(dot(face,vec3(1.))==1. && all(lessThanEqual(abs(coord),vec3(.5001)))){
   vec3 margin=e+face*100.;
   float side=min(margin.x,min(margin.y,margin.z));
   float farSide=margin.x+margin.y+margin.z-100.-side;
   vec3 planeSize=dim+100.*face;
   float span=min(planeSize.x,min(planeSize.y,planeSize.z));
   float closeUp=1.-smoothstep(2.,7.,dist);
   if(span>.26 && an.y<.99 && closeUp>0.){
     float inset=abs(side-.017);
     float head=length(vec2(side,farSide)-.043);
     color*=1.-closeUp*(.49*(1.-smoothstep(.001,.004,inset))+.6*(1.-smoothstep(.009,.014,head)));
     color+=steel*closeUp*(.12*(1.-smoothstep(.006,.009,head))+.045*(1.-smoothstep(.001,.004,abs(side-.022))));
   }
 }
 color+=highlights*(.38+fres)*(1.-fabric)*smoothstep(.07,.24,max(C.r,C.b));
 color+=edge*(.012+.081*m.r)*lighting;
  color*=1.-.61*exp(-abs(height)*5.)*(1.-an.y);
 // Rolled floor plates with recessed corner fasteners and worn non-slip ribs.
 if(an.y>.98 && min(dim.x,dim.z)>.54 && abs(height)<.019 && C.r<1.){
   vec2 p=abs(mod(P.xz,2.)-1.);
   float border=max(p.x,p.y);
   float aa=max(.001,min(.035,fwidth(border)));
   float bolt=length(p-.91);
   float flange=smoothstep(.962-aa,.962+aa,border);
   color*=1.-.52*flange;
   color+=vec3(.047)*exp(-abs(border-.956)*370.)*(1.-smoothstep(.01,.038,aa));
   color*=1.-.87*(1.-smoothstep(.022-aa,.022+aa,bolt));
   color+=steel*.095*(1.-smoothstep(.013-aa,.013+aa,bolt));
   vec2 tread=fract(mat2(.8,.6,-.6,.8)*P.xz*vec2(14.,31.))-.5;
   color*=1.-.22*(1.-smoothstep(.21,.37,length(tread)))*(1.-smoothstep(.004,.019,aa));
   color*=.68+.45*g.r;
 }
 // Exposed edges polish with handling. Oxide collects near deck level.
 float rubbed=edge*smoothstep(.43,.73,scratch.r*.52+m.r*.48);
 color+=steel*rubbed*.137;
 color*=1.-.24*(1.-an.y)*exp(-max(0.,height)*8.)*(.55+g.r);
 color*=.58+.41*m.r+.32*g.r;
 vec2 floorUV=(P.xz-deckCenter.xz)/32.;
 if(abs(P.y-deckCenter.y)<.1 && n.y>.94){
   float shade=texture2D(contactMap,floorUV+.5).r;
   color*=1.-shade*(1.-smoothstep(.39,.5,max(abs(floorUV.x),abs(floorUV.y))))*(1.-smoothstep(.026,.1,abs(P.y-deckCenter.y)));
 }
 color=pow(max(color,vec3(0.)),vec3(1.31))*1.13;
 }
 color=color/(.85+color*.83);
 color*=mix(.93,1.25,survey);
 if(C.r>1.)color=dry>.5?clamp((C-2.)*.68,.035,.89):C-vec3(2.);
 vec3 water=mix(vec3(.013,.042,.058),vec3(.08,.245,.268),clamp(.46-v.y*.79,0.,1.));
 water*=1.-smoothstep(1.,43.,-P.y)*.88;
 float d=mix(dist,max(0.,dist-175.)*.106,survey);
 water=mix(vec3(.026,.044,.055),water,max(wet,survey));
 vec3 attenuation=mix(vec3(.004),vec3(.027,.016,.014),wet);
 vec3 trans=exp(-mix(attenuation,vec3(.027,.016,.014),survey)*d);
 color=color*trans+water*(1.-trans);
 color+=(1.-.82*dry)*vec3(.017,.055,.06)*pow(max(0.,1.-abs(dot(n,v))),4.)*trans;
 gl_FragColor=vec4(color,1.);
 }`,
  });
}
