// A maintenance cradle around an empty pressure shell. Dimensions in metres.
// 1.84 m wearer, 0.23 m head, 0.17 m suspended sole above the deck.
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {scene,box,bar,lamp,stencil,pi,edge,dark,oxide,iron,V} from './kit.js'
import {rand} from './surface.js'
const X=87.45,Z=19.65
const seal=0x151c20, carbon=0x263236, alloy=0x708182, ceram=0xacb4aa,brass=0xbe7336,chrome=0xaabbc0
const parts=new Map()
function part(g,c,x=0,y=0,z=0){
 g.translate(x,y,z)
 if(!parts.has(c))parts.set(c,[])
 parts.get(c).push(g.index?g.toNonIndexed():g)
}
function plate(x,y,z,w,h,d,c,r=.009,a=0){
 const g=new RoundedBoxGeometry(w,h,d,2,r)
 g.rotateZ(a);part(g,c,x,y,z)
}
function cyl(a,b,r,c,r2=r){
 const v=V(...b).sub(V(...a)),p=V(...a).lerp(V(...b),.5)
 const g=new T.CylinderGeometry(r2,r,v.length(),18)
 g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),v.normalize()))
 part(g,c,...p.toArray())
}
function hose(points,r,c){
 const curve=new T.CatmullRomCurve3(points.map(p=>V(...p)))
 part(new T.TubeGeometry(curve,30,r,8,false),c)
}
function sealRing(x,y,z,rx,rz,t,c){
 const g=new T.TorusGeometry(rx,t,8,36)
 g.scale(1,rz/rx,1);g.rotateX(pi/2);part(g,c,x,y,z)
}
// Changing elliptical sections fit the thigh, calf and ribs. Rows run from sole to crown.
function form(rows,c){
 const verts=[],ids=[],uv=[],n=32
 rows.forEach(([x,y,z,w,d],i)=>{
 for(let j=0;j<=n;j++){
 const a=2*pi*j/n
 verts.push(x+w*Math.cos(a),y,z+d*Math.sin(a));uv.push(j/n,i/(rows.length-1))
 if(i&&j){let k=i*(n+1)+j;ids.push(k-n-2,k-1,k,k-n-2,k,k-n-1)}
 }})
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(verts,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(ids);g.computeVertexNormals();part(g,c)
}
function knuckle(x,y,z,r,s){
 cyl([x-s*r*.82,y,z],[x+s*r*.82,y,z],r,seal)
 for(const [off,radius,c] of [[.86,.91,alloy],[.92,.73,carbon],[.96,.46,chrome],[.998,.31,seal]]){
 cyl([x+s*r*(off-.12),y,z],[x+s*r*off,y,z],radius*r,c)
 }
}
function boots(s){
 const x=.159*s
 plate(x,.201,-.064,.158,.068,.346,seal,.024)
 for(let i=0;i<6;i++)plate(x,.172,-.19+i*.05,.164,.023,.021,carbon,.006)
 form([[x,.22,-.064,.082,.162],[x,.271,-.066,.085,.164],[x,.317,-.046,.081,.123],[x,.364,.003,.069,.081]],carbon)
 plate(x,.275,-.159,.156,.075,.159,alloy,.036)
 for(let y of [.322,.353,.385])sealRing(x,y,0,.073,.09,.012,seal)
}
for(const s of [-1,1]){
 boots(s)
 const k=s*.148
 // A telescoping lateral strut joins the shin casting to the knee bearing.
 form([[.159*s,.378,0,.067,.078],[.16*s,.423,0,.078,.081],[.155*s,.57,.012,.093,.103],[k,.642,.01,.089,.09],[k,.671,-.004,.074,.077]],ceram)
 for(let y of [.402,.448,.616])sealRing(.155*s,y,0,.081,y>.5?.108:.09,.009,carbon)
 cyl([s*.243,.407,0],[s*.24,.58,0],.022,carbon)
 cyl([s*.24,.58,0],[s*.23,.707,0],.012,chrome)
 knuckle(k,.713,-.013,.092,s)
 plate(k,.714,-.105,.135,.13,.063,carbon,.028)
 plate(k,.727,-.14,.088,.075,.024,alloy,.011)
 form([[k,.77,-.01,.078,.078],[s*.149,.82,0,.093,.1],[s*.131,.984,.012,.113,.126],[s*.118,1.08,.01,.106,.117],[s*.11,1.125,0,.09,.103]],alloy)
 form([[s*.146,.843,-.016,.091,.096],[s*.13,.996,-.012,.108,.124],[s*.121,1.045,-.008,.104,.12]],ceram)
 for(let y of [.801,1.054])sealRing(s*(y>.9?.12:.15),y,0,y>.9?.11:.096,y>.9?.128:.108,.011,seal)
 plate(s*.21,.959,-.058,.055,.141,.091,carbon,.01,-s*.13)
 plate(s*.215,.98,-.107,.042,.045,.013,brass)
 knuckle(.17*s,1.143,.02,.093,s)
 // Shoulder, slightly abducted arms, forearm turned forward, independent gauntlet fingers.
 knuckle(.294*s,1.665,.006,.114,s)
 form([[s*.344,1.395,.01,.071,.069],[s*.34,1.498,0,.085,.093],[s*.308,1.628,0,.085,.091]],carbon)
 form([[s*.325,1.535,0,.091,.106],[s*.306,1.61,0,.102,.121],[s*.293,1.685,.01,.115,.12],[s*.277,1.736,0,.086,.094],[s*.27,1.75,0,.047,.062]],ceram)
 sealRing(.33*s,1.521,0,.09,.095,.01,brass)
 knuckle(.352*s,1.35,0,.079,s)
 cyl([.352*s,1.316,-.014],[.36*s,1.094,-.11],.085,ceram,.059)
 for(let t of [0,.04,.196,.229]){
 const p=h=>[s*.358,1.303-h,-.022-h*.429]
 cyl(p(t),p(t+.018),t<.1?.086:.069,t===.04?alloy:seal)
 }
 plate(s*.366,1.237,-.14,.095,.108,.044,carbon,.013)
 plate(s*.366,1.25,-.165,.066,.034,.007,alloy)
 plate(s*.358,1.012,-.129,.095,.126,.104,seal,.03)
 for(let j=0;j<4;j++){
 let x=s*(.32+j*.024)
 cyl([x,.99,-.156],[x,.922,-.167],.014,alloy)
 cyl([x,.922,-.167],[x-.013*s,.895,-.13],.013,seal)
 }
 cyl([s*.327,1.04,-.154],[s*.299,.975,-.186],.021,carbon)
 // Shoulder service connections run to the overhead manifold.
 hose([[s*.19,1.693,-.124],[s*.247,1.86,.038],[s*.438,1.99,.155],[s*.65,2.22,.22],[s*.67,2.57,.25]],.021,seal)
 hose([[s*.213,1.31,.067],[s*.246,1.426,.114],[s*.185,1.65,.188]],.024,carbon)
 cyl([s*.14,1.22,.19],[s*.14,1.702,.19],.082,alloy)
 for(let h of [1.28,1.6])sealRing(s*.14,h,.19,.083,.083,.012,seal)
}
form([[0,1.018,.012,.136,.11],[0,1.143,0,.218,.147],[0,1.23,0,.19,.144],[0,1.37,0,.17,.132],[0,1.46,0,.199,.143]],seal)
for(let j=0;j<6;j++)sealRing(0,1.205+j*.033,0,.193-j*.002,.14,.013,j===1?alloy:carbon)
form([[0,1.37,0,.182,.148],[0,1.411,0,.211,.169],[0,1.594,0,.26,.188],[0,1.71,0,.239,.174],[0,1.785,0,.171,.145]],ceram)
for(let s of [-1,1]){
 plate(s*.112,1.6,-.16,.174,.168,.059,alloy,.023,-s*.19)
 plate(s*.152,1.431,-.135,.049,.164,.049,carbon,.008,-s*.24)
 plate(s*.152,1.456,-.168,.052,.061,.023,brass)
 for(let j=0;j<3;j++)plate(s*.123,1.574+j*.026,-.192,.106,.012,.017,carbon,.004,-s*.19)
 cyl([s*.198,1.682,-.119],[s*.198,1.682,-.176],.046,carbon)
 cyl([s*.198,1.682,-.176],[s*.198,1.682,-.185],.033,chrome)
}
plate(0,1.179,-.144,.144,.081,.038,alloy)
plate(0,1.49,-.175,.147,.122,.059,carbon)
for(let j=0;j<4;j++)plate(-.046+j*.03,1.506,-.207,.019,.012,.008,j===3?brass:chrome)
for(let j=0;j<4;j++)sealRing(0,1.756+j*.019,0,.182,.168,.015,[carbon,chrome,seal,brass][j])
// A low, faceted faceplate, with a separate gasket, crown and side locks.
form([[0,1.8,0,.144,.146],[0,1.911,.024,.158,.162],[0,2.009,.022,.145,.14],[0,2.068,.021,.104,.108],[0,2.085,.016,.046,.059],[0,2.086,0,0,0]],alloy)
plate(0,1.934,-.098,.287,.231,.151,seal,.068)
plate(0,1.936,-.118,.267,.208,.134,chrome,.056)
plate(0,1.933,-.139,.255,.188,.111,0x06151e,.048)
for(let s of [-1,1]){
 knuckle(.142*s,1.924,.016,.054,s)
 plate(.124*s,1.869,-.132,.024,.057,.061,brass)
}
for(const [c,geos] of parts){
 const g=mergeGeometries(geos)
 const material=new T.MeshStandardMaterial({color:c,roughness:.44,metalness:.32})
 if(c===0x06151e)material.onBeforeCompile=shader=>{
 shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
 float horizon=dot(normal,normalize(vec3(.03,.76,.67)));
 outgoingLight+=vec3(.32,.64,.7)*(.035+.41*pow(max(0.,horizon),24.));
 #include <opaque_fragment>`)
 }
 const m=new T.Mesh(g,material);m.position.set(X,0,Z);scene.add(m)
}
for(const [a,y,c] of [[.91,2.54,0xc2f5ff],[-.87,1.95,0xffae70]]){
 const l=new T.PointLight(c,3.9,3.1);l.position.set(X+a,y,Z-.84);scene.add(l)
}
for(const s of [-1,1]){
 const x=X+s*.77
 box(x,1.35,Z+.27,.115,2.7,.206,iron)
 for(let y of [.15,.75,1.32,1.7,2.24,2.6])box(x,y,Z+.27,.23,.063,.3,dark)
 for(let y of [1.16,1.65]){
 bar([x,y,Z+.27],[X+s*.22,y,Z+.21],.043,edge)
 box(X+s*.2,y,Z+.18,.11,.102,.18,oxide)
 }
 bar([x,.1,Z-.5],[x,.68,Z+.27],.063,iron)
 bar([x,2.63,Z+.27],[x,2.63,Z-.95],.064,dark)
 lamp(x,2.54,Z-.84,.26,s<0,1.3)
 box(x,.072,Z-.14,.24,.144,1.64,iron)
}
box(X,2.65,Z+.27,1.72,.18,.26,dark)
stencil(X,2.65,Z+.126,'PS  07',.7,pi)
box(X,1.4,Z+.53,1.1,2.77,.12,dark)
