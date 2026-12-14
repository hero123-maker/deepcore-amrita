var cg=Object.create;var xd=Object.defineProperty;var lg=Object.getOwnPropertyDescriptor;var hg=Object.getOwnPropertyNames;var ug=Object.getPrototypeOf,fg=Object.prototype.hasOwnProperty;var er=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var _d=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var dg=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of hg(e))!fg.call(i,s)&&s!==t&&xd(i,s,{get:()=>e[s],enumerable:!(n=lg(e,s))||n.enumerable});return i};var yd=(i,e,t)=>(t=i!=null?cg(ug(i)):{},dg(e||!i||!i.__esModule?xd(t,"default",{value:i,enumerable:!0}):t,i));function ri(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]+"-"+vn[e&255]+vn[e>>8&255]+"-"+vn[e>>16&15|64]+vn[e>>24&255]+"-"+vn[t&63|128]+vn[t>>8&255]+"-"+vn[t>>16&255]+vn[t>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function it(i,e,t){return Math.max(e,Math.min(t,i))}function Lu(i,e){return(i%e+e)%e}function pg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function mg(i,e,t){return i!==e?(t-i)/(e-i):0}function ca(i,e,t){return(1-t)*i+t*e}function gg(i,e,t,n){return ca(i,e,1-Math.exp(-t*n))}function xg(i,e=1){return e-Math.abs(Lu(i,e*2)-e)}function _g(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function yg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function vg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Mg(i,e){return i+Math.random()*(e-i)}function bg(i){return i*(.5-Math.random())}function Sg(i){i!==void 0&&(vd=i);let e=vd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Tg(i){return i*aa}function wg(i){return i*ur}function Eg(i){return(i&i-1)===0&&i!==0}function Ag(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Rg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Cg(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*u,c*f,o*l);break;case"YZY":i.set(c*f,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*f,o*h,o*l);break;case"XZX":i.set(o*h,c*m,c*d,o*l);break;case"YXY":i.set(c*d,o*h,c*m,o*l);break;case"ZYZ":i.set(c*m,c*d,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function yi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function At(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}function Du(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ho(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Kp(){let i=ho("canvas");return i.style.display="block",i}function uo(i){i in bd||(bd[i]=!0,console.warn(i))}function Jp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Ig(){let i={enabled:!0,workingColorSpace:xn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Rt&&(s.r=cs(s.r),s.g=cs(s.g),s.b=cs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Rt&&(s.r=ao(s.r),s.g=ao(s.g),s.b=ao(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ys?ua:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return uo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return uo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[xn]:{primaries:e,whitePoint:n,transfer:ua,toXYZ:Sd,fromXYZ:Td,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Wt},outputColorSpaceConfig:{drawingBufferColorSpace:Wt}},[Wt]:{primaries:e,whitePoint:n,transfer:Rt,toXYZ:Sd,fromXYZ:Td,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Wt}}}),i}function cs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ao(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function wh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?rl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Ah(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){nr.fromArray(i,r);let o=s.x*Math.abs(nr.x)+s.y*Math.abs(nr.y)+s.z*Math.abs(nr.z),c=e.dot(nr),l=t.dot(nr),h=n.dot(nr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}function zh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function Gg(i,e,t,n,s,r,a,o){let c;if(e.side===Cn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Mi,o),c===null)return null;kc.copy(o),kc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(kc);return l<t.near||l>t.far?null:{distance:l,point:kc.clone(),object:i}}function zc(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,Uc),i.getVertexPosition(c,Fc),i.getVertexPosition(l,Oc);let h=Gg(i,e,t,n,Uc,Fc,Oc,Ud);if(h){let u=new F;as.getBarycoord(Ud,Uc,Fc,Oc,u),s&&(h.uv=as.getInterpolatedAttribute(s,o,c,l,u,new se)),r&&(h.uv1=as.getInterpolatedAttribute(r,o,c,l,u,new se)),a&&(h.normal=as.getInterpolatedAttribute(a,o,c,l,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new F,materialIndex:0};as.getNormal(Uc,Fc,Oc,f.normal),h.face=f,h.barycoord=u}return h}function Rr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function bn(i){let e={};for(let t=0;t<i.length;t++){let n=Rr(i[t]);for(let s in n)e[s]=n[s]}return e}function Wg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Nu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}function Gc(i,e,t,n,s,r){so.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ea.x=r*so.x-s*so.y,ea.y=s*so.x+r*so.y):ea.copy(so),i.copy(e),i.x+=ea.x,i.y+=ea.y,i.applyMatrix4(Qp)}function jc(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(hl.fromBufferAttribute(o,s),ul.fromBufferAttribute(o,r),t.distanceSqToSegment(hl,ul,Yh,Zd)>n)return;Yh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Yh);if(!(l<e.near||l>e.far))return{distance:l,point:Zd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}function Qd(i,e,t,n,s,r,a){let o=ru.distanceSqToPoint(i);if(o<t){let c=new F;ru.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}function Uu(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}function ep(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function e2(i,e){let t=1-i;return t*t*e}function t2(i,e){return 2*(1-i)*i*e}function n2(i,e){return i*i*e}function la(i,e,t,n){return e2(i,e)+t2(i,t)+n2(i,n)}function i2(i,e){let t=1-i;return t*t*t*e}function s2(i,e){let t=1-i;return 3*t*t*i*e}function r2(i,e){return 3*(1-i)*i*i*e}function o2(i,e){return i*i*i*e}function ha(i,e,t,n,s){return i2(i,e)+s2(i,t)+r2(i,n)+o2(i,s)}function a2(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=em(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=f2(i,e,r,t)),i.length>80*t){o=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=t;f<s;f+=t){let d=i[f],m=i[f+1];d<o&&(o=d),m<c&&(c=m),d>h&&(h=d),m>u&&(u=m)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return Na(r,a,t,o,c,l,0),a}function em(i,e,t,n,s){let r;if(s===S2(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=tp(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=tp(a/n|0,i[a],i[a+1],r);return r&&Mo(r,r.next)&&(Fa(r),r=r.next),r}function yr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Mo(t,t.next)||Xt(t.prev,t,t.next)===0)){if(Fa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Na(i,e,t,n,s,r,a){if(!i)return;!a&&r&&x2(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?l2(i,n,s,r):c2(i)){e.push(c.i,i.i,l.i),Fa(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=h2(yr(i),e),Na(i,e,t,n,s,r,2)):a===2&&u2(i,e,t,n,s,r):Na(yr(i),e,t,n,s,r,1);break}}}function c2(i){let e=i.prev,t=i,n=i.next;if(Xt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(s,r,a),u=Math.min(o,c,l),f=Math.max(s,r,a),d=Math.max(o,c,l),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&oa(s,o,r,c,a,l,m.x,m.y)&&Xt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function l2(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Xt(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,c,l),m=Math.min(h,u,f),_=Math.max(o,c,l),g=Math.max(h,u,f),p=ou(d,m,e,t,n),x=ou(_,g,e,t,n),y=i.prevZ,M=i.nextZ;for(;y&&y.z>=p&&M&&M.z<=x;){if(y.x>=d&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&oa(o,h,c,u,l,f,y.x,y.y)&&Xt(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=d&&M.x<=_&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&oa(o,h,c,u,l,f,M.x,M.y)&&Xt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&oa(o,h,c,u,l,f,y.x,y.y)&&Xt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=x;){if(M.x>=d&&M.x<=_&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&oa(o,h,c,u,l,f,M.x,M.y)&&Xt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function h2(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Mo(n,s)&&nm(n,t,t.next,s)&&Ua(n,s)&&Ua(s,n)&&(e.push(n.i,t.i,s.i),Fa(t),Fa(t.next),t=i=s),t=t.next}while(t!==i);return yr(t)}function u2(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&v2(a,o)){let c=im(a,o);a=yr(a,a.next),c=yr(c,c.next),Na(a,e,t,n,s,r,0),Na(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function f2(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=em(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(y2(l))}s.sort(d2);for(let r=0;r<s.length;r++)t=p2(s[r],t);return t}function d2(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function p2(i,e){let t=m2(i,e);if(!t)return e;let n=im(t,i);return yr(n,n.next),yr(t,t.next)}function m2(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Mo(i,t))return t;do{if(Mo(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&tm(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Ua(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&g2(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function g2(i,e){return Xt(i.prev,i,e.prev)<0&&Xt(e.next,i,i.next)<0}function x2(i,e,t,n){let s=i;do s.z===0&&(s.z=ou(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,_2(s)}function _2(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function ou(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function y2(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function tm(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function oa(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&tm(i,e,t,n,s,r,a,o)}function v2(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!M2(i,e)&&(Ua(i,e)&&Ua(e,i)&&b2(i,e)&&(Xt(i.prev,i,e.prev)||Xt(i,e.prev,e))||Mo(i,e)&&Xt(i.prev,i,i.next)>0&&Xt(e.prev,e,e.next)>0)}function Xt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Mo(i,e){return i.x===e.x&&i.y===e.y}function nm(i,e,t,n){let s=Qc(Xt(i,e,t)),r=Qc(Xt(i,e,n)),a=Qc(Xt(t,n,i)),o=Qc(Xt(t,n,e));return!!(s!==r&&a!==o||s===0&&$c(i,t,e)||r===0&&$c(i,n,e)||a===0&&$c(t,i,n)||o===0&&$c(t,e,n))}function $c(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Qc(i){return i>0?1:i<0?-1:0}function M2(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&nm(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ua(i,e){return Xt(i.prev,i,i.next)<0?Xt(i,e,i.next)>=0&&Xt(i,i.prev,e)>=0:Xt(i,e,i.prev)<0||Xt(i,i.next,e)<0}function b2(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function im(i,e){let t=au(i.i,i.x,i.y),n=au(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function tp(i,e,t,n){let s=au(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Fa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function au(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function S2(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}function np(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function ip(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}function w2(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function el(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function E2(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function A2(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function sp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function sm(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}function R2(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Fi;case"vector":case"vector2":case"vector3":case"vector4":return Bi;case"color":return Oa;case"quaternion":return Oi;case"bool":case"boolean":return ds;case"string":return ps}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function C2(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=R2(i.type);if(i.times===void 0){let t=[],n=[];sm(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}function Bu(i,e,t,n){let s=B2(n);switch(t){case wu:return i*e;case Ao:return i*e/s.components*s.byteLength;case zl:return i*e/s.components*s.byteLength;case Au:return i*e*2/s.components*s.byteLength;case Vl:return i*e*2/s.components*s.byteLength;case Eu:return i*e*3/s.components*s.byteLength;case Qn:return i*e*4/s.components*s.byteLength;case Hl:return i*e*4/s.components*s.byteLength;case Xa:case qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ya:case ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wl:case ql:return Math.max(i,16)*Math.max(e,8)/4;case Gl:case Xl:return Math.max(i,8)*Math.max(e,8)/2;case Yl:case jl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Zl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Kl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Jl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case $l:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ql:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case e0:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case t0:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case n0:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case i0:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case s0:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case r0:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case o0:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case a0:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case c0:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case l0:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case h0:case u0:case f0:return Math.ceil(i/4)*Math.ceil(e/4)*16;case d0:case p0:return Math.ceil(i/4)*Math.ceil(e/4)*8;case m0:case g0:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function B2(i){switch(i){case Ti:case Mu:return{byteLength:1,components:1};case To:case bu:case Vs:return{byteLength:2,components:1};case Bl:case kl:return{byteLength:2,components:4};case zs:case Ol:case ai:return{byteLength:4,components:1};case Su:case Tu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}var cp,pu,lp,mu,hp,zi,Mi,Cn,Hn,xs,ar,ks,gu,xu,up,Ns,fp,dp,pp,mp,gp,xp,_p,yp,nl,il,vp,Mp,bp,Sp,Tp,wp,Ep,Ap,Rp,Al,Rl,Cl,cr,Il,Pl,Ll,Dl,_u,Cp,Ip,_s,Pp,Lp,Dp,Np,Up,Fp,Op,eu,Bp,yu,wr,Er,Nl,Ul,Wa,Ni,Li,co,gn,Fl,Ar,sn,So,Si,vu,Ti,Mu,bu,To,Ol,zs,ai,Vs,Bl,kl,wo,Su,Tu,wu,Eu,Qn,lo,Eo,Ao,zl,Au,Vl,Hl,Xa,qa,Ya,ja,Gl,Wl,Xl,ql,Yl,jl,Zl,Kl,Jl,$l,Ql,e0,t0,n0,i0,s0,r0,o0,a0,c0,l0,h0,u0,f0,d0,p0,m0,g0,lr,hr,tl,tu,nu,iu,kp,Ru,Za,Ro,zp,Vp,Cu,Hp,ys,Wt,xn,ua,Rt,rr,su,Gp,Wp,Xp,Iu,qp,Yp,jp,Zp,sl,Pu,vi,fa,ls,vn,vd,aa,ur,en,se,rn,F,Sh,Md,et,Th,bd,Sd,Td,ut,Gr,rl,Pg,fo,Lg,Eh,on,ot,ol,Bn,da,al,Kn,ts,gi,wc,Wr,Xr,qr,Rs,Cs,tr,Zo,Ec,Ac,nr,Dg,Ko,Rh,kn,ns,Ch,Rc,Is,Ih,Cc,Ph,fr,We,Yr,xi,Ng,Ug,Ps,Ic,jn,wd,Ed,Jn,pa,Fg,Ad,jr,is,Pc,Jo,Og,Bg,Rd,Cd,Id,Pd,kg,Zr,Lh,kt,_i,ss,Dh,rs,Kr,Jr,Ld,Nh,Uh,Fh,Oh,Bh,kh,as,$p,Ls,Lc,Ee,Mn,zg,An,Jt,nn,Dc,Vg,Bt,ma,ga,at,Hg,ii,Vh,$r,Zn,$o,hn,Nt,Dd,ir,Nc,Nd,Uc,Fc,Oc,Hh,Bc,Ud,kc,$e,un,x0,Xg,qg,zt,xa,Ds,Fd,Od,Kt,Qr,eo,cl,_a,ll,gt,Yg,po,ya,dr,pr,En,Us,mo,to,Qo,no,io,so,ea,Qp,Vc,ta,Hc,Bd,Gh,kd,va,zd,Vd,Hd,jg,Gd,Wc,Wh,Wd,Xh,Ma,go,hs,Xd,Zg,ba,Fs,ro,qd,Xc,Yd,Kg,na,ia,mr,qh,Jg,$g,si,sr,Qg,qc,xo,_o,hl,ul,jd,sa,Yc,Yh,Zd,gr,Kd,Jd,Sa,Ta,yo,$d,ru,Zc,Kc,xr,oi,_r,wa,Rn,Ea,fl,Aa,$n,vo,dl,Jc,jh,Zh,Kh,us,Ra,pl,Ca,ml,Ia,Pa,La,gl,xl,Da,bi,cu,or,Ui,T2,vr,fn,Mr,Os,Bs,Qt,zn,_l,yl,fs,vl,Ml,bl,Vn,ds,Oa,Fi,Sl,Oi,ps,Bi,Ba,Di,Tl,rm,ki,os,lu,bo,oo,wl,ka,br,za,Jh,rp,op,Va,hu,Ha,ap,ra,$h,uu,Sr,ms,fu,Tr,gs,Qh,Ga,El,Fu,I2,Ou,P2,L2,D2,N2,U2,F2,O2,du,Pt,wM,ku=er(()=>{cp=0,pu=1,lp=2,mu=1,hp=2,zi=3,Mi=0,Cn=1,Hn=2,xs=0,ar=1,ks=2,gu=3,xu=4,up=5,Ns=100,fp=101,dp=102,pp=103,mp=104,gp=200,xp=201,_p=202,yp=203,nl=204,il=205,vp=206,Mp=207,bp=208,Sp=209,Tp=210,wp=211,Ep=212,Ap=213,Rp=214,Al=0,Rl=1,Cl=2,cr=3,Il=4,Pl=5,Ll=6,Dl=7,_u=0,Cp=1,Ip=2,_s=0,Pp=1,Lp=2,Dp=3,Np=4,Up=5,Fp=6,Op=7,eu="attached",Bp="detached",yu=300,wr=301,Er=302,Nl=303,Ul=304,Wa=306,Ni=1e3,Li=1001,co=1002,gn=1003,Fl=1004,Ar=1005,sn=1006,So=1007,Si=1008,vu=1008,Ti=1009,Mu=1010,bu=1011,To=1012,Ol=1013,zs=1014,ai=1015,Vs=1016,Bl=1017,kl=1018,wo=1020,Su=35902,Tu=35899,wu=1021,Eu=1022,Qn=1023,lo=1026,Eo=1027,Ao=1028,zl=1029,Au=1030,Vl=1031,Hl=1033,Xa=33776,qa=33777,Ya=33778,ja=33779,Gl=35840,Wl=35841,Xl=35842,ql=35843,Yl=36196,jl=37492,Zl=37496,Kl=37808,Jl=37809,$l=37810,Ql=37811,e0=37812,t0=37813,n0=37814,i0=37815,s0=37816,r0=37817,o0=37818,a0=37819,c0=37820,l0=37821,h0=36492,u0=36494,f0=36495,d0=36283,p0=36284,m0=36285,g0=36286,lr=2300,hr=2301,tl=2302,tu=2400,nu=2401,iu=2402,kp=2500,Ru=0,Za=1,Ro=2,zp=3200,Vp=3201,Cu=0,Hp=1,ys="",Wt="srgb",xn="srgb-linear",ua="linear",Rt="srgb",rr=7680,su=519,Gp=512,Wp=513,Xp=514,Iu=515,qp=516,Yp=517,jp=518,Zp=519,sl=35044,Pu="300 es",vi=2e3,fa=2001,ls=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],vd=1234567,aa=Math.PI/180,ur=180/Math.PI;en={DEG2RAD:aa,RAD2DEG:ur,generateUUID:ri,clamp:it,euclideanModulo:Lu,mapLinear:pg,inverseLerp:mg,lerp:ca,damp:gg,pingpong:xg,smoothstep:_g,smootherstep:yg,randInt:vg,randFloat:Mg,randFloatSpread:bg,seededRandom:Sg,degToRad:Tg,radToDeg:wg,isPowerOfTwo:Eg,ceilPowerOfTwo:Ag,floorPowerOfTwo:Rg,setQuaternionFromProperEuler:Cg,normalize:At,denormalize:yi},se=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],m=r[a+2],_=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=_;return}if(u!==_||c!==f||l!==d||h!==m){let g=1-o,p=c*f+l*d+h*m+u*_,x=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let A=Math.sqrt(y),C=Math.atan2(A,p*x);g=Math.sin(g*C)/A,o=Math.sin(o*C)/A}let M=o*x;if(c=c*g+f*M,l=l*g+d*M,h=h*g+m*M,u=u*g+_*M,g===1-o){let A=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=A,l*=A,h*=A,u*=A}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return e[t]=o*m+h*u+c*d-l*f,e[t+1]=c*m+h*f+l*u-o*d,e[t+2]=l*m+h*d+o*f-c*u,e[t+3]=h*m-o*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),f=c(n/2),d=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Md.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Md.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Sh.copy(this).projectOnVector(e),this.sub(Sh)}reflect(e){return this.sub(Sh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sh=new F,Md=new rn,et=class i{constructor(e,t,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],_=s[0],g=s[3],p=s[6],x=s[1],y=s[4],M=s[7],A=s[2],C=s[5],S=s[8];return r[0]=a*_+o*x+c*A,r[3]=a*g+o*y+c*C,r[6]=a*p+o*M+c*S,r[1]=l*_+h*x+u*A,r[4]=l*g+h*y+u*C,r[7]=l*p+h*M+u*S,r[2]=f*_+d*x+m*A,r[5]=f*g+d*y+m*C,r[8]=f*p+d*M+m*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,m=t*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=u*_,e[1]=(s*l-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=f*_,e[4]=(h*t-s*c)*_,e[5]=(s*r-o*t)*_,e[6]=d*_,e[7]=(n*c-l*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Th.makeScale(e,t)),this}rotate(e){return this.premultiply(Th.makeRotation(-e)),this}translate(e,t){return this.premultiply(Th.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Th=new et;bd={};Sd=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Td=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ut=Ig();rl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Gr===void 0&&(Gr=ho("canvas")),Gr.width=e.width,Gr.height=e.height;let s=Gr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Gr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ho("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=cs(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(cs(t[n]/255)*255):t[n]=cs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Pg=0,fo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=ri(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(wh(s[a].image)):r.push(wh(s[a]))}else r=wh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};Lg=0,Eh=new F,on=class i extends ls{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Li,s=Li,r=sn,a=Si,o=Qn,c=Ti,l=i.DEFAULT_ANISOTROPY,h=ys){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lg++}),this.uuid=ri(),this.name="",this.source=new fo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Eh).x}get height(){return this.source.getSize(Eh).y}get depth(){return this.source.getSize(Eh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ni:e.x=e.x-Math.floor(e.x);break;case Li:e.x=e.x<0?0:1;break;case co:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ni:e.y=e.y-Math.floor(e.y);break;case Li:e.y=e.y<0?0:1;break;case co:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=yu;on.DEFAULT_ANISOTROPY=1;ot=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],_=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,M=(d+1)/2,A=(p+1)/2,C=(h+f)/4,S=(u+_)/4,T=(m+g)/4;return y>M&&y>A?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=C/n,r=S/n):M>A?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=C/s,r=T/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=S/r,s=T/r),this.set(n,s,r,t),this}let x=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(u-_)/x,this.z=(f-h)/x,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ol=class extends ls{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new on(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:sn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new fo(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bn=class extends ol{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},da=class extends on{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},al=class extends on{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Kn=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,gi):gi.fromBufferAttribute(r,a),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wc.copy(n.boundingBox)),wc.applyMatrix4(e.matrixWorld),this.union(wc)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zo),Ec.subVectors(this.max,Zo),Wr.subVectors(e.a,Zo),Xr.subVectors(e.b,Zo),qr.subVectors(e.c,Zo),Rs.subVectors(Xr,Wr),Cs.subVectors(qr,Xr),tr.subVectors(Wr,qr);let t=[0,-Rs.z,Rs.y,0,-Cs.z,Cs.y,0,-tr.z,tr.y,Rs.z,0,-Rs.x,Cs.z,0,-Cs.x,tr.z,0,-tr.x,-Rs.y,Rs.x,0,-Cs.y,Cs.x,0,-tr.y,tr.x,0];return!Ah(t,Wr,Xr,qr,Ec)||(t=[1,0,0,0,1,0,0,0,1],!Ah(t,Wr,Xr,qr,Ec))?!1:(Ac.crossVectors(Rs,Cs),t=[Ac.x,Ac.y,Ac.z],Ah(t,Wr,Xr,qr,Ec))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ts[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ts[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ts[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ts[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ts[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ts[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ts[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ts[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ts),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ts=[new F,new F,new F,new F,new F,new F,new F,new F],gi=new F,wc=new Kn,Wr=new F,Xr=new F,qr=new F,Rs=new F,Cs=new F,tr=new F,Zo=new F,Ec=new F,Ac=new F,nr=new F;Dg=new Kn,Ko=new F,Rh=new F,kn=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Dg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ko.subVectors(e,this.center);let t=Ko.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ko,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Rh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ko.copy(e.center).add(Rh)),this.expandByPoint(Ko.copy(e.center).sub(Rh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ns=new F,Ch=new F,Rc=new F,Is=new F,Ih=new F,Cc=new F,Ph=new F,fr=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ns)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ns.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ns.copy(this.origin).addScaledVector(this.direction,t),ns.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ch.copy(e).add(t).multiplyScalar(.5),Rc.copy(t).sub(e).normalize(),Is.copy(this.origin).sub(Ch);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Rc),o=Is.dot(this.direction),c=-Is.dot(Rc),l=Is.lengthSq(),h=Math.abs(1-a*a),u,f,d,m;if(h>0)if(u=a*c-o,f=a*o-c,m=r*h,u>=0)if(f>=-m)if(f<=m){let _=1/h;u*=_,f*=_,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ch).addScaledVector(Rc,f),d}intersectSphere(e,t){ns.subVectors(e.center,this.origin);let n=ns.dot(this.direction),s=ns.dot(ns)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ns)!==null}intersectTriangle(e,t,n,s,r){Ih.subVectors(t,e),Cc.subVectors(n,e),Ph.crossVectors(Ih,Cc);let a=this.direction.dot(Ph),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Is.subVectors(this.origin,e);let c=o*this.direction.dot(Cc.crossVectors(Is,Cc));if(c<0)return null;let l=o*this.direction.dot(Ih.cross(Is));if(l<0||c+l>a)return null;let h=-o*Is.dot(Ph);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},We=class i{constructor(e,t,n,s,r,a,o,c,l,h,u,f,d,m,_,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,f,d,m,_,g)}set(e,t,n,s,r,a,o,c,l,h,u,f,d,m,_,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Yr.setFromMatrixColumn(e,0).length(),r=1/Yr.setFromMatrixColumn(e,1).length(),a=1/Yr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*u,m=o*h,_=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+m*l,t[5]=f-_*l,t[9]=-o*c,t[2]=_-f*l,t[6]=m+d*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,m=l*h,_=l*u;t[0]=f+_*o,t[4]=m*o-d,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-m,t[6]=_+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,m=l*h,_=l*u;t[0]=f-_*o,t[4]=-a*u,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*h,t[9]=_-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*h,d=a*u,m=o*h,_=o*u;t[0]=c*h,t[4]=m*l-d,t[8]=f*l+_,t[1]=c*u,t[5]=_*l+f,t[9]=d*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,d=a*l,m=o*c,_=o*l;t[0]=c*h,t[4]=_-f*u,t[8]=m*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=d*u+m,t[10]=f-_*u}else if(e.order==="XZY"){let f=a*c,d=a*l,m=o*c,_=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+_,t[5]=a*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=o*h,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ng,e,Ug)}lookAt(e,t,n){let s=this.elements;return jn.subVectors(e,t),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),Ps.crossVectors(n,jn),Ps.lengthSq()===0&&(Math.abs(n.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),Ps.crossVectors(n,jn)),Ps.normalize(),Ic.crossVectors(jn,Ps),s[0]=Ps.x,s[4]=Ic.x,s[8]=jn.x,s[1]=Ps.y,s[5]=Ic.y,s[9]=jn.y,s[2]=Ps.z,s[6]=Ic.z,s[10]=jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],_=n[6],g=n[10],p=n[14],x=n[3],y=n[7],M=n[11],A=n[15],C=s[0],S=s[4],T=s[8],v=s[12],b=s[1],U=s[5],B=s[9],G=s[13],W=s[2],Z=s[6],Y=s[10],le=s[14],K=s[3],ye=s[7],we=s[11],Ce=s[15];return r[0]=a*C+o*b+c*W+l*K,r[4]=a*S+o*U+c*Z+l*ye,r[8]=a*T+o*B+c*Y+l*we,r[12]=a*v+o*G+c*le+l*Ce,r[1]=h*C+u*b+f*W+d*K,r[5]=h*S+u*U+f*Z+d*ye,r[9]=h*T+u*B+f*Y+d*we,r[13]=h*v+u*G+f*le+d*Ce,r[2]=m*C+_*b+g*W+p*K,r[6]=m*S+_*U+g*Z+p*ye,r[10]=m*T+_*B+g*Y+p*we,r[14]=m*v+_*G+g*le+p*Ce,r[3]=x*C+y*b+M*W+A*K,r[7]=x*S+y*U+M*Z+A*ye,r[11]=x*T+y*B+M*Y+A*we,r[15]=x*v+y*G+M*le+A*Ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],_=e[7],g=e[11],p=e[15];return m*(+r*c*u-s*l*u-r*o*f+n*l*f+s*o*d-n*c*d)+_*(+t*c*d-t*l*f+r*a*f-s*a*d+s*l*h-r*c*h)+g*(+t*l*u-t*o*d-r*a*u+n*a*d+r*o*h-n*l*h)+p*(-s*o*h-t*c*u+t*o*f+s*a*u-n*a*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],_=e[13],g=e[14],p=e[15],x=u*g*l-_*f*l+_*c*d-o*g*d-u*c*p+o*f*p,y=m*f*l-h*g*l-m*c*d+a*g*d+h*c*p-a*f*p,M=h*_*l-m*u*l+m*o*d-a*_*d-h*o*p+a*u*p,A=m*u*c-h*_*c-m*o*f+a*_*f+h*o*g-a*u*g,C=t*x+n*y+s*M+r*A;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/C;return e[0]=x*S,e[1]=(_*f*r-u*g*r-_*s*d+n*g*d+u*s*p-n*f*p)*S,e[2]=(o*g*r-_*c*r+_*s*l-n*g*l-o*s*p+n*c*p)*S,e[3]=(u*c*r-o*f*r-u*s*l+n*f*l+o*s*d-n*c*d)*S,e[4]=y*S,e[5]=(h*g*r-m*f*r+m*s*d-t*g*d-h*s*p+t*f*p)*S,e[6]=(m*c*r-a*g*r-m*s*l+t*g*l+a*s*p-t*c*p)*S,e[7]=(a*f*r-h*c*r+h*s*l-t*f*l-a*s*d+t*c*d)*S,e[8]=M*S,e[9]=(m*u*r-h*_*r-m*n*d+t*_*d+h*n*p-t*u*p)*S,e[10]=(a*_*r-m*o*r+m*n*l-t*_*l-a*n*p+t*o*p)*S,e[11]=(h*o*r-a*u*r-h*n*l+t*u*l+a*n*d-t*o*d)*S,e[12]=A*S,e[13]=(h*_*s-m*u*s+m*n*f-t*_*f-h*n*g+t*u*g)*S,e[14]=(m*o*s-a*_*s-m*n*c+t*_*c+a*n*g-t*o*g)*S,e[15]=(a*u*s-h*o*s+h*n*c-t*u*c-a*n*f+t*o*f)*S,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,m=r*u,_=a*h,g=a*u,p=o*u,x=c*l,y=c*h,M=c*u,A=n.x,C=n.y,S=n.z;return s[0]=(1-(_+p))*A,s[1]=(d+M)*A,s[2]=(m-y)*A,s[3]=0,s[4]=(d-M)*C,s[5]=(1-(f+p))*C,s[6]=(g+x)*C,s[7]=0,s[8]=(m+y)*S,s[9]=(g-x)*S,s[10]=(1-(f+_))*S,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Yr.set(s[0],s[1],s[2]).length(),a=Yr.set(s[4],s[5],s[6]).length(),o=Yr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],xi.copy(this);let l=1/r,h=1/a,u=1/o;return xi.elements[0]*=l,xi.elements[1]*=l,xi.elements[2]*=l,xi.elements[4]*=h,xi.elements[5]*=h,xi.elements[6]*=h,xi.elements[8]*=u,xi.elements[9]*=u,xi.elements[10]*=u,t.setFromRotationMatrix(xi),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=vi,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),m,_;if(c)m=r/(a-r),_=a*r/(a-r);else if(o===vi)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===fa)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=vi,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),m,_;if(c)m=1/(a-r),_=a/(a-r);else if(o===vi)m=-2/(a-r),_=-(a+r)/(a-r);else if(o===fa)m=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Yr=new F,xi=new We,Ng=new F(0,0,0),Ug=new F(1,1,1),Ps=new F,Ic=new F,jn=new F,wd=new We,Ed=new rn,Jn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-it(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(it(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-it(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(it(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ed.setFromEuler(this),this.setFromQuaternion(Ed,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jn.DEFAULT_ORDER="XYZ";pa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Fg=0,Ad=new F,jr=new rn,is=new We,Pc=new F,Jo=new F,Og=new F,Bg=new rn,Rd=new F(1,0,0),Cd=new F(0,1,0),Id=new F(0,0,1),Pd={type:"added"},kg={type:"removed"},Zr={type:"childadded",child:null},Lh={type:"childremoved",child:null},kt=class i extends ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new Jn,n=new rn,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new We},normalMatrix:{value:new et}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return jr.setFromAxisAngle(e,t),this.quaternion.multiply(jr),this}rotateOnWorldAxis(e,t){return jr.setFromAxisAngle(e,t),this.quaternion.premultiply(jr),this}rotateX(e){return this.rotateOnAxis(Rd,e)}rotateY(e){return this.rotateOnAxis(Cd,e)}rotateZ(e){return this.rotateOnAxis(Id,e)}translateOnAxis(e,t){return Ad.copy(e).applyQuaternion(this.quaternion),this.position.add(Ad.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Rd,e)}translateY(e){return this.translateOnAxis(Cd,e)}translateZ(e){return this.translateOnAxis(Id,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(is.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Pc.copy(e):Pc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Jo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?is.lookAt(Jo,Pc,this.up):is.lookAt(Pc,Jo,this.up),this.quaternion.setFromRotationMatrix(is),s&&(is.extractRotation(s.matrixWorld),jr.setFromRotationMatrix(is),this.quaternion.premultiply(jr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pd),Zr.child=e,this.dispatchEvent(Zr),Zr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(kg),Lh.child=e,this.dispatchEvent(Lh),Lh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),is.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),is.multiply(e.parent.matrixWorld)),e.applyMatrix4(is),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pd),Zr.child=e,this.dispatchEvent(Zr),Zr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jo,e,Og),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jo,Bg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};kt.DEFAULT_UP=new F(0,1,0);kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;_i=new F,ss=new F,Dh=new F,rs=new F,Kr=new F,Jr=new F,Ld=new F,Nh=new F,Uh=new F,Fh=new F,Oh=new ot,Bh=new ot,kh=new ot,as=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),_i.subVectors(e,t),s.cross(_i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){_i.subVectors(s,t),ss.subVectors(n,t),Dh.subVectors(e,t);let a=_i.dot(_i),o=_i.dot(ss),c=_i.dot(Dh),l=ss.dot(ss),h=ss.dot(Dh),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-o*h)*f,m=(a*h-o*c)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,rs)===null?!1:rs.x>=0&&rs.y>=0&&rs.x+rs.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,rs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,rs.x),c.addScaledVector(a,rs.y),c.addScaledVector(o,rs.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Oh.setScalar(0),Bh.setScalar(0),kh.setScalar(0),Oh.fromBufferAttribute(e,t),Bh.fromBufferAttribute(e,n),kh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Oh,r.x),a.addScaledVector(Bh,r.y),a.addScaledVector(kh,r.z),a}static isFrontFacing(e,t,n,s){return _i.subVectors(n,t),ss.subVectors(e,t),_i.cross(ss).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),ss.subVectors(this.a,this.b),_i.cross(ss).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Kr.subVectors(s,n),Jr.subVectors(r,n),Nh.subVectors(e,n);let c=Kr.dot(Nh),l=Jr.dot(Nh);if(c<=0&&l<=0)return t.copy(n);Uh.subVectors(e,s);let h=Kr.dot(Uh),u=Jr.dot(Uh);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Kr,a);Fh.subVectors(e,r);let d=Kr.dot(Fh),m=Jr.dot(Fh);if(m>=0&&d<=m)return t.copy(r);let _=d*l-c*m;if(_<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(Jr,o);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return Ld.subVectors(r,s),o=(u-h)/(u-h+(d-m)),t.copy(s).addScaledVector(Ld,o);let p=1/(g+_+f);return a=_*p,o=f*p,t.copy(n).addScaledVector(Kr,a).addScaledVector(Jr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},$p={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ls={h:0,s:0,l:0},Lc={h:0,s:0,l:0};Ee=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ut.workingColorSpace){if(e=Lu(e,1),t=it(t,0,1),n=it(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=zh(a,r,e+1/3),this.g=zh(a,r,e),this.b=zh(a,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=Wt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wt){let n=$p[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=cs(e.r),this.g=cs(e.g),this.b=cs(e.b),this}copyLinearToSRGB(e){return this.r=ao(e.r),this.g=ao(e.g),this.b=ao(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return ut.workingToColorSpace(Mn.copy(this),e),Math.round(it(Mn.r*255,0,255))*65536+Math.round(it(Mn.g*255,0,255))*256+Math.round(it(Mn.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(Mn.copy(this),t);let n=Mn.r,s=Mn.g,r=Mn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(Mn.copy(this),t),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=Wt){ut.workingToColorSpace(Mn.copy(this),e);let t=Mn.r,n=Mn.g,s=Mn.b;return e!==Wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ls),this.setHSL(Ls.h+e,Ls.s+t,Ls.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ls),e.getHSL(Lc);let n=ca(Ls.h,Lc.h,t),s=ca(Ls.s,Lc.s,t),r=ca(Ls.l,Lc.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new Ee;Ee.NAMES=$p;zg=0,An=class extends ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=ri(),this.name="",this.type="Material",this.blending=ar,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nl,this.blendDst=il,this.blendEquation=Ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ee(0,0,0),this.blendAlpha=0,this.depthFunc=cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=su,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rr,this.stencilZFail=rr,this.stencilZPass=rr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ar&&(n.blending=this.blending),this.side!==Mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==nl&&(n.blendSrc=this.blendSrc),this.blendDst!==il&&(n.blendDst=this.blendDst),this.blendEquation!==Ns&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==cr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==su&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==rr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==rr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==rr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Jt=class extends An{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=_u,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},nn=new F,Dc=new se,Vg=0,Bt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=sl,this.updateRanges=[],this.gpuType=ai,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Dc.fromBufferAttribute(this,t),Dc.applyMatrix3(e),this.setXY(t,Dc.x,Dc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix3(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=yi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=At(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=yi(t,this.array)),t}setX(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=yi(t,this.array)),t}setY(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=yi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=yi(t,this.array)),t}setW(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),n=At(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),n=At(n,this.array),s=At(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),n=At(n,this.array),s=At(s,this.array),r=At(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==sl&&(e.usage=this.usage),e}},ma=class extends Bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ga=class extends Bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},at=class extends Bt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Hg=0,ii=new We,Vh=new kt,$r=new F,Zn=new Kn,$o=new Kn,hn=new F,Nt=class i extends ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hg++}),this.uuid=ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Du(e)?ga:ma)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new et().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,t,n){return ii.makeTranslation(e,t,n),this.applyMatrix4(ii),this}scale(e,t,n){return ii.makeScale(e,t,n),this.applyMatrix4(ii),this}lookAt(e){return Vh.lookAt(e),Vh.updateMatrix(),this.applyMatrix4(Vh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($r).negate(),this.translate($r.x,$r.y,$r.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new at(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Zn.setFromBufferAttribute(r),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,Zn.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(Zn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];$o.setFromBufferAttribute(o),this.morphTargetsRelative?(hn.addVectors(Zn.min,$o.min),Zn.expandByPoint(hn),hn.addVectors(Zn.max,$o.max),Zn.expandByPoint(hn)):(Zn.expandByPoint($o.min),Zn.expandByPoint($o.max))}Zn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)hn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(hn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)hn.fromBufferAttribute(o,l),c&&($r.fromBufferAttribute(e,l),hn.add($r)),s=Math.max(s,n.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Bt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let T=0;T<n.count;T++)o[T]=new F,c[T]=new F;let l=new F,h=new F,u=new F,f=new se,d=new se,m=new se,_=new F,g=new F;function p(T,v,b){l.fromBufferAttribute(n,T),h.fromBufferAttribute(n,v),u.fromBufferAttribute(n,b),f.fromBufferAttribute(r,T),d.fromBufferAttribute(r,v),m.fromBufferAttribute(r,b),h.sub(l),u.sub(l),d.sub(f),m.sub(f);let U=1/(d.x*m.y-m.x*d.y);isFinite(U)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(U),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(U),o[T].add(_),o[v].add(_),o[b].add(_),c[T].add(g),c[v].add(g),c[b].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let T=0,v=x.length;T<v;++T){let b=x[T],U=b.start,B=b.count;for(let G=U,W=U+B;G<W;G+=3)p(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let y=new F,M=new F,A=new F,C=new F;function S(T){A.fromBufferAttribute(s,T),C.copy(A);let v=o[T];y.copy(v),y.sub(A.multiplyScalar(A.dot(v))).normalize(),M.crossVectors(C,v);let U=M.dot(c[T])<0?-1:1;a.setXYZW(T,y.x,y.y,y.z,U)}for(let T=0,v=x.length;T<v;++T){let b=x[T],U=b.start,B=b.count;for(let G=U,W=U+B;G<W;G+=3)S(e.getX(G+0)),S(e.getX(G+1)),S(e.getX(G+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new F,r=new F,a=new F,o=new F,c=new F,l=new F,h=new F,u=new F;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),_=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)hn.fromBufferAttribute(e,t),hn.normalize(),e.setXYZ(t,hn.x,hn.y,hn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),d=0,m=0;for(let _=0,g=c.length;_<g;_++){o.isInterleavedBufferAttribute?d=c[_]*o.data.stride+o.offset:d=c[_]*h;for(let p=0;p<h;p++)f[m++]=l[d++]}return new Bt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dd=new We,ir=new fr,Nc=new kn,Nd=new F,Uc=new F,Fc=new F,Oc=new F,Hh=new F,Bc=new F,Ud=new F,kc=new F,$e=class extends kt{constructor(e=new Nt,t=new Jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Bc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Hh.fromBufferAttribute(u,e),a?Bc.addScaledVector(Hh,h):Bc.addScaledVector(Hh.sub(t),h))}t.add(Bc)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Nc.copy(n.boundingSphere),Nc.applyMatrix4(r),ir.copy(e.ray).recast(e.near),!(Nc.containsPoint(ir.origin)===!1&&(ir.intersectSphere(Nc,Nd)===null||ir.origin.distanceToSquared(Nd)>(e.far-e.near)**2))&&(Dd.copy(r).invert(),ir.copy(e.ray).applyMatrix4(Dd),!(n.boundingBox!==null&&ir.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ir)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=f.length;m<_;m++){let g=f[m],p=a[g.materialIndex],x=Math.max(g.start,d.start),y=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let M=x,A=y;M<A;M+=3){let C=o.getX(M),S=o.getX(M+1),T=o.getX(M+2);s=zc(this,p,e,n,l,h,u,C,S,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){let x=o.getX(g),y=o.getX(g+1),M=o.getX(g+2);s=zc(this,a,e,n,l,h,u,x,y,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,_=f.length;m<_;m++){let g=f[m],p=a[g.materialIndex],x=Math.max(g.start,d.start),y=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let M=x,A=y;M<A;M+=3){let C=M,S=M+1,T=M+2;s=zc(this,p,e,n,l,h,u,C,S,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){let x=g,y=g+1,M=g+2;s=zc(this,a,e,n,l,h,u,x,y,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};un=class i extends Nt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(u,2));function m(_,g,p,x,y,M,A,C,S,T,v){let b=M/S,U=A/T,B=M/2,G=A/2,W=C/2,Z=S+1,Y=T+1,le=0,K=0,ye=new F;for(let we=0;we<Y;we++){let Ce=we*U-G;for(let Qe=0;Qe<Z;Qe++){let mt=Qe*b-B;ye[_]=mt*x,ye[g]=Ce*y,ye[p]=W,l.push(ye.x,ye.y,ye.z),ye[_]=0,ye[g]=0,ye[p]=C>0?1:-1,h.push(ye.x,ye.y,ye.z),u.push(Qe/S),u.push(1-we/T),le+=1}}for(let we=0;we<T;we++)for(let Ce=0;Ce<S;Ce++){let Qe=f+Ce+Z*we,mt=f+Ce+Z*(we+1),Et=f+(Ce+1)+Z*(we+1),_t=f+(Ce+1)+Z*we;c.push(Qe,mt,_t),c.push(mt,Et,_t),K+=6}o.addGroup(d,K,v),d+=K,f+=le}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};x0={clone:Rr,merge:bn},Xg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zt=class extends An{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xg,this.fragmentShader=qg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Rr(e.uniforms),this.uniformsGroups=Wg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},xa=class extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ds=new F,Fd=new se,Od=new se,Kt=class extends xa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ur*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(aa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ur*2*Math.atan(Math.tan(aa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ds.x,Ds.y).multiplyScalar(-e/Ds.z),Ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ds.x,Ds.y).multiplyScalar(-e/Ds.z)}getViewSize(e,t){return this.getViewBounds(e,Fd,Od),t.subVectors(Od,Fd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(aa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Qr=-90,eo=1,cl=class extends kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Kt(Qr,eo,e,t);s.layers=this.layers,this.add(s);let r=new Kt(Qr,eo,e,t);r.layers=this.layers,this.add(r);let a=new Kt(Qr,eo,e,t);a.layers=this.layers,this.add(a);let o=new Kt(Qr,eo,e,t);o.layers=this.layers,this.add(o);let c=new Kt(Qr,eo,e,t);c.layers=this.layers,this.add(c);let l=new Kt(Qr,eo,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===vi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===fa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},_a=class extends on{constructor(e=[],t=wr,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ll=class extends Bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new _a(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new un(5,5,5),r=new zt({name:"CubemapFromEquirect",uniforms:Rr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Cn,blending:xs});r.uniforms.tEquirect.value=t;let a=new $e(s,r),o=t.minFilter;return t.minFilter===Si&&(t.minFilter=sn),new cl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},gt=class extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yg={type:"move"},po=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,n),p=this._getHandJoint(l,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Yg)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new gt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ya=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ee(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},dr=class extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},pr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=sl,this.updateRanges=[],this.version=0,this.uuid=ri()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ri()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ri()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},En=new F,Us=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyMatrix4(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyNormalMatrix(e),this.setXYZ(t,En.x,En.y,En.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.transformDirection(e),this.setXYZ(t,En.x,En.y,En.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=yi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=At(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=yi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=yi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=yi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=yi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=At(t,this.array),n=At(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=At(t,this.array),n=At(n,this.array),s=At(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=At(t,this.array),n=At(n,this.array),s=At(s,this.array),r=At(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Bt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},mo=class extends An{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qo=new F,no=new F,io=new F,so=new se,ea=new se,Qp=new We,Vc=new F,ta=new F,Hc=new F,Bd=new se,Gh=new se,kd=new se,va=class extends kt{constructor(e=new mo){if(super(),this.isSprite=!0,this.type="Sprite",to===void 0){to=new Nt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new pr(t,5);to.setIndex([0,1,2,0,2,3]),to.setAttribute("position",new Us(n,3,0,!1)),to.setAttribute("uv",new Us(n,2,3,!1))}this.geometry=to,this.material=e,this.center=new se(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),no.setFromMatrixScale(this.matrixWorld),Qp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),io.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&no.multiplyScalar(-io.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Gc(Vc.set(-.5,-.5,0),io,a,no,s,r),Gc(ta.set(.5,-.5,0),io,a,no,s,r),Gc(Hc.set(.5,.5,0),io,a,no,s,r),Bd.set(0,0),Gh.set(1,0),kd.set(1,1);let o=e.ray.intersectTriangle(Vc,ta,Hc,!1,Qo);if(o===null&&(Gc(ta.set(-.5,.5,0),io,a,no,s,r),Gh.set(0,1),o=e.ray.intersectTriangle(Vc,Hc,ta,!1,Qo),o===null))return;let c=e.ray.origin.distanceTo(Qo);c<e.near||c>e.far||t.push({distance:c,point:Qo.clone(),uv:as.getInterpolation(Qo,Vc,ta,Hc,Bd,Gh,kd,new se),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};zd=new F,Vd=new ot,Hd=new ot,jg=new F,Gd=new We,Wc=new F,Wh=new kn,Wd=new We,Xh=new fr,Ma=class extends $e{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=eu,this.bindMatrix=new We,this.bindMatrixInverse=new We,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Kn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Wc),this.boundingBox.expandByPoint(Wc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new kn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Wc),this.boundingSphere.expandByPoint(Wc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wh.copy(this.boundingSphere),Wh.applyMatrix4(s),e.ray.intersectsSphere(Wh)!==!1&&(Wd.copy(s).invert(),Xh.copy(e.ray).applyMatrix4(Wd),!(this.boundingBox!==null&&Xh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Xh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ot,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===eu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Bp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Vd.fromBufferAttribute(s.attributes.skinIndex,e),Hd.fromBufferAttribute(s.attributes.skinWeight,e),zd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=Hd.getComponent(r);if(a!==0){let o=Vd.getComponent(r);Gd.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(jg.copy(zd).applyMatrix4(Gd),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},go=class extends kt{constructor(){super(),this.isBone=!0,this.type="Bone"}},hs=class extends on{constructor(e=null,t=1,n=1,s,r,a,o,c,l=gn,h=gn,u,f){super(null,a,o,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Xd=new We,Zg=new We,ba=class i{constructor(e=[],t=[]){this.uuid=ri(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new We)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new We;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Zg;Xd.multiplyMatrices(o,t[r]),Xd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new hs(t,e,e,Qn,ai);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new go),this.bones.push(a),this.boneInverses.push(new We().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Fs=class extends Bt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ro=new We,qd=new We,Xc=[],Yd=new Kn,Kg=new We,na=new $e,ia=new kn,mr=class extends $e{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Fs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Kg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Kn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ro),Yd.copy(e.boundingBox).applyMatrix4(ro),this.boundingBox.union(Yd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new kn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ro),ia.copy(e.boundingSphere).applyMatrix4(ro),this.boundingSphere.union(ia)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(na.geometry=this.geometry,na.material=this.material,na.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ia.copy(this.boundingSphere),ia.applyMatrix4(n),e.ray.intersectsSphere(ia)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ro),qd.multiplyMatrices(n,ro),na.matrixWorld=qd,na.raycast(e,Xc);for(let a=0,o=Xc.length;a<o;a++){let c=Xc[a];c.instanceId=r,c.object=this,t.push(c)}Xc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Fs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new hs(new Float32Array(s*this.count),s,this.count,Ao,ai));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},qh=new F,Jg=new F,$g=new et,si=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=qh.subVectors(n,t).cross(Jg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(qh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||$g.getNormalMatrix(e),s=this.coplanarPoint(qh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},sr=new kn,Qg=new se(.5,.5),qc=new F,xo=class{constructor(e=new si,t=new si,n=new si,s=new si,r=new si,a=new si){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vi,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],_=r[9],g=r[10],p=r[11],x=r[12],y=r[13],M=r[14],A=r[15];if(s[0].setComponents(l-a,d-h,p-m,A-x).normalize(),s[1].setComponents(l+a,d+h,p+m,A+x).normalize(),s[2].setComponents(l+o,d+u,p+_,A+y).normalize(),s[3].setComponents(l-o,d-u,p-_,A-y).normalize(),n)s[4].setComponents(c,f,g,M).normalize(),s[5].setComponents(l-c,d-f,p-g,A-M).normalize();else if(s[4].setComponents(l-c,d-f,p-g,A-M).normalize(),t===vi)s[5].setComponents(l+c,d+f,p+g,A+M).normalize();else if(t===fa)s[5].setComponents(c,f,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),sr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),sr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(sr)}intersectsSprite(e){sr.center.set(0,0,0);let t=Qg.distanceTo(e.center);return sr.radius=.7071067811865476+t,sr.applyMatrix4(e.matrixWorld),this.intersectsSphere(sr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(qc.x=s.normal.x>0?e.max.x:e.min.x,qc.y=s.normal.y>0?e.max.y:e.min.y,qc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(qc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_o=class extends An{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},hl=new F,ul=new F,jd=new We,sa=new fr,Yc=new kn,Yh=new F,Zd=new F,gr=class extends kt{constructor(e=new Nt,t=new _o){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)hl.fromBufferAttribute(t,s-1),ul.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=hl.distanceTo(ul);e.setAttribute("lineDistance",new at(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yc.copy(n.boundingSphere),Yc.applyMatrix4(s),Yc.radius+=r,e.ray.intersectsSphere(Yc)===!1)return;jd.copy(s).invert(),sa.copy(e.ray).applyMatrix4(jd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let _=d,g=m-1;_<g;_+=l){let p=h.getX(_),x=h.getX(_+1),y=jc(this,e,sa,c,p,x,_);y&&t.push(y)}if(this.isLineLoop){let _=h.getX(m-1),g=h.getX(d),p=jc(this,e,sa,c,_,g,m-1);p&&t.push(p)}}else{let d=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let _=d,g=m-1;_<g;_+=l){let p=jc(this,e,sa,c,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){let _=jc(this,e,sa,c,m-1,d,m-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};Kd=new F,Jd=new F,Sa=class extends gr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Kd.fromBufferAttribute(t,s),Jd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Kd.distanceTo(Jd);e.setAttribute("lineDistance",new at(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ta=class extends gr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},yo=class extends An{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},$d=new We,ru=new fr,Zc=new kn,Kc=new F,xr=class extends kt{constructor(e=new Nt,t=new yo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zc.copy(n.boundingSphere),Zc.applyMatrix4(s),Zc.radius+=r,e.ray.intersectsSphere(Zc)===!1)return;$d.copy(s).invert(),ru.copy(e.ray).applyMatrix4($d);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let m=f,_=d;m<_;m++){let g=l.getX(m);Kc.fromBufferAttribute(u,g),Qd(Kc,g,c,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let m=f,_=d;m<_;m++)Kc.fromBufferAttribute(u,m),Qd(Kc,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};oi=class extends on{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},_r=class extends on{constructor(e,t,n=zs,s,r,a,o=gn,c=gn,l,h=lo,u=1){if(h!==lo&&h!==Eo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},wa=class extends on{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Rn=class i extends Nt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,_=[],g=n/2,p=0;x(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new at(u,3)),this.setAttribute("normal",new at(f,3)),this.setAttribute("uv",new at(d,2));function x(){let M=new F,A=new F,C=0,S=(t-e)/n;for(let T=0;T<=r;T++){let v=[],b=T/r,U=b*(t-e)+e;for(let B=0;B<=s;B++){let G=B/s,W=G*c+o,Z=Math.sin(W),Y=Math.cos(W);A.x=U*Z,A.y=-b*n+g,A.z=U*Y,u.push(A.x,A.y,A.z),M.set(Z,S,Y).normalize(),f.push(M.x,M.y,M.z),d.push(G,1-b),v.push(m++)}_.push(v)}for(let T=0;T<s;T++)for(let v=0;v<r;v++){let b=_[v][T],U=_[v+1][T],B=_[v+1][T+1],G=_[v][T+1];(e>0||v!==0)&&(h.push(b,U,G),C+=3),(t>0||v!==r-1)&&(h.push(U,B,G),C+=3)}l.addGroup(p,C,0),p+=C}function y(M){let A=m,C=new se,S=new F,T=0,v=M===!0?e:t,b=M===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,g*b,0),f.push(0,b,0),d.push(.5,.5),m++;let U=m;for(let B=0;B<=s;B++){let W=B/s*c+o,Z=Math.cos(W),Y=Math.sin(W);S.x=v*Y,S.y=g*b,S.z=v*Z,u.push(S.x,S.y,S.z),f.push(0,b,0),C.x=Z*.5+.5,C.y=Y*.5*b+.5,d.push(C.x,C.y),m++}for(let B=0;B<s;B++){let G=A+B,W=U+B;M===!0?h.push(W,W+1,G):h.push(W+1,W,G),T+=3}l.addGroup(p,T,M===!0?1:2),p+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ea=class i extends Rn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},fl=class i extends Nt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new at(r,3)),this.setAttribute("normal",new at(r.slice(),3)),this.setAttribute("uv",new at(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let y=new F,M=new F,A=new F;for(let C=0;C<t.length;C+=3)d(t[C+0],y),d(t[C+1],M),d(t[C+2],A),c(y,M,A,x)}function c(x,y,M,A){let C=A+1,S=[];for(let T=0;T<=C;T++){S[T]=[];let v=x.clone().lerp(M,T/C),b=y.clone().lerp(M,T/C),U=C-T;for(let B=0;B<=U;B++)B===0&&T===C?S[T][B]=v:S[T][B]=v.clone().lerp(b,B/U)}for(let T=0;T<C;T++)for(let v=0;v<2*(C-T)-1;v++){let b=Math.floor(v/2);v%2===0?(f(S[T][b+1]),f(S[T+1][b]),f(S[T][b])):(f(S[T][b+1]),f(S[T+1][b+1]),f(S[T+1][b]))}}function l(x){let y=new F;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(x),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function h(){let x=new F;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];let M=g(x)/2/Math.PI+.5,A=p(x)/Math.PI+.5;a.push(M,1-A)}m(),u()}function u(){for(let x=0;x<a.length;x+=6){let y=a[x+0],M=a[x+2],A=a[x+4],C=Math.max(y,M,A),S=Math.min(y,M,A);C>.9&&S<.1&&(y<.2&&(a[x+0]+=1),M<.2&&(a[x+2]+=1),A<.2&&(a[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function d(x,y){let M=x*3;y.x=e[M+0],y.y=e[M+1],y.z=e[M+2]}function m(){let x=new F,y=new F,M=new F,A=new F,C=new se,S=new se,T=new se;for(let v=0,b=0;v<r.length;v+=9,b+=6){x.set(r[v+0],r[v+1],r[v+2]),y.set(r[v+3],r[v+4],r[v+5]),M.set(r[v+6],r[v+7],r[v+8]),C.set(a[b+0],a[b+1]),S.set(a[b+2],a[b+3]),T.set(a[b+4],a[b+5]),A.copy(x).add(y).add(M).divideScalar(3);let U=g(A);_(C,b+0,x,U),_(S,b+2,y,U),_(T,b+4,M,U)}}function _(x,y,M,A){A<0&&x.x===1&&(a[y]=x.x-1),M.x===0&&M.z===0&&(a[y]=A/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Aa=class i extends fl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},$n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new se:new F);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,s=[],r=[],a=[],o=new F,c=new We;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new F)}r[0]=new F,a[0]=new F;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(it(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(it(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},vo=class extends $n{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new se){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},dl=class extends vo{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};Jc=new F,jh=new Uu,Zh=new Uu,Kh=new Uu,us=class extends $n{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Jc.subVectors(s[0],s[1]).add(s[0]),l=Jc);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Jc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Jc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),jh.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,m,_,g),Zh.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,m,_,g),Kh.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(jh.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Zh.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Kh.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(jh.calc(c),Zh.calc(c),Kh.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Ra=class extends $n{constructor(e=new se,t=new se,n=new se,s=new se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new se){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ha(e,s.x,r.x,a.x,o.x),ha(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pl=class extends $n{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ha(e,s.x,r.x,a.x,o.x),ha(e,s.y,r.y,a.y,o.y),ha(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ca=class extends $n{constructor(e=new se,t=new se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ml=class extends $n{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ia=class extends $n{constructor(e=new se,t=new se,n=new se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new se){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(la(e,s.x,r.x,a.x),la(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pa=class extends $n{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(la(e,s.x,r.x,a.x),la(e,s.y,r.y,a.y),la(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},La=class extends $n{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new se){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(ep(o,c.x,l.x,h.x,u.x),ep(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new se().fromArray(s))}return this}},gl=Object.freeze({__proto__:null,ArcCurve:dl,CatmullRomCurve3:us,CubicBezierCurve:Ra,CubicBezierCurve3:pl,EllipseCurve:vo,LineCurve:Ca,LineCurve3:ml,QuadraticBezierCurve:Ia,QuadraticBezierCurve3:Pa,SplineCurve:La}),xl=class extends $n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new gl[s.type]().fromJSON(s))}return this}},Da=class extends xl{constructor(e){super(),this.type="Path",this.currentPoint=new se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ca(this.currentPoint.clone(),new se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ia(this.currentPoint.clone(),new se(e,t),new se(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Ra(this.currentPoint.clone(),new se(e,t),new se(n,s),new se(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new La(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new vo(e,t,n,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},bi=class extends Da{constructor(e){super(e),this.uuid=ri(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Da().fromJSON(s))}return this}};cu=class{static triangulate(e,t,n=2){return a2(e,t,n)}},or=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];np(e),ip(n,e);let a=e.length;t.forEach(np);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,ip(n,t[c]);let o=cu.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};Ui=class i extends Nt{constructor(e=new bi([new se(.5,.5),new se(-.5,.5),new se(-.5,-.5),new se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new at(s,3)),this.setAttribute("uv",new at(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:T2,y,M=!1,A,C,S,T;p&&(y=p.getSpacedPoints(h),M=!0,f=!1,A=p.computeFrenetFrames(h,!1),C=new F,S=new F,T=new F),f||(g=0,d=0,m=0,_=0);let v=o.extractPoints(l),b=v.shape,U=v.holes;if(!or.isClockWise(b)){b=b.reverse();for(let ae=0,ne=U.length;ae<ne;ae++){let te=U[ae];or.isClockWise(te)&&(U[ae]=te.reverse())}}function G(ae){let te=10000000000000001e-36,ee=ae[0];for(let xe=1;xe<=ae.length;xe++){let he=xe%ae.length,_e=ae[he],Ke=_e.x-ee.x,je=_e.y-ee.y,L=Ke*Ke+je*je,w=Math.max(Math.abs(_e.x),Math.abs(_e.y),Math.abs(ee.x),Math.abs(ee.y)),H=te*w*w;if(L<=H){ae.splice(he,1),xe--;continue}ee=_e}}G(b),U.forEach(G);let W=U.length,Z=b;for(let ae=0;ae<W;ae++){let ne=U[ae];b=b.concat(ne)}function Y(ae,ne,te){return ne||console.error("THREE.ExtrudeGeometry: vec does not exist"),ae.clone().addScaledVector(ne,te)}let le=b.length;function K(ae,ne,te){let ee,xe,he,_e=ae.x-ne.x,Ke=ae.y-ne.y,je=te.x-ae.x,L=te.y-ae.y,w=_e*_e+Ke*Ke,H=_e*L-Ke*je;if(Math.abs(H)>Number.EPSILON){let j=Math.sqrt(w),oe=Math.sqrt(je*je+L*L),J=ne.x-Ke/j,Fe=ne.y+_e/j,ge=te.x-L/oe,De=te.y+je/oe,Ne=((ge-J)*L-(De-Fe)*je)/(_e*L-Ke*je);ee=J+_e*Ne-ae.x,xe=Fe+Ke*Ne-ae.y;let ue=ee*ee+xe*xe;if(ue<=2)return new se(ee,xe);he=Math.sqrt(ue/2)}else{let j=!1;_e>Number.EPSILON?je>Number.EPSILON&&(j=!0):_e<-Number.EPSILON?je<-Number.EPSILON&&(j=!0):Math.sign(Ke)===Math.sign(L)&&(j=!0),j?(ee=-Ke,xe=_e,he=Math.sqrt(w)):(ee=_e,xe=Ke,he=Math.sqrt(w/2))}return new se(ee/he,xe/he)}let ye=[];for(let ae=0,ne=Z.length,te=ne-1,ee=ae+1;ae<ne;ae++,te++,ee++)te===ne&&(te=0),ee===ne&&(ee=0),ye[ae]=K(Z[ae],Z[te],Z[ee]);let we=[],Ce,Qe=ye.concat();for(let ae=0,ne=W;ae<ne;ae++){let te=U[ae];Ce=[];for(let ee=0,xe=te.length,he=xe-1,_e=ee+1;ee<xe;ee++,he++,_e++)he===xe&&(he=0),_e===xe&&(_e=0),Ce[ee]=K(te[ee],te[he],te[_e]);we.push(Ce),Qe=Qe.concat(Ce)}let mt;if(g===0)mt=or.triangulateShape(Z,U);else{let ae=[],ne=[];for(let te=0;te<g;te++){let ee=te/g,xe=d*Math.cos(ee*Math.PI/2),he=m*Math.sin(ee*Math.PI/2)+_;for(let _e=0,Ke=Z.length;_e<Ke;_e++){let je=Y(Z[_e],ye[_e],he);Be(je.x,je.y,-xe),ee===0&&ae.push(je)}for(let _e=0,Ke=W;_e<Ke;_e++){let je=U[_e];Ce=we[_e];let L=[];for(let w=0,H=je.length;w<H;w++){let j=Y(je[w],Ce[w],he);Be(j.x,j.y,-xe),ee===0&&L.push(j)}ee===0&&ne.push(L)}}mt=or.triangulateShape(ae,ne)}let Et=mt.length,_t=m+_;for(let ae=0;ae<le;ae++){let ne=f?Y(b[ae],Qe[ae],_t):b[ae];M?(S.copy(A.normals[0]).multiplyScalar(ne.x),C.copy(A.binormals[0]).multiplyScalar(ne.y),T.copy(y[0]).add(S).add(C),Be(T.x,T.y,T.z)):Be(ne.x,ne.y,0)}for(let ae=1;ae<=h;ae++)for(let ne=0;ne<le;ne++){let te=f?Y(b[ne],Qe[ne],_t):b[ne];M?(S.copy(A.normals[ae]).multiplyScalar(te.x),C.copy(A.binormals[ae]).multiplyScalar(te.y),T.copy(y[ae]).add(S).add(C),Be(T.x,T.y,T.z)):Be(te.x,te.y,u/h*ae)}for(let ae=g-1;ae>=0;ae--){let ne=ae/g,te=d*Math.cos(ne*Math.PI/2),ee=m*Math.sin(ne*Math.PI/2)+_;for(let xe=0,he=Z.length;xe<he;xe++){let _e=Y(Z[xe],ye[xe],ee);Be(_e.x,_e.y,u+te)}for(let xe=0,he=U.length;xe<he;xe++){let _e=U[xe];Ce=we[xe];for(let Ke=0,je=_e.length;Ke<je;Ke++){let L=Y(_e[Ke],Ce[Ke],ee);M?Be(L.x,L.y+y[h-1].y,y[h-1].x+te):Be(L.x,L.y,u+te)}}}Q(),ce();function Q(){let ae=s.length/3;if(f){let ne=0,te=le*ne;for(let ee=0;ee<Et;ee++){let xe=mt[ee];Le(xe[2]+te,xe[1]+te,xe[0]+te)}ne=h+g*2,te=le*ne;for(let ee=0;ee<Et;ee++){let xe=mt[ee];Le(xe[0]+te,xe[1]+te,xe[2]+te)}}else{for(let ne=0;ne<Et;ne++){let te=mt[ne];Le(te[2],te[1],te[0])}for(let ne=0;ne<Et;ne++){let te=mt[ne];Le(te[0]+le*h,te[1]+le*h,te[2]+le*h)}}n.addGroup(ae,s.length/3-ae,0)}function ce(){let ae=s.length/3,ne=0;Re(Z,ne),ne+=Z.length;for(let te=0,ee=U.length;te<ee;te++){let xe=U[te];Re(xe,ne),ne+=xe.length}n.addGroup(ae,s.length/3-ae,1)}function Re(ae,ne){let te=ae.length;for(;--te>=0;){let ee=te,xe=te-1;xe<0&&(xe=ae.length-1);for(let he=0,_e=h+g*2;he<_e;he++){let Ke=le*he,je=le*(he+1),L=ne+ee+Ke,w=ne+xe+Ke,H=ne+xe+je,j=ne+ee+je;lt(L,w,H,j)}}}function Be(ae,ne,te){c.push(ae),c.push(ne),c.push(te)}function Le(ae,ne,te){Lt(ae),Lt(ne),Lt(te);let ee=s.length/3,xe=x.generateTopUV(n,s,ee-3,ee-2,ee-1);O(xe[0]),O(xe[1]),O(xe[2])}function lt(ae,ne,te,ee){Lt(ae),Lt(ne),Lt(ee),Lt(ne),Lt(te),Lt(ee);let xe=s.length/3,he=x.generateSideWallUV(n,s,xe-6,xe-3,xe-2,xe-1);O(he[0]),O(he[1]),O(he[3]),O(he[1]),O(he[2]),O(he[3])}function Lt(ae){s.push(c[ae*3+0]),s.push(c[ae*3+1]),s.push(c[ae*3+2])}function O(ae){r.push(ae.x),r.push(ae.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return w2(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new gl[s.type]().fromJSON(s)),new i(n,e.options)}},T2={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new se(r,a),new se(o,c),new se(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],m=e[s*3+2],_=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new se(a,1-c),new se(l,1-u),new se(f,1-m),new se(_,1-p)]:[new se(o,1-c),new se(h,1-u),new se(d,1-m),new se(g,1-p)]}};vr=class i extends Nt{constructor(e=[new se(0,-.5),new se(.5,0),new se(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=it(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/t,u=new F,f=new se,d=new F,m=new F,_=new F,g=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:g=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,d.x=p*1,d.y=-g,d.z=p*0,_.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(_.x,_.y,_.z);break;default:g=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),c.push(d.x,d.y,d.z),_.copy(m)}for(let x=0;x<=t;x++){let y=n+x*h*s,M=Math.sin(y),A=Math.cos(y);for(let C=0;C<=e.length-1;C++){u.x=e[C].x*M,u.y=e[C].y,u.z=e[C].x*A,a.push(u.x,u.y,u.z),f.x=x/t,f.y=C/(e.length-1),o.push(f.x,f.y);let S=c[3*C+0]*M,T=c[3*C+1],v=c[3*C+0]*A;l.push(S,T,v)}}for(let x=0;x<t;x++)for(let y=0;y<e.length-1;y++){let M=y+x*e.length,A=M,C=M+e.length,S=M+e.length+1,T=M+1;r.push(A,C,T),r.push(S,T,C)}this.setIndex(r),this.setAttribute("position",new at(a,3)),this.setAttribute("uv",new at(o,2)),this.setAttribute("normal",new at(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},fn=class i extends Nt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,f=t/c,d=[],m=[],_=[],g=[];for(let p=0;p<h;p++){let x=p*f-a;for(let y=0;y<l;y++){let M=y*u-r;m.push(M,-x,0),_.push(0,0,1),g.push(y/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<o;x++){let y=x+l*p,M=x+l*(p+1),A=x+1+l*(p+1),C=x+1+l*p;d.push(y,M,C),d.push(M,A,C)}this.setIndex(d),this.setAttribute("position",new at(m,3)),this.setAttribute("normal",new at(_,3)),this.setAttribute("uv",new at(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Mr=class i extends Nt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new F,f=new F,d=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){let x=[],y=p/n,M=0;p===0&&a===0?M=.5/t:p===n&&c===Math.PI&&(M=-.5/t);for(let A=0;A<=t;A++){let C=A/t;u.x=-e*Math.cos(s+C*r)*Math.sin(a+y*o),u.y=e*Math.cos(a+y*o),u.z=e*Math.sin(s+C*r)*Math.sin(a+y*o),m.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),g.push(C+M,1-y),x.push(l++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){let y=h[p][x+1],M=h[p][x],A=h[p+1][x],C=h[p+1][x+1];(p!==0||a>0)&&d.push(y,M,C),(p!==n-1||c<Math.PI)&&d.push(M,A,C)}this.setIndex(d),this.setAttribute("position",new at(m,3)),this.setAttribute("normal",new at(_,3)),this.setAttribute("uv",new at(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Os=class i extends Nt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new F,u=new F,f=new F;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){let _=m/s*r,g=d/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(_),u.y=(e+t*Math.cos(g))*Math.sin(_),u.z=t*Math.sin(g),o.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(m/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){let _=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,x=(s+1)*d+m;a.push(_,g,x),a.push(g,p,x)}this.setIndex(a),this.setAttribute("position",new at(o,3)),this.setAttribute("normal",new at(c,3)),this.setAttribute("uv",new at(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Bs=class i extends Nt{constructor(e=new Pa(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,c=new F,l=new se,h=new F,u=[],f=[],d=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new at(u,3)),this.setAttribute("normal",new at(f,3)),this.setAttribute("uv",new at(d,2));function _(){for(let y=0;y<t;y++)g(y);g(r===!1?t:0),x(),p()}function g(y){h=e.getPointAt(y/t,h);let M=a.normals[y],A=a.binormals[y];for(let C=0;C<=s;C++){let S=C/s*Math.PI*2,T=Math.sin(S),v=-Math.cos(S);c.x=v*M.x+T*A.x,c.y=v*M.y+T*A.y,c.z=v*M.z+T*A.z,c.normalize(),f.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function p(){for(let y=1;y<=t;y++)for(let M=1;M<=s;M++){let A=(s+1)*(y-1)+(M-1),C=(s+1)*y+(M-1),S=(s+1)*y+M,T=(s+1)*(y-1)+M;m.push(A,C,T),m.push(C,S,T)}}function x(){for(let y=0;y<=t;y++)for(let M=0;M<=s;M++)l.x=y/t,l.y=M/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new gl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Qt=class extends An{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cu,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},zn=class extends Qt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new se(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return it(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},_l=class extends An{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yl=class extends An{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};fs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},vl=class extends fs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:tu,endingEnd:tu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case nu:r=e,o=2*t-n;break;case iu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case nu:a=e,c=2*n-t;break;case iu:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),_=m*m,g=_*m,p=-f*g+2*f*_-f*m,x=(1+f)*g+(-1.5-2*f)*_+(-.5+f)*m+1,y=(-1-d)*g+(1.5+d)*_+.5*m,M=d*g-d*_;for(let A=0;A!==o;++A)r[A]=p*a[h+A]+x*a[l+A]+y*a[c+A]+M*a[u+A];return r}},Ml=class extends fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}},bl=class extends fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Vn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=el(t,this.TimeBufferType),this.values=el(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:el(e.times,Array),values:el(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case lr:t=this.InterpolantFactoryMethodDiscrete;break;case hr:t=this.InterpolantFactoryMethodLinear;break;case tl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lr;case this.InterpolantFactoryMethodLinear:return hr;case this.InterpolantFactoryMethodSmooth:return tl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&E2(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===tl,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let _=t[u+m];if(_!==t[f+m]||_!==t[d+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Vn.prototype.ValueTypeName="";Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=hr;ds=class extends Vn{constructor(e,t,n){super(e,t,n)}};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=lr;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;Oa=class extends Vn{constructor(e,t,n,s){super(e,t,n,s)}};Oa.prototype.ValueTypeName="color";Fi=class extends Vn{constructor(e,t,n,s){super(e,t,n,s)}};Fi.prototype.ValueTypeName="number";Sl=class extends fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)rn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Oi=class extends Vn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Sl(this.times,this.values,this.getValueSize(),e)}};Oi.prototype.ValueTypeName="quaternion";Oi.prototype.InterpolantFactoryMethodSmooth=void 0;ps=class extends Vn{constructor(e,t,n){super(e,t,n)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=lr;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;Bi=class extends Vn{constructor(e,t,n,s){super(e,t,n,s)}};Bi.prototype.ValueTypeName="vector";Ba=class{constructor(e="",t=-1,n=[],s=kp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ri(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(C2(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Vn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=A2(c);c=sp(c,1,h),l=sp(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Fi(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,m,_){if(d.length!==0){let g=[],p=[];sm(d,g,p,m),g.length!==0&&_.push(new u(f,g,p))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let _=0;_<f[m].morphTargets.length;_++)d[f[m].morphTargets[_]]=-1;for(let _ in d){let g=[],p=[];for(let x=0;x!==f[m].morphTargets.length;++x){let y=f[m];g.push(y.time),p.push(y.morphTarget===_?1:0)}s.push(new Fi(".morphTargetInfluence["+_+"]",g,p))}c=d.length*a}else{let d=".bones["+t[u].name+"]";n(Bi,d+".position",f,"pos",s),n(Oi,d+".quaternion",f,"rot",s),n(Bi,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};Di={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Tl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},rm=new Tl,ki=class{constructor(e){this.manager=e!==void 0?e:rm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ki.DEFAULT_MATERIAL_NAME="__DEFAULT";os={},lu=class extends Error{constructor(e,t){super(e),this.response=t}},bo=class extends ki{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Di.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(os[e]!==void 0){os[e].push({onLoad:t,onProgress:n,onError:s});return}os[e]=[],os[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=os[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,_=0,g=new ReadableStream({start(p){x();function x(){u.read().then(({done:y,value:M})=>{if(y)p.close();else{_+=M.byteLength;let A=new ProgressEvent("progress",{lengthComputable:m,loaded:_,total:d});for(let C=0,S=h.length;C<S;C++){let T=h[C];T.onProgress&&T.onProgress(A)}p.enqueue(M),x()}},y=>{p.error(y)})}}});return new Response(g)}else throw new lu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{Di.add(`file:${e}`,l);let h=os[e];delete os[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=os[e];if(h===void 0)throw this.manager.itemError(e),l;delete os[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},oo=new WeakMap,wl=class extends ki{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Di.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=oo.get(a);u===void 0&&(u=[],oo.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=ho("img");function c(){h(),t&&t(this);let u=oo.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}oo.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),Di.remove(`image:${e}`);let f=oo.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(u)}oo.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Di.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}},ka=class extends ki{constructor(e){super(e)}load(e,t,n,s){let r=new on,a=new wl(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},br=class extends kt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ee(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},za=class extends br{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ee(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Jh=new We,rp=new F,op=new F,Va=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.mapType=Ti,this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xo,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;rp.setFromMatrixPosition(e.matrixWorld),t.position.copy(rp),op.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(op),t.updateMatrixWorld(),Jh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Jh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},hu=class extends Va{constructor(){super(new Kt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ur*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Ha=class extends br{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new hu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},ap=new We,ra=new F,$h=new F,uu=class extends Va{constructor(){super(new Kt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new se(4,2),this._viewportCount=6,this._viewports=[new ot(2,1,1,1),new ot(0,1,1,1),new ot(3,1,1,1),new ot(1,1,1,1),new ot(3,0,1,1),new ot(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ra.setFromMatrixPosition(e.matrixWorld),n.position.copy(ra),$h.copy(n.position),$h.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt($h),n.updateMatrixWorld(),s.makeTranslation(-ra.x,-ra.y,-ra.z),ap.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ap,n.coordinateSystem,n.reversedDepth)}},Sr=class extends br{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new uu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ms=class extends xa{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},fu=class extends Va{constructor(){super(new ms(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Tr=class extends br{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.shadow=new fu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},gs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Qh=new WeakMap,Ga=class extends ki{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Di.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{if(Qh.has(a)===!0)s&&s(Qh.get(a)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Di.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Qh.set(c,l),Di.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Di.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},El=class extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Fu="\\[\\]\\.:\\/",I2=new RegExp("["+Fu+"]","g"),Ou="[^"+Fu+"]",P2="[^"+Fu.replace("\\.","")+"]",L2=/((?:WC+[\/:])*)/.source.replace("WC",Ou),D2=/(WCOD+)?/.source.replace("WCOD",P2),N2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ou),U2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ou),F2=new RegExp("^"+L2+D2+N2+U2+"$"),O2=["material","materials","bones","map"],du=class{constructor(e,t,n){let s=n||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Pt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(I2,"")}static parseTrackName(e){let t=F2.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);O2.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pt.Composite=du;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];wM=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180")});function Cm(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function z2(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],_=u[d];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let _=u[d];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}function My(i,e,t,n,s,r,a){let o=new Ee(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function m(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?t:e).get(M)),M}function _(y){let M=!1,A=m(y);A===null?p(o,c):A&&A.isColor&&(p(A,1),M=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,M){let A=m(M);A&&(A.isCubeTexture||A.mapping===Wa)?(h===void 0&&(h=new $e(new un(1,1,1),new zt({name:"BackgroundCubeMaterial",uniforms:Rr(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Cr.copy(M.backgroundRotation),Cr.x*=-1,Cr.y*=-1,Cr.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Cr.y*=-1,Cr.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(vy.makeRotationFromEuler(Cr)),h.material.toneMapped=ut.getTransfer(A.colorSpace)!==Rt,(u!==A||f!==A.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=A,f=A.version,d=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new $e(new fn(2,2),new zt({name:"BackgroundMaterial",uniforms:Rr(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ut.getTransfer(A.colorSpace)!==Rt,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||f!==A.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=A,f=A.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,M){y.getRGB(_0,Nu(i)),n.buffers.color.setClear(_0.r,_0.g,_0.b,M,a)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,M=1){o.set(y),c=M,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(o,c)},render:_,addToRenderList:g,dispose:x}}function by(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(b,U,B,G,W){let Z=!1,Y=u(G,B,U);r!==Y&&(r=Y,l(r.object)),Z=d(b,G,B,W),Z&&m(b,G,B,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,M(b,U,B,G),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,U,B){let G=B.wireframe===!0,W=n[b.id];W===void 0&&(W={},n[b.id]=W);let Z=W[U.id];Z===void 0&&(Z={},W[U.id]=Z);let Y=Z[G];return Y===void 0&&(Y=f(c()),Z[G]=Y),Y}function f(b){let U=[],B=[],G=[];for(let W=0;W<t;W++)U[W]=0,B[W]=0,G[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:B,attributeDivisors:G,object:b,attributes:{},index:null}}function d(b,U,B,G){let W=r.attributes,Z=U.attributes,Y=0,le=B.getAttributes();for(let K in le)if(le[K].location>=0){let we=W[K],Ce=Z[K];if(Ce===void 0&&(K==="instanceMatrix"&&b.instanceMatrix&&(Ce=b.instanceMatrix),K==="instanceColor"&&b.instanceColor&&(Ce=b.instanceColor)),we===void 0||we.attribute!==Ce||Ce&&we.data!==Ce.data)return!0;Y++}return r.attributesNum!==Y||r.index!==G}function m(b,U,B,G){let W={},Z=U.attributes,Y=0,le=B.getAttributes();for(let K in le)if(le[K].location>=0){let we=Z[K];we===void 0&&(K==="instanceMatrix"&&b.instanceMatrix&&(we=b.instanceMatrix),K==="instanceColor"&&b.instanceColor&&(we=b.instanceColor));let Ce={};Ce.attribute=we,we&&we.data&&(Ce.data=we.data),W[K]=Ce,Y++}r.attributes=W,r.attributesNum=Y,r.index=G}function _(){let b=r.newAttributes;for(let U=0,B=b.length;U<B;U++)b[U]=0}function g(b){p(b,0)}function p(b,U){let B=r.newAttributes,G=r.enabledAttributes,W=r.attributeDivisors;B[b]=1,G[b]===0&&(i.enableVertexAttribArray(b),G[b]=1),W[b]!==U&&(i.vertexAttribDivisor(b,U),W[b]=U)}function x(){let b=r.newAttributes,U=r.enabledAttributes;for(let B=0,G=U.length;B<G;B++)U[B]!==b[B]&&(i.disableVertexAttribArray(B),U[B]=0)}function y(b,U,B,G,W,Z,Y){Y===!0?i.vertexAttribIPointer(b,U,B,W,Z):i.vertexAttribPointer(b,U,B,G,W,Z)}function M(b,U,B,G){_();let W=G.attributes,Z=B.getAttributes(),Y=U.defaultAttributeValues;for(let le in Z){let K=Z[le];if(K.location>=0){let ye=W[le];if(ye===void 0&&(le==="instanceMatrix"&&b.instanceMatrix&&(ye=b.instanceMatrix),le==="instanceColor"&&b.instanceColor&&(ye=b.instanceColor)),ye!==void 0){let we=ye.normalized,Ce=ye.itemSize,Qe=e.get(ye);if(Qe===void 0)continue;let mt=Qe.buffer,Et=Qe.type,_t=Qe.bytesPerElement,Q=Et===i.INT||Et===i.UNSIGNED_INT||ye.gpuType===Ol;if(ye.isInterleavedBufferAttribute){let ce=ye.data,Re=ce.stride,Be=ye.offset;if(ce.isInstancedInterleavedBuffer){for(let Le=0;Le<K.locationSize;Le++)p(K.location+Le,ce.meshPerAttribute);b.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Le=0;Le<K.locationSize;Le++)g(K.location+Le);i.bindBuffer(i.ARRAY_BUFFER,mt);for(let Le=0;Le<K.locationSize;Le++)y(K.location+Le,Ce/K.locationSize,Et,we,Re*_t,(Be+Ce/K.locationSize*Le)*_t,Q)}else{if(ye.isInstancedBufferAttribute){for(let ce=0;ce<K.locationSize;ce++)p(K.location+ce,ye.meshPerAttribute);b.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let ce=0;ce<K.locationSize;ce++)g(K.location+ce);i.bindBuffer(i.ARRAY_BUFFER,mt);for(let ce=0;ce<K.locationSize;ce++)y(K.location+ce,Ce/K.locationSize,Et,we,Ce*_t,Ce/K.locationSize*ce*_t,Q)}}else if(Y!==void 0){let we=Y[le];if(we!==void 0)switch(we.length){case 2:i.vertexAttrib2fv(K.location,we);break;case 3:i.vertexAttrib3fv(K.location,we);break;case 4:i.vertexAttrib4fv(K.location,we);break;default:i.vertexAttrib1fv(K.location,we)}}}}x()}function A(){T();for(let b in n){let U=n[b];for(let B in U){let G=U[B];for(let W in G)h(G[W].object),delete G[W];delete U[B]}delete n[b]}}function C(b){if(n[b.id]===void 0)return;let U=n[b.id];for(let B in U){let G=U[B];for(let W in G)h(G[W].object),delete G[W];delete U[B]}delete n[b.id]}function S(b){for(let U in n){let B=n[U];if(B[b.id]===void 0)continue;let G=B[b.id];for(let W in G)h(G[W].object),delete G[W];delete B[b.id]}}function T(){v(),a=!0,r!==s&&(r=s,l(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:v,dispose:A,releaseStatesOfGeometry:C,releaseStatesOfProgram:S,initAttributes:_,enableAttribute:g,disableUnusedAttributes:x}}function Sy(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)a(l[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let m=0;for(let _=0;_<u;_++)m+=h[_]*f[_];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Ty(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(S){return!(S!==Qn&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){let T=S===Vs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==Ti&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==ai&&!T)}function c(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=m>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:M,vertexTextures:A,maxSamples:C}}function wy(i){let e=this,t=null,n=0,s=!1,r=!1,a=new si,o=new et,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let x=r?0:n,y=x*4,M=p.clippingState||null;c.value=M,M=h(m,f,y,d);for(let A=0;A!==y;++A)M[A]=t[A];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,m){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=c.value,m!==!0||g===null){let p=d+_*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,M=d;y!==_;++y,M+=4)a.copy(u[y]).applyMatrix4(x,o),a.normal.toArray(g,M),g[M+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function Ey(i){let e=new WeakMap;function t(a,o){return o===Nl?a.mapping=wr:o===Ul&&(a.mapping=Er),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Nl||o===Ul)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new ll(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}function Ry(i){let e=[],t=[],n=[],s=i,r=i-Io+1+om.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>i-Io?c=om[a-i+Io-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,_=3,g=2,p=1,x=new Float32Array(_*m*d),y=new Float32Array(g*m*d),M=new Float32Array(p*m*d);for(let C=0;C<d;C++){let S=C%3*2/3-1,T=C>2?0:-1,v=[S,T,0,S+2/3,T,0,S+2/3,T+1,0,S,T,0,S+2/3,T+1,0,S,T+1,0];x.set(v,_*m*C),y.set(f,g*m*C);let b=[C,C,C,C,C,C];M.set(b,p*m*C)}let A=new Nt;A.setAttribute("position",new Bt(x,_)),A.setAttribute("uv",new Bt(y,g)),A.setAttribute("faceIndex",new Bt(M,p)),e.push(A),s>Io&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function lm(i,e,t){let n=new Bn(i,e,t);return n.texture.mapping=Wa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function y0(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Cy(i,e,t){let n=new Float32Array(Lr),s=new F(0,1,0);return new zt({name:"SphericalGaussianBlur",defines:{n:Lr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ef(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:xs,depthTest:!1,depthWrite:!1})}function hm(){return new zt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ef(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:xs,depthTest:!1,depthWrite:!1})}function um(){return new zt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ef(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xs,depthTest:!1,depthWrite:!1})}function ef(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Iy(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Nl||c===Ul,h=c===wr||c===Er;if(l||h){let u=e.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new M0(i)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new M0(i)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Py(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&uo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Ly(i,e,t,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,m=u.attributes.position,_=0;if(d!==null){let x=d.array;_=d.version;for(let y=0,M=x.length;y<M;y+=3){let A=x[y+0],C=x[y+1],S=x[y+2];f.push(A,C,C,S,S,A)}}else if(m!==void 0){let x=m.array;_=m.version;for(let y=0,M=x.length/3-1;y<M;y+=3){let A=y+0,C=y+1,S=y+2;f.push(A,C,C,S,S,A)}}else return;let g=new(Du(f)?ga:ma)(f,1);g.version=_;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Dy(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*a),t.update(d,n,1)}function l(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*a,m),t.update(d,n,m))}function h(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,n,1)}function u(f,d,m,_){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/a,d[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,m);let p=0;for(let x=0;x<m;x++)p+=d[x]*_[x];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ny(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Uy(i,e,t){let n=new WeakMap,s=new ot;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let v=function(){S.dispose(),n.delete(o),o.removeEventListener("dispose",v)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],y=0;d===!0&&(y=1),m===!0&&(y=2),_===!0&&(y=3);let M=o.attributes.position.count*y,A=1;M>e.maxTextureSize&&(A=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let C=new Float32Array(M*A*4*u),S=new da(C,M,A,u);S.type=ai,S.needsUpdate=!0;let T=y*4;for(let b=0;b<u;b++){let U=g[b],B=p[b],G=x[b],W=M*A*4*b;for(let Z=0;Z<U.count;Z++){let Y=Z*T;d===!0&&(s.fromBufferAttribute(U,Z),C[W+Y+0]=s.x,C[W+Y+1]=s.y,C[W+Y+2]=s.z,C[W+Y+3]=0),m===!0&&(s.fromBufferAttribute(B,Z),C[W+Y+4]=s.x,C[W+Y+5]=s.y,C[W+Y+6]=s.z,C[W+Y+7]=0),_===!0&&(s.fromBufferAttribute(G,Z),C[W+Y+8]=s.x,C[W+Y+9]=s.y,C[W+Y+10]=s.z,C[W+Y+11]=G.itemSize===4?s.w:1)}}f={count:u,texture:S,size:new se(M,A)},n.set(o,f),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];let m=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Fy(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}function Lo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=dm[s];if(r===void 0&&(r=new Float32Array(s),dm[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function an(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function cn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function S0(i,e){let t=pm[e];t===void 0&&(t=new Int32Array(e),pm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Oy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function By(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2fv(this.addr,e),cn(t,e)}}function ky(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;i.uniform3fv(this.addr,e),cn(t,e)}}function zy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4fv(this.addr,e),cn(t,e)}}function Vy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),cn(t,e)}else{if(an(t,n))return;xm.set(n),i.uniformMatrix2fv(this.addr,!1,xm),cn(t,n)}}function Hy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),cn(t,e)}else{if(an(t,n))return;gm.set(n),i.uniformMatrix3fv(this.addr,!1,gm),cn(t,n)}}function Gy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),cn(t,e)}else{if(an(t,n))return;mm.set(n),i.uniformMatrix4fv(this.addr,!1,mm),cn(t,n)}}function Wy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Xy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2iv(this.addr,e),cn(t,e)}}function qy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3iv(this.addr,e),cn(t,e)}}function Yy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4iv(this.addr,e),cn(t,e)}}function jy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Zy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2uiv(this.addr,e),cn(t,e)}}function Ky(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3uiv(this.addr,e),cn(t,e)}}function Jy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4uiv(this.addr,e),cn(t,e)}}function $y(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(fm.compareFunction=Iu,r=fm):r=Im,t.setTexture2D(e||r,s)}function Qy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Lm,s)}function ev(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Dm,s)}function tv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Pm,s)}function nv(i){switch(i){case 5126:return Oy;case 35664:return By;case 35665:return ky;case 35666:return zy;case 35674:return Vy;case 35675:return Hy;case 35676:return Gy;case 5124:case 35670:return Wy;case 35667:case 35671:return Xy;case 35668:case 35672:return qy;case 35669:case 35673:return Yy;case 5125:return jy;case 36294:return Zy;case 36295:return Ky;case 36296:return Jy;case 35678:case 36198:case 36298:case 36306:case 35682:return $y;case 35679:case 36299:case 36307:return Qy;case 35680:case 36300:case 36308:case 36293:return ev;case 36289:case 36303:case 36311:case 36292:return tv}}function iv(i,e){i.uniform1fv(this.addr,e)}function sv(i,e){let t=Lo(e,this.size,2);i.uniform2fv(this.addr,t)}function rv(i,e){let t=Lo(e,this.size,3);i.uniform3fv(this.addr,t)}function ov(i,e){let t=Lo(e,this.size,4);i.uniform4fv(this.addr,t)}function av(i,e){let t=Lo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function cv(i,e){let t=Lo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function lv(i,e){let t=Lo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function hv(i,e){i.uniform1iv(this.addr,e)}function uv(i,e){i.uniform2iv(this.addr,e)}function fv(i,e){i.uniform3iv(this.addr,e)}function dv(i,e){i.uniform4iv(this.addr,e)}function pv(i,e){i.uniform1uiv(this.addr,e)}function mv(i,e){i.uniform2uiv(this.addr,e)}function gv(i,e){i.uniform3uiv(this.addr,e)}function xv(i,e){i.uniform4uiv(this.addr,e)}function _v(i,e,t){let n=this.cache,s=e.length,r=S0(t,s);an(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Im,r[a])}function yv(i,e,t){let n=this.cache,s=e.length,r=S0(t,s);an(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Lm,r[a])}function vv(i,e,t){let n=this.cache,s=e.length,r=S0(t,s);an(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Dm,r[a])}function Mv(i,e,t){let n=this.cache,s=e.length,r=S0(t,s);an(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Pm,r[a])}function bv(i){switch(i){case 5126:return iv;case 35664:return sv;case 35665:return rv;case 35666:return ov;case 35674:return av;case 35675:return cv;case 35676:return lv;case 5124:case 35670:return hv;case 35667:case 35671:return uv;case 35668:case 35672:return fv;case 35669:case 35673:return dv;case 5125:return pv;case 36294:return mv;case 36295:return gv;case 36296:return xv;case 35678:case 36198:case 36298:case 36306:case 35682:return _v;case 35679:case 36299:case 36307:return yv;case 35680:case 36300:case 36308:case 36293:return vv;case 36289:case 36303:case 36311:case 36292:return Mv}}function _m(i,e){i.seq.push(e),i.map[e.id]=e}function Sv(i,e,t){let n=i.name,s=n.length;for(Xu.lastIndex=0;;){let r=Xu.exec(n),a=Xu.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){_m(t,l===void 0?new qu(o,i,e):new Yu(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new ju(o),_m(t,u)),t=u}}}function ym(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function Ev(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function Av(i){ut._getMatrix(vm,ut.workingColorSpace,i);let e=`mat3( ${vm.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(i)){case ua:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Mm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Ev(i.getShaderSource(e),o)}else return r}function Rv(i,e){let t=Av(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Cv(i,e){let t;switch(e){case Pp:t="Linear";break;case Lp:t="Reinhard";break;case Dp:t="Cineon";break;case Np:t="ACESFilmic";break;case Fp:t="AgX";break;case Op:t="Neutral";break;case Up:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Iv(){ut.getLuminanceCoefficients(v0);let i=v0.x.toFixed(4),e=v0.y.toFixed(4),t=v0.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Pv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ka).join(`
`)}function Lv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Dv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ka(i){return i!==""}function bm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Sm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Zu(i){return i.replace(Nv,Fv)}function Fv(i,e){let t=st[e];if(t===void 0){let n=Uv.get(e);if(n!==void 0)t=st[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Zu(t)}function Tm(i){return i.replace(Ov,Bv)}function Bv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wm(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function kv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===mu?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===hp?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===zi&&(e="SHADOWMAP_TYPE_VSM"),e}function zv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case wr:case Er:e="ENVMAP_TYPE_CUBE";break;case Wa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Vv(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Er&&(e="ENVMAP_MODE_REFRACTION"),e}function Hv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case _u:e="ENVMAP_BLENDING_MULTIPLY";break;case Cp:e="ENVMAP_BLENDING_MIX";break;case Ip:e="ENVMAP_BLENDING_ADD";break}return e}function Gv(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Wv(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=kv(t),l=zv(t),h=Vv(t),u=Hv(t),f=Gv(t),d=Pv(t),m=Lv(r),_=s.createProgram(),g,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ka).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ka).join(`
`),p.length>0&&(p+=`
`)):(g=[wm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ka).join(`
`),p=[wm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_s?"#define TONE_MAPPING":"",t.toneMapping!==_s?st.tonemapping_pars_fragment:"",t.toneMapping!==_s?Cv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,Rv("linearToOutputTexel",t.outputColorSpace),Iv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ka).join(`
`)),a=Zu(a),a=bm(a,t),a=Sm(a,t),o=Zu(o),o=bm(o,t),o=Sm(o,t),a=Tm(a),o=Tm(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Pu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Pu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=x+g+a,M=x+p+o,A=ym(s,s.VERTEX_SHADER,y),C=ym(s,s.FRAGMENT_SHADER,M);s.attachShader(_,A),s.attachShader(_,C),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function S(U){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(_)||"",G=s.getShaderInfoLog(A)||"",W=s.getShaderInfoLog(C)||"",Z=B.trim(),Y=G.trim(),le=W.trim(),K=!0,ye=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,A,C);else{let we=Mm(s,A,"vertex"),Ce=Mm(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+Z+`
`+we+`
`+Ce)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(Y===""||le==="")&&(ye=!1);ye&&(U.diagnostics={runnable:K,programLog:Z,vertexShader:{log:Y,prefix:g},fragmentShader:{log:le,prefix:p}})}s.deleteShader(A),s.deleteShader(C),T=new Po(s,_),v=Dv(s,_)}let T;this.getUniforms=function(){return T===void 0&&S(this),T};let v;this.getAttributes=function(){return v===void 0&&S(this),v};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(_,Tv)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=wv++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=C,this}function qv(i,e,t,n,s,r,a){let o=new pa,c=new Ku,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,b,U,B,G){let W=B.fog,Z=G.geometry,Y=v.isMeshStandardMaterial?B.environment:null,le=(v.isMeshStandardMaterial?t:e).get(v.envMap||Y),K=le&&le.mapping===Wa?le.image.height:null,ye=m[v.type];v.precision!==null&&(d=s.getMaxPrecision(v.precision),d!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));let we=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Ce=we!==void 0?we.length:0,Qe=0;Z.morphAttributes.position!==void 0&&(Qe=1),Z.morphAttributes.normal!==void 0&&(Qe=2),Z.morphAttributes.color!==void 0&&(Qe=3);let mt,Et,_t,Q;if(ye){let Tt=Vi[ye];mt=Tt.vertexShader,Et=Tt.fragmentShader}else mt=v.vertexShader,Et=v.fragmentShader,c.update(v),_t=c.getVertexShaderID(v),Q=c.getFragmentShaderID(v);let ce=i.getRenderTarget(),Re=i.state.buffers.depth.getReversed(),Be=G.isInstancedMesh===!0,Le=G.isBatchedMesh===!0,lt=!!v.map,Lt=!!v.matcap,O=!!le,ae=!!v.aoMap,ne=!!v.lightMap,te=!!v.bumpMap,ee=!!v.normalMap,xe=!!v.displacementMap,he=!!v.emissiveMap,_e=!!v.metalnessMap,Ke=!!v.roughnessMap,je=v.anisotropy>0,L=v.clearcoat>0,w=v.dispersion>0,H=v.iridescence>0,j=v.sheen>0,oe=v.transmission>0,J=je&&!!v.anisotropyMap,Fe=L&&!!v.clearcoatMap,ge=L&&!!v.clearcoatNormalMap,De=L&&!!v.clearcoatRoughnessMap,Ne=H&&!!v.iridescenceMap,ue=H&&!!v.iridescenceThicknessMap,Te=j&&!!v.sheenColorMap,Ge=j&&!!v.sheenRoughnessMap,Oe=!!v.specularMap,be=!!v.specularColorMap,tt=!!v.specularIntensityMap,k=oe&&!!v.transmissionMap,me=oe&&!!v.thicknessMap,ve=!!v.gradientMap,Ie=!!v.alphaMap,fe=v.alphaTest>0,ie=!!v.alphaHash,Ue=!!v.extensions,Je=_s;v.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(Je=i.toneMapping);let Dt={shaderID:ye,shaderType:v.type,shaderName:v.name,vertexShader:mt,fragmentShader:Et,defines:v.defines,customVertexShaderID:_t,customFragmentShaderID:Q,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:Le,batchingColor:Le&&G._colorsTexture!==null,instancing:Be,instancingColor:Be&&G.instanceColor!==null,instancingMorph:Be&&G.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ce===null?i.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:xn,alphaToCoverage:!!v.alphaToCoverage,map:lt,matcap:Lt,envMap:O,envMapMode:O&&le.mapping,envMapCubeUVHeight:K,aoMap:ae,lightMap:ne,bumpMap:te,normalMap:ee,displacementMap:f&&xe,emissiveMap:he,normalMapObjectSpace:ee&&v.normalMapType===Hp,normalMapTangentSpace:ee&&v.normalMapType===Cu,metalnessMap:_e,roughnessMap:Ke,anisotropy:je,anisotropyMap:J,clearcoat:L,clearcoatMap:Fe,clearcoatNormalMap:ge,clearcoatRoughnessMap:De,dispersion:w,iridescence:H,iridescenceMap:Ne,iridescenceThicknessMap:ue,sheen:j,sheenColorMap:Te,sheenRoughnessMap:Ge,specularMap:Oe,specularColorMap:be,specularIntensityMap:tt,transmission:oe,transmissionMap:k,thicknessMap:me,gradientMap:ve,opaque:v.transparent===!1&&v.blending===ar&&v.alphaToCoverage===!1,alphaMap:Ie,alphaTest:fe,alphaHash:ie,combine:v.combine,mapUv:lt&&_(v.map.channel),aoMapUv:ae&&_(v.aoMap.channel),lightMapUv:ne&&_(v.lightMap.channel),bumpMapUv:te&&_(v.bumpMap.channel),normalMapUv:ee&&_(v.normalMap.channel),displacementMapUv:xe&&_(v.displacementMap.channel),emissiveMapUv:he&&_(v.emissiveMap.channel),metalnessMapUv:_e&&_(v.metalnessMap.channel),roughnessMapUv:Ke&&_(v.roughnessMap.channel),anisotropyMapUv:J&&_(v.anisotropyMap.channel),clearcoatMapUv:Fe&&_(v.clearcoatMap.channel),clearcoatNormalMapUv:ge&&_(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:De&&_(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&_(v.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&_(v.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&_(v.sheenColorMap.channel),sheenRoughnessMapUv:Ge&&_(v.sheenRoughnessMap.channel),specularMapUv:Oe&&_(v.specularMap.channel),specularColorMapUv:be&&_(v.specularColorMap.channel),specularIntensityMapUv:tt&&_(v.specularIntensityMap.channel),transmissionMapUv:k&&_(v.transmissionMap.channel),thicknessMapUv:me&&_(v.thicknessMap.channel),alphaMapUv:Ie&&_(v.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(ee||je),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!Z.attributes.uv&&(lt||Ie),fog:!!W,useFog:v.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Re,skinning:G.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:Ce,morphTextureStride:Qe,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:Je,decodeVideoTexture:lt&&v.map.isVideoTexture===!0&&ut.getTransfer(v.map.colorSpace)===Rt,decodeVideoTextureEmissive:he&&v.emissiveMap.isVideoTexture===!0&&ut.getTransfer(v.emissiveMap.colorSpace)===Rt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Hn,flipSided:v.side===Cn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ue&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&v.extensions.multiDraw===!0||Le)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Dt.vertexUv1s=l.has(1),Dt.vertexUv2s=l.has(2),Dt.vertexUv3s=l.has(3),l.clear(),Dt}function p(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let U in v.defines)b.push(U),b.push(v.defines[U]);return v.isRawShaderMaterial===!1&&(x(b,v),y(b,v),b.push(i.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function x(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapCubeUVHeight),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.morphAttributeCount),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function y(v,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),b.gradientMap&&o.enable(22),v.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),v.push(o.mask)}function M(v){let b=m[v.type],U;if(b){let B=Vi[b];U=x0.clone(B.uniforms)}else U=v.uniforms;return U}function A(v,b){let U;for(let B=0,G=h.length;B<G;B++){let W=h[B];if(W.cacheKey===b){U=W,++U.usedTimes;break}}return U===void 0&&(U=new Wv(i,b,v,r),h.push(U)),U}function C(v){if(--v.usedTimes===0){let b=h.indexOf(v);h[b]=h[h.length-1],h.pop(),v.destroy()}}function S(v){c.remove(v)}function T(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:M,acquireProgram:A,releaseProgram:C,releaseShaderCache:S,programs:h,dispose:T}}function Yv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function jv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Em(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Am(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,f,d,m,_,g){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:_,group:g},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=_,p.group=g),e++,p}function o(u,f,d,m,_,g){let p=a(u,f,d,m,_,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(u,f,d,m,_,g){let p=a(u,f,d,m,_,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||jv),n.length>1&&n.sort(f||Em),s.length>1&&s.sort(f||Em)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function Zv(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Am,i.set(n,[a])):s>=r.length?(a=new Am,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Kv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new Ee};break;case"SpotLight":t={position:new F,direction:new F,color:new Ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Ee,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Ee,groundColor:new Ee};break;case"RectAreaLight":t={color:new Ee,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function Jv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function Qv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function e3(i){let e=new Kv,t=Jv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new F);let s=new F,r=new We,a=new We;function o(l){let h=0,u=0,f=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let d=0,m=0,_=0,g=0,p=0,x=0,y=0,M=0,A=0,C=0,S=0;l.sort(Qv);for(let v=0,b=l.length;v<b;v++){let U=l[v],B=U.color,G=U.intensity,W=U.distance,Z=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)h+=B.r*G,u+=B.g*G,f+=B.b*G;else if(U.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(U.sh.coefficients[Y],G);S++}else if(U.isDirectionalLight){let Y=e.get(U);if(Y.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let le=U.shadow,K=t.get(U);K.shadowIntensity=le.intensity,K.shadowBias=le.bias,K.shadowNormalBias=le.normalBias,K.shadowRadius=le.radius,K.shadowMapSize=le.mapSize,n.directionalShadow[d]=K,n.directionalShadowMap[d]=Z,n.directionalShadowMatrix[d]=U.shadow.matrix,x++}n.directional[d]=Y,d++}else if(U.isSpotLight){let Y=e.get(U);Y.position.setFromMatrixPosition(U.matrixWorld),Y.color.copy(B).multiplyScalar(G),Y.distance=W,Y.coneCos=Math.cos(U.angle),Y.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),Y.decay=U.decay,n.spot[_]=Y;let le=U.shadow;if(U.map&&(n.spotLightMap[A]=U.map,A++,le.updateMatrices(U),U.castShadow&&C++),n.spotLightMatrix[_]=le.matrix,U.castShadow){let K=t.get(U);K.shadowIntensity=le.intensity,K.shadowBias=le.bias,K.shadowNormalBias=le.normalBias,K.shadowRadius=le.radius,K.shadowMapSize=le.mapSize,n.spotShadow[_]=K,n.spotShadowMap[_]=Z,M++}_++}else if(U.isRectAreaLight){let Y=e.get(U);Y.color.copy(B).multiplyScalar(G),Y.halfWidth.set(U.width*.5,0,0),Y.halfHeight.set(0,U.height*.5,0),n.rectArea[g]=Y,g++}else if(U.isPointLight){let Y=e.get(U);if(Y.color.copy(U.color).multiplyScalar(U.intensity),Y.distance=U.distance,Y.decay=U.decay,U.castShadow){let le=U.shadow,K=t.get(U);K.shadowIntensity=le.intensity,K.shadowBias=le.bias,K.shadowNormalBias=le.normalBias,K.shadowRadius=le.radius,K.shadowMapSize=le.mapSize,K.shadowCameraNear=le.camera.near,K.shadowCameraFar=le.camera.far,n.pointShadow[m]=K,n.pointShadowMap[m]=Z,n.pointShadowMatrix[m]=U.shadow.matrix,y++}n.point[m]=Y,m++}else if(U.isHemisphereLight){let Y=e.get(U);Y.skyColor.copy(U.color).multiplyScalar(G),Y.groundColor.copy(U.groundColor).multiplyScalar(G),n.hemi[p]=Y,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Me.LTC_FLOAT_1,n.rectAreaLTC2=Me.LTC_FLOAT_2):(n.rectAreaLTC1=Me.LTC_HALF_1,n.rectAreaLTC2=Me.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let T=n.hash;(T.directionalLength!==d||T.pointLength!==m||T.spotLength!==_||T.rectAreaLength!==g||T.hemiLength!==p||T.numDirectionalShadows!==x||T.numPointShadows!==y||T.numSpotShadows!==M||T.numSpotMaps!==A||T.numLightProbes!==S)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=M+A-C,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=S,T.directionalLength=d,T.pointLength=m,T.spotLength=_,T.rectAreaLength=g,T.hemiLength=p,T.numDirectionalShadows=x,T.numPointShadows=y,T.numSpotShadows=M,T.numSpotMaps=A,T.numLightProbes=S,n.version=$v++)}function c(l,h){let u=0,f=0,d=0,m=0,_=0,g=h.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){let y=l[p];if(y.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),u++}else if(y.isSpotLight){let M=n.spot[d];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),d++}else if(y.isRectAreaLight){let M=n.rectArea[m];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),m++}else if(y.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let M=n.hemi[_];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(g),_++}}}return{setup:o,setupView:c,state:n}}function Rm(i){let e=new e3(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function t3(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Rm(i),e.set(s,[o])):r>=a.length?(o=new Rm(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function s3(i,e,t){let n=new xo,s=new se,r=new se,a=new ot,o=new _l({depthPacking:Vp}),c=new yl,l={},h=t.maxTextureSize,u={[Mi]:Cn,[Cn]:Mi,[Hn]:Hn},f=new zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:n3,fragmentShader:i3}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Nt;m.setAttribute("position",new Bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new $e(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mu;let p=this.type;this.render=function(C,S,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;let v=i.getRenderTarget(),b=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),B=i.state;B.setBlending(xs),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let G=p!==zi&&this.type===zi,W=p===zi&&this.type!==zi;for(let Z=0,Y=C.length;Z<Y;Z++){let le=C[Z],K=le.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",le,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let ye=K.getFrameExtents();if(s.multiply(ye),r.copy(K.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ye.x),s.x=r.x*ye.x,K.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ye.y),s.y=r.y*ye.y,K.mapSize.y=r.y)),K.map===null||G===!0||W===!0){let Ce=this.type!==zi?{minFilter:gn,magFilter:gn}:{};K.map!==null&&K.map.dispose(),K.map=new Bn(s.x,s.y,Ce),K.map.texture.name=le.name+".shadowMap",K.camera.updateProjectionMatrix()}i.setRenderTarget(K.map),i.clear();let we=K.getViewportCount();for(let Ce=0;Ce<we;Ce++){let Qe=K.getViewport(Ce);a.set(r.x*Qe.x,r.y*Qe.y,r.x*Qe.z,r.y*Qe.w),B.viewport(a),K.updateMatrices(le,Ce),n=K.getFrustum(),M(S,T,K.camera,le,this.type)}K.isPointLightShadow!==!0&&this.type===zi&&x(K,T),K.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(v,b,U)};function x(C,S){let T=e.update(_);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Bn(s.x,s.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(S,null,T,f,_,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(S,null,T,d,_,null)}function y(C,S,T,v){let b=null,U=T.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(U!==void 0)b=U;else if(b=T.isPointLight===!0?c:o,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let B=b.uuid,G=S.uuid,W=l[B];W===void 0&&(W={},l[B]=W);let Z=W[G];Z===void 0&&(Z=b.clone(),W[G]=Z,S.addEventListener("dispose",A)),b=Z}if(b.visible=S.visible,b.wireframe=S.wireframe,v===zi?b.side=S.shadowSide!==null?S.shadowSide:S.side:b.side=S.shadowSide!==null?S.shadowSide:u[S.side],b.alphaMap=S.alphaMap,b.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,b.map=S.map,b.clipShadows=S.clipShadows,b.clippingPlanes=S.clippingPlanes,b.clipIntersection=S.clipIntersection,b.displacementMap=S.displacementMap,b.displacementScale=S.displacementScale,b.displacementBias=S.displacementBias,b.wireframeLinewidth=S.wireframeLinewidth,b.linewidth=S.linewidth,T.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let B=i.properties.get(b);B.light=T}return b}function M(C,S,T,v,b){if(C.visible===!1)return;if(C.layers.test(S.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&b===zi)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,C.matrixWorld);let G=e.update(C),W=C.material;if(Array.isArray(W)){let Z=G.groups;for(let Y=0,le=Z.length;Y<le;Y++){let K=Z[Y],ye=W[K.materialIndex];if(ye&&ye.visible){let we=y(C,ye,v,b);C.onBeforeShadow(i,C,S,T,G,we,K),i.renderBufferDirect(T,null,G,we,C,K),C.onAfterShadow(i,C,S,T,G,we,K)}}}else if(W.visible){let Z=y(C,W,v,b);C.onBeforeShadow(i,C,S,T,G,Z,null),i.renderBufferDirect(T,null,G,Z,C,null),C.onAfterShadow(i,C,S,T,G,Z,null)}}let B=C.children;for(let G=0,W=B.length;G<W;G++)M(B[G],S,T,v,b)}function A(C){C.target.removeEventListener("dispose",A);for(let T in l){let v=l[T],b=C.target.uuid;b in v&&(v[b].dispose(),delete v[b])}}}function o3(i,e){function t(){let k=!1,me=new ot,ve=null,Ie=new ot(0,0,0,0);return{setMask:function(fe){ve!==fe&&!k&&(i.colorMask(fe,fe,fe,fe),ve=fe)},setLocked:function(fe){k=fe},setClear:function(fe,ie,Ue,Je,Dt){Dt===!0&&(fe*=Je,ie*=Je,Ue*=Je),me.set(fe,ie,Ue,Je),Ie.equals(me)===!1&&(i.clearColor(fe,ie,Ue,Je),Ie.copy(me))},reset:function(){k=!1,ve=null,Ie.set(-1,0,0,0)}}}function n(){let k=!1,me=!1,ve=null,Ie=null,fe=null;return{setReversed:function(ie){if(me!==ie){let Ue=e.get("EXT_clip_control");ie?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),me=ie;let Je=fe;fe=null,this.setClear(Je)}},getReversed:function(){return me},setTest:function(ie){ie?ce(i.DEPTH_TEST):Re(i.DEPTH_TEST)},setMask:function(ie){ve!==ie&&!k&&(i.depthMask(ie),ve=ie)},setFunc:function(ie){if(me&&(ie=r3[ie]),Ie!==ie){switch(ie){case Al:i.depthFunc(i.NEVER);break;case Rl:i.depthFunc(i.ALWAYS);break;case Cl:i.depthFunc(i.LESS);break;case cr:i.depthFunc(i.LEQUAL);break;case Il:i.depthFunc(i.EQUAL);break;case Pl:i.depthFunc(i.GEQUAL);break;case Ll:i.depthFunc(i.GREATER);break;case Dl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ie=ie}},setLocked:function(ie){k=ie},setClear:function(ie){fe!==ie&&(me&&(ie=1-ie),i.clearDepth(ie),fe=ie)},reset:function(){k=!1,ve=null,Ie=null,fe=null,me=!1}}}function s(){let k=!1,me=null,ve=null,Ie=null,fe=null,ie=null,Ue=null,Je=null,Dt=null;return{setTest:function(Tt){k||(Tt?ce(i.STENCIL_TEST):Re(i.STENCIL_TEST))},setMask:function(Tt){me!==Tt&&!k&&(i.stencilMask(Tt),me=Tt)},setFunc:function(Tt,es,Pi){(ve!==Tt||Ie!==es||fe!==Pi)&&(i.stencilFunc(Tt,es,Pi),ve=Tt,Ie=es,fe=Pi)},setOp:function(Tt,es,Pi){(ie!==Tt||Ue!==es||Je!==Pi)&&(i.stencilOp(Tt,es,Pi),ie=Tt,Ue=es,Je=Pi)},setLocked:function(Tt){k=Tt},setClear:function(Tt){Dt!==Tt&&(i.clearStencil(Tt),Dt=Tt)},reset:function(){k=!1,me=null,ve=null,Ie=null,fe=null,ie=null,Ue=null,Je=null,Dt=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,_=!1,g=null,p=null,x=null,y=null,M=null,A=null,C=null,S=new Ee(0,0,0),T=0,v=!1,b=null,U=null,B=null,G=null,W=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,le=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(K)[1]),Y=le>=1):K.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),Y=le>=2);let ye=null,we={},Ce=i.getParameter(i.SCISSOR_BOX),Qe=i.getParameter(i.VIEWPORT),mt=new ot().fromArray(Ce),Et=new ot().fromArray(Qe);function _t(k,me,ve,Ie){let fe=new Uint8Array(4),ie=i.createTexture();i.bindTexture(k,ie),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ue=0;Ue<ve;Ue++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(me,0,i.RGBA,1,1,Ie,0,i.RGBA,i.UNSIGNED_BYTE,fe):i.texImage2D(me+Ue,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,fe);return ie}let Q={};Q[i.TEXTURE_2D]=_t(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=_t(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=_t(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=_t(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ce(i.DEPTH_TEST),a.setFunc(cr),te(!1),ee(pu),ce(i.CULL_FACE),ae(xs);function ce(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function Re(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function Be(k,me){return u[k]!==me?(i.bindFramebuffer(k,me),u[k]=me,k===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=me),k===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=me),!0):!1}function Le(k,me){let ve=d,Ie=!1;if(k){ve=f.get(me),ve===void 0&&(ve=[],f.set(me,ve));let fe=k.textures;if(ve.length!==fe.length||ve[0]!==i.COLOR_ATTACHMENT0){for(let ie=0,Ue=fe.length;ie<Ue;ie++)ve[ie]=i.COLOR_ATTACHMENT0+ie;ve.length=fe.length,Ie=!0}}else ve[0]!==i.BACK&&(ve[0]=i.BACK,Ie=!0);Ie&&i.drawBuffers(ve)}function lt(k){return m!==k?(i.useProgram(k),m=k,!0):!1}let Lt={[Ns]:i.FUNC_ADD,[fp]:i.FUNC_SUBTRACT,[dp]:i.FUNC_REVERSE_SUBTRACT};Lt[pp]=i.MIN,Lt[mp]=i.MAX;let O={[gp]:i.ZERO,[xp]:i.ONE,[_p]:i.SRC_COLOR,[nl]:i.SRC_ALPHA,[Tp]:i.SRC_ALPHA_SATURATE,[bp]:i.DST_COLOR,[vp]:i.DST_ALPHA,[yp]:i.ONE_MINUS_SRC_COLOR,[il]:i.ONE_MINUS_SRC_ALPHA,[Sp]:i.ONE_MINUS_DST_COLOR,[Mp]:i.ONE_MINUS_DST_ALPHA,[wp]:i.CONSTANT_COLOR,[Ep]:i.ONE_MINUS_CONSTANT_COLOR,[Ap]:i.CONSTANT_ALPHA,[Rp]:i.ONE_MINUS_CONSTANT_ALPHA};function ae(k,me,ve,Ie,fe,ie,Ue,Je,Dt,Tt){if(k===xs){_===!0&&(Re(i.BLEND),_=!1);return}if(_===!1&&(ce(i.BLEND),_=!0),k!==up){if(k!==g||Tt!==v){if((p!==Ns||M!==Ns)&&(i.blendEquation(i.FUNC_ADD),p=Ns,M=Ns),Tt)switch(k){case ar:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ks:i.blendFunc(i.ONE,i.ONE);break;case gu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case ar:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ks:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case gu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}x=null,y=null,A=null,C=null,S.set(0,0,0),T=0,g=k,v=Tt}return}fe=fe||me,ie=ie||ve,Ue=Ue||Ie,(me!==p||fe!==M)&&(i.blendEquationSeparate(Lt[me],Lt[fe]),p=me,M=fe),(ve!==x||Ie!==y||ie!==A||Ue!==C)&&(i.blendFuncSeparate(O[ve],O[Ie],O[ie],O[Ue]),x=ve,y=Ie,A=ie,C=Ue),(Je.equals(S)===!1||Dt!==T)&&(i.blendColor(Je.r,Je.g,Je.b,Dt),S.copy(Je),T=Dt),g=k,v=!1}function ne(k,me){k.side===Hn?Re(i.CULL_FACE):ce(i.CULL_FACE);let ve=k.side===Cn;me&&(ve=!ve),te(ve),k.blending===ar&&k.transparent===!1?ae(xs):ae(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let Ie=k.stencilWrite;o.setTest(Ie),Ie&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),he(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):Re(i.SAMPLE_ALPHA_TO_COVERAGE)}function te(k){b!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),b=k)}function ee(k){k!==cp?(ce(i.CULL_FACE),k!==U&&(k===pu?i.cullFace(i.BACK):k===lp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Re(i.CULL_FACE),U=k}function xe(k){k!==B&&(Y&&i.lineWidth(k),B=k)}function he(k,me,ve){k?(ce(i.POLYGON_OFFSET_FILL),(G!==me||W!==ve)&&(i.polygonOffset(me,ve),G=me,W=ve)):Re(i.POLYGON_OFFSET_FILL)}function _e(k){k?ce(i.SCISSOR_TEST):Re(i.SCISSOR_TEST)}function Ke(k){k===void 0&&(k=i.TEXTURE0+Z-1),ye!==k&&(i.activeTexture(k),ye=k)}function je(k,me,ve){ve===void 0&&(ye===null?ve=i.TEXTURE0+Z-1:ve=ye);let Ie=we[ve];Ie===void 0&&(Ie={type:void 0,texture:void 0},we[ve]=Ie),(Ie.type!==k||Ie.texture!==me)&&(ye!==ve&&(i.activeTexture(ve),ye=ve),i.bindTexture(k,me||Q[k]),Ie.type=k,Ie.texture=me)}function L(){let k=we[ye];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function H(){try{i.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function j(){try{i.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function oe(){try{i.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function J(){try{i.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Fe(){try{i.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ge(){try{i.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function De(){try{i.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ne(){try{i.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ue(){try{i.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Te(k){mt.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),mt.copy(k))}function Ge(k){Et.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),Et.copy(k))}function Oe(k,me){let ve=l.get(me);ve===void 0&&(ve=new WeakMap,l.set(me,ve));let Ie=ve.get(k);Ie===void 0&&(Ie=i.getUniformBlockIndex(me,k.name),ve.set(k,Ie))}function be(k,me){let Ie=l.get(me).get(k);c.get(me)!==Ie&&(i.uniformBlockBinding(me,Ie,k.__bindingPointIndex),c.set(me,Ie))}function tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ye=null,we={},u={},f=new WeakMap,d=[],m=null,_=!1,g=null,p=null,x=null,y=null,M=null,A=null,C=null,S=new Ee(0,0,0),T=0,v=!1,b=null,U=null,B=null,G=null,W=null,mt.set(0,0,i.canvas.width,i.canvas.height),Et.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ce,disable:Re,bindFramebuffer:Be,drawBuffers:Le,useProgram:lt,setBlending:ae,setMaterial:ne,setFlipSided:te,setCullFace:ee,setLineWidth:xe,setPolygonOffset:he,setScissorTest:_e,activeTexture:Ke,bindTexture:je,unbindTexture:L,compressedTexImage2D:w,compressedTexImage3D:H,texImage2D:Ne,texImage3D:ue,updateUBOMapping:Oe,uniformBlockBinding:be,texStorage2D:ge,texStorage3D:De,texSubImage2D:j,texSubImage3D:oe,compressedTexSubImage2D:J,compressedTexSubImage3D:Fe,scissor:Te,viewport:Ge,reset:tt}}function a3(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new se,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,w){return d?new OffscreenCanvas(L,w):ho("canvas")}function _(L,w,H){let j=1,oe=je(L);if((oe.width>H||oe.height>H)&&(j=H/Math.max(oe.width,oe.height)),j<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let J=Math.floor(j*oe.width),Fe=Math.floor(j*oe.height);u===void 0&&(u=m(J,Fe));let ge=w?m(J,Fe):u;return ge.width=J,ge.height=Fe,ge.getContext("2d").drawImage(L,0,0,J,Fe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+J+"x"+Fe+")."),ge}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),L;return L}function g(L){return L.generateMipmaps}function p(L){i.generateMipmap(L)}function x(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(L,w,H,j,oe=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let J=w;if(w===i.RED&&(H===i.FLOAT&&(J=i.R32F),H===i.HALF_FLOAT&&(J=i.R16F),H===i.UNSIGNED_BYTE&&(J=i.R8)),w===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.R8UI),H===i.UNSIGNED_SHORT&&(J=i.R16UI),H===i.UNSIGNED_INT&&(J=i.R32UI),H===i.BYTE&&(J=i.R8I),H===i.SHORT&&(J=i.R16I),H===i.INT&&(J=i.R32I)),w===i.RG&&(H===i.FLOAT&&(J=i.RG32F),H===i.HALF_FLOAT&&(J=i.RG16F),H===i.UNSIGNED_BYTE&&(J=i.RG8)),w===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.RG8UI),H===i.UNSIGNED_SHORT&&(J=i.RG16UI),H===i.UNSIGNED_INT&&(J=i.RG32UI),H===i.BYTE&&(J=i.RG8I),H===i.SHORT&&(J=i.RG16I),H===i.INT&&(J=i.RG32I)),w===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.RGB8UI),H===i.UNSIGNED_SHORT&&(J=i.RGB16UI),H===i.UNSIGNED_INT&&(J=i.RGB32UI),H===i.BYTE&&(J=i.RGB8I),H===i.SHORT&&(J=i.RGB16I),H===i.INT&&(J=i.RGB32I)),w===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),H===i.UNSIGNED_INT&&(J=i.RGBA32UI),H===i.BYTE&&(J=i.RGBA8I),H===i.SHORT&&(J=i.RGBA16I),H===i.INT&&(J=i.RGBA32I)),w===i.RGB&&(H===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),w===i.RGBA){let Fe=oe?ua:ut.getTransfer(j);H===i.FLOAT&&(J=i.RGBA32F),H===i.HALF_FLOAT&&(J=i.RGBA16F),H===i.UNSIGNED_BYTE&&(J=Fe===Rt?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function M(L,w){let H;return L?w===null||w===zs||w===wo?H=i.DEPTH24_STENCIL8:w===ai?H=i.DEPTH32F_STENCIL8:w===To&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===zs||w===wo?H=i.DEPTH_COMPONENT24:w===ai?H=i.DEPTH_COMPONENT32F:w===To&&(H=i.DEPTH_COMPONENT16),H}function A(L,w){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==gn&&L.minFilter!==sn?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function C(L){let w=L.target;w.removeEventListener("dispose",C),T(w),w.isVideoTexture&&h.delete(w)}function S(L){let w=L.target;w.removeEventListener("dispose",S),b(w)}function T(L){let w=n.get(L);if(w.__webglInit===void 0)return;let H=L.source,j=f.get(H);if(j){let oe=j[w.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&v(L),Object.keys(j).length===0&&f.delete(H)}n.remove(L)}function v(L){let w=n.get(L);i.deleteTexture(w.__webglTexture);let H=L.source,j=f.get(H);delete j[w.__cacheKey],a.memory.textures--}function b(L){let w=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(w.__webglFramebuffer[j]))for(let oe=0;oe<w.__webglFramebuffer[j].length;oe++)i.deleteFramebuffer(w.__webglFramebuffer[j][oe]);else i.deleteFramebuffer(w.__webglFramebuffer[j]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[j])}else{if(Array.isArray(w.__webglFramebuffer))for(let j=0;j<w.__webglFramebuffer.length;j++)i.deleteFramebuffer(w.__webglFramebuffer[j]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let j=0;j<w.__webglColorRenderbuffer.length;j++)w.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[j]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let H=L.textures;for(let j=0,oe=H.length;j<oe;j++){let J=n.get(H[j]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),a.memory.textures--),n.remove(H[j])}n.remove(L)}let U=0;function B(){U=0}function G(){let L=U;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),U+=1,L}function W(L){let w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function Z(L,w){let H=n.get(L);if(L.isVideoTexture&&_e(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&H.__version!==L.version){let j=L.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(H,L,w);return}}else L.isExternalTexture&&(H.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+w)}function Y(L,w){let H=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&H.__version!==L.version){Q(H,L,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+w)}function le(L,w){let H=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&H.__version!==L.version){Q(H,L,w);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+w)}function K(L,w){let H=n.get(L);if(L.version>0&&H.__version!==L.version){ce(H,L,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+w)}let ye={[Ni]:i.REPEAT,[Li]:i.CLAMP_TO_EDGE,[co]:i.MIRRORED_REPEAT},we={[gn]:i.NEAREST,[Fl]:i.NEAREST_MIPMAP_NEAREST,[Ar]:i.NEAREST_MIPMAP_LINEAR,[sn]:i.LINEAR,[So]:i.LINEAR_MIPMAP_NEAREST,[Si]:i.LINEAR_MIPMAP_LINEAR},Ce={[Gp]:i.NEVER,[Zp]:i.ALWAYS,[Wp]:i.LESS,[Iu]:i.LEQUAL,[Xp]:i.EQUAL,[jp]:i.GEQUAL,[qp]:i.GREATER,[Yp]:i.NOTEQUAL};function Qe(L,w){if(w.type===ai&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===sn||w.magFilter===So||w.magFilter===Ar||w.magFilter===Si||w.minFilter===sn||w.minFilter===So||w.minFilter===Ar||w.minFilter===Si)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,ye[w.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,ye[w.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,ye[w.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,we[w.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,we[w.minFilter]),w.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,Ce[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===gn||w.minFilter!==Ar&&w.minFilter!==Si||w.type===ai&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function mt(L,w){let H=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",C));let j=w.source,oe=f.get(j);oe===void 0&&(oe={},f.set(j,oe));let J=W(w);if(J!==L.__cacheKey){oe[J]===void 0&&(oe[J]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),oe[J].usedTimes++;let Fe=oe[L.__cacheKey];Fe!==void 0&&(oe[L.__cacheKey].usedTimes--,Fe.usedTimes===0&&v(w)),L.__cacheKey=J,L.__webglTexture=oe[J].texture}return H}function Et(L,w,H){return Math.floor(Math.floor(L/H)/w)}function _t(L,w,H,j){let J=L.updateRanges;if(J.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,H,j,w.data);else{J.sort((ue,Te)=>ue.start-Te.start);let Fe=0;for(let ue=1;ue<J.length;ue++){let Te=J[Fe],Ge=J[ue],Oe=Te.start+Te.count,be=Et(Ge.start,w.width,4),tt=Et(Te.start,w.width,4);Ge.start<=Oe+1&&be===tt&&Et(Ge.start+Ge.count-1,w.width,4)===be?Te.count=Math.max(Te.count,Ge.start+Ge.count-Te.start):(++Fe,J[Fe]=Ge)}J.length=Fe+1;let ge=i.getParameter(i.UNPACK_ROW_LENGTH),De=i.getParameter(i.UNPACK_SKIP_PIXELS),Ne=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let ue=0,Te=J.length;ue<Te;ue++){let Ge=J[ue],Oe=Math.floor(Ge.start/4),be=Math.ceil(Ge.count/4),tt=Oe%w.width,k=Math.floor(Oe/w.width),me=be,ve=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),i.pixelStorei(i.UNPACK_SKIP_ROWS,k),t.texSubImage2D(i.TEXTURE_2D,0,tt,k,me,ve,H,j,w.data)}L.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ge),i.pixelStorei(i.UNPACK_SKIP_PIXELS,De),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ne)}}function Q(L,w,H){let j=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(j=i.TEXTURE_3D);let oe=mt(L,w),J=w.source;t.bindTexture(j,L.__webglTexture,i.TEXTURE0+H);let Fe=n.get(J);if(J.version!==Fe.__version||oe===!0){t.activeTexture(i.TEXTURE0+H);let ge=ut.getPrimaries(ut.workingColorSpace),De=w.colorSpace===ys?null:ut.getPrimaries(w.colorSpace),Ne=w.colorSpace===ys||ge===De?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let ue=_(w.image,!1,s.maxTextureSize);ue=Ke(w,ue);let Te=r.convert(w.format,w.colorSpace),Ge=r.convert(w.type),Oe=y(w.internalFormat,Te,Ge,w.colorSpace,w.isVideoTexture);Qe(j,w);let be,tt=w.mipmaps,k=w.isVideoTexture!==!0,me=Fe.__version===void 0||oe===!0,ve=J.dataReady,Ie=A(w,ue);if(w.isDepthTexture)Oe=M(w.format===Eo,w.type),me&&(k?t.texStorage2D(i.TEXTURE_2D,1,Oe,ue.width,ue.height):t.texImage2D(i.TEXTURE_2D,0,Oe,ue.width,ue.height,0,Te,Ge,null));else if(w.isDataTexture)if(tt.length>0){k&&me&&t.texStorage2D(i.TEXTURE_2D,Ie,Oe,tt[0].width,tt[0].height);for(let fe=0,ie=tt.length;fe<ie;fe++)be=tt[fe],k?ve&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,be.width,be.height,Te,Ge,be.data):t.texImage2D(i.TEXTURE_2D,fe,Oe,be.width,be.height,0,Te,Ge,be.data);w.generateMipmaps=!1}else k?(me&&t.texStorage2D(i.TEXTURE_2D,Ie,Oe,ue.width,ue.height),ve&&_t(w,ue,Te,Ge)):t.texImage2D(i.TEXTURE_2D,0,Oe,ue.width,ue.height,0,Te,Ge,ue.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){k&&me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,Oe,tt[0].width,tt[0].height,ue.depth);for(let fe=0,ie=tt.length;fe<ie;fe++)if(be=tt[fe],w.format!==Qn)if(Te!==null)if(k){if(ve)if(w.layerUpdates.size>0){let Ue=Bu(be.width,be.height,w.format,w.type);for(let Je of w.layerUpdates){let Dt=be.data.subarray(Je*Ue/be.data.BYTES_PER_ELEMENT,(Je+1)*Ue/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,Je,be.width,be.height,1,Te,Dt)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,be.width,be.height,ue.depth,Te,be.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,fe,Oe,be.width,be.height,ue.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?ve&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,be.width,be.height,ue.depth,Te,Ge,be.data):t.texImage3D(i.TEXTURE_2D_ARRAY,fe,Oe,be.width,be.height,ue.depth,0,Te,Ge,be.data)}else{k&&me&&t.texStorage2D(i.TEXTURE_2D,Ie,Oe,tt[0].width,tt[0].height);for(let fe=0,ie=tt.length;fe<ie;fe++)be=tt[fe],w.format!==Qn?Te!==null?k?ve&&t.compressedTexSubImage2D(i.TEXTURE_2D,fe,0,0,be.width,be.height,Te,be.data):t.compressedTexImage2D(i.TEXTURE_2D,fe,Oe,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?ve&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,be.width,be.height,Te,Ge,be.data):t.texImage2D(i.TEXTURE_2D,fe,Oe,be.width,be.height,0,Te,Ge,be.data)}else if(w.isDataArrayTexture)if(k){if(me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,Oe,ue.width,ue.height,ue.depth),ve)if(w.layerUpdates.size>0){let fe=Bu(ue.width,ue.height,w.format,w.type);for(let ie of w.layerUpdates){let Ue=ue.data.subarray(ie*fe/ue.data.BYTES_PER_ELEMENT,(ie+1)*fe/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ie,ue.width,ue.height,1,Te,Ge,Ue)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,Te,Ge,ue.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Oe,ue.width,ue.height,ue.depth,0,Te,Ge,ue.data);else if(w.isData3DTexture)k?(me&&t.texStorage3D(i.TEXTURE_3D,Ie,Oe,ue.width,ue.height,ue.depth),ve&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,Te,Ge,ue.data)):t.texImage3D(i.TEXTURE_3D,0,Oe,ue.width,ue.height,ue.depth,0,Te,Ge,ue.data);else if(w.isFramebufferTexture){if(me)if(k)t.texStorage2D(i.TEXTURE_2D,Ie,Oe,ue.width,ue.height);else{let fe=ue.width,ie=ue.height;for(let Ue=0;Ue<Ie;Ue++)t.texImage2D(i.TEXTURE_2D,Ue,Oe,fe,ie,0,Te,Ge,null),fe>>=1,ie>>=1}}else if(tt.length>0){if(k&&me){let fe=je(tt[0]);t.texStorage2D(i.TEXTURE_2D,Ie,Oe,fe.width,fe.height)}for(let fe=0,ie=tt.length;fe<ie;fe++)be=tt[fe],k?ve&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,Te,Ge,be):t.texImage2D(i.TEXTURE_2D,fe,Oe,Te,Ge,be);w.generateMipmaps=!1}else if(k){if(me){let fe=je(ue);t.texStorage2D(i.TEXTURE_2D,Ie,Oe,fe.width,fe.height)}ve&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Te,Ge,ue)}else t.texImage2D(i.TEXTURE_2D,0,Oe,Te,Ge,ue);g(w)&&p(j),Fe.__version=J.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function ce(L,w,H){if(w.image.length!==6)return;let j=mt(L,w),oe=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+H);let J=n.get(oe);if(oe.version!==J.__version||j===!0){t.activeTexture(i.TEXTURE0+H);let Fe=ut.getPrimaries(ut.workingColorSpace),ge=w.colorSpace===ys?null:ut.getPrimaries(w.colorSpace),De=w.colorSpace===ys||Fe===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let Ne=w.isCompressedTexture||w.image[0].isCompressedTexture,ue=w.image[0]&&w.image[0].isDataTexture,Te=[];for(let ie=0;ie<6;ie++)!Ne&&!ue?Te[ie]=_(w.image[ie],!0,s.maxCubemapSize):Te[ie]=ue?w.image[ie].image:w.image[ie],Te[ie]=Ke(w,Te[ie]);let Ge=Te[0],Oe=r.convert(w.format,w.colorSpace),be=r.convert(w.type),tt=y(w.internalFormat,Oe,be,w.colorSpace),k=w.isVideoTexture!==!0,me=J.__version===void 0||j===!0,ve=oe.dataReady,Ie=A(w,Ge);Qe(i.TEXTURE_CUBE_MAP,w);let fe;if(Ne){k&&me&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,tt,Ge.width,Ge.height);for(let ie=0;ie<6;ie++){fe=Te[ie].mipmaps;for(let Ue=0;Ue<fe.length;Ue++){let Je=fe[Ue];w.format!==Qn?Oe!==null?k?ve&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ue,0,0,Je.width,Je.height,Oe,Je.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ue,tt,Je.width,Je.height,0,Je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ue,0,0,Je.width,Je.height,Oe,be,Je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ue,tt,Je.width,Je.height,0,Oe,be,Je.data)}}}else{if(fe=w.mipmaps,k&&me){fe.length>0&&Ie++;let ie=je(Te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,tt,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(ue){k?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Te[ie].width,Te[ie].height,Oe,be,Te[ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,tt,Te[ie].width,Te[ie].height,0,Oe,be,Te[ie].data);for(let Ue=0;Ue<fe.length;Ue++){let Dt=fe[Ue].image[ie].image;k?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ue+1,0,0,Dt.width,Dt.height,Oe,be,Dt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ue+1,tt,Dt.width,Dt.height,0,Oe,be,Dt.data)}}else{k?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Oe,be,Te[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,tt,Oe,be,Te[ie]);for(let Ue=0;Ue<fe.length;Ue++){let Je=fe[Ue];k?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ue+1,0,0,Oe,be,Je.image[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ue+1,tt,Oe,be,Je.image[ie])}}}g(w)&&p(i.TEXTURE_CUBE_MAP),J.__version=oe.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function Re(L,w,H,j,oe,J){let Fe=r.convert(H.format,H.colorSpace),ge=r.convert(H.type),De=y(H.internalFormat,Fe,ge,H.colorSpace),Ne=n.get(w),ue=n.get(H);if(ue.__renderTarget=w,!Ne.__hasExternalTextures){let Te=Math.max(1,w.width>>J),Ge=Math.max(1,w.height>>J);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,J,De,Te,Ge,w.depth,0,Fe,ge,null):t.texImage2D(oe,J,De,Te,Ge,0,Fe,ge,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),he(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,oe,ue.__webglTexture,0,xe(w)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,oe,ue.__webglTexture,J),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Be(L,w,H){if(i.bindRenderbuffer(i.RENDERBUFFER,L),w.depthBuffer){let j=w.depthTexture,oe=j&&j.isDepthTexture?j.type:null,J=M(w.stencilBuffer,oe),Fe=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=xe(w);he(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge,J,w.width,w.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge,J,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,J,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Fe,i.RENDERBUFFER,L)}else{let j=w.textures;for(let oe=0;oe<j.length;oe++){let J=j[oe],Fe=r.convert(J.format,J.colorSpace),ge=r.convert(J.type),De=y(J.internalFormat,Fe,ge,J.colorSpace),Ne=xe(w);H&&he(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,De,w.width,w.height):he(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ne,De,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,De,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Le(L,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=n.get(w.depthTexture);j.__renderTarget=w,(!j.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),Z(w.depthTexture,0);let oe=j.__webglTexture,J=xe(w);if(w.depthTexture.format===lo)he(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0);else if(w.depthTexture.format===Eo)he(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function lt(L){let w=n.get(L),H=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){let j=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),j){let oe=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,j.removeEventListener("dispose",oe)};j.addEventListener("dispose",oe),w.__depthDisposeCallback=oe}w.__boundDepthTexture=j}if(L.depthTexture&&!w.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let j=L.texture.mipmaps;j&&j.length>0?Le(w.__webglFramebuffer[0],L):Le(w.__webglFramebuffer,L)}else if(H){w.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[j]),w.__webglDepthbuffer[j]===void 0)w.__webglDepthbuffer[j]=i.createRenderbuffer(),Be(w.__webglDepthbuffer[j],L,!1);else{let oe=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=w.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,J)}}else{let j=L.texture.mipmaps;if(j&&j.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Be(w.__webglDepthbuffer,L,!1);else{let oe=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,J)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(L,w,H){let j=n.get(L);w!==void 0&&Re(j.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&lt(L)}function O(L){let w=L.texture,H=n.get(L),j=n.get(w);L.addEventListener("dispose",S);let oe=L.textures,J=L.isWebGLCubeRenderTarget===!0,Fe=oe.length>1;if(Fe||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=w.version,a.memory.textures++),J){H.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer[ge]=[];for(let De=0;De<w.mipmaps.length;De++)H.__webglFramebuffer[ge][De]=i.createFramebuffer()}else H.__webglFramebuffer[ge]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer=[];for(let ge=0;ge<w.mipmaps.length;ge++)H.__webglFramebuffer[ge]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Fe)for(let ge=0,De=oe.length;ge<De;ge++){let Ne=n.get(oe[ge]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&he(L)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ge=0;ge<oe.length;ge++){let De=oe[ge];H.__webglColorRenderbuffer[ge]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[ge]);let Ne=r.convert(De.format,De.colorSpace),ue=r.convert(De.type),Te=y(De.internalFormat,Ne,ue,De.colorSpace,L.isXRRenderTarget===!0),Ge=xe(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ge,Te,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,H.__webglColorRenderbuffer[ge])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Be(H.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),Qe(i.TEXTURE_CUBE_MAP,w);for(let ge=0;ge<6;ge++)if(w.mipmaps&&w.mipmaps.length>0)for(let De=0;De<w.mipmaps.length;De++)Re(H.__webglFramebuffer[ge][De],L,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,De);else Re(H.__webglFramebuffer[ge],L,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);g(w)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Fe){for(let ge=0,De=oe.length;ge<De;ge++){let Ne=oe[ge],ue=n.get(Ne),Te=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Te=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Te,ue.__webglTexture),Qe(Te,Ne),Re(H.__webglFramebuffer,L,Ne,i.COLOR_ATTACHMENT0+ge,Te,0),g(Ne)&&p(Te)}t.unbindTexture()}else{let ge=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ge=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,j.__webglTexture),Qe(ge,w),w.mipmaps&&w.mipmaps.length>0)for(let De=0;De<w.mipmaps.length;De++)Re(H.__webglFramebuffer[De],L,w,i.COLOR_ATTACHMENT0,ge,De);else Re(H.__webglFramebuffer,L,w,i.COLOR_ATTACHMENT0,ge,0);g(w)&&p(ge),t.unbindTexture()}L.depthBuffer&&lt(L)}function ae(L){let w=L.textures;for(let H=0,j=w.length;H<j;H++){let oe=w[H];if(g(oe)){let J=x(L),Fe=n.get(oe).__webglTexture;t.bindTexture(J,Fe),p(J),t.unbindTexture()}}}let ne=[],te=[];function ee(L){if(L.samples>0){if(he(L)===!1){let w=L.textures,H=L.width,j=L.height,oe=i.COLOR_BUFFER_BIT,J=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Fe=n.get(L),ge=w.length>1;if(ge)for(let Ne=0;Ne<w.length;Ne++)t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer);let De=L.texture.mipmaps;De&&De.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let Ne=0;Ne<w.length;Ne++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),ge){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Fe.__webglColorRenderbuffer[Ne]);let ue=n.get(w[Ne]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ue,0)}i.blitFramebuffer(0,0,H,j,0,0,H,j,oe,i.NEAREST),c===!0&&(ne.length=0,te.length=0,ne.push(i.COLOR_ATTACHMENT0+Ne),L.depthBuffer&&L.resolveDepthBuffer===!1&&(ne.push(J),te.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,te)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ne))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ge)for(let Ne=0;Ne<w.length;Ne++){t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,Fe.__webglColorRenderbuffer[Ne]);let ue=n.get(w[Ne]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,ue,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let w=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function xe(L){return Math.min(s.maxSamples,L.samples)}function he(L){let w=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function _e(L){let w=a.render.frame;h.get(L)!==w&&(h.set(L,w),L.update())}function Ke(L,w){let H=L.colorSpace,j=L.format,oe=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||H!==xn&&H!==ys&&(ut.getTransfer(H)===Rt?(j!==Qn||oe!==Ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),w}function je(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=G,this.resetTextureUnits=B,this.setTexture2D=Z,this.setTexture2DArray=Y,this.setTexture3D=le,this.setTextureCube=K,this.rebindTextures=Lt,this.setupRenderTarget=O,this.updateRenderTargetMipmap=ae,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=he}function c3(i,e){function t(n,s=ys){let r,a=ut.getTransfer(s);if(n===Ti)return i.UNSIGNED_BYTE;if(n===Bl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===kl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Su)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Tu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Mu)return i.BYTE;if(n===bu)return i.SHORT;if(n===To)return i.UNSIGNED_SHORT;if(n===Ol)return i.INT;if(n===zs)return i.UNSIGNED_INT;if(n===ai)return i.FLOAT;if(n===Vs)return i.HALF_FLOAT;if(n===wu)return i.ALPHA;if(n===Eu)return i.RGB;if(n===Qn)return i.RGBA;if(n===lo)return i.DEPTH_COMPONENT;if(n===Eo)return i.DEPTH_STENCIL;if(n===Ao)return i.RED;if(n===zl)return i.RED_INTEGER;if(n===Au)return i.RG;if(n===Vl)return i.RG_INTEGER;if(n===Hl)return i.RGBA_INTEGER;if(n===Xa||n===qa||n===Ya||n===ja)if(a===Rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Xa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Xa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ya)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ja)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Gl||n===Wl||n===Xl||n===ql)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ql)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yl||n===jl||n===Zl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Yl||n===jl)return a===Rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Zl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Kl||n===Jl||n===$l||n===Ql||n===e0||n===t0||n===n0||n===i0||n===s0||n===r0||n===o0||n===a0||n===c0||n===l0)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Kl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Jl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$l)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ql)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===e0)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===t0)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===n0)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===i0)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===s0)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===r0)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===o0)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===a0)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===c0)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===l0)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===h0||n===u0||n===f0)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===h0)return a===Rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===u0)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===f0)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===d0||n===p0||n===m0||n===g0)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===d0)return r.COMPRESSED_RED_RGTC1_EXT;if(n===p0)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===m0)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===g0)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===wo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function f3(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Nu(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,x,y,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,M)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,x,y):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Cn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Cn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let x=e.get(p),y=x.envMap,M=x.envMapRotation;y&&(g.envMap.value=y,Ir.copy(M),Ir.x*=-1,Ir.y*=-1,Ir.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ir.y*=-1,Ir.z*=-1),g.envMapRotation.value.setFromMatrix4(u3.makeRotationFromEuler(Ir)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,x,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=y*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,x){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Cn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let x=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function d3(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,y){let M=y.program;n.uniformBlockBinding(x,M)}function l(x,y){let M=s[x.id];M===void 0&&(m(x),M=h(x),s[x.id]=M,x.addEventListener("dispose",g));let A=y.program;n.updateUBOMapping(x,A);let C=e.render.frame;r[x.id]!==C&&(f(x),r[x.id]=C)}function h(x){let y=u();x.__bindingPointIndex=y;let M=i.createBuffer(),A=x.__size,C=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,A,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,M),M}function u(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){let y=s[x.id],M=x.uniforms,A=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let C=0,S=M.length;C<S;C++){let T=Array.isArray(M[C])?M[C]:[M[C]];for(let v=0,b=T.length;v<b;v++){let U=T[v];if(d(U,C,v,A)===!0){let B=U.__offset,G=Array.isArray(U.value)?U.value:[U.value],W=0;for(let Z=0;Z<G.length;Z++){let Y=G[Z],le=_(Y);typeof Y=="number"||typeof Y=="boolean"?(U.__data[0]=Y,i.bufferSubData(i.UNIFORM_BUFFER,B+W,U.__data)):Y.isMatrix3?(U.__data[0]=Y.elements[0],U.__data[1]=Y.elements[1],U.__data[2]=Y.elements[2],U.__data[3]=0,U.__data[4]=Y.elements[3],U.__data[5]=Y.elements[4],U.__data[6]=Y.elements[5],U.__data[7]=0,U.__data[8]=Y.elements[6],U.__data[9]=Y.elements[7],U.__data[10]=Y.elements[8],U.__data[11]=0):(Y.toArray(U.__data,W),W+=le.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,U.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(x,y,M,A){let C=x.value,S=y+"_"+M;if(A[S]===void 0)return typeof C=="number"||typeof C=="boolean"?A[S]=C:A[S]=C.clone(),!0;{let T=A[S];if(typeof C=="number"||typeof C=="boolean"){if(T!==C)return A[S]=C,!0}else if(T.equals(C)===!1)return T.copy(C),!0}return!1}function m(x){let y=x.uniforms,M=0,A=16;for(let S=0,T=y.length;S<T;S++){let v=Array.isArray(y[S])?y[S]:[y[S]];for(let b=0,U=v.length;b<U;b++){let B=v[b],G=Array.isArray(B.value)?B.value:[B.value];for(let W=0,Z=G.length;W<Z;W++){let Y=G[W],le=_(Y),K=M%A,ye=K%le.boundary,we=K+ye;M+=ye,we!==0&&A-we<le.storage&&(M+=A-we),B.__data=new Float32Array(le.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=M,M+=le.storage}}}let C=M%A;return C>0&&(M+=A-C),x.__size=M,x.__cache={},this}function _(x){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function g(x){let y=x.target;y.removeEventListener("dispose",g);let M=a.indexOf(y.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let x in s)i.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}var V2,H2,G2,W2,X2,q2,Y2,j2,Z2,K2,J2,$2,Q2,ex,tx,nx,ix,sx,rx,ox,ax,cx,lx,hx,ux,fx,dx,px,mx,gx,xx,_x,yx,vx,Mx,bx,Sx,Tx,wx,Ex,Ax,Rx,Cx,Ix,Px,Lx,Dx,Nx,Ux,Fx,Ox,Bx,kx,zx,Vx,Hx,Gx,Wx,Xx,qx,Yx,jx,Zx,Kx,Jx,$x,Qx,e_,t_,n_,i_,s_,r_,o_,a_,c_,l_,h_,u_,f_,d_,p_,m_,g_,x_,__,y_,v_,M_,b_,S_,T_,w_,E_,A_,R_,C_,I_,P_,L_,D_,N_,U_,F_,O_,B_,k_,z_,V_,H_,G_,W_,X_,q_,Y_,j_,Z_,K_,J_,$_,Q_,ey,ty,ny,iy,sy,ry,oy,ay,cy,ly,hy,uy,fy,dy,py,my,gy,xy,_y,yy,st,Me,Vi,_0,Cr,vy,Io,om,Lr,zu,am,Vu,Hu,Gu,Wu,Pr,Co,cm,Ay,M0,Im,fm,Pm,Lm,Dm,dm,pm,mm,gm,xm,qu,Yu,ju,Xu,Po,Tv,wv,vm,v0,Nv,Uv,Ov,Xv,Ku,Ju,$v,n3,i3,r3,l3,h3,$u,Qu,Ir,u3,b0,qt=er(()=>{ku();ku();V2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,H2=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,G2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,W2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,X2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,q2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Y2=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,j2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Z2=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,K2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,J2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Q2=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,ex=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,tx=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,nx=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,ix=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ox=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ax=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,cx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,lx=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,hx=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,ux=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,fx=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,dx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,px=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xx="gl_FragColor = linearToOutputTexel( gl_FragColor );",_x=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,vx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Mx=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,bx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Tx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ex=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ax=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Cx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ix=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Px=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Dx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Nx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ux=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ox=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,kx=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,zx=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Vx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Hx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Kx=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$x=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,e_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,t_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n_=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,i_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,r_=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,o_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,l_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,h_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,u_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,f_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,d_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,p_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,m_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,g_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,x_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,__=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,y_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,v_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,M_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,b_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,S_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,T_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,w_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,E_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,A_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,R_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,C_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,I_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,P_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,L_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,D_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,N_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,U_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,F_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,O_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,B_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,k_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,z_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,V_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Y_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,j_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Z_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,K_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,J_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Q_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ey=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,ty=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ny=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,iy=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sy=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,ry=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,oy=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,ay=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,cy=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ly=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hy=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,uy=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fy=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,dy=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,py=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,my=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,gy=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xy=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,_y=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,yy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,st={alphahash_fragment:V2,alphahash_pars_fragment:H2,alphamap_fragment:G2,alphamap_pars_fragment:W2,alphatest_fragment:X2,alphatest_pars_fragment:q2,aomap_fragment:Y2,aomap_pars_fragment:j2,batching_pars_vertex:Z2,batching_vertex:K2,begin_vertex:J2,beginnormal_vertex:$2,bsdfs:Q2,iridescence_fragment:ex,bumpmap_pars_fragment:tx,clipping_planes_fragment:nx,clipping_planes_pars_fragment:ix,clipping_planes_pars_vertex:sx,clipping_planes_vertex:rx,color_fragment:ox,color_pars_fragment:ax,color_pars_vertex:cx,color_vertex:lx,common:hx,cube_uv_reflection_fragment:ux,defaultnormal_vertex:fx,displacementmap_pars_vertex:dx,displacementmap_vertex:px,emissivemap_fragment:mx,emissivemap_pars_fragment:gx,colorspace_fragment:xx,colorspace_pars_fragment:_x,envmap_fragment:yx,envmap_common_pars_fragment:vx,envmap_pars_fragment:Mx,envmap_pars_vertex:bx,envmap_physical_pars_fragment:Dx,envmap_vertex:Sx,fog_vertex:Tx,fog_pars_vertex:wx,fog_fragment:Ex,fog_pars_fragment:Ax,gradientmap_pars_fragment:Rx,lightmap_pars_fragment:Cx,lights_lambert_fragment:Ix,lights_lambert_pars_fragment:Px,lights_pars_begin:Lx,lights_toon_fragment:Nx,lights_toon_pars_fragment:Ux,lights_phong_fragment:Fx,lights_phong_pars_fragment:Ox,lights_physical_fragment:Bx,lights_physical_pars_fragment:kx,lights_fragment_begin:zx,lights_fragment_maps:Vx,lights_fragment_end:Hx,logdepthbuf_fragment:Gx,logdepthbuf_pars_fragment:Wx,logdepthbuf_pars_vertex:Xx,logdepthbuf_vertex:qx,map_fragment:Yx,map_pars_fragment:jx,map_particle_fragment:Zx,map_particle_pars_fragment:Kx,metalnessmap_fragment:Jx,metalnessmap_pars_fragment:$x,morphinstance_vertex:Qx,morphcolor_vertex:e_,morphnormal_vertex:t_,morphtarget_pars_vertex:n_,morphtarget_vertex:i_,normal_fragment_begin:s_,normal_fragment_maps:r_,normal_pars_fragment:o_,normal_pars_vertex:a_,normal_vertex:c_,normalmap_pars_fragment:l_,clearcoat_normal_fragment_begin:h_,clearcoat_normal_fragment_maps:u_,clearcoat_pars_fragment:f_,iridescence_pars_fragment:d_,opaque_fragment:p_,packing:m_,premultiplied_alpha_fragment:g_,project_vertex:x_,dithering_fragment:__,dithering_pars_fragment:y_,roughnessmap_fragment:v_,roughnessmap_pars_fragment:M_,shadowmap_pars_fragment:b_,shadowmap_pars_vertex:S_,shadowmap_vertex:T_,shadowmask_pars_fragment:w_,skinbase_vertex:E_,skinning_pars_vertex:A_,skinning_vertex:R_,skinnormal_vertex:C_,specularmap_fragment:I_,specularmap_pars_fragment:P_,tonemapping_fragment:L_,tonemapping_pars_fragment:D_,transmission_fragment:N_,transmission_pars_fragment:U_,uv_pars_fragment:F_,uv_pars_vertex:O_,uv_vertex:B_,worldpos_vertex:k_,background_vert:z_,background_frag:V_,backgroundCube_vert:H_,backgroundCube_frag:G_,cube_vert:W_,cube_frag:X_,depth_vert:q_,depth_frag:Y_,distanceRGBA_vert:j_,distanceRGBA_frag:Z_,equirect_vert:K_,equirect_frag:J_,linedashed_vert:$_,linedashed_frag:Q_,meshbasic_vert:ey,meshbasic_frag:ty,meshlambert_vert:ny,meshlambert_frag:iy,meshmatcap_vert:sy,meshmatcap_frag:ry,meshnormal_vert:oy,meshnormal_frag:ay,meshphong_vert:cy,meshphong_frag:ly,meshphysical_vert:hy,meshphysical_frag:uy,meshtoon_vert:fy,meshtoon_frag:dy,points_vert:py,points_frag:my,shadow_vert:gy,shadow_frag:xy,sprite_vert:_y,sprite_frag:yy},Me={common:{diffuse:{value:new Ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Ee(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Vi={basic:{uniforms:bn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:bn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Ee(0)}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:bn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Ee(0)},specular:{value:new Ee(1118481)},shininess:{value:30}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:bn([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new Ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:bn([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new Ee(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:bn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:bn([Me.points,Me.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:bn([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:bn([Me.common,Me.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:bn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:bn([Me.sprite,Me.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distanceRGBA:{uniforms:bn([Me.common,Me.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distanceRGBA_vert,fragmentShader:st.distanceRGBA_frag},shadow:{uniforms:bn([Me.lights,Me.fog,{color:{value:new Ee(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Vi.physical={uniforms:bn([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Ee(0)},specularColor:{value:new Ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};_0={r:0,b:0,g:0},Cr=new Jn,vy=new We;Io=4,om=[.125,.215,.35,.446,.526,.582],Lr=20,zu=new ms,am=new Ee,Vu=null,Hu=0,Gu=0,Wu=!1,Pr=(1+Math.sqrt(5))/2,Co=1/Pr,cm=[new F(-Pr,Co,0),new F(Pr,Co,0),new F(-Co,0,Pr),new F(Co,0,Pr),new F(0,Pr,-Co),new F(0,Pr,Co),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],Ay=new F,M0=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Ay}=r;Vu=this._renderer.getRenderTarget(),Hu=this._renderer.getActiveCubeFace(),Gu=this._renderer.getActiveMipmapLevel(),Wu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=um(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Vu,Hu,Gu),this._renderer.xr.enabled=Wu,e.scissorTest=!1,y0(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===wr||e.mapping===Er?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Vu=this._renderer.getRenderTarget(),Hu=this._renderer.getActiveCubeFace(),Gu=this._renderer.getActiveMipmapLevel(),Wu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:sn,minFilter:sn,generateMipmaps:!1,type:Vs,format:Qn,colorSpace:xn,depthBuffer:!1},s=lm(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lm(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ry(r)),this._blurMaterial=Cy(r,e,t)}return s}_compileMaterial(e){let t=new $e(this._lodPlanes[0],e);this._renderer.compile(t,zu)}_sceneToCubeUV(e,t,n,s,r){let c=new Kt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(am),u.toneMapping=_s,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let _=new Jt({name:"PMREM.Background",side:Cn,depthWrite:!1,depthTest:!1}),g=new $e(new un,_),p=!1,x=e.background;x?x.isColor&&(_.color.copy(x),e.background=null,p=!0):(_.color.copy(am),p=!0);for(let y=0;y<6;y++){let M=y%3;M===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[y],r.y,r.z)):M===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[y]));let A=this._cubeSize;y0(s,M*A,y>2?A:0,A,A),u.setRenderTarget(s),p&&u.render(g,c),u.render(e,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=x}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===wr||e.mapping===Er;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=um()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hm());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new $e(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;y0(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,zu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=cm[(s-r-1)%cm.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new $e(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Lr-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):Lr;g>Lr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Lr}`);let p=[],x=0;for(let S=0;S<Lr;++S){let T=S/_,v=Math.exp(-T*T/2);p.push(v),S===0?x+=v:S<g&&(x+=2*v)}for(let S=0;S<p.length;S++)p[S]=p[S]/x;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:y}=this;f.dTheta.value=m,f.mipInt.value=y-n;let M=this._sizeLods[s],A=3*M*(s>y-Io?s-y+Io:0),C=4*(this._cubeSize-M);y0(t,A,C,3*M,2*M),c.setRenderTarget(t),c.render(u,zu)}};Im=new on,fm=new _r(1,1),Pm=new da,Lm=new al,Dm=new _a,dm=[],pm=[],mm=new Float32Array(16),gm=new Float32Array(9),xm=new Float32Array(4);qu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=nv(t.type)}},Yu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=bv(t.type)}},ju=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Xu=/(\w+)(\])?(\[|\.)?/g;Po=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Sv(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};Tv=37297,wv=0;vm=new et;v0=new F;Nv=/^[ \t]*#include +<([\w\d./]+)>/gm;Uv=new Map;Ov=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Xv=0,Ku=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ju(e),t.set(e,n)),n}},Ju=class{constructor(e){this.id=Xv++,this.code=e,this.usedTimes=0}};$v=0;n3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,i3=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;r3={[Al]:Rl,[Cl]:Ll,[Il]:Dl,[cr]:Pl,[Rl]:Al,[Ll]:Cl,[Dl]:Il,[Pl]:cr};l3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,h3=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,$u=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new wa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new zt({vertexShader:l3,fragmentShader:h3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qu=class extends ls{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,m=null,_=typeof XRWebGLBinding<"u",g=new $u,p={},x=t.getContextAttributes(),y=null,M=null,A=[],C=[],S=new se,T=null,v=new Kt;v.viewport=new ot;let b=new Kt;b.viewport=new ot;let U=[v,b],B=new El,G=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ce=A[Q];return ce===void 0&&(ce=new po,A[Q]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(Q){let ce=A[Q];return ce===void 0&&(ce=new po,A[Q]=ce),ce.getGripSpace()},this.getHand=function(Q){let ce=A[Q];return ce===void 0&&(ce=new po,A[Q]=ce),ce.getHandSpace()};function Z(Q){let ce=C.indexOf(Q.inputSource);if(ce===-1)return;let Re=A[ce];Re!==void 0&&(Re.update(Q.inputSource,Q.frame,l||a),Re.dispatchEvent({type:Q.type,data:Q.inputSource}))}function Y(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",le);for(let Q=0;Q<A.length;Q++){let ce=C[Q];ce!==null&&(C[Q]=null,A[Q].disconnect(ce))}G=null,W=null,g.reset();for(let Q in p)delete p[Q];e.setRenderTarget(y),d=null,f=null,u=null,s=null,M=null,_t.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",le),x.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(S),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,Be=null,Le=null;x.depth&&(Le=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=x.stencil?Eo:lo,Be=x.stencil?wo:zs);let lt={colorFormat:t.RGBA8,depthFormat:Le,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(lt),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new Bn(f.textureWidth,f.textureHeight,{format:Qn,type:Ti,depthTexture:new _r(f.textureWidth,f.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Re={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Re),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Bn(d.framebufferWidth,d.framebufferHeight,{format:Qn,type:Ti,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),_t.setContext(s),_t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function le(Q){for(let ce=0;ce<Q.removed.length;ce++){let Re=Q.removed[ce],Be=C.indexOf(Re);Be>=0&&(C[Be]=null,A[Be].disconnect(Re))}for(let ce=0;ce<Q.added.length;ce++){let Re=Q.added[ce],Be=C.indexOf(Re);if(Be===-1){for(let lt=0;lt<A.length;lt++)if(lt>=C.length){C.push(Re),Be=lt;break}else if(C[lt]===null){C[lt]=Re,Be=lt;break}if(Be===-1)break}let Le=A[Be];Le&&Le.connect(Re)}}let K=new F,ye=new F;function we(Q,ce,Re){K.setFromMatrixPosition(ce.matrixWorld),ye.setFromMatrixPosition(Re.matrixWorld);let Be=K.distanceTo(ye),Le=ce.projectionMatrix.elements,lt=Re.projectionMatrix.elements,Lt=Le[14]/(Le[10]-1),O=Le[14]/(Le[10]+1),ae=(Le[9]+1)/Le[5],ne=(Le[9]-1)/Le[5],te=(Le[8]-1)/Le[0],ee=(lt[8]+1)/lt[0],xe=Lt*te,he=Lt*ee,_e=Be/(-te+ee),Ke=_e*-te;if(ce.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Ke),Q.translateZ(_e),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Le[10]===-1)Q.projectionMatrix.copy(ce.projectionMatrix),Q.projectionMatrixInverse.copy(ce.projectionMatrixInverse);else{let je=Lt+_e,L=O+_e,w=xe-Ke,H=he+(Be-Ke),j=ae*O/L*je,oe=ne*O/L*je;Q.projectionMatrix.makePerspective(w,H,j,oe,je,L),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function Ce(Q,ce){ce===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ce.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let ce=Q.near,Re=Q.far;g.texture!==null&&(g.depthNear>0&&(ce=g.depthNear),g.depthFar>0&&(Re=g.depthFar)),B.near=b.near=v.near=ce,B.far=b.far=v.far=Re,(G!==B.near||W!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),G=B.near,W=B.far),B.layers.mask=Q.layers.mask|6,v.layers.mask=B.layers.mask&3,b.layers.mask=B.layers.mask&5;let Be=Q.parent,Le=B.cameras;Ce(B,Be);for(let lt=0;lt<Le.length;lt++)Ce(Le[lt],Be);Le.length===2?we(B,v,b):B.projectionMatrix.copy(v.projectionMatrix),Qe(Q,B,Be)};function Qe(Q,ce,Re){Re===null?Q.matrix.copy(ce.matrixWorld):(Q.matrix.copy(Re.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ce.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ce.projectionMatrix),Q.projectionMatrixInverse.copy(ce.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=ur*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Q){c=Q,f!==null&&(f.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(B)},this.getCameraTexture=function(Q){return p[Q]};let mt=null;function Et(Q,ce){if(h=ce.getViewerPose(l||a),m=ce,h!==null){let Re=h.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let Be=!1;Re.length!==B.cameras.length&&(B.cameras.length=0,Be=!0);for(let O=0;O<Re.length;O++){let ae=Re[O],ne=null;if(d!==null)ne=d.getViewport(ae);else{let ee=u.getViewSubImage(f,ae);ne=ee.viewport,O===0&&(e.setRenderTargetTextures(M,ee.colorTexture,ee.depthStencilTexture),e.setRenderTarget(M))}let te=U[O];te===void 0&&(te=new Kt,te.layers.enable(O),te.viewport=new ot,U[O]=te),te.matrix.fromArray(ae.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(ae.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(ne.x,ne.y,ne.width,ne.height),O===0&&(B.matrix.copy(te.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Be===!0&&B.cameras.push(te)}let Le=s.enabledFeatures;if(Le&&Le.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let O=u.getDepthInformation(Re[0]);O&&O.isValid&&O.texture&&g.init(O,s.renderState)}if(Le&&Le.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let O=0;O<Re.length;O++){let ae=Re[O].camera;if(ae){let ne=p[ae];ne||(ne=new wa,p[ae]=ne);let te=u.getCameraImage(ae);ne.sourceTexture=te}}}}for(let Re=0;Re<A.length;Re++){let Be=C[Re],Le=A[Re];Be!==null&&Le!==void 0&&Le.update(Be,ce,l||a)}mt&&mt(Q,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),m=null}let _t=new Cm;_t.setAnimationLoop(Et),this.setAnimationLoop=function(Q){mt=Q},this.dispose=function(){}}},Ir=new Jn,u3=new We;b0=class{constructor(e={}){let{canvas:t=Kp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let m=new Uint32Array(4),_=new Int32Array(4),g=null,p=null,x=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_s,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,A=!1;this._outputColorSpace=Wt;let C=0,S=0,T=null,v=-1,b=null,U=new ot,B=new ot,G=null,W=new Ee(0),Z=0,Y=t.width,le=t.height,K=1,ye=null,we=null,Ce=new ot(0,0,Y,le),Qe=new ot(0,0,Y,le),mt=!1,Et=new xo,_t=!1,Q=!1,ce=new We,Re=new F,Be=new ot,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function Lt(){return T===null?K:1}let O=n;function ae(I,z){return t.getContext(I,z)}try{let I={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ve,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",fe,!1),O===null){let z="webgl2";if(O=ae(z,I),O===null)throw ae(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let ne,te,ee,xe,he,_e,Ke,je,L,w,H,j,oe,J,Fe,ge,De,Ne,ue,Te,Ge,Oe,be,tt;function k(){ne=new Py(O),ne.init(),Oe=new c3(O,ne),te=new Ty(O,ne,e,Oe),ee=new o3(O,ne),te.reversedDepthBuffer&&f&&ee.buffers.depth.setReversed(!0),xe=new Ny(O),he=new Yv,_e=new a3(O,ne,ee,he,te,Oe,xe),Ke=new Ey(M),je=new Iy(M),L=new z2(O),be=new by(O,L),w=new Ly(O,L,xe,be),H=new Fy(O,w,L,xe),ue=new Uy(O,te,_e),ge=new wy(he),j=new qv(M,Ke,je,ne,te,be,ge),oe=new f3(M,he),J=new Zv,Fe=new t3(ne),Ne=new My(M,Ke,je,ee,H,d,c),De=new s3(M,H,te),tt=new d3(O,xe,te,ee),Te=new Sy(O,ne,xe),Ge=new Dy(O,ne,xe),xe.programs=j.programs,M.capabilities=te,M.extensions=ne,M.properties=he,M.renderLists=J,M.shadowMap=De,M.state=ee,M.info=xe}k();let me=new Qu(M,O);this.xr=me,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let I=ne.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=ne.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(I){I!==void 0&&(K=I,this.setSize(Y,le,!1))},this.getSize=function(I){return I.set(Y,le)},this.setSize=function(I,z,X=!0){if(me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=I,le=z,t.width=Math.floor(I*K),t.height=Math.floor(z*K),X===!0&&(t.style.width=I+"px",t.style.height=z+"px"),this.setViewport(0,0,I,z)},this.getDrawingBufferSize=function(I){return I.set(Y*K,le*K).floor()},this.setDrawingBufferSize=function(I,z,X){Y=I,le=z,K=X,t.width=Math.floor(I*X),t.height=Math.floor(z*X),this.setViewport(0,0,I,z)},this.getCurrentViewport=function(I){return I.copy(U)},this.getViewport=function(I){return I.copy(Ce)},this.setViewport=function(I,z,X,q){I.isVector4?Ce.set(I.x,I.y,I.z,I.w):Ce.set(I,z,X,q),ee.viewport(U.copy(Ce).multiplyScalar(K).round())},this.getScissor=function(I){return I.copy(Qe)},this.setScissor=function(I,z,X,q){I.isVector4?Qe.set(I.x,I.y,I.z,I.w):Qe.set(I,z,X,q),ee.scissor(B.copy(Qe).multiplyScalar(K).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(I){ee.setScissorTest(mt=I)},this.setOpaqueSort=function(I){ye=I},this.setTransparentSort=function(I){we=I},this.getClearColor=function(I){return I.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(I=!0,z=!0,X=!0){let q=0;if(I){let V=!1;if(T!==null){let de=T.texture.format;V=de===Hl||de===Vl||de===zl}if(V){let de=T.texture.type,Se=de===Ti||de===zs||de===To||de===wo||de===Bl||de===kl,Pe=Ne.getClearColor(),Ae=Ne.getClearAlpha(),He=Pe.r,Xe=Pe.g,ke=Pe.b;Se?(m[0]=He,m[1]=Xe,m[2]=ke,m[3]=Ae,O.clearBufferuiv(O.COLOR,0,m)):(_[0]=He,_[1]=Xe,_[2]=ke,_[3]=Ae,O.clearBufferiv(O.COLOR,0,_))}else q|=O.COLOR_BUFFER_BIT}z&&(q|=O.DEPTH_BUFFER_BIT),X&&(q|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),Ne.dispose(),J.dispose(),Fe.dispose(),he.dispose(),Ke.dispose(),je.dispose(),H.dispose(),be.dispose(),tt.dispose(),j.dispose(),me.dispose(),me.removeEventListener("sessionstart",Pi),me.removeEventListener("sessionend",ud),$s.stop()};function ve(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Ie(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let I=xe.autoReset,z=De.enabled,X=De.autoUpdate,q=De.needsUpdate,V=De.type;k(),xe.autoReset=I,De.enabled=z,De.autoUpdate=X,De.needsUpdate=q,De.type=V}function fe(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function ie(I){let z=I.target;z.removeEventListener("dispose",ie),Ue(z)}function Ue(I){Je(I),he.remove(I)}function Je(I){let z=he.get(I).programs;z!==void 0&&(z.forEach(function(X){j.releaseProgram(X)}),I.isShaderMaterial&&j.releaseShaderCache(I))}this.renderBufferDirect=function(I,z,X,q,V,de){z===null&&(z=Le);let Se=V.isMesh&&V.matrixWorld.determinant()<0,Pe=ng(I,z,X,q,V);ee.setMaterial(q,Se);let Ae=X.index,He=1;if(q.wireframe===!0){if(Ae=w.getWireframeAttribute(X),Ae===void 0)return;He=2}let Xe=X.drawRange,ke=X.attributes.position,ht=Xe.start*He,Ct=(Xe.start+Xe.count)*He;de!==null&&(ht=Math.max(ht,de.start*He),Ct=Math.min(Ct,(de.start+de.count)*He)),Ae!==null?(ht=Math.max(ht,0),Ct=Math.min(Ct,Ae.count)):ke!=null&&(ht=Math.max(ht,0),Ct=Math.min(Ct,ke.count));let Zt=Ct-ht;if(Zt<0||Zt===1/0)return;be.setup(V,q,Pe,X,Ae);let Ot,It=Te;if(Ae!==null&&(Ot=L.get(Ae),It=Ge,It.setIndex(Ot)),V.isMesh)q.wireframe===!0?(ee.setLineWidth(q.wireframeLinewidth*Lt()),It.setMode(O.LINES)):It.setMode(O.TRIANGLES);else if(V.isLine){let ze=q.linewidth;ze===void 0&&(ze=1),ee.setLineWidth(ze*Lt()),V.isLineSegments?It.setMode(O.LINES):V.isLineLoop?It.setMode(O.LINE_LOOP):It.setMode(O.LINE_STRIP)}else V.isPoints?It.setMode(O.POINTS):V.isSprite&&It.setMode(O.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)uo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),It.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(ne.get("WEBGL_multi_draw"))It.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let ze=V._multiDrawStarts,Ht=V._multiDrawCounts,Mt=V._multiDrawCount,qn=Ae?L.get(Ae).bytesPerElement:1,Hr=he.get(q).currentProgram.getUniforms();for(let Yn=0;Yn<Mt;Yn++)Hr.setValue(O,"_gl_DrawID",Yn),It.render(ze[Yn]/qn,Ht[Yn])}else if(V.isInstancedMesh)It.renderInstances(ht,Zt,V.count);else if(X.isInstancedBufferGeometry){let ze=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ht=Math.min(X.instanceCount,ze);It.renderInstances(ht,Zt,Ht)}else It.render(ht,Zt)};function Dt(I,z,X){I.transparent===!0&&I.side===Hn&&I.forceSinglePass===!1?(I.side=Cn,I.needsUpdate=!0,Tc(I,z,X),I.side=Mi,I.needsUpdate=!0,Tc(I,z,X),I.side=Hn):Tc(I,z,X)}this.compile=function(I,z,X=null){X===null&&(X=I),p=Fe.get(X),p.init(z),y.push(p),X.traverseVisible(function(V){V.isLight&&V.layers.test(z.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),I!==X&&I.traverseVisible(function(V){V.isLight&&V.layers.test(z.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();let q=new Set;return I.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let de=V.material;if(de)if(Array.isArray(de))for(let Se=0;Se<de.length;Se++){let Pe=de[Se];Dt(Pe,X,V),q.add(Pe)}else Dt(de,X,V),q.add(de)}),p=y.pop(),q},this.compileAsync=function(I,z,X=null){let q=this.compile(I,z,X);return new Promise(V=>{function de(){if(q.forEach(function(Se){he.get(Se).currentProgram.isReady()&&q.delete(Se)}),q.size===0){V(I);return}setTimeout(de,10)}ne.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let Tt=null;function es(I){Tt&&Tt(I)}function Pi(){$s.stop()}function ud(){$s.start()}let $s=new Cm;$s.setAnimationLoop(es),typeof self<"u"&&$s.setContext(self),this.setAnimationLoop=function(I){Tt=I,me.setAnimationLoop(I),I===null?$s.stop():$s.start()},me.addEventListener("sessionstart",Pi),me.addEventListener("sessionend",ud),this.render=function(I,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(me.cameraAutoUpdate===!0&&me.updateCamera(z),z=me.getCamera()),I.isScene===!0&&I.onBeforeRender(M,I,z,T),p=Fe.get(I,y.length),p.init(z),y.push(p),ce.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Et.setFromProjectionMatrix(ce,vi,z.reversedDepth),Q=this.localClippingEnabled,_t=ge.init(this.clippingPlanes,Q),g=J.get(I,x.length),g.init(),x.push(g),me.enabled===!0&&me.isPresenting===!0){let de=M.xr.getDepthSensingMesh();de!==null&&Mh(de,z,-1/0,M.sortObjects)}Mh(I,z,0,M.sortObjects),g.finish(),M.sortObjects===!0&&g.sort(ye,we),lt=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,lt&&Ne.addToRenderList(g,I),this.info.render.frame++,_t===!0&&ge.beginShadows();let X=p.state.shadowsArray;De.render(X,I,z),_t===!0&&ge.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=g.opaque,V=g.transmissive;if(p.setupLights(),z.isArrayCamera){let de=z.cameras;if(V.length>0)for(let Se=0,Pe=de.length;Se<Pe;Se++){let Ae=de[Se];dd(q,V,I,Ae)}lt&&Ne.render(I);for(let Se=0,Pe=de.length;Se<Pe;Se++){let Ae=de[Se];fd(g,I,Ae,Ae.viewport)}}else V.length>0&&dd(q,V,I,z),lt&&Ne.render(I),fd(g,I,z);T!==null&&S===0&&(_e.updateMultisampleRenderTarget(T),_e.updateRenderTargetMipmap(T)),I.isScene===!0&&I.onAfterRender(M,I,z),be.resetDefaultState(),v=-1,b=null,y.pop(),y.length>0?(p=y[y.length-1],_t===!0&&ge.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function Mh(I,z,X,q){if(I.visible===!1)return;if(I.layers.test(z.layers)){if(I.isGroup)X=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(z);else if(I.isLight)p.pushLight(I),I.castShadow&&p.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||Et.intersectsSprite(I)){q&&Be.setFromMatrixPosition(I.matrixWorld).applyMatrix4(ce);let Se=H.update(I),Pe=I.material;Pe.visible&&g.push(I,Se,Pe,X,Be.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||Et.intersectsObject(I))){let Se=H.update(I),Pe=I.material;if(q&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Be.copy(I.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),Be.copy(Se.boundingSphere.center)),Be.applyMatrix4(I.matrixWorld).applyMatrix4(ce)),Array.isArray(Pe)){let Ae=Se.groups;for(let He=0,Xe=Ae.length;He<Xe;He++){let ke=Ae[He],ht=Pe[ke.materialIndex];ht&&ht.visible&&g.push(I,Se,ht,X,Be.z,ke)}}else Pe.visible&&g.push(I,Se,Pe,X,Be.z,null)}}let de=I.children;for(let Se=0,Pe=de.length;Se<Pe;Se++)Mh(de[Se],z,X,q)}function fd(I,z,X,q){let V=I.opaque,de=I.transmissive,Se=I.transparent;p.setupLightsView(X),_t===!0&&ge.setGlobalState(M.clippingPlanes,X),q&&ee.viewport(U.copy(q)),V.length>0&&Sc(V,z,X),de.length>0&&Sc(de,z,X),Se.length>0&&Sc(Se,z,X),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function dd(I,z,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new Bn(1,1,{generateMipmaps:!0,type:ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float")?Vs:Ti,minFilter:Si,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ut.workingColorSpace}));let de=p.state.transmissionRenderTarget[q.id],Se=q.viewport||U;de.setSize(Se.z*M.transmissionResolutionScale,Se.w*M.transmissionResolutionScale);let Pe=M.getRenderTarget(),Ae=M.getActiveCubeFace(),He=M.getActiveMipmapLevel();M.setRenderTarget(de),M.getClearColor(W),Z=M.getClearAlpha(),Z<1&&M.setClearColor(16777215,.5),M.clear(),lt&&Ne.render(X);let Xe=M.toneMapping;M.toneMapping=_s;let ke=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),_t===!0&&ge.setGlobalState(M.clippingPlanes,q),Sc(I,X,q),_e.updateMultisampleRenderTarget(de),_e.updateRenderTargetMipmap(de),ne.has("WEBGL_multisampled_render_to_texture")===!1){let ht=!1;for(let Ct=0,Zt=z.length;Ct<Zt;Ct++){let Ot=z[Ct],It=Ot.object,ze=Ot.geometry,Ht=Ot.material,Mt=Ot.group;if(Ht.side===Hn&&It.layers.test(q.layers)){let qn=Ht.side;Ht.side=Cn,Ht.needsUpdate=!0,pd(It,X,q,ze,Ht,Mt),Ht.side=qn,Ht.needsUpdate=!0,ht=!0}}ht===!0&&(_e.updateMultisampleRenderTarget(de),_e.updateRenderTargetMipmap(de))}M.setRenderTarget(Pe,Ae,He),M.setClearColor(W,Z),ke!==void 0&&(q.viewport=ke),M.toneMapping=Xe}function Sc(I,z,X){let q=z.isScene===!0?z.overrideMaterial:null;for(let V=0,de=I.length;V<de;V++){let Se=I[V],Pe=Se.object,Ae=Se.geometry,He=Se.group,Xe=Se.material;Xe.allowOverride===!0&&q!==null&&(Xe=q),Pe.layers.test(X.layers)&&pd(Pe,z,X,Ae,Xe,He)}}function pd(I,z,X,q,V,de){I.onBeforeRender(M,z,X,q,V,de),I.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),V.onBeforeRender(M,z,X,q,I,de),V.transparent===!0&&V.side===Hn&&V.forceSinglePass===!1?(V.side=Cn,V.needsUpdate=!0,M.renderBufferDirect(X,z,q,V,I,de),V.side=Mi,V.needsUpdate=!0,M.renderBufferDirect(X,z,q,V,I,de),V.side=Hn):M.renderBufferDirect(X,z,q,V,I,de),I.onAfterRender(M,z,X,q,V,de)}function Tc(I,z,X){z.isScene!==!0&&(z=Le);let q=he.get(I),V=p.state.lights,de=p.state.shadowsArray,Se=V.state.version,Pe=j.getParameters(I,V.state,de,z,X),Ae=j.getProgramCacheKey(Pe),He=q.programs;q.environment=I.isMeshStandardMaterial?z.environment:null,q.fog=z.fog,q.envMap=(I.isMeshStandardMaterial?je:Ke).get(I.envMap||q.environment),q.envMapRotation=q.environment!==null&&I.envMap===null?z.environmentRotation:I.envMapRotation,He===void 0&&(I.addEventListener("dispose",ie),He=new Map,q.programs=He);let Xe=He.get(Ae);if(Xe!==void 0){if(q.currentProgram===Xe&&q.lightsStateVersion===Se)return gd(I,Pe),Xe}else Pe.uniforms=j.getUniforms(I),I.onBeforeCompile(Pe,M),Xe=j.acquireProgram(Pe,Ae),He.set(Ae,Xe),q.uniforms=Pe.uniforms;let ke=q.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(ke.clippingPlanes=ge.uniform),gd(I,Pe),q.needsLights=sg(I),q.lightsStateVersion=Se,q.needsLights&&(ke.ambientLightColor.value=V.state.ambient,ke.lightProbe.value=V.state.probe,ke.directionalLights.value=V.state.directional,ke.directionalLightShadows.value=V.state.directionalShadow,ke.spotLights.value=V.state.spot,ke.spotLightShadows.value=V.state.spotShadow,ke.rectAreaLights.value=V.state.rectArea,ke.ltc_1.value=V.state.rectAreaLTC1,ke.ltc_2.value=V.state.rectAreaLTC2,ke.pointLights.value=V.state.point,ke.pointLightShadows.value=V.state.pointShadow,ke.hemisphereLights.value=V.state.hemi,ke.directionalShadowMap.value=V.state.directionalShadowMap,ke.directionalShadowMatrix.value=V.state.directionalShadowMatrix,ke.spotShadowMap.value=V.state.spotShadowMap,ke.spotLightMatrix.value=V.state.spotLightMatrix,ke.spotLightMap.value=V.state.spotLightMap,ke.pointShadowMap.value=V.state.pointShadowMap,ke.pointShadowMatrix.value=V.state.pointShadowMatrix),q.currentProgram=Xe,q.uniformsList=null,Xe}function md(I){if(I.uniformsList===null){let z=I.currentProgram.getUniforms();I.uniformsList=Po.seqWithValue(z.seq,I.uniforms)}return I.uniformsList}function gd(I,z){let X=he.get(I);X.outputColorSpace=z.outputColorSpace,X.batching=z.batching,X.batchingColor=z.batchingColor,X.instancing=z.instancing,X.instancingColor=z.instancingColor,X.instancingMorph=z.instancingMorph,X.skinning=z.skinning,X.morphTargets=z.morphTargets,X.morphNormals=z.morphNormals,X.morphColors=z.morphColors,X.morphTargetsCount=z.morphTargetsCount,X.numClippingPlanes=z.numClippingPlanes,X.numIntersection=z.numClipIntersection,X.vertexAlphas=z.vertexAlphas,X.vertexTangents=z.vertexTangents,X.toneMapping=z.toneMapping}function ng(I,z,X,q,V){z.isScene!==!0&&(z=Le),_e.resetTextureUnits();let de=z.fog,Se=q.isMeshStandardMaterial?z.environment:null,Pe=T===null?M.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:xn,Ae=(q.isMeshStandardMaterial?je:Ke).get(q.envMap||Se),He=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Xe=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),ke=!!X.morphAttributes.position,ht=!!X.morphAttributes.normal,Ct=!!X.morphAttributes.color,Zt=_s;q.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Zt=M.toneMapping);let Ot=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,It=Ot!==void 0?Ot.length:0,ze=he.get(q),Ht=p.state.lights;if(_t===!0&&(Q===!0||I!==b)){let wn=I===b&&q.id===v;ge.setState(q,I,wn)}let Mt=!1;q.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==Ht.state.version||ze.outputColorSpace!==Pe||V.isBatchedMesh&&ze.batching===!1||!V.isBatchedMesh&&ze.batching===!0||V.isBatchedMesh&&ze.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&ze.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&ze.instancing===!1||!V.isInstancedMesh&&ze.instancing===!0||V.isSkinnedMesh&&ze.skinning===!1||!V.isSkinnedMesh&&ze.skinning===!0||V.isInstancedMesh&&ze.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&ze.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&ze.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&ze.instancingMorph===!1&&V.morphTexture!==null||ze.envMap!==Ae||q.fog===!0&&ze.fog!==de||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==ge.numPlanes||ze.numIntersection!==ge.numIntersection)||ze.vertexAlphas!==He||ze.vertexTangents!==Xe||ze.morphTargets!==ke||ze.morphNormals!==ht||ze.morphColors!==Ct||ze.toneMapping!==Zt||ze.morphTargetsCount!==It)&&(Mt=!0):(Mt=!0,ze.__version=q.version);let qn=ze.currentProgram;Mt===!0&&(qn=Tc(q,z,V));let Hr=!1,Yn=!1,jo=!1,Gt=qn.getUniforms(),ti=ze.uniforms;if(ee.useProgram(qn.program)&&(Hr=!0,Yn=!0,jo=!0),q.id!==v&&(v=q.id,Yn=!0),Hr||b!==I){ee.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Gt.setValue(O,"projectionMatrix",I.projectionMatrix),Gt.setValue(O,"viewMatrix",I.matrixWorldInverse);let On=Gt.map.cameraPosition;On!==void 0&&On.setValue(O,Re.setFromMatrixPosition(I.matrixWorld)),te.logarithmicDepthBuffer&&Gt.setValue(O,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Gt.setValue(O,"isOrthographic",I.isOrthographicCamera===!0),b!==I&&(b=I,Yn=!0,jo=!0)}if(V.isSkinnedMesh){Gt.setOptional(O,V,"bindMatrix"),Gt.setOptional(O,V,"bindMatrixInverse");let wn=V.skeleton;wn&&(wn.boneTexture===null&&wn.computeBoneTexture(),Gt.setValue(O,"boneTexture",wn.boneTexture,_e))}V.isBatchedMesh&&(Gt.setOptional(O,V,"batchingTexture"),Gt.setValue(O,"batchingTexture",V._matricesTexture,_e),Gt.setOptional(O,V,"batchingIdTexture"),Gt.setValue(O,"batchingIdTexture",V._indirectTexture,_e),Gt.setOptional(O,V,"batchingColorTexture"),V._colorsTexture!==null&&Gt.setValue(O,"batchingColorTexture",V._colorsTexture,_e));let ni=X.morphAttributes;if((ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)&&ue.update(V,X,qn),(Yn||ze.receiveShadow!==V.receiveShadow)&&(ze.receiveShadow=V.receiveShadow,Gt.setValue(O,"receiveShadow",V.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(ti.envMap.value=Ae,ti.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&z.environment!==null&&(ti.envMapIntensity.value=z.environmentIntensity),Yn&&(Gt.setValue(O,"toneMappingExposure",M.toneMappingExposure),ze.needsLights&&ig(ti,jo),de&&q.fog===!0&&oe.refreshFogUniforms(ti,de),oe.refreshMaterialUniforms(ti,q,K,le,p.state.transmissionRenderTarget[I.id]),Po.upload(O,md(ze),ti,_e)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Po.upload(O,md(ze),ti,_e),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Gt.setValue(O,"center",V.center),Gt.setValue(O,"modelViewMatrix",V.modelViewMatrix),Gt.setValue(O,"normalMatrix",V.normalMatrix),Gt.setValue(O,"modelMatrix",V.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let wn=q.uniformsGroups;for(let On=0,bh=wn.length;On<bh;On++){let Qs=wn[On];tt.update(Qs,qn),tt.bind(Qs,qn)}}return qn}function ig(I,z){I.ambientLightColor.needsUpdate=z,I.lightProbe.needsUpdate=z,I.directionalLights.needsUpdate=z,I.directionalLightShadows.needsUpdate=z,I.pointLights.needsUpdate=z,I.pointLightShadows.needsUpdate=z,I.spotLights.needsUpdate=z,I.spotLightShadows.needsUpdate=z,I.rectAreaLights.needsUpdate=z,I.hemisphereLights.needsUpdate=z}function sg(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(I,z,X){let q=he.get(I);q.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),he.get(I.texture).__webglTexture=z,he.get(I.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:X,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,z){let X=he.get(I);X.__webglFramebuffer=z,X.__useDefaultFramebuffer=z===void 0};let rg=O.createFramebuffer();this.setRenderTarget=function(I,z=0,X=0){T=I,C=z,S=X;let q=!0,V=null,de=!1,Se=!1;if(I){let Ae=he.get(I);if(Ae.__useDefaultFramebuffer!==void 0)ee.bindFramebuffer(O.FRAMEBUFFER,null),q=!1;else if(Ae.__webglFramebuffer===void 0)_e.setupRenderTarget(I);else if(Ae.__hasExternalTextures)_e.rebindTextures(I,he.get(I.texture).__webglTexture,he.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let ke=I.depthTexture;if(Ae.__boundDepthTexture!==ke){if(ke!==null&&he.has(ke)&&(I.width!==ke.image.width||I.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");_e.setupDepthRenderbuffer(I)}}let He=I.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Se=!0);let Xe=he.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Xe[z])?V=Xe[z][X]:V=Xe[z],de=!0):I.samples>0&&_e.useMultisampledRTT(I)===!1?V=he.get(I).__webglMultisampledFramebuffer:Array.isArray(Xe)?V=Xe[X]:V=Xe,U.copy(I.viewport),B.copy(I.scissor),G=I.scissorTest}else U.copy(Ce).multiplyScalar(K).floor(),B.copy(Qe).multiplyScalar(K).floor(),G=mt;if(X!==0&&(V=rg),ee.bindFramebuffer(O.FRAMEBUFFER,V)&&q&&ee.drawBuffers(I,V),ee.viewport(U),ee.scissor(B),ee.setScissorTest(G),de){let Ae=he.get(I.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ae.__webglTexture,X)}else if(Se){let Ae=z;for(let He=0;He<I.textures.length;He++){let Xe=he.get(I.textures[He]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+He,Xe.__webglTexture,X,Ae)}}else if(I!==null&&X!==0){let Ae=he.get(I.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ae.__webglTexture,X)}v=-1},this.readRenderTargetPixels=function(I,z,X,q,V,de,Se,Pe=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=he.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Se!==void 0&&(Ae=Ae[Se]),Ae){ee.bindFramebuffer(O.FRAMEBUFFER,Ae);try{let He=I.textures[Pe],Xe=He.format,ke=He.type;if(!te.textureFormatReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!te.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=I.width-q&&X>=0&&X<=I.height-V&&(I.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Pe),O.readPixels(z,X,q,V,Oe.convert(Xe),Oe.convert(ke),de))}finally{let He=T!==null?he.get(T).__webglFramebuffer:null;ee.bindFramebuffer(O.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(I,z,X,q,V,de,Se,Pe=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=he.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Se!==void 0&&(Ae=Ae[Se]),Ae)if(z>=0&&z<=I.width-q&&X>=0&&X<=I.height-V){ee.bindFramebuffer(O.FRAMEBUFFER,Ae);let He=I.textures[Pe],Xe=He.format,ke=He.type;if(!te.textureFormatReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!te.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ht=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ht),O.bufferData(O.PIXEL_PACK_BUFFER,de.byteLength,O.STREAM_READ),I.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Pe),O.readPixels(z,X,q,V,Oe.convert(Xe),Oe.convert(ke),0);let Ct=T!==null?he.get(T).__webglFramebuffer:null;ee.bindFramebuffer(O.FRAMEBUFFER,Ct);let Zt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Jp(O,Zt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ht),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,de),O.deleteBuffer(ht),O.deleteSync(Zt),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,z=null,X=0){let q=Math.pow(2,-X),V=Math.floor(I.image.width*q),de=Math.floor(I.image.height*q),Se=z!==null?z.x:0,Pe=z!==null?z.y:0;_e.setTexture2D(I,0),O.copyTexSubImage2D(O.TEXTURE_2D,X,0,0,Se,Pe,V,de),ee.unbindTexture()};let og=O.createFramebuffer(),ag=O.createFramebuffer();this.copyTextureToTexture=function(I,z,X=null,q=null,V=0,de=null){de===null&&(V!==0?(uo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),de=V,V=0):de=0);let Se,Pe,Ae,He,Xe,ke,ht,Ct,Zt,Ot=I.isCompressedTexture?I.mipmaps[de]:I.image;if(X!==null)Se=X.max.x-X.min.x,Pe=X.max.y-X.min.y,Ae=X.isBox3?X.max.z-X.min.z:1,He=X.min.x,Xe=X.min.y,ke=X.isBox3?X.min.z:0;else{let ni=Math.pow(2,-V);Se=Math.floor(Ot.width*ni),Pe=Math.floor(Ot.height*ni),I.isDataArrayTexture?Ae=Ot.depth:I.isData3DTexture?Ae=Math.floor(Ot.depth*ni):Ae=1,He=0,Xe=0,ke=0}q!==null?(ht=q.x,Ct=q.y,Zt=q.z):(ht=0,Ct=0,Zt=0);let It=Oe.convert(z.format),ze=Oe.convert(z.type),Ht;z.isData3DTexture?(_e.setTexture3D(z,0),Ht=O.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(_e.setTexture2DArray(z,0),Ht=O.TEXTURE_2D_ARRAY):(_e.setTexture2D(z,0),Ht=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,z.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,z.unpackAlignment);let Mt=O.getParameter(O.UNPACK_ROW_LENGTH),qn=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Hr=O.getParameter(O.UNPACK_SKIP_PIXELS),Yn=O.getParameter(O.UNPACK_SKIP_ROWS),jo=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Ot.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ot.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,He),O.pixelStorei(O.UNPACK_SKIP_ROWS,Xe),O.pixelStorei(O.UNPACK_SKIP_IMAGES,ke);let Gt=I.isDataArrayTexture||I.isData3DTexture,ti=z.isDataArrayTexture||z.isData3DTexture;if(I.isDepthTexture){let ni=he.get(I),wn=he.get(z),On=he.get(ni.__renderTarget),bh=he.get(wn.__renderTarget);ee.bindFramebuffer(O.READ_FRAMEBUFFER,On.__webglFramebuffer),ee.bindFramebuffer(O.DRAW_FRAMEBUFFER,bh.__webglFramebuffer);for(let Qs=0;Qs<Ae;Qs++)Gt&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,he.get(I).__webglTexture,V,ke+Qs),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,he.get(z).__webglTexture,de,Zt+Qs)),O.blitFramebuffer(He,Xe,Se,Pe,ht,Ct,Se,Pe,O.DEPTH_BUFFER_BIT,O.NEAREST);ee.bindFramebuffer(O.READ_FRAMEBUFFER,null),ee.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(V!==0||I.isRenderTargetTexture||he.has(I)){let ni=he.get(I),wn=he.get(z);ee.bindFramebuffer(O.READ_FRAMEBUFFER,og),ee.bindFramebuffer(O.DRAW_FRAMEBUFFER,ag);for(let On=0;On<Ae;On++)Gt?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ni.__webglTexture,V,ke+On):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ni.__webglTexture,V),ti?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,wn.__webglTexture,de,Zt+On):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,wn.__webglTexture,de),V!==0?O.blitFramebuffer(He,Xe,Se,Pe,ht,Ct,Se,Pe,O.COLOR_BUFFER_BIT,O.NEAREST):ti?O.copyTexSubImage3D(Ht,de,ht,Ct,Zt+On,He,Xe,Se,Pe):O.copyTexSubImage2D(Ht,de,ht,Ct,He,Xe,Se,Pe);ee.bindFramebuffer(O.READ_FRAMEBUFFER,null),ee.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else ti?I.isDataTexture||I.isData3DTexture?O.texSubImage3D(Ht,de,ht,Ct,Zt,Se,Pe,Ae,It,ze,Ot.data):z.isCompressedArrayTexture?O.compressedTexSubImage3D(Ht,de,ht,Ct,Zt,Se,Pe,Ae,It,Ot.data):O.texSubImage3D(Ht,de,ht,Ct,Zt,Se,Pe,Ae,It,ze,Ot):I.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,de,ht,Ct,Se,Pe,It,ze,Ot.data):I.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,de,ht,Ct,Ot.width,Ot.height,It,Ot.data):O.texSubImage2D(O.TEXTURE_2D,de,ht,Ct,Se,Pe,It,ze,Ot);O.pixelStorei(O.UNPACK_ROW_LENGTH,Mt),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,qn),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Hr),O.pixelStorei(O.UNPACK_SKIP_ROWS,Yn),O.pixelStorei(O.UNPACK_SKIP_IMAGES,jo),de===0&&z.generateMipmaps&&O.generateMipmap(Ht),ee.unbindTexture()},this.initRenderTarget=function(I){he.get(I).__webglFramebuffer===void 0&&_e.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?_e.setTextureCube(I,0):I.isData3DTexture?_e.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?_e.setTexture2DArray(I,0):_e.setTexture2D(I,0),ee.unbindTexture()},this.resetState=function(){C=0,S=0,T=null,ee.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}}});function Hm(i,e,t,n){let s=e.elements,r=Math.abs(s[0])+Math.abs(s[4])+Math.abs(s[8]),a=Math.abs(s[5]),o=Math.abs(s[2])+Math.abs(s[6])+Math.abs(s[10]);if(t.r>2.7&&Math.max(r,o)>.21){let l=new F().fromArray(s,[0,4,8].sort((h,u)=>Math.hypot(s[u],s[u+2])-Math.hypot(s[h],s[h+2]))[0]);(i.userData.tubes??=[]).push({pos:new F().setFromMatrixPosition(e),axis:l,warm:t.r>t.b})}let c=s[13]-a/2;n&&c>=-.08&&c<.91&&a>.06&&a<4.4&&r*o<23&&Math.min(r,o)>.028&&(i.userData.feet??=[]).push([s[12],c,s[14],r,o])}function w3(i,e,t,n,s){i=(i-$a.x)*A0+wi/2,t=(t-$a.z)*A0+wi/2;let r=2.4+Math.max(0,e)*8,a=n*A0/2,o=s*A0/2,c=a+r*2,l=o+r*2;if(!(i<-c||i>wi+c||t<-l||t>wi+l))for(let h=Math.max(0,Math.floor(t-l));h<Math.min(wi,t+l);h++){let u=Math.max(0,Math.abs(h+.5-t)-o);for(let f=Math.max(0,Math.floor(i-c));f<Math.min(wi,i+c);f++){let d=Math.max(0,Math.abs(f+.5-i)-a),m=h*wi+f,_=210*Math.exp(-(d*d+u*u)/(r*r))/(1+Math.max(0,e)*1.8);R0[m]=Math.max(R0[m],_)}}}function Gm(i,e){let t=e.position,n=Math.round((t.y-1.6)/4.8)*4.8,s=[];i.traverseVisible(o=>{(o.userData.tubes||o.userData.feet)&&s.push(o)});let r=[n,Math.round(t.x/6),Math.round(t.z/6),...s.map(o=>o.id)].join("/");if(r!==zm){zm=r,$a.set(Math.round(t.x/6)*6,n,Math.round(t.z/6)*6),R0.fill(0),No=[];let o=new F;for(let c of s){c.updateWorldMatrix(!0,!1);let l=c.matrixWorld,h=l.elements;for(let[u,f,d,m,_]of c.userData.feet??[])o.set(u,f,d).applyMatrix4(l),Math.abs(o.y-n)<1&&w3(o.x,o.y-n,o.z,Math.abs(h[0])*m+Math.abs(h[8])*_,Math.abs(h[2])*m+Math.abs(h[10])*_);for(let{pos:u,axis:f,warm:d}of c.userData.tubes??[]){let m=u.clone().applyMatrix4(l);m.y-n>1.1&&m.y-n<4.76&&m.distanceTo($a)<28&&No.push({world:m,dir:f.clone().transformDirection(l),length:f.length()*(d?-1:1)})}}C0.needsUpdate=!0}for(let o of No)o.range=o.world.distanceTo(t);No.sort((o,c)=>o.range-c.range);let a=Math.min(13,No[12]?.range??13);Lf.forEach((o,c)=>{let l=No[c];if(!l){o.set(0,0,0,0);return}o.copy(l.world),o.w=l.length,Vm[c].copy(l.dir).multiplyScalar(en.smoothstep(a-l.range,0,1.2))})}function Qa(i){Object.assign(i.uniforms,Df),i.fragmentShader=`uniform vec3 axes[12];uniform vec4 lamps[12];
`+i.fragmentShader.replace("#include <opaque_fragment>",`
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
 #include <opaque_fragment>`)}var wi,T3,A0,R0,C0,$a,Lf,Vm,Df,zm,No,Uo=er(()=>{qt();wi=768,T3=32,A0=wi/T3,R0=new Uint8Array(wi**2),C0=new hs(R0,wi,wi,Ao);C0.magFilter=C0.minFilter=sn;$a=new F,Lf=Array.from({length:12},()=>new ot(0,0,0,0)),Vm=Lf.map(()=>new F),Df={lamps:{value:Lf},axes:{value:Vm},deckCenter:{value:$a},contactMap:{value:C0}};zm="",No=[]});function yt(){return Nf=Math.imul(1664525,Nf)+1013904223>>>0,Nf/4294967296}function E3(){let e=new Float32Array(262144),t=new Uint8Array(512*512*4);for(let s=4;s<=512;s*=2){let r=Float32Array.from({length:s*s},()=>yt()-.5),a=(o,c)=>r[o%s+c%s*s];for(let o=0;o<512;o++)for(let c=0;c<512;c++){let l=c*s/512,h=o*s/512,u=Math.floor(l),f=Math.floor(h),d=en.lerp;e[c+o*512]+=d(d(a(u,f),a(u+1,f),l-u),d(a(u,f+1),a(u+1,f+1),l-u),h-f)*Math.pow(4/s,.33)}}for(let s=0;s<512;s++){let r=(yt()-.5)*.2;for(let a=0;a<512;a++){let o=a+512*s,c=e[o],l=yt();t.set([en.clamp(128+105*c+90*(l-.5)+r*110,0,255),en.clamp((c-.19+l*.18)*400,0,255),l*255,255],o*4)}}let n=new hs(t,512,512);return n.wrapS=n.wrapT=Ni,n.generateMipmaps=!0,n.minFilter=vu,n.magFilter=sn,n.needsUpdate=!0,n}function Xm(i){return new zt({defaultAttributeValues:{woven:[0]},uniforms:{...Df,wet:{value:0},inDeck:{value:0},grain:{value:E3()},survey:{value:+i}},vertexShader:`attribute float woven; varying float fabric;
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
 }`,fragmentShader:`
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
 }`})}var Nf,ec=er(()=>{Uo();qt();Nf=709});function ei(i,e,t,n,s){let r=i.id+"/"+Math.floor(e[0]/40)+"/"+Math.floor(e[2]/40)+"/"+Math.floor(e[1]/50);tc.has(r)||tc.set(r,{geo:i,items:[]});let a=typeof n=="number"?new Ee().setRGB((n>>16)/255,(n>>8&255)/255,(n&255)/255).multiplyScalar(n===qm?1:.86+yt()*.23):n,o=typeof s=="number"?new rn().setFromAxisAngle(Gi(0,1,0),s):s;tc.get(r).items.push([new We().compose(Gi(...e),o,Gi(...t)),a])}function R(i,e,t,n,s,r,a=E,o=0){ei(Uf,[i,e,t],[n,s,r],a,o)}function D(i,e,t,n=E,s=!1){let r=Gi(...e).sub(Gi(...i));ei(s?Uf:A3,Gi(...i).lerp(Gi(...e),.5).toArray(),[t,r.length(),t],n,new rn().setFromUnitVectors(Gi(0,1,0),r.normalize()))}function Ym(i,e,t,n,s,r){ei(R3,[i,e,t],[n,s,r],qm,new rn().setFromEuler(new Jn(yt(),yt()*6,yt())))}function P0(i,e,t,n,s=48){for(let r=0;r<s;r++)D(xt(i,e,rt*r/s),xt(i,e,rt*(r+1)/s),t,n)}function jm(i){qe.add(new $e(i,Ws))}function li(){for(let{geo:i,items:e}of tc.values()){let t=new mr(i,Ws,e.length);e.forEach(([n,s],r)=>{t.setMatrixAt(r,n),Hm(t,n,s,i===Uf),t.setColorAt(r,s)}),qe.add(t)}tc.clear()}function Ye(i,e,t,n=1,s=!1,r=5){R(i,e,t,n,.13,.18,s?new Ee(3.7,2.9,2.31):new Ee(3.15,3.65,3.72));let a=new va(new mo({map:C3,blending:ks,depthWrite:!1,color:s?16749893:8777215}));a.position.set(i,e,t),a.scale.setScalar(r),qe.add(a),Km.push(a)}function Jm(i){for(let e of Km){let t=e.position.distanceTo(i.position);e.visible=Gs||t<100,e.material.opacity=Gs?.6:.65*Math.exp(-.022*t)}}function _n(i,e,t,n,s,r,a,o=1024,c=!1){let l=document.createElement("canvas");l.width=o,l.height=Math.round(o*s/n);let h=l.getContext("2d"),u=m=>{h.save(),c&&h.scale(o/1024,o/1024),a(h,c?1024:l.width,c?1024*s/n:l.height,m),h.restore()};u(0);let f=new oi(l);f.colorSpace=Wt,f.anisotropy=4;let d=new $e(new fn(n,s),new Jt({map:f}));if(c){let m=-1,_=new F;d.onBeforeRender=(g,p,x)=>{let y=_.setFromMatrixPosition(d.matrixWorld).distanceTo(x.position);if(y>Math.min(22,14*n))return;I3=!0;let M=performance.now();M-m<(y<5?80:200)||(m=M,u(M/1e3+i*.41+t*.27),f.needsUpdate=!0)}}return d.position.set(i,e,t),d.rotation.y=r,qe.add(d),d}function wt(i,e,t,n,s,r=0,a){let[o,c]=a?[a,{A:"#5ce3e4",D:"#86c6ff",B:"#f6be60"}[a[0]]]:/ALPHA|LAB/.test(n)?["A1","#5ce3e4"]:/DELTRA|MESS|BUNK/.test(n)?["D2","#86c6ff"]:/LIFT|CENTRAL|CORE|C —|SHAFT|48 M/.test(n)?["C7","#ffad46"]:/GERMA/.test(n)?["G4","#ad9691"]:["B3","#f6be60"],l=Math.min(s,s>6?9:1.95),h=n.replace(/\s+/g," "),u=l*.232,f=_n(i,e,t,l,u,r,(m,_,g)=>{if(s<10&&!n.startsWith("C \u2014")&&!/^C 07/.test(n)){let x=m.createLinearGradient(0,0,0,g);x.addColorStop(0,"#374348"),x.addColorStop(.08,"#202c31"),x.addColorStop(1,"#0b1318"),m.fillStyle=x,m.fillRect(0,0,_,g),m.fillStyle="#758482",m.fillRect(0,0,_,4),m.fillStyle={A:"#76beba",B:"#e5a759",D:"#91b2cb"}[o[0]]||c,m.fillRect(44,37,9,g-74),m.textAlign="center",m.font="107px Barlow,sans-serif",m.fillText(o,155,157,163),m.fillStyle="#687476",m.fillRect(261,39,3,g-78),m.fillStyle="#eff0e4",m.textAlign="left";let y=h.toUpperCase().trim();m.font="118px Barlow,sans-serif",m.letterSpacing="3px",m.fillText(y,304,160,666);for(let M of[18,_-18])for(let A of[19,g-19])m.fillStyle="#090e11",m.beginPath(),m.arc(M,A,9,0,rt),m.fill(),m.fillStyle="#687576",m.fillRect(M-5,A-2,10,3);return}let p=m.createLinearGradient(0,0,0,g);p.addColorStop(0,"#536268"),p.addColorStop(.07,"#2c383c"),p.addColorStop(1,"#141e22"),m.fillStyle=p,m.fillRect(0,0,_,g),m.strokeStyle="#798586",m.lineWidth=3,m.strokeRect(7,7,_-14,g-14),m.fillStyle=c,m.fillRect(65,41,176,156),m.textAlign="center",m.fillStyle="#101c20",m.font="bold 104px Arial,sans-serif",m.fillText(o,153,159),m.fillStyle="#d4dbcf",m.font="bold 108px Arial,sans-serif",m.fillText(h,600,158,665);for(let x of[31,993])for(let y of[31,g-31])m.fillStyle="#0b0f12",m.beginPath(),m.arc(x,y,13,0,rt),m.fill(),m.fillStyle="#849599",m.fillRect(x-8,y-2,16,4)}),d=new $e(new un(l+.018,u+.018,.055),new Qt({color:3818051,metalness:.5}));return d.position.z=-.029,f.add(d),f}function vs(i,e,t,n,s,r=!1){if(Gs)return;let a=new Ea(s,n,24,1,!0),o=new zt({transparent:!0,blending:ks,depthWrite:!1,uniforms:{tint:{value:r?Gi(1,.57,.22):Gi(.45,.84,1)}},vertexShader:`varying float h,f,d;
 void main(){
 vec4 p=modelViewMatrix*vec4(position,1.);
 h=uv.y;f=max(0.,dot(normalMatrix*normal,normalize(-p.xyz)));d=length(p.xyz);
 gl_Position=projectionMatrix*p;}`,fragmentShader:`uniform vec3 tint;varying float h,f,d;
 void main(){gl_FragColor=vec4(tint,.24*pow(h,2.)*f*exp(-d*.021));}`}),c=new $e(a,o);c.position.set(i,e-n/2,t),qe.add(c)}var qe,Gs,Ws,tc,Gi,pe,rt,E,P,N,$,re,qm,Uf,A3,R3,xt,I0,Ff,Zm,C3,Km,I3,$t=er(()=>{Uo();qt();ec();qe=new dr,Gs=location.hash==="#overview",Ws=Xm(Gs),tc=new Map,Gi=(...i)=>new F(...i),pe=Math.PI,rt=2*pe,E=4675163,P=8556945,N=2240052,$=9590579,re=11895876,qm=3685177,Uf=new un,A3=new Rn(1,1,1,12),R3=new Aa(1,0),xt=(i,e,t)=>[i*Math.cos(t),e,i*Math.sin(t)];I0=document.createElement("canvas");I0.width=I0.height=128;Ff=I0.getContext("2d"),Zm=Ff.createRadialGradient(64,64,0,64,64,64);for(let[i,e]of[[0,1],[.07,.66],[.22,.24],[.5,.065],[1,0]])Zm.addColorStop(i,"rgba(255,255,255,"+e+")");Ff.fillStyle=Zm;Ff.fillRect(0,0,128,128);C3=new oi(I0),Km=[];I3=!1});function Vf(i,e){return i>=60||i<=-40||e<=-33}function s1(i,e){return e===0&&i===64?1:e===-53||e===-24||e===-20||i===93&&e===-10?1.32:1.22}var ic,Nr,kf,zf,D0,N0,Fo,n1,i1,Wi=er(()=>{ic=[{bounds:[68,76,-7,3],ports:[0,0,null,null]},{bounds:[64,76,3,13],ports:[null,6,null,null]},{bounds:[-10,10,-63,-43],ports:[-53,-53,0,0]},{bounds:[-8,8,-73,-63],ports:[null,null,null,0]},{bounds:[-70,-50,-10,10],ports:[null,0,-60,-60]},{bounds:[-68,-52,10,22],ports:[null,null,-60,null]},{bounds:[80,96,10,22],ports:[null,null,93,null]}],Nr=[["work",67,12,4.5,1.32],["work",72.7,12,5.4,1.32],["winch",68,7.9,4,2],["suit",86.34,19.65,.7,.7],["chart",-5,-48,4,1.63],["scope",5,-60,3.9,1.63],["scope",-5,-60,3.9,1.63],["scope",5,-48,3.9,1.63],["lab",-4,-68,4,2],["lab",4,-68,4,2],["decon",-65,-4,4,1.63],["decon",-55,-5,4,1.63],["decon",-55,5,4,1.63],["decon",-65,4,4,1.63],...[-66,-54].flatMap(i=>[13,17,20].map(e=>["bunk",i,e,3,1.6])),["suit",87.45,19.65,1.54,1.18],["work",82.45,20.96,3.75,1.32],["work",92.5,20.96,4.9,1.32],["tools",84,12,6,1.9]],kf=[{x:93,z:10,s:1,zone:"B1-SUIT"},{x:-60,z:10,s:1,zone:"D1-CREW"},{x:0,z:-63,s:-1,zone:"A1-LAB"}],zf=(i,e)=>i===0&&e===-33||i===-40&&e===0,D0=[...[-47,-21,23,42,68,81].map(i=>[i,-53,!0,"WEST","EAST"]),[-60,-39,!1,"ALPHA","DELTRA"],[93,-34,!1,"ALPHA","BERTA"],[-33,-53,!0,"DELTRA","ALPHA"],[54,-53,!0,"ALPHA","BERTA"],[-60,-20,!1,"DELTRA  STAIRS","DELTRA"],[93,-24,!1,"BERTA  STAIRS","BERTA"],[76,6,!0,"SERVICE","BERTA"],[76,0,!0,"PRE-DIVE","BERTA"],[68,0,!0,"AIRLOCK","PRE-DIVE"],[64,0,!0,"SUIT   /   E","RETURN"],[93,10,!1,"BERTA","SUIT BAY"],[93,-10,!1,"STAIRS   ALPHA","BERTA"],[0,-33,!1,"SEALED / BERTA ONLY","SEALED / BERTA ONLY"],[0,-43,!1,"SERVICE","ALPHA"],[-40,0,!0,"SEALED / BERTA ONLY","SEALED / BERTA ONLY"],[-50,0,!0,"SERVICE","DECON"],[0,-63,!1,"LAB  01","ALPHA"],[-60,10,!1,"DELTRA","BUNKS"],[-10,-53,!0,"DELTRA","ALPHA"],[10,-53,!0,"ALPHA","A  STAIRS   BERTA"],[-60,-10,!1,"STAIRS   ALPHA","DELTRA"]];N0=[["inspection",72,-5.96,6.7,1.24],["rinse",71.95,2.24,6.46,.87],["probe",71.95,-2.84,2.1,1.1],["charge",89.28,11.35,3.4,1.29],["supply",78.6,-8.9,3.76,1.34],["power",82.6,-8.9,3.76,1.34],["drill",82.6,8.9,3.75,1.34],["supply",86.6,8.9,3.75,1.34],["rov",67,12,4.4,1.32],["drill",92.5,20.96,4.88,1.32],["supply",67.16,3.97,4.49,1.21],["power",72.64,3.95,4.84,1.22],["life",-3.71,-71.92,6.37,1.21],["power",3.69,-71.92,6.38,1.21],["relay",-5.2,-44.08,6.41,1.19],["life",5.18,-44.08,6.4,1.19],["life",-65.25,-8.88,6.62,1.28],["supply",-54.73,-8.88,6.59,1.28],["aid",-65.32,8.89,6.52,1.27],["relay",-54.75,8.87,6.55,1.27],["lounge",-60,21.05,6.4,1],["game",-60,19.04,2.48,.94],["desk",-55.93,11.06,2.7,1.22]],Fo=[[81.13,14.59],[81.13,16.62],[81.13,18.65]],n1=[["gear",78.14,-4.64,1.16,2.65],["store",81.2,-4.64,1.27,2.65],["shop",85.22,-4.64,3.17,2.32],["desk",89.54,-4.64,2.8,2.1],["cart",84.71,4.99,1.98,1.14],["chairs",88.73,4.83,3.46,1.03],["power",95.03,5.32,1.08,2.62],["gear",95.03,-5.36,1.08,2.62],["cart",91.31,16.94,1.98,1.14],["store",95.02,15.14,1.21,2.62],["cart",74.05,8.72,1.98,1.14],["desk",-5.74,-56.61,2.8,2.1],["desk",5.74,-56.61,2.8,2.1],["data",-8.94,-48.7,1.16,2.62],["power",8.94,-48.7,1.16,2.62],["cart",-4.19,-65.21,1.98,1.14],["aid",6.89,-65.65,1.05,2.62],["cart",-65,.03,1.98,1.14],["cart",-56.14,16.96,1.98,1.14]].map(([i,e,t,n,s])=>({type:i,x:e,z:t,w:n,d:s,a:e<-60||e<0&&e>-20||e===78.14?-1:1,s:t<0?1:-1})),i1=Nr.filter(([i])=>i==="bunk").map(([,i,e],t)=>{let n=i===-66?-1:1;return{type:"personal",x:i-n*1.585,z:e+.31,a:n,s:1,pair:t,zone:"DL1-1",w:.66,d:.54}})});function fh(i,e,t,n,s,r,a=!1){let o=(u,f,d)=>n?[i+d,f,e+u]:[i+u,f,e+d],c=(u,f,d,m,_,g,p)=>R(...o(u,f,d),n?g:m,_,n?m:g,p),l=(u,f,d,m,_,g)=>D(o(u,d,m),o(f,d,m),_,g),h=s<=2;for(let u of[-1,1]){let f=h?3.61:3.91,d=u*(h?1.26:1.07);for(let _=0;_<3;_++){let g=d+u*(_-1)*.24,p=f+(_===1?.062:0),x=_===1?.124:.082;l(0,t,p,g,x,_===1?E:_===2?$:uh);for(let y=1.2;y<t-.3;y+=3)l(y-.055,y+.055,p,g,x+.021,P),l(y-.022,y+.022,p,g,x+.026,N)}let m=u*(h?.86:2.1);for(let _=0;_<4;_++)l(0,t,3.9,m+u*(_-1.5)*.073,.031,_===0?re:uh);for(let _=.85;_<t;_+=2.8){c(_,f-.156,d,.082,.063,.818,N);for(let g of[-1,1])D(o(_,f-.18,d+g*.386),o(_,4.57,d+g*.386),.027,P);c(_,3.9,m,.109,.119,.369,E),c(_,4.206,m,.071,.598,.047,E)}for(let _ of r)for(let g of[-1,1]){let p=_+g*(h?.17:.335);if(!(p<0||p>t)){c(p,f,d,.082,.55,.932,N),c(p,3.9,m,.139,.272,.49,E);for(let x=0;x<3;x++){let y=d+u*(x-1)*.24,M=f+(x===1?.062:0),A=x===1?.124:.082;l(p,p+g*.115,M,y,A+.037,P),l(p+g*.115,p+g*.161,M,y,A+.016,uh)}for(let x of[-1,1])for(let y of[-1,1])l(p,p+g*.073,f+.22*x,d+y*.398,.026,P);if(!h&&!a){let x=u*(s-.3);for(let M of[.38,.86,3.5,3.96]){let A=M===.86?.18:.11;l(p,p+g*.075,M,x,A+.085,N),l(p+g*.075,p+g*.143,M,x,A+.04,P)}let y=u*1.676;c(p,3.61,y,.146,1.035,.535,N);for(let M=0;M<5;M++){let A=u*(1.5+M*.088),C=(_%8+8)%8/8;l(p,p+.135*g,3.87-(.47+.063*M)*Math.sin(pe*C),A,.042,P)}}}}}for(let u=2.65;u<t-.6;u+=5.6)if(!r.some(f=>Math.abs(f-u)<.87)){c(u,4.245,0,1.24,.41,.702,E),c(u,4.026,0,1.145,.052,.63,uh);for(let f=-5;f<=5;f++)c(u+.094*f,3.991,0,.034,.044,.57,P)}}var uh,sd=er(()=>{$t();uh=1054746});var H1=_d(()=>{qt();ec();$t();var z1=[],V1=[],Ks=160;for(let i=0;i<=195;i++)for(let e=0;e<Ks;e++){let t=rt*e/Ks,n=i-36,s=n<0?16.6+yt()*.55:16.6+n*2.7+yt()*.45,r=s*Math.cos(t),a=s*Math.sin(t),o=n<0?n*3-3+yt():-3.7+Math.sin(r*.14)*.85+Math.cos(a*.24)*.64+yt()*1.4+Math.max(0,s-265)*(.26+.17*Math.sin(t*9)+yt()*.14),c=n>=0&&r>18&&r<71&&a<7&&a>(r<54?-33:-8);z1.push(r,c?Math.min(o,-13):o,a);let l=i*Ks+e,h=i*Ks+(e+1)%Ks;i&&V1.push(l-Ks,h-Ks,l,h-Ks,h,l)}var ph=new Nt;ph.setAttribute("position",new at(z1,3));ph.setIndex(V1);ph.computeVertexNormals();jm(ph);for(let i=0;i<1900;i++){let e=rt*yt(),t=23+130*yt(),n=.25+yt()**4*7,[s,,r]=xt(t,0,e);Math.abs(r)<6||Math.abs(s)<5||Ym(s,s>17&&s<55&&r<0&&r>-35?-19:Math.abs(r+53)<11||Math.abs(s)<12||Math.abs(r)<12||s>70&&s<102&&Math.abs(r)<30||Math.abs(s-93)<11||Math.abs(s+60)<11||t<30?-11:-3.8,r,n,n*(.32+yt()*.54),n*.93)}for(let i=0;i<96;i++){let e=rt*i/96,t=(n,s)=>xt(n,s,e);R(...t(19,-.21),6.1,.42,1.46,E,-e);for(let n of[16.2,21.72])R(...t(n,.008),.09,.016,1.12,re,-e);R(...t(19,.008),5.95,.016,.045,N,-e),i%4===0&&D(t(21,-5),t(21,0),.36);for(let n of[16,22])if(!(n===16&&(i===0||i===95)||n===22&&(i<=1||i>=94||i>=46&&i<=49||i>=70&&i<=73))){D(t(n,0),t(n,1.08),.044,P);for(let s of[.49,1.05])D(t(n,s),xt(n,s,e+rt/96),.038,s===1.05?re:E)}i%6===3&&(D(t(21.65,0),t(21.65,3.6),.083,E),D(t(21.65,3.6),t(20.55,3.6),.09,P),Ye(...t(20.55,3.45),.55,i%12===3))}for(let i=0;i<14;i++){let e=-8*i-1;P0(15.95,e,.26,E),P0(15.95,e-.56,.09,$);for(let t=0;t<32;t++){let n=rt*t/32;D(xt(16,e,n),xt(16,e-8,n),t%4?.11:.29,t%4?E:$),t%4===0&&Ye(...xt(15.6,e,n),.65,i%2===0,7)}}var pM=256,Mc=rt/128;for(let i=-2;i<=284;i++){let e=i*Mc,t=-Math.max(0,Math.min(i,256))*48/pM;R(...xt(13.65,t-.1,e),4.75,.2,.79,E,-e),R(...xt(13.65,t+.008,e+.02),4.69,.018,.046,i%4?P:re,-e);for(let n of[11.32,15.92]){if(n>15&&i<3||n<12&&(i<2||i>=254&&i<258))continue;let s=r=>xt(n,t+r,e);i%3===0&&D(s(0),s(1.02),.045,E);for(let r of[.96,-.28])D(s(r),xt(n,t+r-(i>=0&&i<256?.1875:0),e+Mc),r>0?.05:.13,r>0?re:N)}i%8===0&&(D(xt(11.5,t-.32,e),xt(16,t-3,e),.135,E),Ye(...xt(11.23,t-.23,e),.24,i%16===0,3))}for(let[i,e]of[[-2,0],[284,-48]])for(let t of[.5,1])D(xt(11.3,e+t,i*Mc),xt(16,e+t,i*Mc),.058,re);D([0,-112,0],[0,49,0],2.05,N);for(let i=0;i<16;i++){let e=i*rt/16;D(xt(2.06,-108,e),xt(2.06,48,e),.18,i%3?E:$),D(xt(5.5,-102,e),xt(5.5,46,e),.048,P)}for(let i=-104;i<49;i+=4)if(D([0,i,0],[0,i+.68,0],2.56,E),P0(2.56,i+.6,.075,P,24),i%8===0){D([0,i-.65,0],[0,i,0],3.12,$);for(let e=0;e<8;e++)Ye(...xt(3.14,i-.14,e*pe/4),.66,!1,4)}for(let i of[-1,1])for(let e of[-1,1]){let t=(n,s=0,r=0)=>[i*(15.1-n*.157+s),n,e*(14.8-n*.155+r)];R(...t(1),4.1,3,4.1,N);for(let n of[-1,1])for(let s of[-1,1])D(t(0,n,s),t(52,n,s),.48,E,!0);for(let n=0;n<52;n+=4){for(let s of[-1,1])D(t(n,-1,s),t(n+4,1,s),.16,P,!0),D(t(n,s,1),t(n+4,s,-1),.18,$,!0);R(...t(n+.35),3,.64,3,E),n%8===0&&Ye(...t(n+1,1.25,0),.44,!0)}D(t(1,-1,-1),t(52,-1,-1),.58,$);for(let n of[0,1.4]){let s=[i*(27+n),-3,e*27];D(t(46),s,.085,P),R(...s,2,4,2,N)}}for(let i of[11,27,43,49]){let e=15-i*.156;for(let t of[-1,1])for(let n of[!0,!1]){let s=(r,a)=>n?[r,i+a,t*e]:[t*e,i+a,r];for(let r of[0,2.5])D(s(-e,r),s(e,r),.56,E,!0);for(let r=0;r<10;r++)D(s(e*(r/5-1),r%2*2.5),s(e*((r+1)/5-1),(r+1)%2*2.5),.21,P,!0);for(let r of[-.65,0,.65])Ye(...s(e*r,-.63),1.22,i===27,11),vs(...s(e*r,-.69),13,3.6,i===27)}}for(let i of[41,46,51]){R(0,i,0,18,1.4,16,E);for(let e=-7;e<=7;e+=2)R(e,i,0,.52,1.82,16.6,$)}for(let i of[-1,1]){D([-7,48,i*4],[7,48,i*4],1.62,N);for(let e=-6;e<=6;e++)D([e,48,i*4],[e+.16,48,i*4],1.81,P);D([i*7,51,6],[i*7,59,6],.13,E),Ye(i*7,59,6,.4,!0,6)}R(13.6,12.25,0,1,3.4,10,N);wt(14.13,12.25,0,"C \u2014 07",8,pe/2);for(let i=262;i<=282;i+=4){let e=i*Mc;R(...xt(15.82,-46.72,e),.41,2.54,2.22,N,-e);for(let t of[-1,1]){let n=e+t*.062;D(xt(15.56,-48,n),xt(15.56,-44.94,n),.083,$),D(xt(15.56,-44.94,n),xt(14.09,-44.94,n),.09,E)}for(let t=0;t<6;t++)R(...xt(15.54,-47.29+t*.133,e),.13,.086,1.16,P,-e);if(R(...xt(15.48,-46.16,e),.12,.51,1.19,E,-e),i===266)wt(...xt(15.39,-46.16,e),"C 07   /   \u221248",1.12,-e-pe/2);else for(let t=-2;t<=2;t++)R(...xt(15.39,-46.16,e+t*.013),.08,.19,.12,t?$:re,-e);Ye(...xt(14.42,-45.06,e),1.2,i%8===2,4),vs(...xt(14.42,-45.13,e),3,1.51,i%8===2)}});var W1=_d(()=>{sd();Wi();$t();ec();function Un(i,e,t,n,s,r=-4,a=!0){R(i,r+s/2,e,t,s,n,N);for(let o of[-1,1]){for(let c=0;c<s-1;c+=4){R(i,r+c+1,e+o*n/2,t+.4,1.86,.38,E),R(i+o*t/2,r+c+1,e,.38,1.86,n+.4,E);for(let l=2;l<t;l+=4)R(i-t/2+l,r+c+2.55,e+o*n/2,3,.77,.23,E),a&&yt()<.34&&Ye(i-t/2+l,r+c+2.55,e+o*(n/2+.17),2.1,yt()<.3,3)}for(let c=0;c<=t;c+=4)R(i-t/2+c,r+s/2,e+o*n/2,.69,s+.9,.93,E);for(let c=0;c<=n;c+=3)R(i+o*t/2,r+s/2,e-n/2+c,1,s+.5,.6,E);for(let c of[-1,1]){let l=i+o*(t/2+.3),h=e+c*(n/2-.97);D([l,r,h],[l,r+s+1,h],.45,$);for(let u=0;u<s;u+=5)D([l,r+u,h],[l,r+u+.25,h],.59,P)}}for(let o=0;o<4;o++)R(i+(yt()-.5)*t*.68,r+s+.65,e+(yt()-.5)*n*.65,3,1.3,3,E)}function mh(i,e,t,n,s=!0){D([i,-4,e],[i,t,e],n,E);for(let r=0;r<t;r+=4)D([i,r,e],[i,r+.45,e],n+.15,N);D([i,t,e],[i,t+.7,e],n*.86,P),D([i,t,e],[i,t+2,e],n*.44,N),s&&Ye(i,t+.35,e+n*.86,.65,!0)}Un(94,-2,36,62,14,5);Un(103,-1,10,60,10);Un(83,27,18,7,12);Un(83,-20,12,16,12);Un(85,-18,16,23,18,19);Un(100,10,19,27,10,19);for(let i of[-51,-42,-33])mh(107,i,19,3.7);Un(0,-56,32,36,26,5);Un(0,-53,16,17,11,31);for(let i of[-5,0,5])D([i,41,-55],[i,54,-55],.23),Ye(i,54,-55,.42,!0);Un(-60,0,34,38,16,5);for(let i of[-11,0,11])Un(-60,i,29,9,7,21);Un(-99,0,14,28,14);for(let i of[-9,0,9])D([-99,3,i],[-74,3,i],2.4);for(let i=0;i<5;i++)Un(-80,26+i*9,42,5,7);for(let i of[-91,-70])for(let e of[76,92])mh(i,e,7,5);Un(132,184,41,25,19,-4,!1);Un(141,167,20,12,15,-4,!1);for(let i of[143,153])mh(148,i,9,4,!1);Un(148,132,15,10,9,-4,!1);D([148,2,132],[148,2,178],1.6);wt(132,9,197.1,"GERMA",19);for(let[i,e,t,n]of[[0,19,-37.3,"ALPHA"],[-60,13,19.7,"DELTRA"],[94,12,29.7,"BERTA"]])R(i,e,t,20,5,.4,N),wt(i,e,t+.24,n,16);for(let i of[35,45])for(let e of[16,26,36])mh(i,e,6,3.8);function Vr(i,e,t,n=!1,s=!1,r=0){let a=(u,f,d)=>n?[i+d,f,e+u]:[i+u,f,e+d];function o(u,f,d,m,_,g,p){R(...a(u,f,d),n?g:m,_,n?m:g,p)}let c=s?2.45:3.25,l=D0.filter(([u,f,d])=>d!==n&&(n?u===i:f===e)).map(([u,f])=>n?f-e:u-i).filter(u=>u>=0&&u<=t);fh(i,e,t,n,c,l,s);let h=s?null:n?i===93?6:22:i===10?22:null;o((t+r)/2,-.27,0,t-r,.5,c*2,N),o(t/2,4.65,0,t,.38,c*2+.6,N);for(let u of[-1,1]){let f=h&&u===(n?1:-1)?[[0,h-1.45],[h+1.45,t]]:[[0,t]];for(let[d,m]of f){o((d+m)/2,2.15,u*c,m-d,4.75,.27,E);for(let _ of[d,m,...l.filter(g=>g>d+.7&&g<m-.7)])for(let g of[-1,1]){if(_===d&&g<0||_===m&&g>0)continue;let p=_+g*.49,x=u*(c-.3);for(let y of[.38,.86]){let M=y>.5?.18:.11;D(a(p-g*.054,y,x),a(p+g*.061,y,x),M+.036,N),D(a(p+g*.061,y,x),a(p+g*.089,y,x),M+.023,P);for(let A=0;A<6;A++){let C=A*Math.PI/3,S=y+(M+.014)*Math.cos(C),T=x+(M+.014)*Math.sin(C);D(a(p+g*.083,S,T),a(p+g*.107,S,T),.013,E)}}}for(let _ of[.38,.86,3.5,3.96])D(a(d,_,u*(c-.3)),a(m,_,u*(c-.3)),_===.86?.18:.11,_===.86?E:N)}D(a(r,-.9,u*1.55),a(t,-.9,u*1.55),.66,E)}for(let u=0;u<t;u+=2){if(u>=r&&o(u+1,-.075,0,1.976,.15,c*2,E),u>=r)for(let f of[-1,1]){o(u+1,.012,f*1.39,1.97,.025,.073,re),o(u+1,.01,f*1.68,1.98,.023,.34,N);for(let d=0;d<10;d++)o(u+.2*d,.034,f*1.68,.064,.032,.32,P)}if(u%4===0){for(let f of[-1,1])o(u,2.24,f*(c-.22),.39,4.6,.76,N),D(a(u,3,f*(c-.58)),a(u,4.23,f*(c-1.55)),.25,P,!0);if(o(u,4.33,0,.52,.33,c*2,E),u%8===0){Ye(...a(u,4.1,0),1.3,u%16===0,4);for(let f of[-1,1])Ye(...a(u,.56,f*(c-.64)),.23,!0,1.7)}}if(u%12===0)for(let f of[-1,1])D(a(u,-5,f*2),a(u,-.3,f*2),.45)}}Vr(60,0,8,!1,!0,4);Vr(93,-50,40,!0);Vr(-57,-53,47);Vr(10,-53,80);Vr(0,-43,10,!0,!0);Vr(-50,0,10,!1,!0);Vr(-60,-50,40,!0);for(let[i,e]of[[93,-53],[-60,-53]])R(i,-.2,e,6,.4,6,E),R(i,4.65,e,6,.4,6,N),R(i+(i>0?3:-3),2.2,e,.24,4.5,6,E),R(i,2.2,e+(e===0?3:-3),6,4.5,.24,E),Ye(i,4.1,e,1.5);for(let i of[64]){for(let e of[-1,1])R(i,2,e*2.26,.78,4,.84,$),R(i,1.8,e*1.9,.91,3.55,.19,P),Ye(i-.48,2.56,e*2,.23,!0,2.7);R(i,3.96,0,.98,1.34,5,E),wt(i+.51,3.94,0,i===76?"BERTA   /   03":"AIRLOCK",3.9,pe/2);for(let e=0;e<24;e++){let t=n=>[i,2.03+Math.sin(n)*2.38,Math.cos(n)*2.38];D(t(e*rt/24),t((e+1)*rt/24),.27,N)}}for(let i=22;i<60;i++){R(i+.5,-.18,0,.983,.36,5.6,E);for(let e of[-1,1]){R(i+.5,.012,e*1.56,.994,.024,.085,re),R(i+.5,.012,e*2,.99,.025,.57,N);for(let t=0;t<6;t++)R(i+t/6,.032,e*2,.07,.04,.57,P);i%2===0&&!(i===26&&e<0)&&R(i,.54,e*2.7,.088,1.11,.088,E),i%4===0&&(D([i,-5,e*2.44],[i,.08,e*2.44],.17),D([i,-.7,e*2.5],[i,-.7,e*4.6],.14,E,!0),D([i-.12,0,e*3.65],[i+.12,0,e*3.65],.64,P))}if(i%8===0){let e=i%16?2.68:-2.68;D([i,0,e],[i,3.75,e],.082,E),D([i,3.75,e],[i,3.75,e*.67],.105,E),Ye(i,3.6,e*.7,.52,i%3===0,5.5),vs(i,3.54,e*.7,4.1,1.56,i%3===0)}}for(let i of[-1,1]){for(let e of[.51,1.08])for(let[t,n]of i<0?[[22,24.6],[27.4,60]]:[[22,60]])D([t,e,i*2.7],[n,e,i*2.7],.045,e>1?re:E);D([22,i<0?-.71:0,i*3.65],[60,i<0?-.71:0,i*3.65],.55,$),D([22,-.47,i*4.35],[60,-.47,i*4.35],.21,E)}for(let i of[-1,1]){for(let e=0;e<4;e++){let t=i*(.65+e*.24);D([60,4.22,t],[68,4.22,t],.104,e===1?$:N);for(let n=61;n<68;n+=2)D([n,4.22,t],[n+.08,4.22,t],.14,P)}for(let e=61;e<68;e+=2){let t=e<76?2.28:3.04;R(e,2.32,i*t,1.79,1.68,.16,N);for(let n=0;n<9;n++)R(e,1.7+n*.15,i*(t-.12),1.53,.058,.14,E);for(let n of[-1,1])for(let s of[1.58,3.08])D([e+n*.8,s,i*t],[e+n*.8,s,i*(t-.13)],.048,P)}for(let e=0;e<3;e++)for(let t=0;t<40;t++){let n=s=>[60+s*.2,3.72-e*.1-(.45+e*.05)*Math.abs(Math.sin(s*Math.PI/20)),i*(1.5+.08*e)];D(n(t),n(t+1),.038,N)}for(let e=22;e<60;e+=2){for(let t of[1.21,2.48])D([e,.01,i*t],[e,.04,i*t],.065,N);R(e,.012,i*.88,.033,.021,1.56,N);for(let t of[e+.2,e+1.8])R(t,.017,i*1.21,.15,.03,.05,P)}for(let e=0;e<2;e++){let t=n=>[24+n,.77-.09*e-.56*Math.abs(Math.sin(n*pe/8)),i*(2.86+e*.12)];for(let n=0;n<36;n++)D(t(n),t(n+1),.043,N)}}function G1(i,e,t){let n=(s,r,a=0)=>[i+t*s,r,e+a];D(n(0,-5),n(0,10),1.48,E);for(let s of[1,7,9])D(n(0,s),n(0,s+.58),1.75,$);R(...n(-2,11),7,3.4,4,N);for(let s of[-1,1]){D(n(-4,11,s),n(1,19,s),.23,E),D(n(1,19,s),n(18,17,s),.064,P),D(n(1,19,s),n(0,11,s),.29,E);for(let r of[0,1.6])D(n(0,10+r,s),n(21,16+r,s),.19,$,!0);for(let r=0;r<14;r++)D(n(r*1.5,10+r*6/14+r%2*1.6,s),n((r+1)*1.5,10+(r+1)*6/14+(r+1)%2*1.6,s),.09,P);D(n(20,16,s*.34),n(20,6,s*.34),.05,N)}R(...n(20,6),.8,1.4,1.1,$),Ye(...n(20,15.89),.85,!1,8),Ye(...n(1,19),.44,!0)}G1(42,-28,-1);G1(-42,23,1);for(let i=-56;i<91;i+=8)Math.abs(i)<11||(R(i,4.92,-53,.57,.24,7,P),Ye(i,5.1,-50.1,.52,!1,5));for(let i of[-60,93])for(let e=-49;e<-33;e+=4)Ye(i,4.96,e,.7);for(let i of[-1,1])for(let e=0;e<48;e++){let t=n=>[22+n*.79,7-4.3*Math.sin(pe*n/48)+n*.055,i*5.3];D(t(e),t(e+1),.088,N),e%12===0&&D(t(e),[t(e)[0],-4,i*5.3],.16,E)}for(let i of[-1,1])D([60,9.64,i*5.3],[60,-4,i*5.3],.17,E);for(let i of[62,72])R(i,3.97,0,.51,.18,2.9,N),Ye(i,3.85,0,.85,i===72||i===81,5);R(86,-.26,0,20,.42,20,N);R(86,5,0,20,.32,20,N);R(95.5,2.5,-10,1,5,.36,E);R(96,2.5,0,.35,5,20,E);R(83,2.5,10,14,5,.36,E);R(83.5,2.5,-10,15,5,.36,E);for(let i=0;i<10;i++)for(let e=0;e<10;e++)R(77+2*i,-.082,-9+2*e,1.97,.164,1.97,E);for(let i of[-1,1]){if(i<0?R(76,2.5,i*6,.32,5,8,E):R(76,2.5,2.5,.32,5,1,E),R(86,.014,i*1.58,20,.024,.078,re),R(83,.014,i*6.3,13,.026,.09,re),i<0)for(let e of[1,1.7,2.4,3.1])D([i<0?89:96,e,i*9.55],[i<0?83:90,e,i*9.55],.24,$);for(let e of[77,81,85,89,93]){R(e,4.52,i*4.86,.45,.65,9.72,E);for(let t=0;t<3;t++)D([76,4.18,i*(3.1+t*.47)],[96,4.18,i*(3.1+t*.47)],.17,t===2?$:N);R(e,3.94,i*4,.86,.24,1.54,N),Ye(e,3.78,i*4,.75,e===81||e===89,6),vs(e,3.73,i*4,4.4,2.5,e===81||e===89)}}wt(95.76,2.5,0,"BERTA  /  TRANSFER",9,-pe/2);for(let i of[77,80,83,86])for(let e of[-1,1])D([i,.036,0],[i+.44,.036,e*.62],.045,re,!0);for(let i of[-11,0,11]){D([-73,28,i],[-47,28,i],3.65,E);for(let e=-73;e<=-47;e+=3)D([e,28,i],[e+.22,28,i],3.84,N)}for(let i of[-1,1])for(let e of[-14,15]){let t=94+i*8;D([t,19,e],[t,39,e],.49,$),D([t,38,e],[94,40,e],.38,E),D([t,30,e],[94,40,e],.22,P),Ye(t,39,e,.68,!0,6)}});qt();qt();qt();function T0(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new Nt,l=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Nm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let _=0;_<a[h].length;++_)d.push(a[h][_][f]);let m=Nm(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function Nm(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new Bt(a,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<t;m++){let _=h.getComponent(f,m);o.setComponent(f+u,m,_)}}else a.set(h.array,c);c+=h.count*t}return s!==void 0&&(o.gpuType=s),o}function tf(i,e){if(e===Ru)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Ro||e===Za){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Ro)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var w0=class extends ki{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new lf(t)}),this.register(function(t){return new hf(t)}),this.register(function(t){return new yf(t)}),this.register(function(t){return new vf(t)}),this.register(function(t){return new Mf(t)}),this.register(function(t){return new ff(t)}),this.register(function(t){return new df(t)}),this.register(function(t){return new pf(t)}),this.register(function(t){return new mf(t)}),this.register(function(t){return new cf(t)}),this.register(function(t){return new gf(t)}),this.register(function(t){return new uf(t)}),this.register(function(t){return new _f(t)}),this.register(function(t){return new xf(t)}),this.register(function(t){return new of(t)}),this.register(function(t){return new bf(t)}),this.register(function(t){return new Sf(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=gs.extractUrlBase(e);a=gs.resolveURL(l,this.path)}else a=gs.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new bo(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===km){try{a[ct.KHR_BINARY_GLTF]=new Tf(e)}catch(u){s&&s(u);return}r=JSON.parse(a[ct.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Pf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case ct.KHR_MATERIALS_UNLIT:a[u]=new af;break;case ct.KHR_DRACO_MESH_COMPRESSION:a[u]=new wf(r,this.dracoLoader);break;case ct.KHR_TEXTURE_TRANSFORM:a[u]=new Ef;break;case ct.KHR_MESH_QUANTIZATION:a[u]=new Af;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function p3(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var ct={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},of=class{constructor(e){this.parser=e,this.name=ct.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Ee(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],xn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Tr(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Sr(h),l.distance=u;break;case"spot":l=new Ha(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Hi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},af=class{constructor(){this.name=ct.KHR_MATERIALS_UNLIT}getMaterialType(){return Jt}extendParams(e,t,n){let s=[];e.color=new Ee(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],xn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Wt))}return Promise.all(s)}},cf=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},lf=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new se(o,o)}return Promise.all(r)}},hf=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},uf=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},ff=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ee(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],xn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Wt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},df=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},pf=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Ee().setRGB(o[0],o[1],o[2],xn),Promise.all(r)}},mf=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},gf=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Ee().setRGB(o[0],o[1],o[2],xn),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Wt)),Promise.all(r)}},xf=class{constructor(e){this.parser=e,this.name=ct.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},_f=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},yf=class{constructor(e){this.parser=e,this.name=ct.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},vf=class{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Mf=class{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},bf=class{constructor(e){this.name=ct.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},Sf=class{constructor(e){this.name=ct.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==ci.TRIANGLES&&l.mode!==ci.TRIANGLE_STRIP&&l.mode!==ci.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let m of u){let _=new We,g=new F,p=new rn,x=new F(1,1,1),y=new mr(m.geometry,m.material,f);for(let M=0;M<f;M++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,M),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,M),c.SCALE&&x.fromBufferAttribute(c.SCALE,M),y.setMatrixAt(M,_.compose(g,p,x));for(let M in c)if(M==="_COLOR_0"){let A=c[M];y.instanceColor=new Fs(A.array,A.itemSize,A.normalized)}else M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"&&m.geometry.setAttribute(M,c[M]);kt.prototype.copy.call(y,m),this.parser.assignFinalMaterial(y),d.push(y)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},km="glTF",Ja=12,Um={JSON:1313821514,BIN:5130562},Tf=class{constructor(e){this.name=ct.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ja),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==km)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ja,r=new DataView(e,Ja),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===Um.JSON){let l=new Uint8Array(e,Ja+a,o);this.content=n.decode(l)}else if(c===Um.BIN){let l=Ja+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},wf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ct.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=Cf[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Cf[h]||h.toLowerCase();if(a[h]!==void 0){let f=n.accessors[e.attributes[h]],d=Do[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let m in d.attributes){let _=d.attributes[m],g=c[m];g!==void 0&&(_.normalized=g)}u(d)},o,l,xn,f)})})}},Ef=class{constructor(){this.name=ct.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Af=class{constructor(){this.name=ct.KHR_MESH_QUANTIZATION}},E0=class extends fs{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,m=e*l,_=m-l,g=-2*d+3*f,p=d-f,x=1-g,y=p-f+u;for(let M=0;M!==o;M++){let A=a[_+M+o],C=a[_+M+c]*h,S=a[m+M+o],T=a[m+M]*h;r[M]=x*A+y*C+g*S+p*T}return r}},m3=new rn,Rf=class extends E0{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return m3.fromArray(r).normalize().toArray(r),r}},ci={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Do={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Fm={9728:gn,9729:sn,9984:Fl,9985:So,9986:Ar,9987:Si},Om={33071:Li,33648:co,10497:Ni},nf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Cf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Hs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},g3={CUBICSPLINE:void 0,LINEAR:hr,STEP:lr},sf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function x3(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Qt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Mi})),i.DefaultMaterial}function Dr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Hi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function _3(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function y3(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function v3(i){let e,t=i.extensions&&i.extensions[ct.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+rf(t.attributes):e=i.indices+":"+rf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+rf(i.targets[n]);return e}function rf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function If(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function M3(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var b3=new We,Pf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new p3,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new ka(this.options.manager):this.textureLoader=new Ga(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new bo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Dr(r,o,s),Hi(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ct.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(gs.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=nf[s.type],o=Do[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new Bt(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=nf[s.type],l=Do[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,_,g;if(d&&d!==u){let p=Math.floor(f/d),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,y=t.cache.get(x);y||(_=new l(o,p*d,s.count*d/h),y=new pr(_,d/h),t.cache.add(x,y)),g=new Us(y,c,f%d/h,m)}else o===null?_=new l(s.count*c):_=new l(o,f,s.count*c),g=new Bt(_,c,m);if(s.sparse!==void 0){let p=nf.SCALAR,x=Do[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,A=new x(a[1],y,s.sparse.count*p),C=new l(a[2],M,s.sparse.count*c);o!==null&&(g=new Bt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let S=0,T=A.length;S<T;S++){let v=A[S];if(g.setX(v,C[S*c]),c>=2&&g.setY(v,C[S*c+1]),c>=3&&g.setZ(v,C[S*c+2]),c>=4&&g.setW(v,C[S*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return h.magFilter=Fm[f.magFilter]||sn,h.minFilter=Fm[f.minFilter]||Si,h.wrapS=Om[f.wrapS]||Ni,h.wrapT=Om[f.wrapT]||Ni,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==gn&&h.minFilter!==sn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(f),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let m=f;t.isImageBitmapLoader===!0&&(m=function(_){let g=new on(_);g.needsUpdate=!0,f(g)}),t.load(gs.resolveURL(u,r.path),m,void 0,d)})}).then(function(u){return l===!0&&o.revokeObjectURL(c),Hi(u,a),u.userData.mimeType=a.mimeType||M3(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[ct.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[ct.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[ct.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new yo,An.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new _o,An.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Qt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[ct.KHR_MATERIALS_UNLIT]){let u=s[ct.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Ee(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],xn),o.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,Wt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Hn);let h=r.alphaMode||sf.OPAQUE;if(h===sf.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===sf.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Jt&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new se(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Jt&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Jt){let u=r.emissiveFactor;o.emissive=new Ee().setRGB(u[0],u[1],u[2],xn)}return r.emissiveTexture!==void 0&&a!==Jt&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Wt)),Promise.all(l).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Hi(u,r),t.associations.set(u,{materials:e}),r.extensions&&Dr(s,u,r),u})}createUniqueName(e){let t=Pt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[ct.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Bm(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=v3(l),u=s[h];if(u)a.push(u.promise);else{let f;l.extensions&&l.extensions[ct.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Bm(new Nt,l,t),s[h]={primitive:l,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?x3(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,m=h.length;d<m;d++){let _=h[d],g=a[d],p,x=l[d];if(g.mode===ci.TRIANGLES||g.mode===ci.TRIANGLE_STRIP||g.mode===ci.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new Ma(_,x):new $e(_,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===ci.TRIANGLE_STRIP?p.geometry=tf(p.geometry,Za):g.mode===ci.TRIANGLE_FAN&&(p.geometry=tf(p.geometry,Ro));else if(g.mode===ci.LINES)p=new Sa(_,x);else if(g.mode===ci.LINE_STRIP)p=new gr(_,x);else if(g.mode===ci.LINE_LOOP)p=new Ta(_,x);else if(g.mode===ci.POINTS)p=new xr(_,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&y3(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Hi(p,r),g.extensions&&Dr(s,p,g),t.assignFinalMaterial(p),u.push(p)}for(let d=0,m=u.length;d<m;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Dr(s,u[0],r),u[0];let f=new gt;r.extensions&&Dr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,m=u.length;d<m;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Kt(en.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new ms(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Hi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let f=new We;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new ba(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],m=s.samplers[d.sampler],_=d.target,g=_.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,x=s.parameters!==void 0?s.parameters[m.output]:m.output;_.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",x)),l.push(m),h.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],m=u[2],_=u[3],g=u[4],p=[];for(let y=0,M=f.length;y<M;y++){let A=f[y],C=d[y],S=m[y],T=_[y],v=g[y];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let b=n._createAnimationTracks(A,C,S,T,v);if(b)for(let U=0;U<b.length;U++)p.push(b[U])}let x=new Ba(r,void 0,p);return Hi(x,s),x})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,b3)});for(let d=0,m=u.length;d<m;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new go:l.length>1?h=new gt:l.length===1?h=l[0]:h=new kt,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Hi(h,r),r.extensions&&Dr(n,h,r),r.matrix!==void 0){let u=new We;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new gt;n.name&&(r.name=s.createUniqueName(n.name)),Hi(r,n),n.extensions&&Dr(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof An||f instanceof on)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];Hs[r.path]===Hs.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(o);let l;switch(Hs[r.path]){case Hs.weights:l=Fi;break;case Hs.rotation:l=Oi;break;case Hs.translation:case Hs.scale:l=Bi;break;default:n.itemSize===1?l=Fi:l=Bi;break}let h=s.interpolation!==void 0?g3[s.interpolation]:hr,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let m=new l(c[f]+"."+Hs[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),a.push(m)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=If(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Oi?Rf:E0;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function S3(i,e,t){let n=e.attributes,s=new Kn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new F(c[0],c[1],c[2]),new F(l[0],l[1],l[2])),o.normalized){let h=If(Do[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new F,c=new F;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let _=If(Do[f.componentType]);c.multiplyScalar(_)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new kn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Bm(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=Cf[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return ut.workingColorSpace!==xn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ut.workingColorSpace}" not supported.`),Hi(i,e),S3(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?_3(i,e.targets,t):i})}Uo();qt();function Wm(i){let e=new _r(1,1),t=new Bn(1,1,{depthTexture:e,colorSpace:Wt,samples:2}),n=new dr,s=new ms(-1,1,1,-1,0,1),r=new se,a=new zt({uniforms:{frame:{value:t.texture},depth:{value:e},res:{value:r}},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 st;
 uniform sampler2D frame,depth;
 uniform vec2 res;
 float metres(vec2 p){return .055/(1.-texture2D(depth,p).r*(1.-.055/670.));}
 float horizon(vec2 d,float z,float r){
 float dz=z-metres(st+d);
 return clamp((dz-.002)/sqrt(dz*dz+r*r),-1.,1.)*(1.-smoothstep(.044,.214,abs(dz)));
 }
 void main(){
 float z=metres(st);
 float pixel=1.507*z/res.y;
 float occ=0.;
 vec3 c=texture2D(frame,st).rgb;
 vec2 dir=vec2(.974,.226);
 for(int i=0;i<12;i++){
 float t=(float(i)+.5)/12.;
 float r=max(pixel*1.35,.145*t*t);
 vec2 d=dir*r/pixel/res;
 occ+=max(0.,horizon(d,z,r)+horizon(-d,z,r));
 dir=mat2(.362,.932,-.932,.362)*dir;
 }
 c*=exp(-.124*occ);
 vec2 q=st-.5;
 c*=1.-.85*dot(q,q);
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`});return n.add(new $e(new fn(2,2),a)),{render(o,c){i.getDrawingBufferSize(r),t.setSize(r.x,r.y),i.setRenderTarget(t),i.render(o,c),i.setRenderTarget(null),i.render(n,s)}}}qt();$t();var In={y:0,target:0,riding:!1,elapsed:0,busy:!1,gate:0,speed:0};var L0=1121056,nc=[-1,1],$m=new Ee(3.1,3.6,3.7);function Bf(i,e){li();let t=qe.children.length;e(),li(),i.add(...qe.children.slice(t))}function Of(i,e,t,n,s){let r=new gt,a=[];i.add(r),r.position.set(e,0,t),r.rotation.y=n?pe/2:0;for(let o of nc){let c=new gt;r.add(c),a.push(c),c.position.z=o*s,Bf(c,()=>{let l=(h,u,f=0)=>[f,u,-o*h*s];for(let h of[.24,1.05,2.19])R(...l(.5,h),.07,.065,s,re);for(let h=0;h<=6;h++){let u=h/6;R(...l(u,1.2),.056,2.08,.04,h===6?re:E);for(let f of[.42,1.18,1.94])D(l(u,f,-.052),l(u,f,.052),.027,P);if(h!==6)for(let f of nc)for(let d=0;d<2;d++){let m=.29+d*.93;D(l(u,m+(f>0?.91:0),f*.035),l(u+1/6,m+(f<0?.91:0),f*.035),.012,P,!0)}}})}return o=>{for(let c of a)c.scale.z=.105+.895*o}}function Qm(i,e,t,n){let s=_n(e,1.56,t,1.07,.424,pe/2,(r,a,o)=>{let c=n?i.userData.travel:In.busy,l=c?"#ffb15c":"#89e2d8";r.fillStyle="#07151a",r.fillRect(0,0,a,o),r.fillStyle=l,r.fillRect(0,0,13,o),r.font="bold 48px monospace",r.fillText(n?"B3   /   TRANSFER":"C7   /   DRILL HOIST",50,78),r.fillStyle="#f6f5e8",r.font="bold 86px Barlow,sans-serif";let h=n?i.userData.status:In.elapsed<3?"GATES CLOSING":In.elapsed<13?"IN MOTION":In.elapsed<15?"BRAKING":"DOCKING";r.fillText(c?h:"[ E ]   DEPART",48,207,918),r.fillStyle=l,r.font="bold 57px monospace";let u=n?-i.position.y:-In.y;r.fillText(u.toFixed(1)+" M",50,322),r.fillText(n?"BERTA":In.speed.toFixed(1)+" M/S",568,322),r.fillRect(50,360,920,6)},512,!0);i.add(s)}function e1(i){let e=Of(i,10.256,0,!1,1.374),t=[];for(let n of nc)for(let s of[7.47,9.73]){let r=new $e(new Rn(.034,.034,1,12),new Qt({color:6452091,metalness:.55}));r.position.set(s,0,n*1.18),qe.add(r),t.push(r),D([s,5.82,n*1.18],[s,5.82,n*1.78],.138,E)}return Bf(i,()=>{R(7.005,1.47,0,.102,2.9,2.82,N),R(7.072,1.53,0,.076,1.053,1.52,E),R(7.135,1.56,0,.107,.569,1.23,L0),R(7.167,2.444,0,.17,.083,1.55,$m);for(let n=-5;n<=5;n++)R(7.109,.61,n*.174,.07,.56,.052,E);for(let n of nc){for(let s of[7.47,9.73])D([s,3.09,n*1.18],[s,3.39,n*1.18],.102,E),D([s,3.27,n*1.18],[s,3.33,n*1.18],.126,re);for(let s of[7,10.22])for(let r of[.18,2.68]){let a=s===7?s+.28:s-.28;R(a,r,n*1.468,.442,.35,.199,E),D([a,r,n*1.54],[a,r,n*1.77],.135,L0),D([a,r,n*1.77],[a,r,n*1.805],.09,P),D([a,r,n*1.32],[a,r,n*1.46],.085,re)}for(let s of[-1,1]){let r=n*1.389;D([8.6+s*1.52,2.14,r],[8.6+s*.92,2.86,r],.071,E,!0),R(8.6+s*1.36,1.42,r,.093,2.86,.13,N)}R(8.6,.442,n*1.372,3.05,.78,.073,E);for(let s=0;s<14;s++){let r=7.3+s*.2;R(r,.429,n*1.327,.145,.543,.023,N),R(r,.049,n*1.219,.086,.022,.276,re)}for(let s=0;s<5;s++)D([7.08,1.32+s*.203,n*1.4],[10.18,1.32+s*.203,n*1.4],.012,P);for(let s=0;s<7;s++)D([7.38+s*.41,.83,n*1.4],[7.38+s*.41,2.77,n*1.4],.016,E);for(let s of[.875,1.187]){D([7.104,1.083,n*s],[7.104,2.065,n*s],.038,re);for(let r of[1.093,2.054])D([6.99,r,n*s],[7.129,r,n*s],.057,P3)}}for(let n=0;n<10;n++)R(8.42,.019,(n-4.5)*.216,2.46,.023,.187,E)}),Qm(i,7.194,0,!1),()=>{e(In.gate);for(let n of t){let s=In.y+3.31;n.position.y=(5.82+s)/2,n.scale.y=5.82-s}}}var P3=2239280;function t1(i){let e=Of(i,1.735,0,!1,1.42),t=Of(i,0,-1.43,!0,1.684);return Bf(i,()=>{for(let n of nc){R(-1.712,1.329,n*.99,.159,2.59,.16,E),R(-1.709,1.59,n*.73,.17,.733,.187,N),D([-1.716,.22,n*1.4],[-1.716,1.229,n*.735],.064,E,!0);for(let s of[-1.37,1.37])R(s,-.153,n*1.014,.55,.197,.279,E),D([s,-.137,n*.927],[s,-.137,n*1.123],.118,L0),D([s,-.137,n*1.121],[s,-.137,n*1.157],.071,re),D([s,2.703,-1.413],[s,2.703,1.413],.073,E,!0);for(let s=0;s<9;s++)R(-1.44+s*.36,.013,n*1.143,.174,.02,.125,re)}R(-1.62,1.59,0,.158,.582,1.29,E),R(-1.533,1.56,0,.063,.48,1.147,L0),R(0,2.807,0,3.58,.063,2.93,N);for(let n=-3;n<=3;n++)R(n*.454,2.659,0,.071,.103,2.734,E);for(let n of[-.76,.76])R(0,2.569,n,2.975,.059,.098,$m)}),Qm(i,-1.495,0,!0),n=>{let s=n.trip||0;i.userData.travel=!!(n.travel||n.call||s>0&&s<25),i.userData.status=s<2?"AIRLOCK":s<10?"VERTICAL TRANSIT":s<13?"EQUALIZING":"IN TRANSIT",e(en.smoothstep(s,0,1.89)),t(1-en.smoothstep(s,23.9,25))}}qt();$t();Uo();Wi();qt();qt();var sc=new F;function hi(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;sc.copy(e),sc[n]=0,sc.normalize();let l=.5*a/(a+o),h=1-sc.angleTo(i)/c;return Math.sign(sc[t])===1?h*l:o/(a+o)+l+l*(1-h)}var Ur=class i extends un{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new F,l=new F,h=new F(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=u.length/6,_=new F,g=.5/a;for(let p=0,x=0;p<u.length;p+=3,x+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/m)){case 0:_.set(1,0,0),d[x+0]=hi(_,l,"z","y",r,n),d[x+1]=1-hi(_,l,"y","z",r,t);break;case 1:_.set(-1,0,0),d[x+0]=1-hi(_,l,"z","y",r,n),d[x+1]=1-hi(_,l,"y","z",r,t);break;case 2:_.set(0,1,0),d[x+0]=1-hi(_,l,"x","z",r,e),d[x+1]=hi(_,l,"z","x",r,n);break;case 3:_.set(0,-1,0),d[x+0]=1-hi(_,l,"x","z",r,e),d[x+1]=1-hi(_,l,"z","x",r,n);break;case 4:_.set(0,0,1),d[x+0]=1-hi(_,l,"x","y",r,e),d[x+1]=1-hi(_,l,"y","x",r,t);break;case 5:_.set(0,0,-1),d[x+0]=hi(_,l,"x","y",r,e),d[x+1]=1-hi(_,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};$t();var cc=new gt,Fr=new Map,Yt=Math.PI;cc.rotation.y=Yt;cc.position.set(87.45,0,19.65);qe.add(cc);function ui(i,e=.42,t=.36){let n=new Qt({color:i,metalness:e,roughness:t});return n.onBeforeCompile=s=>{Qa(s),s.fragmentShader=s.fragmentShader.replace("#include <color_fragment>",`
 #include <color_fragment>
 vec3 q=floor(vSuit*520.);
 float grain=fract(sin(dot(q,vec3(23.1,61.7,11.5)))*1327.);
 float dirt=sin(vSuit.y*63.+sin(vSuit.x*43.))*sin(vSuit.z*88.+vSuit.x*29.);
 float scuff=sin(680.*vSuit.y+128.*vSuit.x+9.*sin(vSuit.z*72.));
 diffuseColor.rgb*=.91+.13*grain+.065*dirt;
 diffuseColor.rgb*=1.-.32*smoothstep(.92,1.,scuff)*smoothstep(.3,.9,dirt);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.098,.064,.036),.53*smoothstep(1.32,1.75,dirt+grain));
 diffuseColor.rgb*=.77+.23*smoothstep(.0,.5,vSuit.y);
 `),s.vertexShader=`varying vec3 vSuit;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vSuit=position;`),s.fragmentShader=`varying vec3 vSuit;
`+s.fragmentShader},n}var tn=ui(2436403),Ut=ui(6779258,.63),o1=ui(5265502),bs=ui(1053461,.06,.67),rc=ui(11962704),L3=new Jt({color:14680063});function Wn(i,e,t,n,s,r=0,a=0,o=0){Fr.has(e)||Fr.set(e,[]),Fr.get(e).push((i.index?i.toNonIndexed():i).rotateX(r).rotateY(a).rotateZ(o).translate(t,n,s))}var ft=(i,e,t,n,s,r,a,o=.012,c=0,l=0,h=0)=>Wn(new Ur(n,s,r,2,o),a,i,e,t,c,l,h),pn=(i,e,t,n,s,r,a=0,o=0,c=n)=>Wn(new Rn(c,n,s,36),r,i,e,t,a,0,o),Xi=(i,e,t,n,s,r,a=1)=>Wn(new Os(n,s,10,56).rotateX(Yt/2).scale(1,1,a),r,i,e,t),oc=(i,e,t,n,s,r,a)=>Wn(new Mr(1,36,22).scale(n,s,r),a,i,e,t),Hf=(i,e,...t)=>Wn(new Bs(new us(t.map(n=>new F(...n))),30,e,10),i,0,0,0);function a1(i,e,t,n,s){for(let[r,a,o]of[[0,1,tn],[.018,.88,Ut],[.032,.76,o1],[.043,.55,tn],[.05,.32,Ut]])pn(i+s*r,e,t,n*a,.022,o,0,Yt/2);for(let r=0;r<8;r++)pn(i+s*.05,e+Math.cos(r*Yt/4)*n*.69,t+Math.sin(r*Yt/4)*n*.69,.007,.014,rc,0,Yt/2)}function F0(i,e,t,n,s,r){let a=new bi,o=t/2,c=n/2;a.setFromPoints([[-o,c*.56],[-o*.78,c],[o*.78,c],[o,c*.56],[o*.86,-c*.39],[o*.6,-c],[-o*.6,-c],[-o*.86,-c*.39]].map(([l,h])=>new se(l,h))),Wn(new Ui(a,{depth:s,bevelSize:.009,bevelThickness:.009,bevelSegments:3}),r,0,i,e)}ft(0,.046,-.1,1.54,.092,1.17,tn);ft(0,2.54,-.48,1.57,.16,.21,o1);for(let i of[-1,1])ft(i*.68,2.46,-.018,.074,.08,1.02,tn);ft(0,2.46,.415,1.45,.08,.142,tn);ft(0,2.41,.409,1.19,.031,.075,L3);ft(0,1.5,-.25,.53,.65,.27,tn,.08);z0();var bt=ui(14997699,.16,.51),Ss=ui(15853782,.21,.4),c1=ui(10788241,.035,.85),Ms=ui(6842209,.08,.71),Or=ui(16740622,.12,.44),Gn=ui(12633791,.57,.29),D3=new Jt({color:7469823});function Sn(i,e,t,n,s=1){let r=t.map(([o,c])=>new se(c,o)),a=new vr(r,40).scale(1,1,s);Wn(a,n,i,0,e)}function r1(i,e,t,n,s){let r=[];for(let a=0;a<=s*8;a++){let o=a/(s*8);r.push([e+n*(o-.5),t*(.88+.09*Math.sin(o*Yt)-.057*Math.cos(o*s*2*Yt))])}Sn(i,0,r,Ms)}function qi(i,e,t,n){let s=new F(...e).sub(new F(...i)),r=new Rn(t,t,s.length(),16);r.applyQuaternion(new rn().setFromUnitVectors(new F(0,1,0),s.normalize())),Wn(r,n,...i.map((a,o)=>(a+e[o])/2))}function U0(i,e){let t=new us(i.map(n=>new F(...n)));Wn(new Bs(t,48,e,12),bs,0,0,0);for(let n=0;n<34;n++){let s=(n+.5)/34,r=new Os(e,.002,5,14);r.applyQuaternion(new rn().setFromUnitVectors(new F(0,0,1),t.getTangentAt(s))),Wn(r,tn,...t.getPointAt(s).toArray())}}function Ei(i,e,t,n=.008){pn(i,e,t,n*1.45,.006,tn,Yt/2),Wn(new Rn(n,n,.009,6),Ut,i,e,t+.005,Yt/2)}Sn(0,0,[[.93,.01],[.98,.17],[1.07,.228],[1.17,.201],[1.27,.215],[1.38,.245],[1.5,.267],[1.57,.23],[1.63,.154]],c1,.76);Sn(0,0,[[1.15,.205],[1.18,.224],[1.29,.226],[1.4,.257],[1.5,.276],[1.58,.23],[1.64,.17]],bt,.805);ft(0,1.397,-.204,.461,.629,.246,bs,.09);ft(0,1.4,-.226,.451,.615,.237,bt,.082);ft(0,1.403,-.343,.364,.505,.034,Ut,.056);ft(0,1.403,-.361,.349,.492,.027,Ss,.05);for(let i of[1.25,1.55])for(let e of[-1,1])ft(e*.183,i,-.366,.089,.046,.037,Ut);F0(1.402,.166,.401,.31,.048,bt);F0(1.486,.214,.349,.131,.012,Ss);F0(1.307,.21,.224,.134,.025,bt);ft(0,1.329,.244,.086,.043,.02,Ut);for(let i=-1;i<=1;i++)ft(i*.019,1.329,.256,.009,.021,.006,D3,.002);ft(0,1.172,.166,.199,.071,.054,bt);for(let i of[1.602,1.628])Xi(0,i,0,.194,.016,i>1.61?Ut:bs,.94);for(let i of[-1,1]){let e=i*.148;ft(e,.053,.04,.213,.087,.346,bs,.035);for(let s=0;s<8;s++)ft(e,.025,-.101+s*.041,.221,.037,.027,tn,.005);ft(e,.109,.044,.204,.115,.331,bt,.048),ft(e,.091,.176,.202,.077,.096,Ms,.027);for(let s of[.146,.18,.211])Xi(e,s,0,.098,.012,s===.18?Ut:bs);Sn(e,0,[[.163,.094],[.205,.1],[.341,.119],[.466,.117],[.522,.104]],bt);for(let[s,r,a]of[[.248,.297,Or],[.297,.331,Gn],[.331,.38,Or]])Sn(e,0,[[s,.111+(s-.24)*.092],[r,.111+(r-.24)*.092]],a);r1(e,.573,.104,.174,6),Sn(e,0,[[.634,.101],[.683,.115],[.841,.126],[.997,.116],[1.084,.094]],c1),Sn(e,0,[[.629,.105],[.658,.122],[.734,.127],[.752,.122]],bt);for(let s of[.207,.48,.667,.75,.97])Xi(e,s,0,s<.3?.102:.117,.007,s===.97?Ms:bt);let t=i*.253;for(let[s,r]of[[.182,.37],[.37,.568],[.568,.784],[.784,1.01]])qi([t,s,0],[t,r,0],.019,Ut),qi([t,s+.035,0],[t,r-.038,0],.023,Gn),a1(t,r,0,.039,i);ft(i*.229,.906,.048,.06,.272,.105,bt,.022,0,0,-i*.091),ft(i*.16,1.189,.099,.168,.06,.081,bt,.016,0,i*.58,i*.146);for(let[s,r,a]of[[.085,1.17,.195],[.091,1.268,.244],[.158,1.495,.238],[.135,1.362,.224]])Ei(i*s,r,a);U0([[i*.162,1.36,.145],[i*.262,1.241,.117],[i*.267,1.186,-.104],[i*.221,1.336,-.216]],.016),U0([[i*.185,1.734,-.092],[i*.262,1.668,-.14],[i*.265,1.442,-.216],[i*.224,1.255,-.234]],.019);let n=new Map([...Fr].map(([s,r])=>[s,r.length]));oc(0,1.502,0,.155,.149,.156,bt),Sn(0,0,[[1.39,.149],[1.454,.165],[1.511,.155],[1.581,.127],[1.619,.084]],bt),Sn(0,0,[[1.428,.163],[1.45,.167]],Gn),Sn(0,0,[[1.45,.167],[1.48,.163]],Or),Xi(0,1.39,0,.147,.009,Ut),ac(-i*.051,1.537,.145,.062),Sn(0,0,[[1.301,.091],[1.351,.108],[1.491,.115],[1.54,.107]],bt),pn(0,1.344,0,.117,.086,bt),Xi(0,1.483,0,.113,.006,Ut),r1(0,1.257,.093,.138,5),Sn(0,0,[[.998,.068],[1.056,.071],[1.164,.092],[1.208,.088]],bt),Xi(0,1.162,0,.094,.006,Ms),Xi(0,1.04,0,.076,.005,Ms),ac(i*.069,1.256,.053,.043),ft(0,1.125,.087,.099,.098,.031,Ss,.017);for(let s of[1.108,1.155])Ei(i*.031,s,.095,.005);for(let s of[.969,.998,1.19])Xi(0,s,0,s>1.1?.088:.069,.009,s<1?tn:Gn);oc(0,.932,0,.067,.09,.052,bs),ft(0,.921,.047,.116,.085,.034,bt,.012);for(let s=0;s<4;s++){let r=(s-1.5)*.029,a=.794+.012*Math.abs(s-1.6);qi([r,.899,0],[r,a,-.017],.014,tn);for(let o of[.87,.837])pn(r,o,.003,.014,.025,bt);oc(r,a,-.017,.014,.021,.016,bs)}qi([-i*.042,.953,.008],[-i*.087,.87,.03],.022,Ms);for(let[s,r]of Fr)for(let a of r.slice(n.get(s)||0))a.translate(0,-1.502,0).rotateZ(i*.288).translate(i*.322,1.502,0)}function Xs(i,e,t,n,s,r,a,o=0){let c=Math.min(n,s)*.212,l=n/2,h=s/2,u=[[-l+c,h],[l-c,h],[l,h-c],[l,-h+c],[l-c,-h],[-l+c,-h],[-l,-h+c],[-l,h-c]],f=new Ui(new bi(u.map(d=>new se(...d))),{depth:r,bevelSegments:2,bevelSize:.004,bevelThickness:.004});Wn(f,a,i,e,t,0,0,o)}function ac(i,e,t,n){for(let[s,r,a]of[[1,0,tn],[.94,.009,bt],[.81,.017,Ut],[.7,.024,Gn],[.58,.027,Ms],[.52,.03,bt],[.21,.034,Ut]])pn(i,e,t+r,n*s,.012,a,Yt/2);for(let s=0;s<6;s++)Ei(i+.842*n*Math.cos(s*Yt/3),e+.842*n*Math.sin(s*Yt/3),t+.019,.004)}var N3=new Jt({color:16774104});function l1(i,e,t,n){pn(i,e,t,n,.128,tn,Yt/2);for(let s=0;s<7;s++)pn(i,e,t-.054+s*.015,n*1.092,.006,Ut,Yt/2);for(let[s,r,a]of[[1.08,.054,bt],[.98,.062,tn],[.865,.069,Gn],[.753,.075,N3]])pn(i,e,t+r,s*n,.01,a,Yt/2);for(let s of[-1,1])pn(i+s*n,e,t,.016,.025,rc,0,Yt/2)}Xs(0,1.388,.225,.211,.046,.006,Or);Xs(0,1.286,.23,.263,.102,.022,Ss);ac(0,1.302,.26,.052);Xs(0,1.135,.15,.224,.124,.073,tn);Xs(0,1.136,.225,.173,.1,.022,bt);ft(0,1.127,.255,.109,.064,.019,Ss,.008);Wn(new Os(.032,.006,8,24),Gn,0,1.047,.206);F0(1.022,.111,.171,.159,.044,bt);for(let i of[-1,1]){let e=i*.151;Sn(e,0,[[.655,.119],[.684,.132],[.809,.143],[.892,.132],[.923,.113]],bt,.99),Sn(e,0,[[.694,.135],[.723,.139]],Or),Sn(e,0,[[.723,.14],[.738,.141]],Gn),ft(e+i*.034,.814,.134,.048,.074,.017,Ut,.005,0,i*.19,-i*.14),ft(e+i*.034,.814,.146,.024,.051,.012,rc,.003);for(let t of[-1,1])Ei(e+t*.062,.86,.118,.005);Xs(e,.523,.087,.153,.113,.033,Ut,i*.05),Xs(e,.522,.121,.134,.091,.021,Ss,i*.05);for(let t of[-1,1])for(let n of[-1,1])Ei(e+t*.044,.522+n*.027,.147,.005);ft(e,.421,.115,.138,.071,.022,bt,.011),Xi(e,.395,0,.119,.007,Ms),Xs(e,.216,.094,.142,.057,.023,bt);for(let t of[-1,1])Ei(e+t*.047,.216,.123,.006);for(let t=0;t<5;t++)ft(e+(t-2)*.037,.058,.221,.021,.051,.016,tn,.004);qi([i*.204,1.036,.081],[i*.243,.806,.063],.023,Gn),ac(i*.172,1.386,.224,.064);for(let t of[-1,1])Ei(i*.101,1.285+t*.031,.259,.006);qi([i*.077,1.535,.193],[i*.177,1.63,.118],.033,bt);for(let t=0;t<3;t++)Ei(i*(.089+t*.031),1.545+t*.028,.221-t*.022,.005);ft(i*.132,1.194,.191,.06,.039,.04,Ms,.009),ac(i*.218,1.014,.084,.034),qi([i*.119,1.513,.197],[i*.206,1.601,.113],.02,Gn);for(let t=0;t<3;t++)ft(i*(.137+t*.021),1.542+t*.018,.176-t*.019,.021,.043,.03,bt,.003,0,0,-i*.713);U0([[i*.1,1.133,.195],[i*.229,1.132,.121],[i*.259,1.183,.007],[i*.245,1.281,-.054]],.022),ft(i*.104,1.136,.21,.026,.078,.05,Ut,.005),ft(i*.105,1.136,.238,.01,.045,.009,rc,.003),qi([i*.281,1.562,0],[i*.427,1.763,0],.03,tn),qi([i*.317,1.614,.014],[i*.427,1.728,.014],.036,bt),l1(i*.444,1.765,.011,.06),Hf(Or,.008,[i*.447,1.761,-.053],[i*.462,1.685,-.083],[i*.385,1.649,-.092],[i*.362,1.556,-.065]),pn(i*.253,1.433,-.213,.052,.302,Gn);for(let t of[1.276,1.329,1.513,1.584])pn(i*.253,t,-.213,.057,.025,Ut),pn(i*.253,t,-.213,.059,.009,rc);U0([[i*.255,1.59,-.213],[i*.241,1.712,-.162],[i*.13,1.721,-.202],[0,1.71,-.219]],.014);for(let t of[1.19,1.29,1.491,1.61])pn(i*.125,t,-.383,.01,.016,Ut,Yt/2)}Sn(0,0,[[1.532,.195],[1.567,.239],[1.593,.234],[1.625,.214],[1.663,.197],[1.682,.164]],bt,.93);for(let i of[1.566,1.614,1.642])Xi(0,i,0,i<1.58?.234:.213,.007,i===1.614?Ut:Gn,.944);Xs(0,1.587,.19,.123,.042,.034,Ss);for(let i of[-1,1])Ei(i*.046,1.588,.23,.006);var lc=z0();for(let i of lc.children){let e=i.geometry.attributes.position;for(let t=0;t<e.count;t++){let n=e.getX(t),s=e.getY(t);s<1.08&&Math.abs(n)<.327&&e.setX(t,n+Math.sign(n)*.043*en.smoothstep(1.08-s,0,.76))}}var O0=document.createElement("canvas");O0.width=512;O0.height=96;var B0=O0.getContext("2d");B0.font="bold 77px sans-serif";B0.fillStyle="#10151a";B0.textAlign="center";B0.fillText("AMRITA",256,78);var Gf=new $e(new fn(.204,.044),new Jt({map:new oi(O0),transparent:!0}));Gf.position.set(0,1.486,.239);lc.add(Gf);var Wf=Gf.clone();Wf.position.set(0,1.537,-.379);Wf.rotation.y=Yt;lc.add(Wf);var k0=1.11;pn(k0,.49,0,.065,.97,Ut);pn(k0,.055,0,.29,.11,tn);pn(k0,.992,0,.254,.052,Ut);z0();var Xf=ui(2177089,.55,.13);Xf.onBeforeCompile=i=>{Qa(i),i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
 vec3 ray=reflect(-normalize(vViewPosition),normal);
 outgoingLight+=vec3(.37,.59,.68)*(.28*max(0.,ray.y)+.7*pow(1.-abs(dot(normal,normalize(vViewPosition))),3.));
 #include <opaque_fragment>`)};oc(0,1.813,-.024,.211,.212,.211,Ss);oc(0,1.806,.081,.177,.165,.158,Xf);for(let[i,e,t,n]of[[.211,.011,.082,Ut],[.197,.019,.105,Ss],[.175,.009,.137,tn],[.163,.007,.148,Gn],[.154,.007,.154,Ut]])Wn(new Os(i,e,10,56).scale(1,.923,1),n,0,1.806,t);for(let i=0;i<16;i++){let e=i*Yt/8;Ei(.198*Math.sin(e),1.806+.183*Math.cos(e),.127,.006)}ft(0,2.008,.059,.163,.061,.146,Ut,.018);for(let i of[-1,0,1])l1(i*.041,2.044,.091,.021);ft(.262,1.913,.074,.116,.101,.094,Ut,.019);ft(.262,1.913,.127,.098,.082,.018,tn,.011);for(let[i,e,t]of[[.037,.14,Gn],[.032,.152,bs],[.023,.159,Xf]])pn(.262,1.913,e,i,.018,t,Yt/2);qi([.179,1.86,0],[.264,1.909,.059],.021,tn);Hf(Or,.008,[.259,1.902,.051],[.269,1.839,.072],[.211,1.806,.073]);for(let i of[-1,1])a1(i*.195,1.799,-.013,.059,i),Hf(bs,.011,[i*.213,1.82,-.022],[i*.224,1.761,-.076],[i*.177,1.68,-.125]),ft(i*.158,1.651,.11,.068,.047,.072,bt,.009,0,0,i*.578),Ei(i*.158,1.651,.15);var qf=z0();qf.position.set(k0,-.6,0);for(let[i,e,t,n,s]of[[0,2.34,.36,13826303,2.5],[1.62,1.43,.6,16765595,2],[-1.2,1.05,.52,11263743,2.2]]){let r=new Sr(n,s,3);r.position.set(i,e,t),cc.add(r)}var Oo=lc.clone(),h1=qf.clone();h1.position.set(0,0,0);Oo.add(h1);Oo.position.set(66,0,-1.56);location.hash==="#pack"&&(Oo.rotation.y=Yt);qe.add(Oo);Fo.forEach(([i,e],t)=>{let n=lc.clone(),s=qf.clone();s.position.set(0,0,0),n.add(s),n.rotation.y=Yt/2,n.position.set(i,0,e),qe.add(n)});function z0(){let i=new gt;for(let[e,t]of Fr)i.add(new $e(T0(t),e));return Fr.clear(),cc.add(i),i}var Bo=[];for(let i=0;i<4;i++)Bo.push({type:"crawler",x:26+i*6,z:-22,w:4.65,d:2.9}),Bo.push({type:"rov",x:24+i*4,z:-14,w:2.65,d:2.5}),Bo.push({type:"rack",x:46,z:-7-3*i,w:1.48,d:2.36}),Bo.push({type:"console",x:31+i*4,z:-3,w:2.96,d:1.7});var V0=i=>Math.max(0,Math.min(1,i)),u1=i=>(i=V0(i),i*i*(3-2*i));function f1(i){return{x:62-36*u1((i-13)/12),y:-8*u1((i-2)/8)}}$t();qt();$t();var U3=new Ur(1,1,1,1,.09),H0=new Ur(1,1,1,5,.21),ko=H0.attributes.position;H0.setAttribute("woven",new Bt(new Float32Array(ko.count).fill(1),1));for(let i=0;i<ko.count;i++){let e=ko.getX(i),t=ko.getY(i),n=ko.getZ(i),s=Math.sin(32*e+4*n+Math.cos(n*9))*.069+Math.sin(15*n-8*e)*.047;ko.setY(i,t+(t+.5)*s-.28*Math.pow(2*n,6))}H0.computeVertexNormals();function Ze(i,e,t,n,s,r=!1){ei(r?H0:U3,i,[e,t,n],s,0)}qt();var Ts=1055005,G0=7701639,hc=13025195,Yf=3759448,F3=1518903,d1=new Mr(1,18,12);function W0(i,e=!1){ei(d1,i,e?[.071,.034,.046]:[.046,.034,.071],Ts,0),ei(d1,[i[0],i[1]+.03,i[2]],e?[.014,.007,.005]:[.005,.007,.014],P,0)}function p1({B:i,P:e,line:t,V:n,role:s,label:r,s:a,led:o,amber:c}){let l=(m,_,g,p,x,y)=>t(m,_,g,m,_,g-x,p,y),h=(m,_,g,p=.62)=>_n(...e(m,_,-.448),p,.158,a<0?0:pe,(x,y,M)=>{x.fillStyle="#10191a",x.fillRect(0,0,y,M),x.fillStyle="#b3ede2",x.font="bold "+Math.floor(.61*M)+"px monospace",x.fillText(g,12,M*.73,y-24)},256),u=(m,_,g)=>{for(let p of[-1,1])l(m,_+p*g/2,-.342,.023,.084,P);n(m,_-g/2,-.426,g,.023,P)},f=(m,_,g)=>{for(let p=0;p<6;p++)i(m,_+p*.044,-.392,g,.022,.034,Ts)},d=(m,_,g)=>{i(m,.095,0,_-.12,.19,.65,Ts),Ze(e(m,g/2+.16,.036),_,g,.738,G0)};if(s==="cook"||r==="Cold"){let m=r==="Bakery";for(let _=-2;_<=2;_++){let g=_*1.74;if(r==="Cold"||_<(m?-1:0)){d(g,1.702,2.38);for(let p of[-1,1]){let x=g+p*.401;i(x,1.16,-.337,.799,1.958,.039,Ts),Ze(e(x,1.16,-.357),.767,1.92,.039,_%2?P:9607053),u(g+p*.082,1.13,.745);for(let y of[.41,1.88])n(g+p*.763,y,-.38,.172,.022,E)}f(g-.38,2.21,.717),i(g+.351,2.32,-.38,.732,.201,.126,N),h(g+.351,2.32,_%2?"CHILL +03":"FROST -20")}else if(_===2&&!m){d(g,1.69,.811);for(let p of[-1,1])n(g+p*.731,.94,.22,1.31,.045,E);Ze(e(g,1.823,.034),1.653,.826,.765,E),i(g,1.389,-.312,1.57,.069,.094,P);for(let p=0;p<13;p++)n(g-.658+p*.11,.968,0,.221,.023,P);i(g,1.91,-.37,1.12,.22,.145,N),h(g,1.91,"RINSE  82 C",1.02)}else{d(g,1.69,2.312);for(let p=0;p<(m?3:2);p++){let x=m?.69:1.025,y=.254+x*(p+.5);i(g,y,-.338,1.58,x-.047,.04,E),i(g-.124,y,-.37,1.194,x-.138,.038,Ts),i(g-.124,y,-.398,1.08,x-.244,.023,F3);for(let M=0;M<(m?2:4);M++)i(g-.124,y-x*.19+M*.134,-.412,1.044,.017,.012,M===0?$:G0);u(g+.495,y,x*.6);for(let M of[-1,1])l(g+.646,y+.133*M,-.36,.054,.07,M<0?N:P);i(g+.646,y,-.38,.081,.02,.039,c)}i(g,2.387,-.37,1.12,.184,.145,N),h(g,2.387,m?"DECK OVEN":"STEAM  01",1)}}return!0}if(["pump","power","data"].includes(s)){let m=s==="pump"?5:s==="power"?4:7;for(let _=0;_<m;_++){let g=8.67/m,p=g*(_-(m-1)/2);if(s==="pump"){n(p,.03,0,2.89,.334,Yf);for(let x of[.13,.61,2.36,2.81])n(p,x,0,.077,.394,G0);l(p,1.58,-.25,.242,.12,N),l(p,1.58,-.37,.195,.026,hc),t(p,1.58,-.405,p+.127*Math.cos(_),1.58+.127*Math.sin(_),-.405,.008,Ts),_&&t(p-g,2.04,0,p,2.04,0,.111,E)}else if(d(p,g-.074,2.74),s==="power"){f(p,2.35,g*.79);for(let x=-1;x<=1;x++)i(p+x*.533,1.51,-.357,.438,.844,.055,N),l(p+x*.533,1.63,-.39,.151,.055,x?$:re)}else for(let x=0;x<12;x++)i(p,.32+x*.212,-.356,g-.164,.184,.061,Ts),i(p-.15,.32+x*.212,-.392,.648,.097,.03,E),i(p+.414,.32+x*.212,-.391,.041,.038,.02,(_+x)%7?o:c)}return!0}if(["Library","Records","Archive","Office"].includes(r)){i(0,1.45,.33,8.78,2.88,.078,N);for(let m=-4;m<=4;m++)i(m*1.085,1.45,0,.055,2.9,.702,E);for(let m=0;m<6;m++){i(0,.14+m*.45,0,8.76,.044,.74,G0);for(let _=0;_<8;_++)for(let g=0;g<6;g++){if((_+m+g)%17===0)continue;let p=(_-3.5)*1.085+(g-2.5)*.161,x=.164+m*.45,y=r==="Library"?.265+.027*((m+_+g)%5):.351;i(p,x+y/2,0,.146,y,.541,[$,Yf,E,hc,N][(_+g*m)%5]),i(p,x+y*.67,-.274,.114,.043,.014,hc)}}return!0}if(["store","aid","gym"].includes(s)){for(let m=-3;m<=3;m++){let _=m*1.23;n(_-.612,0,0,2.63,.04,E);for(let g=0;g<4;g++){let p=.118+.627*g;if(i(_,p,0,1.216,.067,.803,P),s==="gym")for(let x of[-1,1])t(_+x*.27,p+.202,-.26,_+x*.27,p+.202,.26,.168,Ts),l(_+x*.27,p+.202,-.26,.056,.059,P);else if(r==="Pantry"||r==="Pharmacy")for(let x=-2;x<=2;x++)n(_+x*.213,p+.033,0,.388,.089,hc),n(_+x*.213,p+.42,0,.061,.099,s==="aid"?Yf:$);else{Ze(e(_,p+.28,0),1.098,.486,.68,s==="aid"?hc:E),i(_,p+.398,-.343,1.103,.034,.023,Ts);for(let x of[-1,1])i(_+x*.338,p+.39,-.37,.084,.134,.051,P)}}}return!0}return!1}$t();Wi();$t();var vt=1317147,fi=3760991,Pn=11842209,zo=10172710,Ai=3229783;function O3(i,e=.022,t=vt){for(let n=1;n<i.length;n++)D(i[n-1],i[n],e,t)}function qs(i,e=14,t,n){O3(Array.from({length:e+1},(s,r)=>i(r/e)),t,n)}function di(i,e,t,n,s,r,a){return _n(i,e,t,n,n*.58,s<0?pe:0,(o,c,l,h)=>{o.fillStyle="#07171b",o.fillRect(0,0,c,l);let u=a%2?"#f7b75c":"#76dfd1";o.fillStyle=u,o.fillRect(26,32,10,55),o.font="46px Barlow, sans-serif",o.fillText(r,62,78),o.fillStyle="#8ca9a6",o.font="26px Barlow, sans-serif",o.fillText("AMRITA    /    "+String(a+10).padStart(3,"0"),707,74),o.strokeStyle="#255055",o.lineWidth=2;for(let f=0;f<12;f++)o.strokeRect(38+f*48,132,48,360),o.strokeRect(38,132+f*30,576,30);for(let f=0;f<4;f++){if(o.strokeStyle=f===0?u:"#468582",o.lineWidth=5,o.beginPath(),r==="SONAR")o.arc(328,314,40+f*45,0,rt),o.moveTo(328,314),o.lineTo(328+175*Math.cos(h*1.4),314+175*Math.sin(h*1.4));else for(let d=0;d<565;d++)o.lineTo(42+d,181+f*85+Math.sin(d*.04+a*f-h*3)*23*Math.sin(d*.014+a-h)+Math.cos(d*.31-h*4)*6);o.stroke(),o.fillStyle=u,o.font="39px Barlow, sans-serif",o.fillText(["IN","OUT","BUS","REF"][f]+"  "+(12+a*3+f*7+1.4*Math.sin(h*1.6+f)).toFixed(1),670,183+f*87),o.fillRect(670,201+f*87,82+(a*39+f*73)%210+26*Math.sin(h*1.6+f),10)}for(let f=0;f<l;f+=5)o.fillStyle="#00111755",o.fillRect(0,f,c,2)},n<1?384:768,!0)}for(let[i,[e,t,n,s,r]]of N0.entries()){if(e==="probe")continue;let a=n===2.24||n===12||n===20.96||n===8.9||n===8.89||n===8.87||n===21.05||n===-44.08?-1:1,o=(m,_,g=0)=>[t+m,_,n+a*g],c=(m,_,g,p,x,y,M=E)=>R(...o(m,_,g),p,x,y,M),l=(m,_,g,p,x,y)=>D(o(m,_,g),o(m,_+p,g),x,y),h=(m,_,g,p,x,y)=>D(o(m,_,g),o(m,_,g+p),x,y),u=(m,_,g,p,x)=>{c(m,_,g,p+.12,p*.58+.13,.118,vt),di(...o(m,_,g+.062),p,a,x,i)},f=(m,_,g,p)=>Ye(...o(m,_,g),p,i%3===0,2.5),d=(m,_,g,p,x,y)=>{l(m,_,g,x,p,y);for(let M of[.05,.8,.96])l(m,_+M*x,g,.025,p+.012,P);l(m,_+x,g,.056,p*.6,vt)};if(e==="game"){c(0,.34,0,1.5,.67,.6,E),c(0,.71,0,s,.08,r,Pn);for(let m=0;m<8;m++)for(let _=0;_<8;_++){let g=(m-3.5)*.078,p=(_-3.5)*.078;c(g,.757,p,.078,.014,.078,(_+m)%2?N:fi),(_+m)%2&&(_<2||_>5)&&l(g,.77,p,.04,.03,_<2?zo:Pn)}for(let m=0;m<4;m++)c(-.8,.78+m*.047,0,.37,.045,.27,[E,$,Ai,Pn][m]);continue}if(e==="lounge"){for(let m=-2;m<=2;m++)c(m,.38,.05,.97,.47,.86,fi),c(m,.86,-.32,.98,.81,.23,Ai),c(m,.62,.1,.94,.09,.74,P);for(let m of[-1,1])c(m*2.61,.5,0,.22,.83,.94,E);u(0,2.23,-.28,2.22,"SURFACE FEED");continue}c(0,.12,0,s,.24,r,vt),c(0,1.54,-r*.39,s,2.88,.13,N);for(let m of[-1,1])c(m*(s/2-.065),1.46,0,.12,2.92,r,E),c(m*(s/2-.065),1.54,r/2,.048,2.68,.022,i%2?$:P);c(0,2.9,0,s,.18,r,E),f(0,2.77,.28,s*.42);for(let m=0;m<4;m++)qs(_=>o((_-.5)*(s-.12),2.73-m*.045-(.24+.08*Math.sin(m+i))*Math.sin(_*pe),-.19+.055*m),12,.022,m===2?$:vt);if(["life","rinse","power"].includes(e)){let m=Math.floor(s/.62);for(let _=0;_<m;_++){let g=(_-(m-1)/2)*.59;d(g,.26,0,.216,1.71,_%3===1?Pn:e==="life"?fi:E),l(g,1.97,0,.64,.069,$),h(g,2.18,.02,.25,.07,P),qs(p=>o(g+.126*Math.sin(p*rt),2.18+.126*Math.cos(p*rt),.29),16,.02,_%2?zo:re),c(g,1.51,.217,.266,.12,.027,vt),c(g,1.51,.236,.153,.04,.018,re)}for(let _ of[.54,1.24,2.49])D(o(-s*.49,_,.31),o(s*.49,_,.31),.049,_>2?$:P)}else if(["pantry","supply","charge","aid","relay"].includes(e)){let m=Math.floor(s/.72);for(let _=0;_<4;_++){c(0,.25+_*.59,0,s,.058,r,P);for(let g=0;g<m;g++){let p=(g-(m-1)/2)*.69,x=.29+_*.59;if((i+_*2+g)%9===0)continue;if(e==="pantry"&&g%2){for(let M=-1;M<=1;M++)d(p+M*.19,x,.17,.082,.25+.08*_,Pn);continue}let y=e==="aid"?Pn:e==="charge"?re:[Ai,E,fi,$,N][(i+_+g)%5];c(p,x+.033,.05,.633,.061,.815,vt),c(p,x+.19,.05,.608,.298,.792,y),c(p,x+.345,.05,.616,.018,.8,vt),c(p,x+.391,.05,.626,.078,.812,y);for(let M of[-1,1]){let A=p+M*.245;c(A,x+.217,.451,.057,.427,.032,vt),c(A,x+.326,.477,.073,.115,.023,E),c(A,x+.338,.496,.047,.063,.018,P),h(A,x+.283,.49,.014,.012,vt),c(p+M*.107,x+.264,.468,.037,.063,.064,E)}if(c(p,x+.262,.45,.269,.095,.016,vt),D(o(p-.111,x+.268,.508),o(p+.111,x+.268,.508),.019,P),D(o(p-.075,x+.268,.508),o(p+.075,x+.268,.508),.023,vt),e==="charge"||e==="relay"){c(p,x+.137,.458,.349,.113,.03,N);for(let M of[-1,1])h(p+M*.124,x+.139,.473,.018,.037,vt),h(p+M*.124,x+.139,.491,.004,.021,re);for(let M=0;M<5;M++)c(p-.06+.03*M,x+.14,.478,.019,.033,.011,M<(_+g)%5+1?fi:vt)}else if(e==="aid")c(p,x+.138,.46,.134,.04,.024,zo),c(p,x+.138,.46,.04,.134,.024,zo);else{c(p,x+.143,.463,.21,.078,.017,Pn);for(let M=0;M<12;M++)c(p-.086+M*.012,x+.143,.475,.003+.003*(M%3),.05,.007,N)}}}}else if(e==="laundry")for(let m=-2;m<=2;m++){c(m*1.19,1.35,0,1.15,2.25,.88,Pn);for(let _ of[.835,1.95])h(m*1.19,_,.431,.083,.453,E),h(m*1.19,_,.51,.05,.367,vt),h(m*1.19,_,.553,.016,.29,Ai),c(m*1.19+.32,_,.576,.1,.31,.063,P)}else{c(0,.56,0,s-.2,.8,r*.83,E),c(0,.975,0,s,.109,r,P);for(let m=0;m<Math.floor(s/.64);m++){let _=-s/2+.42+m*.62;c(_,.59,r*.424,.58,.62,.051,Ai),c(_,.784,r*.46,.27,.037,.06,P)}if(e==="inspection"){u(-1.82,1.91,-.17,1.48,"SEAL TEST"),u(.02,1.91,-.17,1.48,"VITALS");for(let m=0;m<4;m++){let _=1.25+.46*m;d(_,1.04,.08,.141,.77,m%2?Pn:fi),qs(g=>o(_+.24*Math.sin(g*pe),1.83+.89*g,.08),16,.031,vt)}for(let m=0;m<3;m++)c(-2+m*.86,1.076,.26,.69,.085,.37,vt)}else if(e==="rov"){for(let m of[1.19,1.96])for(let _ of[-.39,.39])D(o(-1.38,m,_),o(1.38,m,_),.069,re);for(let m of[-1,1])for(let _ of[-.39,.39])l(m*1.27,1.04,_,.95,.065,re);c(0,1.63,0,1.89,.51,.62,fi),h(0,1.59,.32,.21,.232,vt),h(0,1.59,.54,.06,.139,Ai);for(let m of[-1,1]){h(m*.91,1.59,-.41,.85,.31,E),h(m*.91,1.59,.44,.04,.267,vt);for(let _=0;_<5;_++)D(o(m*.91,1.59,.49),o(m*.91+.21*Math.cos(_*1.257),1.59+.21*Math.sin(_*1.257),.49),.044,P)}}else if(e==="drill"){for(let m of[-1,1])c(m*1.23,1.23,0,.29,.39,.83,$);D(o(-1.62,1.57),o(1.55,1.57),.29,P);for(let m=0;m<9;m++)D(o(-1.53+m*.153,1.57),o(-1.46+m*.153,1.57),.383,m%2?$:N);for(let m=0;m<3;m++)qs(_=>o(-.11+1.6*_,1.57+.32*Math.cos(_*16+m*rt/3),.32*Math.sin(_*16+m*rt/3)),46,.053,E)}else if(e==="kitchen")for(let m=-2;m<=2;m++)c(m*1.14,2.02,-.12,1.09,.78,.49,m%2?E:Pn),c(m*1.14,1.89,.14,.53,.05,.05,N),d(m*1.14,1.04,.1,.285,.28,P),l(m*1.14,1.33,.1,.058,.079,vt);else if(e==="desk"){u(0,1.6,-.15,1.21,"DUTY");for(let m=0;m<5;m++)c(-1+m*.09,1.22,.04,.075,.36+m*.032,.28,m%2?fi:Pn)}}}for(let i of[-1,1])R(71.9,1.43,1.31*i,.43,2.86,.18,E),R(71.9,1.57,1.2*i,.07,1.92,.05,Pn),D([69,.019,1.04*i],[75,.019,1.04*i],.033,re,!0);R(71.9,2.92,0,.47,.24,2.81,E);Ye(71.9,2.76,0,.41,!1,3);for(let i=0;i<24;i++)R(70.5+i*.12,.014,0,.068,.024,1.85,N);R(71.95,.48,-2.84,2.08,.96,1.08,E);R(71.95,1,-2.84,2.1,.07,1.1,Pn);for(let i=0;i<3;i++){let e=71.32+.63*i;R(e,1.14,-2.81,.51,.19,.36,i===1?$:N);for(let t of[-1,1])R(e+t*.18,1.145,-2.81,.032,.207,.38,P)}for(let[i,[e,t]]of Fo.entries()){Ye(e+.47,2.37,t,.32,!1,1.8),wt(e+.1,2.59,t,"DIVE  /  0"+(i+2),1.06,pe/2),R(e,2.58,t,.19,.29,1.19,E);for(let n=0;n<3;n++)qs(s=>[e-.44+.09*n,2.56+1.48*s,t+.68+.12*Math.sin(s*6+n)],16,.029,n?vt:$)}for(let[i,e,t]of Nr){if(i==="scope"){let n=t===-48?-1:1;for(let s of[-1,1])di(e+s*.94,1.52,t-n*.369,1.72,n===1?1:-1,e<0?s===1?"SONAR":"CURRENT":t===-48?s===1?"COMMS":"UPLINK":s===1?"O2 LOOP":"POWER",s+7)}if(i==="lab")if(e<0)for(let n=0;n<7;n++){let s=e-1.38+.46*n;D([s,.99,t],[s,1.58,t],.164,n%2?fi:P);for(let r of[1,1.55])D([s,r,t],[s,r+.047,t],.183,N)}else{R(e,1.14,t,2.88,.31,.92,Ai);for(let n of[-1,1])D([e+n,1.29,t],[e+n,2.25,t],.064,P);R(e,2.31,t,2.37,.16,.82,N),Ye(e,2.2,t,1.91,!1,2);for(let n=0;n<12;n++){let s=e-.791+n*.14;D([s,1.28,t],[s,1.64,t],.046,n%3?fi:re)}}if(i==="bunk")for(let n=0;n<2;n++)R(e+.62,.76+n*1.43,t,1.22,.111,1.39,[E,Ai,fi,$][(t+n)%4]),R(e,.26+n*1.43,t,2.73,.26,1.41,Ai)}for(let{bounds:[i,e,t,n],ports:s}of ic){for(let r=i+.84;r<e-.5;r+=3){for(let a=0;a<6;a++)qs(o=>[r+a*.079,4.19-(.37+.07*a)*Math.abs(Math.sin(pe*o*3)),t+.28+o*(n-t-.56)],33,.029,a===1?$:vt);for(let[a,o]of[[t,1],[n,-1]]){R(r+.2,4.19,a+o*.218,.676,.332,.226,N);for(let c=0;c<6;c++)D([r+c*.079,4.19,a+o*.285],[r+c*.079,4.19,a+o*.385],.039,P)}for(let a=1;a<=2;a++){let o=t+.28+a*(n-t-.56)/3;R(r+.2,4.19,o,.636,.167,.094,E);for(let c of[-1,1])D([r+.2+c*.28,4.12,o],[r+.2+c*.28,4.61,o],.021,P)}}for(let r=0;r<2;r++){let a=r?e-.21:i+.21,o=r?-1:1;for(let c=t+1;c<n;c+=2){if(s[r]!=null&&Math.abs(c-s[r])<3)continue;R(a,1.83,c,.105,2.95,1.84,N),R(a+o*.067,1.83,c,.07,2.8,1.69,E);for(let f of[-.74,.74])for(let d=.61;d<3.23;d+=.62)D([a,d,c+f],[a+.14*o,d,c+f],.036,P);for(let f=0;f<6;f++)R(a+o*.113,2.17+.127*f,c,.03,.08,1.15,vt);let l=Math.abs(Math.floor((c-t)/2)+i+r)%4,h=(f,d,m,_,g,p,x)=>R(a+o*m,d,c+f,p,g,_,x),u=(f,d,m,_,g,p)=>D([a+o*m,d,c+f],[a+o*(m+_),d,c+f],g,p);h(0,1.42,.121,1.31,1.1,.029,vt),h(0,1.42,.148,1.256,1.047,.036,l===2?Ai:E);for(let f of[-1,1]){for(let d of[-1,1])u(f*.568,1.42+d*.469,.164,.012,.032,N),u(f*.568,1.42+d*.469,.174,.013,.019,P);h(-.614,1.42+f*.276,.178,.117,.143,.043,N),D([a+o*.204,1.31+f*.276,c-.613],[a+o*.204,1.53+f*.276,c-.613],.023,P)}if(h(.49,1.42,.176,.102,.272,.031,vt),h(.49,1.45,.206,.046,.151,.037,P),l===0){for(let f of[-.32,.123]){u(f,1.56,.164,.05,.177,N),u(f,1.56,.214,.032,.157,P),u(f,1.56,.246,.01,.132,Pn);for(let d=0;d<12;d++)u(f+.108*Math.cos(d*pe/6),1.56+.108*Math.sin(d*pe/6),.255,.008,.008,vt);D([a+o*.268,1.56,c+f],[a+o*.268,1.65,c+f+(f<0?-.05:.047)],.012,zo)}h(-.094,1.211,.177,.71,.119,.038,N);for(let f=0;f<8;f++)h(-.37+f*.08,1.21,.204,.046,.042,.019,f<5?fi:$)}else if(l===1){h(-.09,1.42,.17,.805,.632,.04,N);for(let f=0;f<9;f++)h(-.09,1.16+f*.066,.205,.753,.022,.047,P)}else if(l===2){h(-.086,1.56,.186,.772,.286,.05,vt);for(let f=0;f<7;f++)h(-.394+f*.103,1.56,.22,.078,.2,.034,N),h(-.394+f*.103,f===1?1.51:1.61,.252,.054,.064,.039,f===1?zo:Pn)}else{h(-.16,1.61,.177,.591,.165,.025,N);for(let f of[-1,1])u(-.16+.206*f,1.6,.18,.079,.031,P);D([a+o*.259,1.6,c-.366],[a+o*.259,1.6,c+.046],.028,vt)}}}}for(let i of[-1,1]){let e=68+i;for(let[t,n,s]of[[.72,.11,N],[.65,.135,E],[.48,.153,vt],[.396,.18,$],[.26,.335,N],[.156,.36,P]])D([e,1.12,7.9],[e+i*n,1.12,7.9],t,s);for(let t=0;t<12;t++){let n=1.12+.571*Math.cos(t*pe/6),s=7.9+.571*Math.sin(t*pe/6);D([e+i*.13,n,s],[e+i*.185,n,s],.043,P)}for(let t of[-1,1])D([e+i*.204,.09,7.9+t*.8],[e+i*.204,1.11,7.9+t*.18],.133,E,!0)}for(let i=0;i<6;i++){let e=7.54+.141*i;D([67,.14,e],[69,.14,e],.054,vt),qs(t=>[68.74+.59*t,1.32+.62*Math.sin(pe*t),7.77+.055*i],18,.023,i===3?$:vt)}for(let i of[82,84.15,85.97]){R(i,1.209,12.13,1.45,.092,1.08,vt);for(let e=0;e<9;e++){let t=i-.571+e*.139;D([t,1.265,12.17],[t,1.34+.04*(e%3),12.17],.053,P),D([t,1.34+.04*(e%3),12.17],[t,1.36+.04*(e%3),12.17],.044,N)}}for(let i=0;i<7;i++){let e=83.7+.116*i;D([e,1.485,12.44],[e+.111,1.485,12.44],i%3?.186:.226,i%2?E:N)}for(let i=0;i<4;i++){let e=71.24+.475*i;R(e,.51,-2.29,.412,.662,.04,Ai);for(let t=0;t<4;t++)R(e,.36+.128*t,-2.258,.29,.038,.036,P)}for(let i of[-1,1]){let e=71.95+i*.977;D([e,1.02,-3.24],[e,1.89,-3.24],.042,E),D([e,1.86,-3.24],[e,1.86,-2.44],.051,P)}D([70.97,1.86,-2.44],[72.93,1.86,-2.44],.06,N);Ye(71.95,1.803,-2.44,1.35,!1,1.7);for(let[i,e,t,n]of[[-57,-53,47,!1],[10,-53,80,!1],[93,-50,40,!0],[-60,-50,40,!0]]){let s=(r,a,o)=>n?[i+o,a,e+r]:[i+r,a,e+o];for(let r=0;r<t;r+=8){let a=Math.min(r+8,t);for(let c=0;c<5;c++)qs(l=>s(r+l*(a-r),3.87-(.47+.063*c)*Math.sin(pe*l),1.5+.088*c),12,.034,c===3?$:vt);for(let c of[r,a])R(...s(c,4.156,1.676),n?.563:.157,.729,n?.157:.563,E),R(...s(c,3.825,1.676),n?.599:.194,.149,n?.194:.599,N);if(a-r<5)continue;let o=r%16?1:-1;R(...s(r+2,1.76,o*2.98),n?.32:1.32,1.35,n?1.32:.32,N);for(let c=0;c<7;c++)R(...s(r+2,1.41+c*.113,o*2.79),n?.054:1.12,.052,n?1.12:.054,E);R(...s(r+2,3.524,o*2.91),n?.36:.971,.247,n?.971:.36,N);for(let c=0;c<3;c++)D(s(r+1.71+c*.24,2.43,o*2.91),s(r+1.71+c*.24,3.52,o*2.91),.064,c?E:$)}}qt();var Yi=3361628,dt=1318176,St=3754320,Ln=3502957,Vt=12367777,X0=10305063,Ft=new Ee(3.06,3.5,3.55),nt=new Ee(3.4,2.84,2.21),pt=new Ee(2.25,3.21,2.89);function q0({type:i,x:e,z:t,w:n,d:s,a:r=1,s:a=1},o,c,l){let h=(x,y,M)=>[e+r*x,y,t+a*M],u=(x,y,M,A,C,S,T=E)=>R(...h(x,y,M),A,C,S,T),f=(x,y,M,A,C,S)=>D(h(x,y,M),h(x,y+A,M),C,S),d=(x,y,M,A,C,S,T,v)=>D(h(x,y,M),h(A,C,S),T,v),m=[Ln,$,St,re,N][o%5];if(l==="Escape"&&i==="aid"&&r===1){u(0,.12,0,n,.24,s,N),Ze(h(0,1.51,0),n-.033,2.66,2.24,$),Ze(h(-n*.414,1.441,0),.229,2.317,1.25,N),Ze(h(-n*.445,1.441,0),.19,2.199,1.154,E);for(let[x,y,M]of[[.398,.538,P],[.341,.567,dt],[.307,.59,Yi]])d(-n*.465,1.893,0,-n*y,1.893,0,x,M);for(let x of[-1,1])f(-n*.508,.708,x*.45,.677,.037,re);u(-n*.507,.804,0,.063,.073,.52,nt);return}if(n===8.9&&p1({B:u,P:h,V:f,line:d,role:c,label:l,s:a,led:pt,amber:nt}))return;if(n===8.9&&["bunk","gear","shower","wash","shop","rov","med","meal","lab"].includes(c)){let x=["bunk","gear","shower","wash"].includes(c),y=["shop","rov"].includes(c);u(0,1.13,.36,8.87,2.26,.11,N);for(let M=-4;M<=4;M++)u(M*1.1,1.13,.01,.06,2.26,.79,E);u(0,2.26,0,8.88,.09,.82,E);for(let M=0;M<8;M++){let A=(M-3.5)*1.1,C=(M+o)%8;if(u(A,2.18,-.27,.72,.037,.073,M%3?Ft:nt),u(A,.11,0,1.04,.16,.79,St),x&&C<5){d(A-.55,1.92,0,A+.55,1.92,0,.026,P);for(let S of[-1,1]){let T=A+S*.232;u(T,1.54+C*.043,0,.34,.79-C*.08,.095,[Vt,Yi,Ln,St,$][(C+(S+1))%5]),u(T,1.8,-.053,.34,.043,.012,Vt),!(C===1&&S===1)&&(f(T,.19,0,.47,.106,N),u(T,.26,-.1,.217,.133,.37,dt),f(T,.64,0,.13,.063,P),d(T,.77,0,T,.77,.31,.064,P))}}else if(y&&C<3){u(A,.236,-.35,1,.145,.07,re),f(A,.19,0,.92,.325,C?$:Ln);for(let S of[.21,.49,.85,1.1])f(A,S,0,.036,.339,St);f(A,1.136,0,.49,.055,P),d(A,1.62,0,A+.28,1.62,0,.039,P),f(A+.28,1.48,0,.14,.038,E),u(A,.69,-.322,.26,.16,.017,Vt);for(let S of[1.14,1.32,1.56])f(A,S,0,.047,.086,N);d(A,1.43,0,A,1.43,-.119,.089,N),d(A,1.43,-.119,A,1.43,-.129,.072,Vt),d(A,1.43,-.133,A-.038,1.47-C*.035,-.133,.007,dt),f(A+.28,1.487,0,.067,.054,re),f(A-.19,1.1,0,.079,.045,N);for(let S=0;S<22;S++){let T=v=>[A+.28-.47*v,1.48-.308*v-(.42+C*.113)*Math.sin(v*pe),-.29*Math.sin(v*pe)];d(...T(S/22),...T((S+1)/22),.021,dt)}for(let S=0;S<10;S++)u(A-.1+S*.01,.689,-.334,.003+S%2*.003,.092,.004,dt);u(A+.052,.704,-.334,.102,.027,.004,dt),u(A+.052,.67,-.334,.102,.011,.004,St)}else for(let S=0;S<4;S++){let T=.21+S*.476;if(u(A,T,0,1.04,.044,.76,P),y&&S<2)u(A,T+.223,0,.98,.39,.72,m),u(A,T+.254,-.387,.57,.053,.048,P);else if(y)for(let v=0;v<2;v++){let b=A-.241+.48*v;d(b,T+.222,.25,b,T+.222,-.19,.2,E),d(b,T+.222,-.19,b,T+.222,-.25,.15,P),d(b,T+.222,-.25,b,T+.222,-.33,.079,dt);for(let U=0;U<8;U++)f(b+.117*Math.sin(U*pe/4),T+.206+.117*Math.cos(U*pe/4),-.265,.033,.018,N)}else if(x){u(A,T+.063,0,.96,.08,.49,dt);for(let v=0;v<4;v++){let b=A-.348+.232*v;u(b,T+.111,-.21,.061,.018,.023,v===C%4?nt:pt),(v+C+S)%5!==0&&(u(b,T+.238,0,.172,.28,.32,E),u(b,T+.377,0,.118,.024,.26,re))}}else if(c==="med"&&(C+S)%2)for(let v=0;v<3;v++)u(A,T+.097+v*.122,0,.85-v*.035,.114,.56,v===1?Ln:Vt);else{let v=c==="lab"?6:3;for(let b=0;b<v;b++){let U=A+((b+.5)/v-.5)*.93,B=.2+(b+C+S)%4*.049;f(U,T+.022,-.111,B,.39/v,[Vt,Ln,$,Yi][(b+C)%4]),f(U,T+.022+B,-.111,.045,.31/v,N),u(U,T+.14,-.111-.39/v,.55/v,.079,.014,Vt)}}}}return}let _=(x,y,M)=>{u(x,y,M,.6,.04,.35,N),f(x,y+.02,M,.043,.138,Vt),f(x+.214,y+.02,M,.126,.054,m)},g=(x,y)=>{f(x,.02,y,.404,.059,N),Ze(h(x,.44,y),.49,.108,.46,St),f(x,.008,y,.034,.205,N),f(x,.041,y,.019,.163,E),f(x,.061,y,.132,.078,St),f(x,.328,y,.067,.105,E);for(let M of[-1,1])d(x+M*.17,.4,y,x+M*.17,.637,y-.227,.022,E);Ze(h(x,.753,y-.218),.49,.472,.104,Ln,!0)},p=(x,y)=>{Ze(h(x,1.33,y),.94,.54,.089,dt),di(...h(x,1.33,y-.051),.852,-a,l?.toUpperCase()||"SYSTEM",(o+(x>0?3:0))%11),u(x,1.07,y+.068,.094,.348,.068,E),d(x,1.221,y,x,1.221,y+.11,.061,P),u(x,.965,y+.017,.134,.129,.093,N),f(x+.184,.891,y+.127,.021,.052,dt);let M=S=>[x+.184-.098*S,.91+.235*S,y+.127+.068*Math.sin(pe*S)-.096*S];for(let S=0;S<8;S++)d(...M(S/8),...M((S+1)/8),.008,m1);u(x,.917,y-.37,.68,.043,.23,dt);for(let S=0;S<4;S++)for(let T=-6;T<=6;T++)u(x+T*.046,.945,y-.45+S*.051,.041,.014,.043,T===6&&S===2?$:St);u(x,1.082,y-.046,.34,.008,.01,E),u(x+.398,1.082,y-.046,.024,.006,.01,pt),u(x,.902,y,.38,.025,.19,N);let A=x-r*a*.46;Ze(h(A,.9,y-.454),.194,.009,.201,Yi),W0(h(A,.912,y-.454));let C=Math.sign(x)*.803;Ze(h(C,.537,.169),.245,.527,.562,dt);for(let S=0;S<8;S++)u(C,.403+S*.022,-.113,.158,.011,.022,E);u(C,.716,-.116,.033,.012,.031,pt),u(C,.264,.169,.246,.034,.561,E)};if(i==="cart"){for(let x of[-.81,.81])for(let y of[-.417,.417])d(x,.13,y-.052,x,.13,y+.052,.127,dt),f(x,.15,y,1.11,.032,P);for(let x=0;x<3;x++){let y=.289+x*.471;u(0,y,0,1.877,.083,1.03,N),u(0,y+.047,0,1.892,.027,1.044,re);for(let M=-1;M<=1;M++){u(M*.57,y+.218,0,.532,.295,.746,x===2?m:E),u(M*.57,y+.221,-.375,.219,.047,.03,dt);for(let A of[-1,1])u(M*.57+.174*A,y+.216,0,.031,.324,.768,St)}}return}if(i==="bunk"){for(let x of[-1,1])for(let y of[-.51,.51])f(1.177*x,0,y,2.68,.04,E);for(let x of[.4,1.67])u(0,x,0,2.45,.103,1.06,N),Ze(h(0,x+.145,0),2.32,.179,1,Vt),Ze(h(.84,x+.283,0),.506,.128,.82,11977919,!0),Ze(h(-.433,x+.284,0),1.43,.135,1.04,x>1?m:St,!0),u(.99,x+.762,.45,.337,.06,.057,nt),u(.995,x+.552,.454,.287,.23,.05,N),u(0,x+.072,.521,2.42,.054,.03,P);for(let x=-1;x<2;x++)u(x*.78,.19,0,.734,.33,1,E),u(x*.78,.19,.513,.304,.056,.04,dt);for(let x=0;x<7;x++)d(-1.2,.253*x+.14,-.41,-1.2,.253*x+.14,.023,.026,P);d(-1.2,2.027,.05,-1.2,2.027,.5,.026,re)}else if(i==="meal"){Ze(h(0,.798,0),3.16,.088,.98,Vt);for(let x of[-1,1]){u(x*1.09,.38,0,.14,.764,.86,N),Ze(h(0,.449,x*.878),3.066,.092,.451,Ln);for(let y of[-1,1])u(y*1.1,.22,x*.878,.11,.44,.37,E);for(let y=-1;y<=1;y++)(y+x+o)%4&&_(y*.977,.863,x*.254)}for(let x=0;x<3;x++)f(.434+x*.13,.84,0,.16,.05,x?X0:St)}else if(i==="chairs")for(let x=-1;x<=1;x++)g(x*.995,-.239),u(x*.995,.74,.298,.935,.074,.33,E),f(x*.995,0,.33,.724,.04,P);else if(i==="bed"){u(0,.362,0,1.53,.697,.85,E),Ze(h(0,.777,0),2.245,.174,1.04,Vt),Ze(h(-.42,.9,0),1.33,.154,1,Ln,!0),Ze(h(.77,.961,0),.44,.152,.857,Vt,!0),f(1.213,0,.447,2.24,.036,P),u(1.08,1.927,.447,.222,.39,.111,Vt),u(1.236,1.44,0,.14,.441,.59,St),u(1.152,1.44,0,.036,.355,.52,dt);for(let x=0;x<9;x++)u(1.126,1.432,.039*x-.175,.02,x===4?.22:.04,.018,pt);for(let x of[-1,1])d(-.79,1.026,x*.55,.69,1.026,x*.55,.032,P)}else if(i==="cycle")u(0,.107,0,2,.18,.814,St),d(-.8,.16,0,-.7,1.39,0,.064,P),d(.44,.16,0,.233,.84,0,.066,P),u(.26,.89,0,.37,.096,.246,N),u(-.67,1.431,0,.28,.18,.46,dt),d(-.657,1.21,-.47,-.657,1.21,.47,.045,E),d(-.29,.49,-.12,-.29,.49,.12,.35,$);else if(i==="couch"){for(let x of[-1,1])u(0,.334,x*1.016,2.86,.462,.716,Ln),u(0,.731,x*1.301,2.86,.701,.15,St);u(0,.451,0,1.93,.09,.78,E),u(0,.228,0,.772,.447,.48,St);for(let x=0;x<4;x++)u(-.44,.529+x*.038,0,.34,.034,.446,[$,Ln,P,Vt][x]);f(.4,.5,0,.166,.083,Vt)}else if(i==="desk"||i==="lab"||i==="cook"){Ze(h(0,.852,.391),2.69,.09,1.15,P);for(let x of[-1,1]){let y=x*1.119;u(y,.447,.391,.364,.728,1,N);for(let M of[-1,1])f(y,0,.391+M*.382,.058,.102,dt),f(y,.056,.391+M*.382,.051,.071,P);u(y,.785,.391,.415,.058,1.064,St);for(let M=0;M<3;M++)Ze(h(y,.207+M*.228,-.118),.336,.211,.047,E);for(let M=0;M<3;M++)u(x*1.119,.223+M*.228,-.159,.186,.028,.051,P)}if(i==="desk"){let x=y=>{Ze(h(y,.914,.196),.32,.035,.437,dt),u(y,.934,.196,.274,.008,.386,Yi);for(let M=0;M<6;M++)u(y,.94,.081+.041*M,M%3?.18:.12,.003,.009,M?P:pt)};if(["Radio","Signals","Sonar","Radar"].includes(l)){p(-.586,.653),g(-.586,-.627),Ze(h(.601,1.236,.539),1.16,.671,.606,N),di(...h(.601,1.322,.222),.777,-a,l==="Radar"?"SONAR":l.toUpperCase(),o%10);for(let y=0;y<8;y++){let M=.143+.127*y;d(M,1.009,.194,M,1.009,.249,.043,y%3?P:$),u(M,.956,.236,.039,.011,.018,y%4?pt:nt)}}else if(l==="Library"||l==="Records"){for(let y=0;y<4;y++)Ze(h(-.69,.927+.059*y,.536),.472,.058,.362,[$,Yi,St,Ln][y]);x(-.4),g(-.586,-.627),p(.586,.653)}else{if(o%2)x(r*a*1.096);else{u(r*a*1.084,.907,.212,.211,.012,.212,14204288);for(let y=0;y<4;y++)u(r*a*1.084,.915,.155+y*.029,.144,.003,.004,dt);d(r*a*1.23,.911,.108,r*a*1.245,.911,.317,.009,Yi)}for(let y of[-.586,.586])p(y,.653),g(y,-.627)}}if(i==="lab"&&["Core","Geology"].includes(l)){p(-.68,.62),u(.561,.982,.367,1.151,.17,.891,St);for(let x=0;x<4;x++){let y=.061+x*.204;d(.063,1.144,y,1.083,1.144,y,.091,N);for(let M=0;M<5;M++)d(.072+.2*M,1.151,y,.256+.2*M,1.151,y,.084,[$,re,E,P,Yi][(M+x+o)%5])}}else if(i==="lab"&&l==="Sterile"){Ze(h(0,1.41,.571),1.96,1.031,.638,Vt);for(let x of[-.49,.49]){d(x,1.41,.25,x,1.41,.14,.393,E),d(x,1.41,.14,x,1.41,.094,.317,Yi),d(x,1.41,.08,x,1.41,-.035,.068,P);for(let y=0;y<5;y++)d(x,1.41,-.023,x+.212*Math.cos(y*pe*.4),1.41+.212*Math.sin(y*pe*.4),-.023,.022,St)}}else if(i==="lab"){p(-.68,.62),u(.509,1.036,.414,1.08,.284,.675,Vt);for(let x=0;x<6;x++)f(.118+x*.142,1.178,.29,.39,.049,x%2?Ln:$),f(.118+x*.142,1.56,.29,.058,.056,E);u(.534,1.75,.721,.94,.17,.204,N),u(.534,1.673,.607,.85,.045,.058,Ft)}if(i==="cook"&&l==="Bakery")if(r>0){Ze(h(0,1.011,.439),1.65,.223,.847,E);for(let x=-4;x<=4;x++)d(x*.178,1.16,.073,x*.178,1.16,.794,.082,P);for(let x of[-1,1])f(x*.651,1.097,.427,.51,.049,E);d(-.722,1.54,.427,.722,1.54,.427,.103,Vt)}else{Ze(h(0,1.45,.749),.507,1.13,.302,St),Ze(h(0,1.966,.432),.677,.287,.933,$),f(0,.897,.273,.398,.372,P),f(0,1.293,.273,.013,.338,N),f(0,1.298,.273,.553,.051,E);for(let x=0;x<7;x++)f(.139*Math.cos(x*2.7),1.309+x*.064,.273+.139*Math.sin(x*2.7),.061,.04,P)}else if(i==="cook"&&r===1)if(o%2)for(let x of[-.664,.664])f(x,.898,.378,.654,.45,St),f(x,1.542,.378,.073,.466,P),f(x,1.612,.378,.074,.094,E),d(x,1.094,-.024,x,1.094,-.151,.041,E);else for(let x=-1;x<=1;x++)u(x*.81,.917,.403,.755,.041,.717,dt),f(x*.81,.94,.4,.013,.261,E),f(x*.81,.953,.4,.009,.236,N),u(x*.81,.94,.098,.132,.009,.021,nt);else if(i==="cook"){u(0,.44,.39,1.86,.74,1.07,dt),u(0,.469,-.151,1.78,.62,.035,E),u(0,.415,-.175,1.52,.37,.024,dt);for(let x of[.33,.432])u(0,x,-.19,1.39,.011,.012,St);for(let x of[-1,1])d(x*.69,.566,-.18,x*.69,.566,-.252,.023,P);d(-.7,.566,-.252,.7,.566,-.252,.022,P);for(let x=-2;x<=2;x++)d(.33*x,.697,-.158,.33*x,.697,-.226,.055,N),u(.33*x,.722,-.229,.006,.028,.007,Vt);u(0,1.44,.914,2.65,1.09,.08,N);for(let x=-6;x<=6;x++)for(let y=0;y<5;y++)u(x*.202,1.006+y*.216,.864,.197,.21,.025,(x+y)%4?St:E);for(let x=-1;x<=1;x++){let y=x*.824;f(y,.897,.345,.022,.355,dt);for(let M=0;M<4;M++)f(y,.918+.004*M,.345,.004,.313-M*.063,M%2?N:E);if((o+x)%3!==0){f(y,.934,.345,.283,.235,x?St:$),f(y,1.215,.345,.032,.248,P),f(y,1.247,.345,.052,.056,N);for(let M of[-1,1])u(y+M*.281,1.149,.345,.119,.05,.112,dt)}}for(let x=-8;x<=8;x++)u(x*.135,1.972,.46,.097,.032,.58,dt);u(0,2.069,-.14,2.56,.039,.025,re),u(0,2.17,.401,2.64,.38,1.063,E),u(0,1.976,-.012,1.98,.046,.091,nt),u(0,3.136,.584,.812,1.64,.724,N)}}else if(i==="rov"||i==="shop"){u(0,.329,0,2.85,.65,1.85,N),u(0,.702,0,3,.094,2,E);for(let x=-1;x<=1;x++)u(x*.898,.35,-.939,.75,.48,.042,St);for(let x=-1;x<=1;x++){u(x*.898,.35,-.967,.68,.39,.027,N);for(let y=0;y<3;y++)u(x*.898,.218+y*.133,-.986,.658,.12,.021,E),u(x*.898,.24+y*.133,-1,.23,.023,.017,P)}if(l==="Tether"||l==="Conveyor")for(let x of[-.862,.862]){d(x,1.331,-.49,x,1.331,.49,.433,N);for(let y of[-1,1])d(x,1.331,.49*y,x,1.331,.575*y,.561,re);for(let y=-5;y<=5;y++)d(x,1.331,y*.087,x,1.331,y*.087+.059,.452,St)}else if(l==="Seals"||l==="Bearings")for(let x=-2;x<=2;x++)for(let y=0;y<=Math.abs(x)+1;y++)f(x*.533,.749+y*.117,.111,.112,.232,l==="Seals"?dt:P),f(x*.533,.857+y*.117,.111,.011,.159,N);else if(i==="rov"){for(let x of[-1,1])for(let y of[-1,1])f(x*1.184,.723,y*.775,1.253,.054,re),d(x*1.184,1.96,y*.775,-x*1.184,1.96,y*.775,.054,re),d(x*.801,1.338,0,x*.801,1.338,y*.816,.403,St),d(x*.801,1.338,0,x*.801,1.338,y*.846,.3,dt);u(0,1.386,0,1.164,.93,1.28,m),d(0,1.36,-.61,0,1.36,-.794,.238,m1),d(0,1.36,-.79,0,1.36,-.82,.158,Ln)}else{for(let x=0;x<13;x++){let y=-1.29+x*.2;d(y,1.34,0,y+.197,1.34,0,x%3?.484:.569,x%4?E:$)}for(let x of[-1,1])u(x*1.16,.927,0,.17,.38,1.26,re)}}else if(i==="locker"||i==="shelf"||i==="screen"){if(i==="screen"){u(0,1.9,0,5.3,2.93,.29,dt),di(e,1.918,t-a*.16,4.85,-a,o%2?"SONAR":"AMRITA",o%12);return}for(let x=-6;x<=6;x++)if(u(x*.662,1.274,0,.636,2.53,.731,St),i==="locker"){for(let y of[.38,1.91])f(x*.662-.284,y,-.419,.158,.023,P);u(x*.662-.106,1.73,-.421,.225,.092,.02,dt),u(x*.662-.106,1.73,-.433,.182,.055,.006,Vt),u(x*.662+.18,1.31,-.45,.043,.037,.012,x%4?P:re),u(x*.662,1.27,-.38,.581,2.34,.062,x%3?E:m),u(x*.662+.18,1.239,-.426,.065,.29,.04,N);for(let y=0;y<4;y++)u(x*.662,2.058+y*.063,-.421,.35,.029,.02,dt)}else for(let y=0;y<4;y++)u(x*.662,.36+y*.59,-.364,.589,.48,.125,y%3?m:Vt),u(x*.662,.39+y*.59,-.43,.238,.07,.019,N)}else{u(0,.122,0,n,.234,s,N),u(0,.051,0,n+.018,.071,s+.018,E);for(let x of[-1,1])for(let y of[-1,1]){let M=x*(n/2-.078),A=y*(s/2-.112);u(M,.142,A,.171,.119,.213,St),d(x*n*.5,.143,A,x*(n*.5+.022),.143,A,.032,P)}if(u(0,2.68,0,n,.124,s,E),i==="pump")for(let x=-1;x<=1;x++){for(let y=0;y<6;y++){let M=y*pe/3;d(-.47,1.41+.139*Math.sin(M),x*.79+.139*Math.cos(M),-.482,1.41+.139*Math.sin(M),x*.79+.139*Math.cos(M),.016,P)}d(-.469,1.41,x*.79,-.49,1.41,x*.79,.078,N),f(0,.21,x*.79,2.29,.34,x?Ln:P),f(0,2.5,x*.79,.91,.091,$);for(let y of[.32,1.89,2.31])f(0,y,x*.79,.065,.361,E);d(-.42,1.41,x*.79,0,1.41,x*.79,.097,P),d(-.467,1.41,x*.79,-.42,1.41,x*.79,.169,X0)}else if(i==="store"||i==="aid")for(let x=0;x<4;x++){u(0,.243+x*.607,0,n,.069,s,P);for(let y=-1;y<=1;y++){if((o+y+x)%13===0)continue;let M=.54+x*.607;u(0,M+.157,y*.818,n-.076,.023,.751,dt);for(let A of[-1,1])u(-n/2+.021,M+.149,y*.818+A*.243,.037,.106,.075,P);u(0,M,y*.818,n-.106,.486,.739,i==="aid"?Vt:x%2?m:St);for(let A of[-1,1])u(0,M,y*.818+A*.243,n-.058,.515,.042,dt);u(-n/2+.033,M,y*.818,.049,.068,.274,i==="aid"?X0:Vt),i==="aid"&&u(-n/2+.033,M,y*.818,.052,.257,.068,X0)}}else if(i==="shower")for(let x of[-1,1])u(0,1.31,x*.636,1.3,2.52,.06,Ln),u(.536,1.39,x*.652,.12,2.49,1.203,E),f(.42,.94,x*.63,1.32,.039,P),d(.42,2.25,x*.63,-.049,2.25,x*.63,.044,P),f(-.049,2.18,x*.63,.071,.157,E),u(.414,1.09,x*.63,.204,.115,.433,N),u(-.54,1.36,x*.87,.065,2.28,.802,Yi);else if(i==="wash")for(let x of[-.616,.616])for(let y of[.829,2.018])u(0,y,x,n-.132,1.146,1.12,Vt),d(-n*.43,y,x,-n*.48,y,x,.447,E),d(-n*.47,y,x,-n*.501,y,x,.324,dt);else for(let x=-1;x<=1;x++){let y=x*.81;if(u(0,1.39,y,n-.06,2.41,.782,i==="gear"?E:St),i==="gear"){u(-n*.483,1.36,y,.039,2.22,.673,m),u(-n*.499,1.35,y+.214,.025,.28,.087,N);for(let M=0;M<4;M++)u(-n*.502,2+M*.075,y,.017,.036,.44,dt)}else for(let M=0;M<9;M++)u(-n*.479,.45+M*.252,y,.052,.191,.689,N),u(-n*.5,.45+M*.252,y+.196,.022,.036,.084,M%4?pt:nt)}}}var m1=1054231;var g1,ws=1055008,Zf=3492697,Dn=[-1,1],uc=new gt,Y0=new gt,x1=new $e(new un(.16,4.45,4.2),new Qt({color:3359817})),fc=new $e(new fn(3.95,4.18,28,28),new zt({uniforms:{clock:{value:0}},vertexShader:`uniform float clock;varying vec3 wp;
    void main(){
      vec3 p=position;
      p.z=.057*sin(p.x*7.+clock)*cos(p.y*5.-clock*.65)+.022*sin(p.y*15.+clock*1.4+p.x*9.);
      wp=(modelMatrix*vec4(p,1.)).xyz;
      gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
    }`,fragmentShader:`varying vec3 wp;
    void main(){
      vec3 n=normalize(cross(dFdx(wp),dFdy(wp)));
      vec3 eye=normalize(cameraPosition-wp);
      float reflectivity=pow(1.-abs(dot(eye,n)),3.);
      float glint=pow(max(0.,dot(reflect(-eye,n),normalize(vec3(.24,.93,.18)))),14.);
      gl_FragColor=vec4(mix(vec3(.05,.28,.34),vec3(.41,.73,.74),reflectivity)+glint*.62,.19+.49*reflectivity+.14*glint);
    }`,transparent:!0,side:Hn,depthWrite:!1})),jf=new gt;function B3(i,e,t){let n=t%2?$:re;R(i,-7.36,e,4.16,.62,1.86,N),R(i,-6.89,e,4.06,.44,2.41,n);for(let s of Dn){let r=e+s*1.17;for(let a=-1;a<=1;a++){let o=i+a*1.54;D([o,-7.46,r-s*.2],[o,-7.46,r+s*.2],.491,ws),D([o,-7.46,r+s*.2],[o,-7.46,r+s*.226],.32,E),D([o,-7.46,r+s*.226],[o,-7.46,r+s*.25],.169,n);for(let c=0;c<16;c++){let l=c*pe/8;D([o+.475*Math.cos(l),-7.46+.475*Math.sin(l),r-.19],[o+.475*Math.cos(l),-7.46+.475*Math.sin(l),r+.19],.055,N)}}R(i+1.02,-6.31,e+s*.89,1.78,.8,.13,n),R(i-1.31,-6.03,e+s*.756,1.08,.64,.062,1324100),R(i-2.05,-6.71,e+s*.68,.105,.14,.29,Ft);for(let a=0;a<6;a++)R(i+.26+a*.292,-6.25,e+s*.987,.065,.9,.063,E)}for(let s of Dn){for(let r=0;r<3;r++){let a=i-1.54+r*1.54;for(let o=0;o<8;o++){let c=rt*o/8,l=a+Math.cos(c)*.23,h=-7.46+Math.sin(c)*.23;D([l,h,e+s*1.39],[l,h,e+s*1.422],.033,P)}R(a,-6.929,e+s*1.26,1.23,.064,.36,N)}for(let r=0;r<3;r++)R(i-1.85+r*.53,-6.08,e+s*.79,.057,.84,.058,E);R(i-1.31,-6.414,e+s*.79,1.38,.072,.069,P),R(i-.6,-6.46,e+s*.82,.19,1.53,.14,E);for(let r=0;r<4;r++)R(i-.61,-7.13+r*.169,e+s*1.039,.42,.048,.26,P);D([i+.08,-7.19,e+s*1.23],[i+2,-6.65,e+s*1.23],.051,E)}if(wt(i+1.06,-6.21,e+1.05,"HAUL  0"+(t+1),1.32),R(i-1.32,-6.13,e,1.34,1.15,1.47,Zf),R(i-2.009,-6.04,e,.043,.61,1.31,ws),R(i-1.32,-5.51,e,1.66,.13,1.81,n),D([i-1,-5.46,e],[i-1,-5.27,e],.088,nt),t%2)for(let s of[-.46,.46])D([i+.17,-6.2,e+s],[i+1.93,-6.2,e+s],.37,P);else for(let s=0;s<3;s++)R(i+.43+.54*s,-6.11,e,.47,1.1,1.4,N)}function k3(i,e,t){R(i,-7.8,e,2.62,.4,2.37,N);for(let s of Dn){D([i,-6.73-.84,e+s*.53],[i,-6.73-.31,e+s*.53],.067,P),D([i-.93,-6.73,e+s*.54],[i+.91,-6.73,e+s*.54],.243,re);for(let r of Dn){let a=i+.79*r,o=e+.88*s;D([a,-6.73-.22,o],[a,-6.73+.22,o],.288,P),D([a,-6.73+.22,o],[a,-6.73+.235,o],.226,ws);for(let c=0;c<5;c++)D([a,-6.73+.24,o],[a+.191*Math.cos(rt*c/5),-6.73+.24,o+.191*Math.sin(rt*c/5)],.028,E);D([a,-6.73-.37,e+s*.37],[a,-6.73+.38,e+s*.37],.046,N)}D([i-.85,-6.73+.38,e+s*.37],[i+.85,-6.73+.38,e+s*.37],.049,P),R(i+s*.49,-6.73-.23,e+.67,.19,.098,.1,Ft)}for(let s of Dn){for(let r of Dn){let a=i+.79*r,o=e+.88*s;for(let c=0;c<3;c++)D([a,-6.73-.211+c*.186,o],[a,-6.73-.171+c*.186,o],.313,ws);D([a,-6.73-.15,o],[i+.37*r,-6.73-.35,e+s*.31],.052,E)}D([i+s*.49,-6.73-.084,e+.56],[i+s*.61,-6.73-.31,e+.72],.04,N),D([i+s*.61,-6.73-.31,e+.72],[i+s*.32,-6.73-.42,e+1.06],.042,P);for(let r of Dn)D([i+s*.32,-6.73-.42,e+1.06],[i+s*.32+r*.066,-6.73-.45,e+1.19],.023,ws);for(let r=0;r<5;r++)D([i-.49+.24*r,-6.73+.38,e-.37],[i-.49+.24*r,-6.73+.38,e+.37],.021,E)}R(i,-6.73,e,1.62,.46,.89,Zf),D([i,-6.73,e+.36],[i,-6.73,e+.8],.239,ws),D([i,-6.73,e+.801],[i,-6.73,e+.827],.17,P),D([i,-6.73,e+.827],[i,-6.73,e+.838],.138,ws),D([i,-6.73,e+.838],[i,-6.73,e+.846],.062,pt),wt(i,-7.79,e+1.192,"ROV  0"+(t+1),1.2)}function z3({x:i,z:e,type:t},n){if(t==="crawler")return B3(i,e,n>>2);if(t==="rov")return k3(i,e,n>>2);if(t==="rack"){R(i,-6.5,e,1.29,3,2.31,N);for(let s=0;s<13;s++)R(i-.677,-7.81+.218*s,e,.074,.169,2.06,E),R(i-.72,-7.81+.218*s,e+.68,.016,.04,.2,s%3?pt:nt);return}R(i,-7.45,e,2.88,1.1,1.44,Zf);for(let s of Dn){let r=i+s*.705;R(r,-6.47,e+.19,1.36,.862,.2,ws),di(r,-6.47,e+.082,1.29,-1,["HAUL","SONAR","TETHER","COOLANT"][n>>2],n+s+1);for(let a=0;a<9;a++)R(r+.113*a-.45,-6.86,e-.41,.088,.084,.19,a===2?pt:P)}}function _1(i){R(62,-8.34,0,4.1,.31,4.5,N),R(60,2.19,0,.21,4.55,4.78,E),R(60,-1.95,0,.23,4.01,4.46,N),R(64,-3.99,0,.22,8,4.51,E);for(let n of Dn){R(62,-4.1,2.2*n,4.07,8.35,.19,E);for(let s=0;s<7;s++)R(62,-s*1.2,2.05*n,3.87,.086,.107,s%2?P:pt);D([26,-8.27,n*1.01],[62,-8.27,n*1.01],.104,P);for(let s=0;s<=12;s++){let r=26+3*s;R(r,-8.52,0,.38,.28,3.68,N),D([r,-12,n*1.79],[r,-8.44,n*1.79],.146,E),R(r,-8.33,n*1.61,.29,.17,.2,s%3?pt:nt),s>0&&s<12&&s%2===0&&(D([r,-8.4,n*2.09],[r,-4.51,n*2.09],.11,E),R(r,-5.27,n*2.09,.118,.63,.13,nt))}}for(let n of Dn)R(66+n*.47,2.57,-1.15,.05,.17,.063,N);wt(66,2.68,-1.109,"SUIT    /    E",1.18,0,"B3"),wt(60.13,1.78,0,"DIVE    /    E",1.86,pe/2,"B3"),wt(66,2.67,1.88,"SUIT    /    E",1.84,pe,"B3"),wt(25.97,-5.94,-1.59,"BERTA    /    E",1.84,pe,"B3");for(let n of Dn)D([26+n*1.32,-8,-1.52],[26+n*1.32,-5.61,-1.52],.061,P);R(26,-5.64,-1.52,2.8,.13,.145,N);for(let n=23;n<48;n+=2)for(let s=-25;s<=-3;s+=2)R(n,-8.14,s,1.991,.28,1.992,E);R(26,-8.14,-1.81,2.95,.28,.39,P);for(let[n,s,r,a]of[[22,-26,0,24],[48,-26,0,24],[22,-26,26,0],[22,-2,2.45,0],[27.55,-2,20.45,0]]){for(let o of[-7.45,-6.94])D([n,o,s],[n+r,o,s+a],.048,o===-6.94?re:E);for(let o=0;o<=10;o++)D([n+r*o/10,-8,s+a*o/10],[n+r*o/10,-6.94,s+a*o/10],.047,E)}for(let n of[-24,-17,-11,-4])for(let s of[22.28,47.77])D([s,-8,n],[s,-3.8,n],.103,E),R(s,-3.85,n,1.79,.16,.49,Ft),Ye(s,-4.04,n,.87,!1,4);for(let n=0;n<40;n++){let s=27+.3*(n+.5),r=-n*.2;R(s,r-.08,-8,.303,.16,2.82,N),R(s+.129,r,-8,.043,.018,2.78,n%5?P:re)}for(let n of Dn){let s=-8+n*1.41;for(let r=0;r<11;r++)D([27+1.2*r,-r*.8,s],[27+1.2*r,1.11-r*.8,s],.048,P);D([27,1.12,s],[39,-6.88,s],.064,re),D([27,-.14,s],[39,-8.14,s],.154,E)}R(25.94,-.132,-6.1,2.16,.264,6.8,E),wt(38.91,-6.48,-6.44,"CORE   /   UP",1.67,pe,"C7"),Bo.forEach(z3);for(let n of Dn){R(26+n*.86,-7.992,-6.35,.056,.016,9.34,re),R(33,-7.992,-11+n*.86,14,.016,.056,re),R(40+n*.86,-7.992,-9.46,.056,.016,3.18,re);for(let s=0;s<4;s++){let r=28+s*3;D([r,-7.968,-11+n*.36],[r+.41,-7.968,-11],.026,re,!0)}for(let s=0;s<3;s++){let r=-3-s*2.5;D([26+n*.36,-7.968,r],[26,-7.968,r-.41],.026,re,!0)}D([25+n*.14,0,-9.34],[25+n*.14,1.06,-9.34],.04,E)}D([24.89,1.06,-9.34],[27,1.06,-9.34],.048,re),D([24.89,1.06,-9.34],[24.89,1.06,-2.7],.048,re),D([27,1.06,-6.59],[27,1.06,-2.7],.048,re);for(let n of[24.89,27])for(let s of[-6.45,-4.66,-2.7])D([n,0,s],[n,1.06,s],.041,E);li();let e=qe.children.length;R(0,-.11,0,3.72,.22,3.11,N);for(let n of Dn){R(0,.019,n*1.28,3.7,.038,.086,re);for(let s of Dn)D([s*1.71,0,n*1.43],[s*1.71,2.77,n*1.43],.074,E);if(R(0,2.73,n*1.43,3.57,.176,.17,E),R(0,2.63,n*1.43,1.37,.049,.106,Ft),n>0)for(let s of[.51,1.09])D([-1.73,s,1.42],[1.73,s,1.42],.051,re)}R(-1.53,1.03,0,.26,.42,1.31,ws);for(let n=-4;n<=4;n++)R(-1.386,1.009,n*.122,.052,.192,.089,E),R(-1.354,1.036,n*.122,.028,.056,.049,n===-4?nt:P);li(),uc.add(...qe.children.slice(e)),g1=t1(uc);for(let n=0;n<12;n++){let s=new $e(new un(.042,.059,.054),new Jt({color:7205340}));s.position.set(-1.37,1.224,-.55+n*.1),Y0.add(s)}uc.add(Y0),fc.rotation.x=-pe/2,fc.position.set(62,-.92,0),qe.add(uc,x1,fc);let t=new $e(new fn(2,2),new zt({transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 q;void main(){q=position.xy;gl_Position=vec4(q,0.,1.);}",fragmentShader:`varying vec2 q;void main(){
 float r=length(q*vec2(.64,.905));
 float edge=smoothstep(.945,.955,r);
 float gasket=1.-smoothstep(.001,.005,abs(r-.964));
 vec3 rim=vec3(.028,.049,.061)+vec3(.094,.103,.112)*gasket;
 gl_FragColor=vec4(rim,edge*.95+smoothstep(.79,.968,r)*.05);}`}));t.frustumCulled=!1,t.renderOrder=200,jf.add(t),i.add(jf),qe.add(i)}function y1(i,e){let t=f1(i.trip||0);uc.position.set(t.x,t.y,0),g1(i),Y0.position.y=.01,Oo.visible=!i.suited,jf.visible=!!i.suited,x1.position.set(60,-6.16+4.51*V0(((i.trip||0)-10)/3),0),fc.material.uniforms.clock.value=e*.002,fc.position.y=-.92+Math.sin(e*.004)*.047,Y0.children.forEach((n,s)=>n.visible=s<1+11*V0(-t.y/8))}$t();var ln=857369,j0=3230038,ji=3699052,Zi=12078388,Xn=11316893;function Ys({part:i,frame:e,addon:t},n,s,r,a,o=1){let[c,l,h]=a,u=(v,b,U)=>[n+o*(c?U*c:v),s+o*(l?-U:b),r+o*(c?v:l?b:U*h)],f=(v,b,U,B,G,W,Z=E)=>R(...u(v,b,U),o*(c?W:B),o*(l?W:G),o*(c?B:l?G:W),Z),d=(v,b,U,B,G,W,Z,Y)=>D(u(v,b,U),u(B,G,W),o*Z,Y),m=(v,b,U,B,G,W)=>d(v-B/2,b,U,v+B/2,b,U,G,W),_=(v,b,U,B,G,W)=>d(v,b-B/2,U,v,b+B/2,U,G,W),g=(v,b,U,B,G,W)=>d(v,b,U,v,b,U+G,B,W),p=(v,b,U)=>{for(let B=0;B<v;B++)U((B-(v-1)*.5)*b,B)},x=[j0,E,$,ji,P,N][(t+e)%6],y=(v,b,U,B=.18)=>{g(v,b,B,U,.063,N),g(v,b,B+.062,U*.84,.012,Xn),d(v,b,B+.08,v+.48*U,b+.38*U,B+.08,.012,Zi)},M=(v,b,U)=>{g(v,b,.06,U,.09,P),g(v,b,.15,.91*U,.028,ln);for(let B=0;B<7;B++){let G=B*rt/7;d(v,b,.203,v+U*.72*Math.cos(G),b+U*.72*Math.sin(G),.203,U*.149,E)}g(v,b,.169,.261*U,.071,x),p(5,U*.31,B=>m(v,b+B,.267,1.76*U,.012,N))},A=(v,b,U,B)=>{f(v,b,.144,U,B,.132,ln),f(v,b,.213,U*.91,B*.85,.018,1192759)},C=(v,b,U)=>{g(v,b,.096,U,.108,ln),g(v,b,.199,U*.749,.027,x),g(v,b,.221,U*.374,.052,P)};switch(f(0,0,.024,1.33,.76,.062,e%3===0?E:N),e){case 0:p(2,1.16,v=>_(v,.143,.082,1.12,.036,P));break;case 1:f(0,-.39,.125,1.55,.109,.304,re),p(2,1.445,v=>f(v,-.285,.122,.076,.213,.281,E));break;case 2:p(7,.209,v=>_(v,0,.363,.83,.014,E)),p(2,.798,v=>m(0,v,.352,1.42,.027,P));break;case 3:p(2,1.35,v=>f(v,0,.088,.073,.91,.235,x));break;case 4:p(2,.788,v=>{f(0,v,.069,1.602,.087,.172,E),p(4,.411,b=>g(b,v,.147,.027,.031,P))});break;case 5:f(0,0,.035,1.59,.89,.077,N),p(2,1.407,v=>{for(let b of[-.36,.36])g(v,b,.084,.027,.031,P)});break;case 6:p(2,.745,v=>{m(0,v,.327,1.428,.031,re),p(2,1.428,b=>g(b,v,0,.034,.329,E))});break;case 7:p(2,1.33,v=>p(8,.106,b=>f(v,b,.112,.199,.045,.236,P)));break;case 8:p(2,1.321,v=>{_(v,0,.133,.864,.054,P),p(2,.553,b=>g(v,b,.15,.069,.064,N))});break;case 9:f(0,0,.006,1.5,.892,.13,x),f(0,0,.073,1.29,.769,.038,ln);break;case 10:m(0,.426,.141,1.589,.058,N),p(3,.498,v=>g(v,.426,.121,.087,.114,P));break;case 11:p(2,1.276,v=>p(2,.626,b=>f(v,b,.136,.199,.132,.191,$)));break}let S=-.184;switch(i){case 0:M(S,0,.367);break;case 1:p(2,.44,v=>M(S+v,0,.207));break;case 2:p(7,.1,v=>f(S,v,.147,.884,.052,.198,P));break;case 3:p(12,.071,v=>f(S+v,0,.14,.038,.62,.148,Xn)),p(2,.631,v=>f(S,v,.189,.871,.048,.122,re));break;case 4:p(6,.105,(v,b)=>{m(S,v,.168,.683,.046,$),b<5&&_(S+(b%2?.34:-.34),v+.052,.168,.108,.048,P)});break;case 5:p(6,.113,v=>d(-.57,v-.069,.113,.203,v+.053,.206,.037,E)),_(S,.003,.25,.68,.03,re);break;case 6:m(S,.176,.167,.789,.073,E),p(4,.201,v=>{_(S+v,-.08,.158,.531,.04,$),g(S+v,.064,.189,.067,.071,Zi)});break;case 7:y(-.32,.02,.267,.125),_(.111,.01,.138,.567,.071,P);break;case 8:m(S,0,.168,.666,.18,dc),p(6,.098,v=>_(S+v,0,.31,.261,.021,P));break;case 9:p(2,.345,v=>{_(S+v,-.065,.158,.407,.111,ji),_(S+v,.19,.158,.127,.133,Z0)}),m(S,.254,.123,.789,.038,$);break;case 10:_(S,0,.168,.628,.141,E),m(S,.05,.173,.774,.08,P),y(S,.078,.156);break;case 11:p(3,.259,v=>{m(S,-.227,.15,.747,.055,P),_(S+v,-.086,.123,.346,.069,E),C(S+v,.114,.122)});break;case 12:p(3,.268,(v,b)=>{_(S+v,0,.193,.616,.101,b===1?Xn:x),_(S+v,.222,.193,.058,.118,re)});break;case 13:C(S,.01,.316),d(-.491,.014,.218,-.5,-.44,.318,.044,Zi);break;case 14:p(2,.45,v=>C(S+v,0,.218)),m(S,-.24,.136,.832,.034,$);break;case 15:g(S,0,.126,.284,.128,j0),g(S,0,.25,.136,.048,P),m(S,.213,.187,.836,.07,$);break;case 16:p(2,.31,v=>p(7,.112,b=>f(S+b,v,.163,.071,.259,.152,E)));break;case 17:f(S,0,.146,.565,.507,.155,Zi),_(S,.031,.25,.36,.063,N),m(S,.166,.289,.269,.049,re);break;case 18:p(3,.199,v=>{m(S,v,.158,.81,.043,$),p(2,.556,b=>g(S+b,v,.16,.071,.094,Xn))});break;case 19:p(4,.198,(v,b)=>{f(S+v,-.112,.17,.173,.34,.164,dc),f(S+v,.13,.14,.129,.239,.076,x),f(S+v,-.09,.261,.082,.021,.02,b?pt:nt)});break;case 20:p(2,.411,v=>y(S+v,.096,.184,.115)),p(5,.143,v=>g(S+v,-.207,.116,.039,.086,Zi));break;case 21:p(3,.249,v=>{_(S+v,0,.16,.582,.079,ln),p(6,.077,b=>_(S+v,b,.16,.045,.099,$))});break;case 22:p(5,.148,(v,b)=>{f(S+v,0,.143,.118,.504,.107,Xn),f(S+v,b%2?.041:-.08,.224,.087,.158,.089,ln)});break;case 23:A(S,0,.769,.55),p(6,.105,v=>f(S+v,-.12,.243,.072,.055,.041,P)),y(S,.075,.098,.227);break;case 24:p(4,.146,v=>{f(S,v,.153,.836,.115,.121,dc),p(6,.118,(b,U)=>f(S+b,v,.219,.058,.043,.025,U===4?pt:ln))});break;case 25:g(-.35,.078,.118,.204,.071,ln),p(5,.054,v=>m(-.35,.078+v,.199,.3,.012,P)),g(.039,-.085,.165,.106,.063,Zi);break;case 26:A(S,0,.862,.56),p(17,.044,(v,b)=>f(S+v,.1*Math.sin(b*.92),.23,.038,.038,.013,pt));break;case 27:p(2,.42,v=>{g(S+v,0,.111,.193,.08,ln),g(S+v,0,.19,.127,.026,E),g(S+v,0,.21,.055,.019,N)});break;case 28:p(2,.366,v=>C(S+v,.082,.163)),m(S,-.203,.209,.679,.041,P);break;case 29:p(5,.143,(v,b)=>{g(S+v,.19,.119,.049,.081,x),d(S+v,.19,.196,S+v-.049,-.219,.264,.021,b%2?$:P)});break;case 30:m(S,.214,.138,.615,.049,E),g(S,-.029,.125,.19,.173,ln),g(S,-.029,.29,.103,.042,ji);break;case 31:p(3,.263,(v,b)=>{_(S+v,0,.196,b===1?.711:.481,.035,P),g(S+v,-.177,.198,.08,.048,nt)});break;case 32:p(3,.256,(v,b)=>{g(S+v,0,.1,.115,.049,Xn),g(S+v,0,.145,.067,.092,[ji,re,$][b])});break;case 33:p(2,.337,v=>{f(S+v,.084,.167,.28,.386,.188,Xn),_(S+v,-.174,.162,.139,.038,E)});break;case 34:f(S,0,.145,.655,.55,.155,Xn),p(2,1,(v,b)=>f(S,0,.23,b?.079:.316,b?.316:.079,.026,Zi));break;case 35:p(3,.22,v=>{f(S,v,.133,.617,.182,.122,j0),f(S,v,.201,.247,.048,.037,Xn)});break;case 36:p(7,.109,(v,b)=>{_(S+v,0,.173,.394,.038,b%2?ji:Xn),_(S+v,.229,.173,.082,.046,$)});break;case 37:m(S,.248,.125,.843,.023,E),p(3,.235,v=>{f(S+v,.052,.147,.168,.309,.109,Xn),_(S+v,-.202,.146,.265,.013,P)});break;case 38:p(6,.121,(v,b)=>_(S+v,0,.182,.308+.046*b,.033,P)),m(S,-.099,.227,.836,.029,E);break;case 39:f(S,0,.193,.81,.577,.172,Xn),g(S,0,.277,.212,.037,ln),g(S,0,.311,.153,.015,ji);break;case 40:p(2,.313,v=>p(3,.281,b=>{f(S+b,v,.128,.251,.271,.12,x),f(S+b,v,.193,.117,.045,.021,H3)}));break;case 41:p(5,.134,(v,b)=>{g(S+v,.169,.111,.043,.112,P),f(S+v,.061-b*.016,.232,.058,.184+b*.026,.043,re)});break;case 42:A(S,.077,.802,.431),f(S,-.223,.238,.719,.062,.208,E),p(6,.093,v=>f(S+v,.178,.231,.059,.024,.02,pt));break;case 43:_(S,0,.185,.367,.069,N),p(2,.359,v=>m(S,v,.185,.227,.087,P)),d(S,-.231,.185,.129,-.353,.15,.024,ln);break;case 44:m(S,.272,.243,.811,.032,Z0),p(3,.252,(v,b)=>f(S+v,-.011,.202,.203,.519,.07,[Xn,j0,ji][b]));break;case 45:p(3,.167,(v,b)=>f(S,v,.169,.722-b*.033,.151,.233,b%2?Xn:P));break;case 46:p(7,.103,(v,b)=>f(S+v,-.037,.158,.081,.557-.051*(b%3),.147,[$,V3,P][b%3]));break;case 47:y(S,0,.313,.112),d(S,0,.206,S-.174,-.095,.206,.018,ln);break;case 48:C(S,.082,.239),p(2,.243,v=>_(S+v,-.14,.18,.49,.025,re)),m(S,-.321,.186,.299,.036,E);break;case 49:m(S,.108,.168,.827,.147,N),p(3,.27,v=>g(S+v,-.127,.131,.12,.105,re));break;case 50:p(3,.253,v=>{g(S+v,0,.123,.114,.102,ln),g(S+v,0,.22,.083,.024,Ft)});break;case 51:g(S,0,.08,.256,.179,P),p(3,.125,v=>p(3,.125,b=>g(S+b,v,.26,.014,.014,ln)));break;case 52:p(6,.092,v=>f(S,v,.175,.934,.038,.21,dc));break;case 53:f(S,0,.153,.886,.526,.178,E),g(S,0,.234,.217,.064,ln),p(5,.061,v=>m(S,v,.305,.338,.014,P));break;case 54:p(5,.103,(v,b)=>m(S,v,.136,.822,.044,b%2?$:N)),p(2,.603,v=>_(S+v,0,.187,.604,.021,P));break;case 55:f(S,0,.126,.858,.404,.198,dc),p(2,.204,v=>f(S,v,.231,.742,.147,.042,Ft));break}let T=.471;switch(t){case 0:p(2,.314,v=>y(T,v,.124,.101));break;case 1:g(T,0,.11,.153,.084,re),_(T,.052,.235,.33,.038,ln);break;case 2:p(4,.062,(v,b)=>d(T+v,.202,.228,T-v*.36,-.361,.206,.023,b?N:$));break;case 3:_(T,0,.161,.658,.073,E),p(2,.44,v=>_(T,v,.161,.052,.106,P));break;case 4:p(4,.112,v=>p(2,.126,b=>f(T+b,v,.169,.094,.073,.089,P)));break;case 5:p(3,.194,v=>g(T,v,.121,.058,.076,ln));break;case 6:p(3,.161,(v,b)=>_(T,v,.127,.126,.074,[ji,nt,Zi][b]));break;case 7:f(T,.081,.137,.272,.365,.178,$),_(T,-.211,.128,.284,.041,P);break;case 8:f(T,0,.151,.281,.606,.144,N),f(T,0,.237,.184,.476,.041,ji);break;case 9:p(2,.134,v=>_(T+v,0,.174,.651,.043,$)),m(T,-.288,.176,.181,.035,P);break;case 10:f(T,0,.112,.17,.643,.157,N),f(T,0,.201,.083,.502,.03,nt);break;case 11:p(8,.069,v=>f(T,v,.139,.286,.041,.189,P));break;case 12:p(2,.139,v=>_(T+v,0,.212,.41,.035,Z0)),p(2,.394,v=>m(T,v,.211,.199,.028,Z0));break;case 13:p(3,.18,(v,b)=>f(T,v,.147,.214,.133,.114,b?ln:Zi));break;case 14:f(T,0,.111,.305,.634,.072,ji),p(5,.105,v=>m(T,v,.166,.213,.012,P));break;case 15:C(T,0,.136),p(2,.17,v=>_(T+v,0,.268,.174,.021,Zi));break}}var Z0=9937308,dc=4674135,V3=3168595,H3=12367524;$t();var Tn=[-1,1],M1=Tn.flatMap(i=>Array.from({length:5},(e,t)=>({s:i,x:-35.04-1.89*t,open:t!==(i===1?1:3)})));function Vo(i){let e=2166136261;for(let t of i)e=Math.imul(e^t.charCodeAt(0),16777619);return e>>>0}function b1(i,e){let t=e.filter(a=>a.zone===i.zone),n=Vo(i.zone),s=i.s,r={bunk:[3.44,6.58,9.72],med:[2.68,4.96,7.24,9.52],meal:[3.22,9.22],desk:[3.04,6,8.96],lab:[3.04,6,8.96],cook:[6],shop:[3.98,7.8],rov:[3.98,7.8],gym:[4.3,8.38],rest:[4.04,7.8],brief:[5.27]};i.lane=n%4;for(let a of Tn){if(t.filter(l=>l.a===a&&l.type===i.kind).forEach((l,h)=>{l.seed=Vo(i.zone+"|"+a+"|"+h),l.type==="bunk"&&(l.pair=(a===-1?0:8)+h,e.push({type:"personal",zone:i.zone,x:l.x-a*1.557,z:l.z+s*(h%2?.24:-.24),a,s,w:.655,d:.548,pair:l.pair,seed:l.seed}))}),i.annex)continue;(r[i.kind]||[2.997,5.91,8.83]).forEach((l,h)=>{if(!["bunk","med"].includes(i.kind)&&(h+(a+1)/2+n)%3===1)return;let u=i.kind==="brief"?1.65:i.kind==="med"?1.75:1.65+(h+n+(a+1))%3*.32,d=!!r[i.kind]?5.16-u:1.44;e.push({zone:i.zone,type:"partition",kind:i.kind,a,s,x:i.x+a*(5.16-d/2),z:s*(l+2),w:d,d:.097,seed:Vo(i.zone+a+":"+h)})})}}var G3=["extractor","twin rotor","louvre","HEPA cassette","cooling coil","diverter","manifold","flow gauge","compressor","water trap","pressure regulator","valve block","filter bank","hose reel","cable spool","pump head","rectifier","electrical isolator","bus coupler","cell charger","insulation meter","transformer","relay box","motor drive","network switch","call point","waveform monitor","speaker","tape drive","patch bay","sensor turret","signal repeater","oxygen outlet","wash dispenser","first aid station","glove holder","sample tubes","drip set","instrument tray","steriliser","parcel cubbies","key rack","personal terminal","handset","drying rail","linen bin","bookcase","station clock","chain hoist","rail motor","inspection light","shower head","air curtain","plenum","cable tray","downlight"],Kf=["suspension rods","channel cradle","perforated cage","open chassis","double flange","braced plate","pipe guard","heat fins","swing brackets","armoured pod","roller track","latched case"],W3=["double gauge","isolator","cable drop","return line","control pad","test ports","signal tower","junction","inspection window","hose pair","strip light","cooler","grab handles","rocker switches","circuit panel","locking wheel"],v1={pump:[0,1,4,5,6,7,8,9,10,11,12,13,15,20,23,32],shop:[4,6,7,8,10,11,13,14,15,17,18,20,21,23,38,48,49],lab:[3,4,6,9,12,20,26,30,32,33,35,36,37,38,39],med:[1,3,7,10,25,26,30,32,33,34,35,36,37,38,39,45],bunk:[2,3,19,25,27,33,40,41,42,43,44,45,46,47],desk:[14,16,17,18,19,20,22,24,25,26,27,28,29,30,31,42,43,47],store:[0,2,5,13,14,19,22,25,27,30,33,34,35,38,40,41,44]},X3={rov:"shop",power:"shop",data:"desk",aid:"med",cook:"lab",meal:"bunk",brief:"desk",rest:"bunk",cycle:"store",gym:"bunk",gear:"store",wash:"pump",shower:"pump"};function K0(){let i=new Uint16Array(G3.length);return function(e,t){let n=v1[X3[e]||e]||v1.store;return Array.from({length:32},(s,r)=>{let a=Vo(t+":"+r),o=n[a%n.length];r<12&&r%3===0&&(o=a%6),r>=24&&(o=[0,1,2,3,4,5,48,49,50,52,53,54,55,50][a%14]),r===24&&(o=e==="med"?3:0),r===25&&(o=e==="shop"?48:53),r===26&&(o=55),r===27&&(o=e==="shower"?51:52),r===16&&e==="bunk"&&(o=44),r===17&&e==="med"&&(o=34),r===14&&e==="desk"&&(o=26);let c=(i[o]++*79+o*37)%(Kf.length*W3.length);return{part:o,frame:c%Kf.length,addon:Math.floor(c/Kf.length)}})}}var q3=2443601,pc=1055004,Y3=11315601;function S1({x:i,z:e,w:t,a:n,seed:s,kind:r}){let a=i-t*n*.478,o=r==="bunk"||r==="med",c=o?2.62:1.52+s%3*.43,l=r==="med"?Y3:r==="bunk"?3625818:E;R(i,c+.093,e,t,.104,.139,pc);for(let h of Tn)R(i+t*.477*h,c*.51,e,.085,c,.122,P);if(o){let h=r==="med"?12:18,u=.29+.19*(s%4);for(let f=0;f<h;f++){let d=i+n*t*(.46-u*f/h);R(d,c/2+.12,e+f%2*.032,t*u/h+.009,c-.26,.032,f%2?l:r==="med"?7575448:2571078),R(d,1.47,e+f%2*.032,t*u/h+.009,.061,.043,r==="med"?q3:P)}}else{if(R(i,c*.314,e,t,c*.552,.081,l),s%2)for(let h=0;h<7;h++)R(i,c*(.631+.052*h),e,t,.042,.079,N);else R(i,c*.64,e,t,.053,.124,P),R(i,c*.79,e,.083,c*.4,.089,E);R(i,.201,e,t,.097,.117,re)}for(let h of Tn){let u=i+t*.477*h;R(u,.038,e,.182,.066,.265,N),R(u,.078,e,.151,.025,.223,P);for(let f of Tn)D([u,.09,e+f*.085],[u,.106,e+f*.085],.017,E)}R(a,1.36,e,.147,.361,.189,N),R(a,1.426,e,.16,.057,.203,r==="med"?pt:re)}function T1(i,e,t,n,s,r,a,o=!1){let c=l=>o?[i+t*l/12,n-a*Math.sin(l*pe/12),e]:[i,n-a*Math.sin(l*pe/12),e+t*l/12];for(let l of[0,12]){let[h,u,f]=c(l);R(h,u,f,.116,.121,.122,E),D([h,u,f],[h,o?4.53:4.48,f],.033,N),R(h,o?4.53:4.475,f,.157,.062,.154,P)}for(let l=0;l<12;l++)D(c(l),c(l+1),s,r)}function w1(i){let{x:e,s:t,kits:n,kind:s,lane:r}=i,a=["bunk","rest","meal","cook","brief"].includes(s),o=["bunk","pump","wash","store","aid","gear","power","data","shower"].includes(s),c=[0,-1,0];for(let[l,h]of Tn.entries()){R(e+5.326*h,.159,t*9,.154,.318,13.72,N),R(e+5.252*h,.302,t*9,.051,.043,13.71,P),R(e+5.187*h,.035,t*9,.212,.069,13.72,E),R(e+h*2.28,3.805,t*9,.87,.57,13.84,E),R(e+h*2.28,3.526,t*9,.723,.075,13.81,pc);for(let u=0;u<6;u++){let f=t*(3.32+u*2.228),d=o?3.019:2.351+(u+r)%3*.31,m=n[u+6*l];R(e+5.265*h,d,f,.275,1.096,1.896,E),R(e+5.162*h,d,f,.241,1.01,1.81,pc);for(let _ of[-.437,.437])for(let g of Tn){let p=f+g*.84;D([e+h*5.051,d+_,p],[e+h*5.017,d+_,p],.034,P)}Ys(m,e+5.041*h,d,f,[-h,0,0],o?.865:1.108),R(e+h*2.28,3.789,f,.93,.63,.125,N),u%2===0&&R(e+3.68*h,3.612,f,2.31,.319,.439,E),!o&&u%2===0&&D([e+5.032*h,d+.33,f],[e+5.032*h,3.698,f],.065,$)}for(let u=0;u<4;u++){let f=t*(4.52+u*2.83);if(Ys(n[24+l*4+u],e+2.28*h,3.482,f,c,.917),(u+l+r)%2===0)for(let d=0;d<3;d++)T1(e+(2.873+.087*d)*h,f-1.26,2.54,3.823,.036,d===0?$:pc,.56+d*.083)}for(let u=0;u<2;u++){if(u===0)continue;let f=e+h*4.291;for(let d of Tn)R(f,1.491,t*(2+d*.123),1.52,1.207,.069,E);R(f,2.89,t*2.121,1.53,1.16,.062,N),Ys(n[16+l*2+u],f,2.893,t*2.14,[0,0,t],.833),Ys(n[20+l*2+u],f,u?1.475:2.296,t*1.853,[0,0,-t],.839)}}for(let l=0;l<4;l++){let h=e-3.723+l*2.482;i.annex&&Math.abs(h-e)<2||(Ys(n[12+l],h,3.287,15.846*t,[0,0,-t],1.184),R(h,3.91,15.651*t,1.925,.061,.183,N))}for(let l=0;l<5;l++){let h=t*(3.23+l*2.79),u=a?3.046:s==="med"?3.21:3.52,f=a?l%3===0?Ft:nt:Ft;for(let d of Tn)D([e+d*.642,4.13,h],[e+d*.642,u,h],.032,P);if(a){R(e,u+.093,h,1.7,.173,.425,pc),R(e,u,h,1.513,.115,.341,f);for(let d=0;d<6;d++)R(e-.721+d*.288,u,h,.027,.224,.418,E)}else if(s==="med"||s==="lab")for(let d of Tn)D([e+.64*d,u,h],[e+1.95*d,2.891,h],.047,P),D([e+1.95*d,2.87,h],[e+1.95*d,2.978,h],.405,E),D([e+1.95*d,2.831,h],[e+1.95*d,2.877,h],.34,f);else if(r%2){R(e,u+.12,h,1.773,.229,.623,N);for(let d of Tn)R(e,u-.033,h+d*.184,1.667,.08,.081,l===2?nt:Ft)}else R(e,u,h,2.36,.174,.319,E),R(e,u-.1,h,1.868,.076,.213,l%3?Ft:nt)}}function E1(){let i=K0();for(let[e,t,n,s]of[[83.2,9.72,-1,"shop"],[83,-9.73,1,"power"],[87.8,21.8,-1,"gear"],[70,12.82,-1,"rov"],[72,-6.81,1,"med"],[-4,-72.78,1,"lab"],[-65,-9.77,1,"gear"],[-60,21.8,-1,"rest"],[5,-62.78,1,"desk"],[-5,-62.78,1,"desk"]]){let r=i(s,e+":"+t),a=e===72||e===-4?4:5;for(let o=0;o<a;o++){let c=e+(o-(a-1)/2)*1.68;Ys(r[o],c,3.309,t,[0,0,n],.918),R(c,3.989,t+n*.98,1.75,.453,.731,E),Ys(r[24+o],c,3.754,t+n*.98,[0,-1,0],.792),D([c,3.658,t],[c,3.83,t+n*.93],.084,N)}}for(let e of Tn)for(let t=0;t<4;t++){let n=78.6+t*4.05;R(n,3.91,2.38*e,4.058,.449,.657,E);for(let s=0;s<4;s++)T1(n-1.97,e*(1.69+.083*s),3.94,3.865,.031,s===1?$:N,.56+.078*s,!0);for(let s=0;s<9;s++)R(n-.79+.2*s,3.669,2.38*e,.082,.085,.49,N)}}Wi();$t();var Ho=[3689292,7617846,3556958,11765315,6843218,7561580,4221283,12364937],Es=1054234,A1=12959401;function J0({x:i,z:e,a:t,s:n,zone:s,pair:r,seed:a}){let o=-t,c=(m,_,g)=>[i+g*o,_,e-m*o],l=(m,_,g,p,x,y,M)=>R(...c(m,_,g),y,x,p,M),h=(m,_,g,p,x,y,M,A)=>D(c(m,_,g),c(p,x,y),M,A),u=(m,_,g,p,x,y)=>h(m,_,g,m,_+p,g,x,y),f=(m,_,g,p,x,y)=>_n(...c(m,_,g),p,x,o*pe/2,y,128),d=(m,_,g,p,x)=>{for(let y=0;y<8;y++)h(m+p*Math.cos(y*pe/8),_+p*Math.sin(y*pe/8),g,m+p*Math.cos((y+1)*pe/8),_+p*Math.sin((y+1)*pe/8),g,.01,x)};for(let m of[0,1]){let _=.066+1.258*m,g=r*2+m+1,p=Vo(s+"-"+g),x=Ho[p%8],y=Ho[p>>8&7],M=p%5<3,A=String(g).padStart(2,"0");l(0,_+.61,-.286,.568,1.22,.052,Es);for(let T of[-1,1])l(T*.266,_+.61,.004,.036,1.226,.614,E);for(let T of[.017,.337,1.21])l(0,_+T,0,.537,.04,.616,P);if(l(0,_+1.126,.312,.53,.136,.056,N),f(-.072,_+1.13,.344,.332,.095,(T,v,b)=>{T.fillStyle="#192329",T.fillRect(0,0,v,b),T.fillStyle="#c59b54",T.fillRect(0,3,3,b-6),T.fillStyle="#a0a9a7",T.font="19px Barlow,sans-serif",T.fillText(s,10,25,69),T.fillStyle="#eceee6",T.font="34px Barlow,sans-serif",T.fillText(A,87,30)}),l(.184,_+1.125,.344,.06,.021,.018,M?nt:pt),l(-.411*n*t,_+.256,-.324,.226,.106,.038,Es),f(-.411*n*t,_+.256,-.302,.147,.074,T=>{T.fillStyle="#c6bfac",T.font="60px Barlow, sans-serif",T.fillText(A,23,53)}),M){for(let T=0;T<3;T++)l(0,_+.992+T*.024,.299,.487,.019,.052,P);switch(l(0,_+.948,.051,.395,.024,.049,nt),p%4){case 0:case 1:h(-.21,_+.875,-.08,.21,_+.875,-.08,.014,P),l(-.044,_+.638,-.043,.26,.47,.163,x);for(let T of[-1,1])h(-.04+T*.115,_+.825,-.043,-.042+T*.166,_+.437,.093,.048,x),l(-.04+T*.08,_+.634,.05,.026,.446,.024,N),l(-.04+T*.076,_+.561,.079,.079,.108,.03,E);l(-.04,_+.65,.043,.016,.423,.026,P);break;case 2:l(-.053,_+.522,.018,.332,.34,.342,x);for(let T of[-1,1])l(-.052+.106*T,_+.529,.022,.036,.365,.361,N);l(-.05,_+.494,.216,.182,.11,.067,y),d(-.047,_+.703,.041,.077,P);break;default:for(let T=0;T<4;T++)l(-.069,_+.392+T*.059,.066,.313,.055,.326,Ho[(p+T)%8]);l(-.052,_+.728,.085,.153,.202,.11,Es),l(-.052,_+.761,.147,.123,.056,.017,pt),u(-.096,_+.82,.09,.123,.008,P)}if(p%3)for(let T of[-1,1]){l(T*.101,_+.089,.106,.143,.096,.324,Es),l(T*.101,_+.182,.012,.134,.179,.159,p%2?N:y);for(let v=0;v<4;v++)l(T*.101,_+.134+.035*v,.096,.116,.012,.012,P)}else for(let T=0;T<5;T++)l(-.157+T*.071,_+.153,.102,.061,.222-.019*(T%3),.271,Ho[(T+p)%8]),l(-.157+T*.071,_+.189,.242,.042,.021,.011,A1)}else{l(0,_+.544,.304,.497,1.022,.057,p%2?4348003:5793894);for(let T=0;T<5;T++)l(0,_+.831+T*.039,.341,.321,.017,.015,N);l(.163,_+.516,.347,.064,.175,.049,Es),l(.164,_+.527,.381,.025,.104,.041,P),l(-.083,_+.282,.343,.126,.139,.012,x),l(-.087,_+.368,.349,.045,.039,.016,A1)}let C=-n*t*.541;l(C,_+.361,.006,.476,.041,.384,E),l(C,_+.58,-.146,.45,.427,.042,N),l(C+.11,_+.465,-.118,.144,.092,.022,P);for(let T of[-1,1])l(C+.11+T*.035,_+.463,-.102,.022,.043,.018,Es);let S=_+.386;switch((p>>>9)%9){case 0:case 1:for(let T=0;T<3;T++)l(C-.057,S+.022+T*.042,.051,.222,.039,.17,Ho[(p+T)%8]);break;case 2:l(C-.069,S+.079,.032,.203,.158,.12,Es),l(C-.069,S+.079,.1,.159,.102,.022,E),h(C-.064,S+.085,.104,C-.064,S+.085,.146,.056,N);break;case 3:u(C-.079,S,.058,.096,.098,x);for(let T=-1;T<=1;T++)h(C-.08,S+.062,.059,C-.082+T*.078,S+.216-.03*Math.abs(T),.065,.028,5141836);break;case 4:d(C-.067,S+.088,.083,.09,N);for(let T of[-1,1])l(C-.066+T*.087,S+.054,.079,.045,.105,.087,Es);break;case 5:l(C-.058,S+.016,.077,.241,.029,.147,Es),l(C-.056,S+.033,.077,.208,.012,.124,4486263);break;case 6:u(C-.066,S,.031,.213,.054,P),u(C-.066,S+.214,.032,.046,.047,x);break;default:u(C-.075,S,.052,.115,.064,y),h(C-.021,S+.035,.052,C+.038,S+.076,.052,.015,P),h(C+.038,S+.076,.052,C-.021,S+.097,.052,.015,P)}if(p%3!==0&&f(C-.081,S+.285,-.116,.164,.131,(T,v,b)=>{T.fillStyle="#d5cdb6",T.fillRect(0,0,v,b),T.fillStyle=p%2?"#b48262":"#637f8d",T.fillRect(6,6,v-12,b-21),T.fillStyle="#edcf91",T.beginPath(),T.arc(32+p%55,28,12,0,rt),T.fill(),T.fillStyle="#213f42";for(let U=0;U<116;U++){let B=42+14*Math.sin(.082*U+p)+10*Math.cos(U*.037);T.fillRect(U+6,B,1,86-B)}}),l(C+.154,S+.059,.072,.074,.114,.074,x),u(C+.154,S+.118,.072,.037,.026,P),(p>>>12)%4===0){let T=Ho[(p>>>6)%8];for(let v=0;v<9;v++)l(C-.19+v*.042,S+.611,-.503+.02*(v%2),.044,.492,.021,T)}}}Uo();qt();$t();var Go=6518138,js=9674912,Jf=4216155,Br=1450277,$0=857111,$f=11962450,Q0=document.createElement("canvas");Q0.width=512;Q0.height=640;var pi=Q0.getContext("2d");pi.fillStyle="#d4cfc0";pi.font="bold 56px Barlow,sans-serif";pi.fillText("AMRITA",44,147);pi.fillRect(44,171,416,4);pi.font="bold 27px monospace";pi.fillText("PRESSURE BARRIER",46,220);pi.font="bold 105px Barlow,sans-serif";pi.fillText("WT\u201306",40,382,425);pi.fillStyle="#cd9556";for(let i=0;i<8;i++)pi.fillRect(44+i*54,478,32,13);pi.font="bold 32px monospace";pi.fillText("KEEP CLEAR",44,554);var j3=new oi(Q0),R1=new Qt({vertexColors:!0,metalness:.27,roughness:.52});R1.onBeforeCompile=i=>{Qa(i),i.uniforms.printMap={value:j3},i.uniforms.grain=Ws.uniforms.grain,i.vertexShader=`varying vec3 localP;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
localP=position;`),i.fragmentShader=`uniform sampler2D grain,printMap; varying vec3 localP;
`+i.fragmentShader.replace("#include <color_fragment>",`
 #include <color_fragment>
 vec2 uv=localP.xy+localP.z*vec2(.57,.73);
 vec3 patina=texture2D(grain,uv*.83).rgb;
 float abrasion=texture2D(grain,uv*vec2(.13,8.)).r;
 diffuseColor.rgb*=.58+patina.r*.87+abrasion*.33;
 vec2 textUV=vec2(localP.x*sign(localP.z)/.41,(localP.y-1.77)/.53)+.5;
 vec4 printInk=texture2D(printMap,clamp(textUV,0.,1.));
 diffuseColor.rgb=mix(diffuseColor.rgb,printInk.rgb,printInk.a*min(.8,.22+patina.r)*step(.267,abs(localP.z)));
 // Worn high-visibility paint on the strike plates, clear of the fasteners.
 float stripe=step(.11,abs(localP.x))*step(abs(localP.x),.379)*step(abs(localP.y-.966),.036)*step(.269,abs(localP.z));
 float chevron=smoothstep(.47,.54,fract((abs(localP.x)+localP.y*.64)*9.));
 diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.015),vec3(.83,.45,.09),chevron),stripe*smoothstep(.19,.55,patina.r));
 diffuseColor.rgb+=vec3(.055,.029,.014)*patina.g*patina.g;
 `)};var Qf=new Map;function Z3(i,e){let t=[];function n(o,c,l,h,u){let f=o.index?o.toNonIndexed():o;f.translate(l,h,u);let d=new Ee(c),m=new Float32Array(f.attributes.position.count*3);for(let _=0;_<m.length;_+=3)d.toArray(m,_);f.setAttribute("color",new Bt(m,3)),t.push(f)}function s(o,c,l,h,u,f,d,m,_=.005){let g=h/2-_,p=u/2-_,x=Math.min(g*.85,p*.85,d),y=new bi([[-g+x,-p],[g-x,-p],[g,-p+x],[g,p-x],[g-x,p],[-g+x,p],[-g,p-x],[-g,-p+x]].map(M=>new se(...M)));n(new Ui(y,{depth:f-2*_,bevelThickness:_,bevelSize:_,bevelSegments:1}),m,o,c,l-f/2+_)}function r(o,c,l,h,u,f,d=8){n(new Rn(h,h,u,d).rotateX(Math.PI/2),f,o,c,l)}if(e)for(let o of[.235,.9]){let c=i*(o-.594);s(c,.136,0,.13,.18,.108,.016,js),s(c,.067,0,.098,.066,.119,.009,$f)}else{s(i*.038,1.257,0,1.112,2.286,.366,.023,Jf,.012);for(let o of[-1,1]){let c=i===o;s(-i*(c?.584:.446),1.255,o*.091,.156,2.286,.18,.014,Go),s(-i*(c?.654:.516),1.251,o*.091,.022,2.256,.131,.003,$0,.002),s(0,1.253,o*.19,1.119,2.238,.025,.098,Br),s(0,1.253,o*.205,1.073,2.195,.021,.106,Go),s(0,1.253,o*.217,1.009,2.137,.019,.094,Jf);for(let[l,h]of[[.666,.74],[1.766,.757]]){if(s(0,l,o*.231,.882,h,.031,.101,Br),s(0,l,o*.25,.825,h-.052,.025,.099,Go),s(0,l,o*.263,.763,h-.119,.019,.077,Jf),l<1)for(let u=-2;u<=2;u++)s(0,l+u*.079,o*.276,.364,.042,.012,.014,Br,.002),s(0,l+u*.079+.013,o*.286,.324,.011,.014,.003,js,.002);for(let u of[-1,1]){s(u*.248,l,o*.278,.054,h-.216,.021,.023,mc);for(let f of[-1,1])r(u*.434,l+f*(h*.5-.035),o*.237,.019,.022,js,6)}}for(let l of[-1,1]){let h=l*.324,u=(f,d,m,_)=>n(new Rn(m,m,d-f,12),_,h,(f+d)/2,o*.307);u(1.423,2.108,.017,js),u(1.485,1.854,.033,mc);for(let f of[1.442,2.076])s(h,f,o*.291,.121,.102,.054,.018,Br),r(h,f,o*.324,.044,.035,Go,16),r(h,f,o*.345,.023,.014,js,6);for(let f of[1.51,1.813,1.85])u(f-.011,f+.011,.04,Go),u(f-.004,f+.004,.041,$0)}s(0,1.213,o*.243,1.102,.258,.063,.065,Br),s(0,1.213,o*.278,1.063,.185,.037,.047,Go),s(-i*.273,1.213,o*.303,.394,.081,.021,.027,$f);for(let l=0;l<8;l++){let h=l*Math.PI*.25;r(i*.089+.128*Math.sin(h),1.213+.128*Math.cos(h),o*.325,.011,.015,mc,6)}for(let[l,h,u,f]of[[.159,.295,Br,24],[.137,.31,js,24],[.113,.324,mc,20],[.079,.336,$f,12],[.046,.347,$0,6]])r(i*.089,1.213,o*h,l,.021,u,f);for(let l of[-1,1])for(let h of[.242,.873,1.526,2.245])r(l*.492,h,o*.228,.033,.015,$0),r(l*.492,h,o*.241,.022,.017,js,6);for(let l of[.235,.9]){let h=i*(l-.594);s(h,.205,o*.242,.174,.171,.06,.027,Br),s(h,.205,o*.277,.129,.133,.019,.022,js),r(h,.204,o*.293,.035,.016,mc,6)}}}let a=T0(t);return a.computeBoundingBox(),a}var mc=3424840;function eh(i,e){for(let t of[!1,!0]){let n=e*(t?2:1);Qf.has(n)||Qf.set(n,Z3(e,t));let s=new $e(Qf.get(n),R1);s.userData.sharedDoor=!0,i.add(s)}}function th(i,e){return i.children[1].position.y=.089*en.smoothstep(e,0,.1),en.clamp((e-.1)/.9,0,1)}$t();qt();var kr=1120798,ed=5399144,K3=new Ui(new bi([new se(0,0),new se(1,0),new se(0,1)]),{depth:1,bevelEnabled:!1});function nh(i,e,t,n,s=1,r=!1,a=1){let o=(h,u,f)=>n?[i+f,e+u*a,t-h*s]:[i+h*s,e+u*a,t+f],c=(h,u,f,d,m,_,g)=>R(...o(h,u,f),d*s,m*a,_,g,n?pe/2:0);for(let h of[-1,1]){c(h*.578,.013,0,1.156,.052,.16,kr);for(let[u,f]of[[0,.155],[.315,.82],[.98,1.155]])c(h*(u+f)/2,.066,0,f-u,.083,.156,ed);for(let u of[.235,.9]){for(let f of[-1,1])c(h*u,.069,f*.071,.16,.081,.017,P);c(h*u,.041,0,.146,.005,.117,N)}for(let u of[-1,1]){c(h*1.285,1.2,u*.389,.265,2.4,.052,N),c(h*1.212,1.2,u*.42,.103,2.4,.039,P),c(h*1.172,1.2,u*.449,.047,2.4,.032,kr);for(let f of[.21,.68,1.72,2.21]){c(h*1.263,f,u*.449,.19,.112,.067,E);for(let d of[1.215,1.315])D(o(h*d,f,u*.478),o(h*d,f,u*.494),.022,P)}}}for(let h of[-1,1]){c(0,2.381,h*.386,2.34,.077,.063,kr),c(0,2.451,h*.432,2.82,.096,.088,E);for(let u of[-1,1]){let f=h*.409;c(u*1.916,1.2,f,.975,2.41,.035,N),c(u*1.916,1.235,h*.435,.924,2.236,.022,ed),c(u*1.916,.102,h*.449,.945,.162,.049,kr);for(let d of[.248,2.204]){c(u*1.92,d,h*.454,.825,.136,.027,E);for(let m of[1.57,2.26])D(o(u*m,d,h*.462),o(u*m,d,h*.481),.025,P)}for(let d of[1.526,2.332])c(u*d,1.227,h*.455,.039,1.81,.025,N);for(let d of[!1,!0]){let m=d?2.35:.095,_=d?-.256:.235;D(o(u*.932,m,h*.406),o(u*1.193,m+_,h*.406),.089,E,!0),D(o(u*.929,m,h*.456),o(u*1.19,m+_,h*.456),.022,P)}}}for(let h of r?[1]:[-1,1]){c(0,.059,h*.132,2.31,.105,.103,N),c(0,.111,h*.145,2.31,.008,.037,kr),c(0,.05,h*.221,2.31,.104,.073,P),c(0,.04,h*.354,2.31,.079,.19,N),c(0,.043,h*.443,2.31,.082,.023,P);for(let u=0;u<6;u++){let f=(u-2.5)*2.31/6;c(f,.083,h*.346,2.31/6-.008,.018,.162,ed);for(let d=-2;d<=2;d++)c(f+d*.044,.094,h*.346,.021,.006,.121,kr);for(let d of[-1,1])D(o(f+d*.15,.092,h*.34),o(f+d*.15,.099,h*.34),.018,P);(u===0||u===5)&&c(f,.104,h*.221,.219,.005,.037,re)}for(let u=1;u<=4;u++){let f=u/5;for(let d of[-1,1])c(d*.57,.084*(1-f)+.002,h*(.454+.263*f),1.072,.009,.016,u===4?P:kr)}ei(K3,o(h*2.31/2,0,h*.454),[.263,.084*a,2.31*s],E,(n?pe/2:0)-h*pe/2)}}Wi();var ih=Array.from({length:12},(i,e)=>({i:e,s:e%2?1:-1,z:3+6*Math.floor(e/2)})),C1=[-1,1].flatMap(i=>[10,14,18].flatMap(e=>[6,12,18,24,30].map(t=>({x:e*i,z:t}))));var sh=[{id:"D",name:"DELTRA",x:-56.75,z:-28},{id:"B",name:"BERTA",x:96.25,z:-44},{id:"A",name:"ALPHA",x:32,z:-56.25,turn:!0}],rh=[-4,-3,-2,-1,0,1,2],Zs=4.8,Nn=i=>i<0?"B"+-i:"L"+(i+1);function nd(i,e,t){return i.turn?[i.z-t,e-i.x]:[e-i.x,t-i.z]}var I1={D:["Water:pump Cold:store Reserve:store Laundry:wash Waste:pump Escape:aid","Kitchen:cook Dining:meal Dining:meal Bakery:cook Dining:meal Pantry:store","Crew:bunk Crew:bunk Showers:shower Crew:bunk Crew:bunk Suites:rest","Crew:bunk Crew:bunk Laundry:wash Crew:bunk Crew:bunk Suites:rest","","Crew:bunk Crew:bunk Lounge:rest Crew:bunk Crew:bunk Suites:rest","Clinic:med Fitness:gym Cinema:rest Library:desk Recovery:med Suites:rest"],B:["Drain:pump Turbines:pump Spares:store Ballast:pump Filters:pump Salvage:shop","Ore:store Motors:shop Bearings:shop Conveyor:shop Crates:store Freight:store","ROV:rov Dock:rov Tether:shop Sonar:desk Cells:power Recovery:rov","Suit:gear Assembly:shop Boots:gear Charging:power Seals:shop Harness:gear","","Dispatch:desk Briefing:brief Logistics:desk Radio:desk Kits:aid Training:brief","Standby:bunk Showers:shower Crew:rest Field:med Dispatch:desk Reserve:store"],A:["Intake:pump Oxygen:pump Scrubbers:pump Water:pump Waste:pump Reserve:power","Grid:power Backup:power Coolant:pump Storage:power Relays:data Aegis:data","Core:lab Geology:lab Archive:store Chemistry:lab Assay:lab Robotics:rov","Triage:med Ward:med Isolation:med Pharmacy:aid Sterile:lab Supplies:store","","Control:desk Currents:desk Radar:desk Sensors:desk Data:data Signals:desk","Command:brief Network:data Planning:brief Records:store Office:desk Rest:rest"]},P1=new Map,J3=K0();for(let i of sh)for(let e of rh)e&&I1[i.id][e+4].split(" ").forEach((t,n)=>{let s=i.id+Nn(e)+"-"+(n+1);P1.set(s,J3(t.split(":")[1],s))});function gc(i,e,t){return t===5&&(i.id==="D"&&[1,2,-1,-2].includes(e)||i.id==="A"&&e===-3)}function $3(i,e){let t=i.id+Nn(e),n=[],s=[],r=[],a=[];if(!e)return{rooms:n,items:s,doors:r,cuts:a};I1[i.id][e+4].split(" ").forEach((o,c)=>{let[l,h]=o.split(":"),u=-6-11*Math.floor(c/2),f=c%2?1:-1,d=t+"-"+(c+1);n.push({annex:gc(i,e,c),label:gc(i,e,c)?i.id==="A"?"AEGIS":"SUITES":l,kind:h,x:u,s:f,zone:d,kits:P1.get(d)}),r.push({x:u,z:f*3,zone:d,label:l,turn:!1});let m=(_,g,p,x,y,M)=>s.push({type:_,x:u+g,z:f*(p+2),w:x,d:y,a:M,zone:d,s:f});for(let _ of[-1,1]){let g=(p,x,y,M,A,C,S)=>{for(let T=0;T<C;T++)m(p,_*x,S+T*A,y,M,_)};if(gc(i,e,c)){m("desk",_*3.47,2.16,2.8,2.1,_),i.id==="A"?g("data",4.1,1.32,2.62,3.08,3,5.3):(m("couch",_*3.38,6.53,2.8,3.76,_),m("gear",_*4.16,10.94,1.32,2.62,_));continue}switch(h){case"bunk":for(let p=0;p<4;p++)for(let x of[-1,1])m("bunk",_*3.69,1.87+p*3.14+x*.952,2.51,1.14,_);break;case"meal":g("meal",3.38,3.27,2.37,3,4,1.72);break;case"brief":g("chairs",3.32,3.46,1.03,1.56,6,1.37);break;case"med":g("bed",3.47,2.86,1.32,2.28,5,1.54);break;case"gym":g("cycle",3.39,2.32,1.22,2.04,6,1.24);break;case"rest":g("couch",3.26,3.02,2.8,3.76,3,2.16);break;case"shop":case"rov":g(h,3.45,3.17,2.32,3.83,3,2.06);break;case"desk":case"lab":case"cook":g(h,3.47,2.8,2.1,2.96,4,1.56);break;default:g(h,4.35,1.32,2.62,2.92,4,1.59),g(h==="wash"||h==="shower"?"gear":h,2.34,1.07,2.62,2.92,3,2.15)}}gc(i,e,c)||m({bunk:"locker",brief:"screen",rest:"screen",desk:"screen",gym:"screen",lab:"shelf",med:"shelf",meal:"shelf",rov:"shelf",shop:"shelf"}[h]||"plantEnd",0,13.32,8.9,.88,1)});for(let o=1;o<=2;o++)a.push({x:-.5-o*11,z:0,turn:!0,label:"SECTOR "+(o+1),zone:t+"-C"+o});for(let o of n)b1(o,s);return{id:t,rooms:n,items:s,doors:r,cuts:a}}var td=new Map;function id(i,e){let t=i.id+e;return td.has(t)||td.set(t,$3(i,e)),td.get(t)}var Q3=new Set;function oh(i,e,t,n){return Q3.has(i.zone)?"SEALED":e.permission===i.zone||i.s*n>=i.s*(i.z??i.s*2)&&Math.abs(t-i.x)<2.8?"OPEN":"READY"}function ah(i,e){let t=i.id+Nn(e),n=i.id+"-STAIR",s=[{id:t+"-GATE",from:n,to:e?t+"-C1":i.id+"-TRANSFER"}];if(!e)return s;let{rooms:r,cuts:a}=id(i,e);if(a.forEach((o,c)=>s.push({id:o.zone+"-END",from:t+"-C"+(c+1),to:t+"-C"+(c+2)})),r.forEach((o,c)=>s.push({id:o.zone+"-DOOR",from:t+"-C"+(1+Math.floor(c/2)),to:o.zone})),s.push({id:t+"-WC",from:t+"-C3",to:t+"-WCROOM"}),gc(i,e,5)){let o=t+"-6",c=(l,h)=>s.push({id:t+"-"+l,from:o,to:t+"-"+h});if(c("INNER","W0"),i.id==="D")for(let l=0;l<3;l++){o=t+"-W"+l;for(let h of ih.slice(l*4,l*4+4))c("SUITE"+h.i,"P"+h.i);c("CUT"+l,"W"+(l+1))}else o=t+"-W0",c("VAULT","AEGIS")}return s}var ch=document.createElement("div");ch.setAttribute("role","status");ch.style.cssText="position:fixed;bottom:9%;left:50%;transform:translateX(-50%);background:#041119ed;color:#def5f4;padding:11px 22px;font:600 clamp(14px,1.8vw,22px) Barlow,sans-serif;letter-spacing:.035em;pointer-events:none;width:max-content;max-width:78vw;text-align:center";ch.hidden=!0;document.body.append(ch);Wi();var Wo,eM;var tM,nM;var iM=!1;function lh(i,e,t=0,n=0,s=i,r=!1){let a=Wo.currentTime+t,o=r?Wo.createBufferSource():Wo.createOscillator(),c=Wo.createGain();if(r){o.buffer=nM,o.loop=!0;let l=Wo.createBiquadFilter();l.type="bandpass",l.Q.value=.78,l.frequency.setValueAtTime(i,a),l.frequency.exponentialRampToValueAtTime(s,a+(n||1)),o.connect(l).connect(c)}else o.frequency.setValueAtTime(i,a),o.frequency.exponentialRampToValueAtTime(s,a+(n||1)),o.connect(c);return c.connect(tM),c.gain.setValueAtTime(1e-5,a),c.gain.linearRampToValueAtTime(e,a+.012),o.start(a),i===83&&!n&&(eM=o.frequency),n&&(c.gain.exponentialRampToValueAtTime(1e-5,a+n),o.stop(a+n+.02)),c.gain}var L1=new WeakMap;function hh(i,e){let t=L1.get(i)??!1,n=e>(t?.06:.28);L1.set(i,n),!(!Wo||iM||n===t)&&(lh(n?152:230,.087,0,.42,n?286:79),lh(1840,.26,0,.56,490,!0),lh(113,.27,.21,.18,48),lh(820,.08,.21,.125,237,!0))}sd();$t();var jt=1054751,Ki=11842726,Ji=2705494,dh=3301463,Ve=(i,e,t,...n)=>R(i-28,e,t+16,...n),Ri=(i,e,t,n,s,r,a,o)=>D([i-28,e,t+16],[n-28,s,r+16],a,o),yn=(i,e,t,n,s,r)=>Ri(i,e,t,i,e+n,t,s,r);function rd(i,e,t,n){Ve(0,-.18,(e+t)/2,i,.32,t-e,N),Ve(0,n+.12,(e+t)/2,i,.24,t-e,jt);for(let s=-i/2+1;s<i/2;s+=2)for(let r=e+1;r<t;r+=2)Ve(s,-.044,r,1.982,.088,1.985,E)}function D1(i,e,t,n){let s=i.id+Nn(e),r=i.id==="A";function a(o,c,l,h,u,f,d,m=1.3){t(o-28,c+16,0,l,h,u,f,s,n.find(_=>_.id===s+"-"+d),m)}if(a(0,0,!1,"TRANSFER",r?"DATABANK":"RESIDENCE",5.5,"INNER",1.42),r){rd(44,0,38,17);for(let o of[-1,1])Ve(o*5.5,2.4,2,.26,4.8,4,E),Ve(o*12,2.4,4,19.1,4.8,.27,N);Ve(0,10.9,4,44,12.2,.31,N),a(0,4,!1,"BUFFER","AEGIS",2.5,"VAULT",1.6),rM();return}rd(20,0,36,4.54);for(let o of[-1,1]){Ve(o*7.65,2.25,0,4.72,4.5,.26,N),Ve(o*10,2.25,18,.24,4.5,36,E),Ve(o*7.25,2.25,36,9.52,4.5,.24,E),Ve(o*1.77,.01,18,.054,.021,36,re);for(let c=0;c<3;c++)Ri(o*(1.52+c*.21),4,0,o*(1.52+c*.21),4,36,.084,c===1?$:E)}for(let{s:o,z:c,i:l}of ih){let h="P "+String(l+1).padStart(2,"0");a(o*2.5,c,!0,o<0?h:"RETURN",o>0?h:"RETURN",3.01,"SUITE"+l,1),Ve(o*6.25,2.25,c+3,7.5,4.51,.17,N),o===1&&(Ve(0,3.98,c,2.71,.25,.54,jt),Ve(0,3.84,c,2.37,.04,.28,nt)),sM(o,c,l+Math.abs(e+3)*13)}for(let o=0;o<3;o++)a(0,12*(o+1),!1,"RETURN",o===2?"LOUNGE":"P "+(o*4+5)+" \u2013 "+(o*4+8),2.52,"CUT"+o);rd(24,36,50,4.55);for(let o of[-1,1]){for(let c=0;c<5;c++){let l=37.5+c*2.76;Ve(o*11.87,2.16,l,.16,4.33,2.68,Ji),Ve(o*11.73,2.16,l-1.35,.17,4.33,.132,E),Ve(o*11.7,2.45,l,.113,1.27,2.21,jt);for(let h=0;h<9;h++)Ve(o*11.61,1.94+h*.12,l,.09,.046,2,E)}for(let c=0;c<3;c++)Ri(o*(1.65+c*.38),3.88,36,o*(1.65+c*.38),3.88,50,.117,c===1?$:N);for(let c=0;c<6;c++){let l=o*(5.96+c*.98);Ve(l,2.21,49.73,.935,4.32,.31,N);for(let h=0;h<5;h++)Ve(l,1.48+h*.34,49.49,.87,.07,.26,E);Ve(l,3.22,49.42,.74,.043,.16,nt)}for(let c of[-1,1]){yn(o*6+c*1.9,3.45,43,1.1,.021,P);for(let l=0;l<5;l++){let h=o*6+(l-2)*.82;Ve(h,.644,43+c*1.39,.801,.09,.61,l%2?dh:Ji),yn(h+.22,.8,43+c*.25,.167,.079,l%2?Ki:N)}}}Ve(0,2.3,50,24,4.6,.22,E);for(let o of[-1,1]){Ve(12*o,2.3,43,.25,4.6,14,E),Ve(6*o,.75,43,3.86,.1,1.4,$);for(let c of[-1,1]){Ve(6*o,.42,43+c*1.39,4.15,.39,.72,Ji),Ve(6*o,.8,43+c*1.69,4.15,.81,.18,dh),yn(6*o+c*1.25,0,43,.71,.13,E);for(let l=-2;l<=2;l++)yn(6*o+l*.65,.8,43+c*.42,.06,.198,Ki)}Ve(6*o,3.4,43,4.8,.15,.73,N),Ve(6*o,3.3,43,4.41,.06,.45,nt);for(let c=0;c<4;c++)Ve(6*o,4.11,37+c*4,11.81,.8,.24,E)}Ve(0,.49,49.24,10,.98,1.16,N),Ve(0,1,49.24,10.2,.09,1.25,P);for(let o=-12;o<=12;o++)yn(o*.38,1.045,49.26,.21+o*o%5*.07,.124,[dh,$,Ki][Math.abs(o)%3]);wt(-28,2.65,65.84,"DELTRA   /   CLUB",3.6,pe,s)}function sM(i,e,t){let n=(o,c,l,...h)=>Ve(i*o,c,e+l,...h),s=[Ji,dh,$,6899542,5724230][t%5];for(let o of[-1,1])n(6.25,.103,o*2.854,7.31,.206,.135,jt),n(6.25,.209,o*2.81,7.29,.045,.083,P),n(9.72,1.56,o*2.806,.213,3.11,.179,N);for(let o of[.14,3.12,3.58])n(9.78,o,0,.22,.12,5.94,E),n(6.2,o,-2.79,7.36,.11,.11,N);for(let o of[-1,1])n(9.71,2.15,o*2.77,.29,4.27,.21,E),n(6.23,3.98,o*2.58,7.3,.49,.23,N);n(9.74,2.66,0,.25,.68,1.79,jt);for(let o=0;o<7;o++)n(9.55,2.41+o*.082,0,.14,.028,1.66,E);n(9.14,.34,-.37,1.12,.68,.71,E);for(let o=0;o<3;o++)n(8.56,.13+o*.213,-.37,.058,.193,.64,Ji),n(8.51,.158+o*.213,-.37,.04,.031,.25,P);yn(i*9.17,.68,e-.33,.24,.092,jt),yn(i*9.17,.92,e-.33,.042,.096,P);let r=(o,c,l)=>[i*o-28,c,e+16+l];n(7.94,1.72,-2.858,2.94,1.86,.112,s);for(let o of[.819,2.635])n(7.94,o,-2.78,2.97,.066,.12,E);n(7.94,2.55,-2.7,2.68,.087,.29,jt),n(7.94,2.498,-2.64,2.51,.029,.13,nt);for(let o=0;o<8;o++){let c=6.71+o*.35;n(c,1.66,-2.791,.331,1.5,.028,o%2?7754813:6768950)}n(5.96,.012,-.57,1.18,.028,3.19,s);for(let o of[-1,1]){n(5.96+o*.51,.028,-.57,.025,.005,3.16,Ki);for(let c=0;c<3;c++)n(5.96,.028,-.57+o*(1.34+.067*c),1.16,.006,.031,c===1?$:Ki)}for(let o=0;o<3;o++)n(7.345+o*.816,.27,-.83,.782,.366,.041,s),n(7.345+o*.816,.322,-.799,.3,.051,.033,P);for(let o of[-1,1])n(7.82,.59,-1.61+o*.765,1.81,.34,.039,s);n(5.29,3.04,2.3,1.48,.08,1.13,P),n(5.29,3.28,2.36,1.3,.396,.81,s);for(let o of[4.89,5.69])n(o,3.28,2.36,.067,.413,.844,jt);n(8.17,.27,-1.61,2.51,.51,1.54,jt),n(8.17,.61,-1.61,2.46,.19,1.52,Ki),Ze(r(7.82,.767,-1.61),1.81,.178,1.55,s,!0),Ze(r(9.04,.804,-1.61),.54,.21,.96,Ki,!0),n(9.53,1.17,-1.56,.19,1.97,2.15,N),n(9.38,1.74,-1.56,.16,.047,1.31,nt),Ze(r(9.18,.8,1.77),1.18,.1,2.11,P);let a=i>0?2.16:1.128;Ze(r(8.9,.857,a),.348,.012,.217,Ji),W0(r(8.9,.871,a),!0),Ze(r(9.24,.452,2.401),.632,.599,.283,N);for(let o=0;o<8;o++)n(8.918,.317+o*.028,2.4,.019,.012,.184,jt);if(n(8.919,.649,2.4,.025,.014,.056,pt),i>0){Ze(r(8.893,.871,.96),.347,.037,.243,jt),n(8.89,.892,.96,.305,.012,.207,Ji);for(let o=0;o<6;o++)n(8.8+o*.039,.902,.96,.01,.008,o%3?.154:.081,o===0?pt:Ki)}for(let o of[-1,1])n(9.18,.38,1.77+o*.91,.96,.76,.07,E);n(9.691,1.31,1.64,.375,.218,.464,N),n(9.47,1.31,1.64,.115,.76,1.34,jt),n(9.39,1.31,1.64,.05,.67,1.23,Ji),di(...r(9.36,1.31,1.64),1.143,1,"CABIN",t).rotation.y=-i*pe/2;for(let o=0;o<4;o++)for(let c=-5;c<=5;c++)n(8.8+o*.059,.924,1.61+c*.061,.05,.018,.054,c===5?$:E);Ze(r(8.89,.887,1.61),.28,.059,.72,jt),yn(i*8.88,.85,e+2.49,.012,.083,jt),yn(i*8.88,.862,e+2.49,.145,.067,s),yn(i*8.88,1.007,e+2.49,.016,.072,P),yn(i*8.88,1.023,e+2.49,.008,.064,jt),n(8.848,1.033,2.49,.018,.006,.049,E);for(let o=0;o<10;o++){let c=l=>[i*8.88,.938+.054*Math.cos(l*pe/10),e+2.431-.049*Math.sin(l*pe/10)];Ri(...c(o),...c(o+1),.009,P)}for(let o of[-1,1]){let c=1.77+o*.91;n(9.18,.028,c,1.002,.056,.105,jt),n(9.18,.714,c,.972,.068,.128,N),Ri(i*8.44,.432,e+1.67+o*.228,i*8.167,.836,e+1.67+o*.228,.023,E)}yn(i*8.41,0,e+1.67,.45,.085,P),Ze(r(8.41,.49,1.67),.59,.14,.61,N),Ze(r(8.15,.79,1.67),.134,.73,.617,s,!0),yn(i*8.41,.012,e+1.67,.052,.265,jt),n(5.31,1.27,2.37,1.24,2.54,.86,N);for(let o of[-1,1])n(5.31+o*.304,1.26,1.91,.583,2.38,.067,E),n(5.31+o*.105,1.22,1.85,.043,.238,.058,P);for(let o=0;o<3;o++){let c=2.17+o*.52;n(8.91,c,2.707,1.76,.056,.417,E);for(let l of[8.171,9.559])n(l,c-.133,2.879,.077,.294,.083,P),Ri(i*l,c-.245,e+2.866,i*l,c-.031,e+2.567,.021,E);n(8.91,c+.03,2.506,1.76,.033,.019,P);for(let l=0;l<5+(t+o)%6;l++){let h=8.19+l*.123,u=2.198+o*.52,f=.238+.024*((l*t+o)%6);n(h,u+f/2,2.69,.112,f,.299,Ki),n(h,u+f/2,2.535,.118,f+.006,.019,[$,s,Ji,jt][(o+l+t)%4]);for(let d of[.21,.74,.82])n(h,u+f*d,2.523,.076,.009,.006,Ki)}}n(5.8,4.19,0,2.22,.16,.63,E),n(5.8,4.09,0,2,.05,.41,t%2?Ft:nt),n(5.61,1.72,-2.88,1.44,1.32,.08,jt),_n(i*5.61-28,1.72,e+13.17,1.34,1.19,0,(o,c,l)=>{o.fillStyle=["#643e37","#1e3a49","#36565c"][t%3],o.fillRect(0,0,c,l),o.fillStyle="#e4c19b",o.beginPath(),o.arc(213+t*7,187,111,0,rt),o.fill();for(let h=0;h<4;h++){o.fillStyle=["#7b7571","#505864","#283743","#18252d"][h];for(let u=0;u<c;u++)o.fillRect(u,275+h*86+73*Math.sin(u*.008+h+t)+24*Math.cos(u*.026+t),1,l)}},256*4)}function rM(){Ve(0,8.5,38,44,17,.37,E);for(let e of[-1,1]){Ve(e*22,8.5,19,.36,17,38,E),Ve(e*3.46,.012,9,.073,.024,10,re);for(let t=0;t<7;t++){let n=4+t*5.5;Ve(e*21,8.5,n,1.43,17,.83,E),Ve(e*20.21,8.7,n,.14,12,.26,pt),Ve(e*11,15.93,n,22,1.29,.7,E),Ri(e*21,10,n,e*15,16,n,.29,P),Ve(e*11,15.22,n,6,.1,.24,Ft)}for(let t=0;t<5;t++)Ri(e*(6.72+t*.51),10.55,4,e*(6.72+t*.51),10.55,38,.22,t%2?$:E)}for(let{x:e,z:t}of C1){Ve(e,3.92,t,1.58,7.84,3.92,jt);for(let n of[-1,1]){for(let s of[-1,1]){Ve(e+.832*n,3.92,t+s*1.87,.108,7.79,.085,P);for(let r=0;r<6;r++)Ve(e+.898*n,.63+1.31*r,t+s*1.87,.057,.134,.11,re)}for(let s=0;s<18;s++){for(let r=-2;r<=2;r++)Ve(e+.867*n,.35+s*.416,t+r*.52-.19,.024,.228,.482,jt),Ve(e+.885*n,.35+s*.416,t+r*.52-.37,.026,.139,.037,E);Ve(e+.788*n,.35+s*.416,t,.092,.359,3.69,E),Ve(e+.844*n,.35+s*.416,t,.027,.259,3.42,N),Ve(e+.862*n,.35+s*.416,t+1.44,.024,.059,.19,s%7?pt:nt)}n===1&&(Ri(e,7.84,t,e,10.48,t,.182,$),Ve(e,10.44,t,1.29,.42,6,E))}}let i=(e,t,n,s)=>{for(let r=0;r<56;r++){let a=o=>[e*Math.sin(rt*o/56),t,19+e*Math.cos(rt*o/56)];Ri(...a(r),...a(r+1),n,s)}};yn(0,0,19,17,2.76,jt);for(let e=0;e<36;e++){let t=e*rt/36,n=Math.sin(t),s=Math.cos(t);yn(n*3,0,19+s*3,17,.236,E);for(let r=0;r<4;r++)Ve(n*3.32,2.12+r*4,19+s*3.32,.461,3.36,.19,Ji,t),Ve(n*3.45,2.12+r*4,19+s*3.45,.054,2.68,.05,(e+r)%6?pt:nt,t);e%3===0&&(yn(n*4.26,0,19+s*4.26,17,.261,N),Ri(n*4.26,10,19+s*4.26,n*7.3,15.4,19+s*7.3,.194,$))}for(let e of[.35,4,8,12,16])i(4,e,.432,N),i(4.38,e,.118,P),i(4.42,e+.22,.048,pt);i(4.8,1.07,.052,re),i(4.8,.52,.034,E);for(let e=0;e<28;e++)yn(4.8*Math.sin(rt*e/28),0,19+4.8*Math.cos(rt*e/28),1.08,.045,E);wt(-28,3.14,30.48,"AEGIS   /   CORE",4.4,pe,"A03"),Ve(0,3.13,14.61,4.58,1.22,.21,jt)}qt();var xc=class i extends $e{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Kt;let n=this,s=t.color!==void 0?new Ee(t.color):new Ee(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,c=t.shader||i.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,h=new si,u=new F,f=new F,d=new F,m=new We,_=new F(0,0,-1),g=new ot,p=new F,x=new F,y=new ot,M=new We,A=this.camera,C=new Bn(r,a,{samples:l,type:Vs}),S=new zt({name:c.name!==void 0?c.name:"unspecified",uniforms:x0.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});S.uniforms.tDiffuse.value=C.texture,S.uniforms.color.value=s,S.uniforms.textureMatrix.value=M,this.material=S,this.onBeforeRender=function(T,v,b){if(f.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(b.matrixWorld),m.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(m),p.subVectors(f,d),p.dot(u)>0===!0&&this.forceUpdate===!1)return;p.reflect(u).negate(),p.add(f),m.extractRotation(b.matrixWorld),_.set(0,0,-1),_.applyMatrix4(m),_.add(d),x.subVectors(f,_),x.reflect(u).negate(),x.add(f),A.position.copy(p),A.up.set(0,1,0),A.up.applyMatrix4(m),A.up.reflect(u),A.lookAt(x),A.far=b.far,A.updateMatrixWorld(),A.projectionMatrix.copy(b.projectionMatrix),M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),M.multiply(A.projectionMatrix),M.multiply(A.matrixWorldInverse),M.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,f),h.applyMatrix4(A.matrixWorldInverse),g.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let B=A.projectionMatrix;y.x=(Math.sign(g.x)+B.elements[8])/B.elements[0],y.y=(Math.sign(g.y)+B.elements[9])/B.elements[5],y.z=-1,y.w=(1+B.elements[10])/B.elements[14],g.multiplyScalar(2/g.dot(y)),B.elements[2]=g.x,B.elements[6]=g.y,B.elements[10]=g.z+1-o,B.elements[14]=g.w,n.visible=!1;let G=T.getRenderTarget(),W=T.xr.enabled,Z=T.shadowMap.autoUpdate;T.xr.enabled=!1,T.shadowMap.autoUpdate=!1,T.setRenderTarget(C),T.state.buffers.depth.setMask(!0),T.autoClear===!1&&T.clear(),T.render(v,A),T.xr.enabled=W,T.shadowMap.autoUpdate=Z,T.setRenderTarget(G);let Y=b.viewport;Y!==void 0&&T.state.viewport(Y),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return C},this.dispose=function(){C.dispose(),n.material.dispose()}}};xc.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};qt();$t();var Ci=14407623,Xo=4286819,_c=2900810,od=1186075,$i=10137008,mn=(i,e,t,n,s,r)=>D([i,e,t],[i,e+n,t],s,r),oM=new vr([[.132,0],[.169,.002],[.233,.025],[.277,.074],[.292,.113],[.293,.124],[.289,.131],[.279,.133],[.273,.13],[.268,.118],[.258,.089],[.235,.066],[.181,.039],[.085,.023],[.028,.022]].map(([i,e])=>new se(i,e)),48),aM=new Bs(new us([[0,0],[0,.23],[.04,.313],[.155,.348],[.245,.313],[.273,.224]].map(([i,e])=>new F(i,e,0))),26,.021,20,!1);function N1(){R(-39.25,-.156,0,10.5,.28,12.8,N);for(let e=0;e<15;e++)for(let t=0;t<16;t++)R(-34.35-.7*e,-.024,-6+t*.8,.691,.046,.792,(e+t)%2?E:5398112);R(-39.25,3.56,0,10.5,.24,12.8,N),R(-44.5,1.79,0,.21,3.62,12.86,E);for(let e of Tn){R(-39.25,1.8,e*6.4,10.5,3.61,.2,_c),R(-34,1.78,e*4.18,.26,3.6,4.55,E);for(let t of[.21,1.96,2.44,2.71])D([-34,t,6*e],[-44.4,t,6*e],t<2?.05:.09,P);for(let t=0;t<6;t++){let n=-34.095-1.89*t;R(n,1.17,4.8*e,.076,2.12,3.04,Xo);for(let s of[3.33,5.9])mn(n,0,e*s,2.33,.064,$i)}D([-34.14,2.295,3.34*e],[-43.62,2.295,3.34*e],.06,$i),R(-39.2,.01,e*2.87,10.1,.02,.154,N);for(let t=0;t<110;t++)R(-34.33-t*.09,.028,e*2.87,.04,.016,.15,P);for(let t=0;t<3;t++){let n=-35.6-t*3.35;R(n,3.26,e*1.67,2.46,.29,.61,_c),R(n,3.096,e*1.67,2.23,.049,.282,Ft),R(n,3.17,e*4.41,2.97,.38,.83,E);for(let s=0;s<12;s++)R(n-.86+s*.15,2.958,e*4.41,.085,.09,.68,od)}R(-44.05,1.21,e*4.72,.68,2.42,2.86,N);for(let t=0;t<4;t++){R(-43.78,.22+t*.535,e*5.25,.52,.06,1.38,P);for(let n=0;n<4;n++)mn(-43.71,.26+t*.535,e*(4.83+.285*n),.29,.124,t===1?Xo:Ci)}for(let t=0;t<3;t++){let n=(3.69+.261*t)*e;mn(-43.62,.175,n,1.87,.032,P),R(-43.62,.124,n,.29,.223,.195,t?re:Ci)}for(let t=0;t<2;t++){let n=(2.61+t*.425)*e;R(-43.31,.345,n,.402,.69,.396,E),R(-43.31,.698,n,.42,.07,.41,t?Xo:$),R(-43.31,.74,n,.244,.032,.24,od)}R(-44.04,1.47,2.89*e,.533,.72,.482,N),R(-43.834,1.14,2.89*e,.095,.232,.325,Ci)}for(let{s:e,x:t,open:n}of M1){let s=a=>a*e,r=(a,o,c,l,h,u,f)=>R(t+a,o,s(c),l,h,u,f);r(0,.889,5.98,.674,.772,.41,Ci),r(0,1.299,5.94,.142,.039,.087,$i),mn(t,.013,s(5.45),.34,.228,Ci),mn(t,.349,s(5.39),.096,.343,Ci),mn(t,.447,s(5.39),.024,.311,od),mn(t,.471,s(5.39),.013,.233,_c),r(0,.752,5.748,.578,.57,.064,Ci);for(let a of Tn)r(a*.757,1.17,3.32,.366,2.106,.091,_c),r(a*.566,1.178,3.31,.049,2.151,.135,P);n?(r(-.551,1.143,3.881,.067,2.008,1.071,Xo),r(-.495,1.13,4.291,.089,.16,.125,P)):(r(0,1.143,3.315,1.106,2.023,.081,Xo),r(.392,1.151,3.247,.186,.116,.056,$i),r(.393,1.154,3.213,.105,.045,.02,$)),r(.635,1.46,3.246,.098,.128,.048,n?pt:$),r(.887,.854,4.923,.117,.244,.303,E),D([t+.756,.853,s(4.819)],[t+.756,.853,s(5.048)],.112,Ci),r(.65,.754,4.941,.014,.202,.181,Ci),mn(t+.557,.01,s(5.87),.317,.091,_c),mn(t+.557,.304,s(5.87),.32,.019,$i),r(-.616,.227,5.49,.28,.443,.319,N),r(-.616,.456,5.49,.295,.038,.328,P),r(0,3.366,5.33,.582,.097,.166,nt)}let i=new xc(new fn(4.88,1.135),{textureWidth:768,textureHeight:512,clipBias:.003,color:10004908});i.rotation.y=pe/2,i.position.set(-44.318,1.753,0),i.userData.vanity=!0,qe.add(i),R(-44.009,.817,0,.769,.103,4.97,P);for(let e=0;e<6;e++){let t=-2.05+.82*e;ei(oM,[-43.94,.868,t],[.849,1,1.053],Ci,0),mn(-43.94,.871,t,.021,.034,N),mn(-43.94,.892,t,.004,.018,$i);for(let n of[.234,.673,.776])mn(-43.941,n,t,.026,.069,E);mn(-44.227,.869,t,.038,.057,E),ei(aM,[-44.227,.903,t],[1,1,1],$i,0),mn(-44.227,.895,t,.116,.043,$i),mn(-43.954,1.108,t,.038,.028,E),D([-44.227,.965,t],[-44.166,1.032,t+.084],.014,$i),mn(-43.941,.191,t,.624,.058,P),D([-43.94,.191,t],[-44.37,.191,t],.057,E),R(-44.26,1.721,t-.392,.12,1.258,.047,E),R(-44.13,2.41,t,.278,.128,.774,N),R(-43.977,2.41,t,.048,.078,.697,Ft),e%2===0&&(mn(-43.877,.865,t+.401,.224,.065,Xo),mn(-43.877,1.085,t+.401,.061,.021,$i),R(-43.833,1.15,t+.401,.117,.036,.032,Ci))}}qt();$t();var zr=[],F1=[];function O1(i,e,t){let n=qe.children.length,s=zr.length;t(),li();let r=new gt;return r.add(...qe.children.slice(n)),qe.add(r),r.position.set(i.x,e,i.z),r.rotation.y=i.turn?pe/2:0,r.userData.gates=zr.splice(s),r}function yc(i,e,t,n,s,r,a=2,o,c,l=1.26){let h=l>=1.42?1.3:1.21;nh(i,t,e,n,l,!1,h),a/=l;let u=n?pe/2:0,f=(m,_,g=0)=>n?[i+g,_+t,e+m]:[i+m,_+t,e+g],d=(m,_,g,p,x,y,M)=>R(...f(m*l,_*h,g),p*l,x*h,y,M,u);d(0,(4.8/h+2.39)/2,0,a*2,4.8/h-2.39,.32,N);for(let m of[-1,1]){d(m*(a+1.18)/2,1.23,0,a-1.18,2.46,.35,E),d(m*1.237,1.203,0,.092,2.406,.39,re),d(m*1.38,2.06,0,.136,.493,.4,pt);for(let g of[-1,1]){d(m*1.82,1.192,g*.379,1.29,2.38,.041,E),d(m*1.175,1.2,g*.192,.042,2.4,.078,725011),d(m*1.268,1.208,g*.215,.154,2.41,.084,N),d(m*1.298,1.208,g*.26,.031,2.41,.028,P);for(let p of[.21,.48,1.71,2.26])d(m*1.25,p,g*.259,.125,.101,.038,E),D(f(m*1.25*l,p*h,g*.271),f(m*1.25*l,p*h,g*.297),.024,P)}d(0,2.438,m*.223,2.6,.091,.135,E),d(0,2.485,m*.267,1.71,.025,.054,P),wt(...f(0,2.764*h,.19*m),m===1?s:r,1.94*l,u+(m===1?0:pe),o);let _=new gt;_.userData.boundary=c,_.scale.set(l,h,1),_.rotation.y=u,qe.add(_),eh(_,n?-m:m),zr.push({leaf:_,x:i,y:t,z:e,a:m,turn:n})}}function cM(i){for(let e of rh){let t=e*Zs;yc(0,0,t,!0,e?i.id+" "+Nn(e)+"  /  ENTRY":"L1  TRANSFER",e?"STAIRS  /  "+Nn(e):i.name+"  /  STAIRS",2.69,i.id+Nn(e),ah(i,e)[0]),R(1.495,t-.095,0,3.01,.19,5.4,E);for(let n of[-1,1]){R(4.9,t+2.34,n*2.698,9.8,4.8,.197,N),R(1.49,t+1.54,n*2.55,2.9,2.97,.14,E),R(1.5,t+2.63,n*2.37,1.42,.095,.27,n===1?nt:Ft);let s=e-n;wt(1.52,t+1.67,n*2.465,i.id+" "+Nn(e)+"   /   "+(rh.includes(s)?(n<0?"UP ":"DOWN ")+Nn(s):"END"),1.86,n>0?pe:0,i.id+Nn(e))}if(R(9.78,t+2.34,0,.21,4.8,5.4,E),R(9.618,t+3.54,0,.13,.28,4.5,Ft),e<2){R(8.48,t+2.295,0,2.59,.21,5.39,E),R(5.1,t+2.34,0,4.2,4.8,.096,N);for(let n of[-1,1]){let s=n<0?0:Zs;for(let r=0;r<14;r++){let a=t+s-n*(r+1)*Zs/28;R(3.15+r*.3,a-.095,n*1.338,.3,.19,2.61,E),R(3.15+r*.3+n*.114,a+.004,n*1.338,.064,.012,2.51,r%4?P:re)}for(let r of[n*.13,n*2.46]){D([3,t+s+1,r],[7.2,t+3.4,r],.046,re);for(let a=0;a<=4;a++){let o=t+s-n*a*.6;D([3+a*1.05,o-.12,r],[3+a*1.05,o+1,r],.037,P)}}}}else R(4.91,t+4.64,0,9.8,.22,5.4,E);(e===2||e===-4)&&R(3,t+1.48,e===2?-1.35:1.35,.14,2.96,2.7,E)}}function lM(i,e,t){let{x:n,s,zone:r,label:a}=i;w1(i);let o={room:i,mode:"READY"},c=n-s*2.32,l=(u,f)=>[c,u,s*(2-f-.366)];R(...l(1.48,.103),.715,1.004,.062,N);for(let u of[-1,1])for(let f of[1.036,1.924]){let d=m=>[c+.316*u,f,s*(2-m-.366)];D(d(.135),d(.207),.018,P)}for(let u of[-1,1]){let f=d=>[c+u*.039,d,s*1.508];D(f(.429),f(1.016),.024,N);for(let d of[.456,.882,.962])D(f(d),f(d+.043),.033,P)}R(c,.386,s*1.498,.228,.113,.122,E),Ze(l(1.48,.193),.685,.938,.172,N),Ze(l(1.595,.284),.611,.581,.055,1055006),R(...l(1.18,.29),.44,.084,.064,E),R(...l(1.18,.324),.355,.022,.01,P),_n(...l(1.595,.316),.55,.51,s<0?0:pe,(u,f,d)=>{let m=o.mode==="SEALED",_=m?"#ff8665":o.mode==="OPEN"?"#a5f5cb":"#77d5da";u.fillStyle="#07151c",u.fillRect(0,0,f,d),u.fillStyle=_,u.fillRect(53,62,62,14),u.font="bold 56px monospace",u.fillText(r,153,90),u.fillStyle="#ebeee9",u.font="bold 97px sans-serif",u.fillText(a.toUpperCase(),53,270,913),u.fillStyle=_,u.font="bold 109px sans-serif",u.fillText(m?"EMERGENCY":o.mode==="OPEN"?"UNLOCKED":"[ E ]  ACCESS",53,555,908),u.fillRect(53,664,909,5),u.font="bold 59px monospace",u.fillText(m?"FLOOD LOCK":o.mode==="OPEN"?"PASSAGE CLEAR":"ENTRY CONTROL",53,837)},384,!0);let h=zr.length;for(let u of[-1,1])R(n+3.75*u,2.3,s*2,3.5,4.6,.235,E);yc(n,s*2,0,!1,s<0?a.toUpperCase():r,s>0?a.toUpperCase():r,2.04,r.slice(0,3),t,1.42);for(let u of zr.slice(h))u.reader=o;R(n-5.5,2.31,s*9,.207,4.69,14,E),i.annex||R(n,2.31,s*16,11,4.7,.23,N);for(let u of[-1,1]){R(n+u*1.19,.02,s*9,.056,.024,13.54,re);for(let f=0;f<4;f++)D([n+u*(3.6+f*.319),3.83,s*2],[n+u*(3.6+f*.319),3.83,s*16],.097,f===1?$:N);for(let f=0;f<6;f++)R(n+5.32*u,1.92,s*(3.31+f*2.22),.19,3.78,1.988,N)}for(let u=0;u<5;u++){let f=s*(3.23+u*2.79);R(n,4.25,f,10.98,.454,.324,N);for(let d of[-1,1])R(n+d*3.51,3.608,f,1.354,.06,.171,u%2?Ft:nt)}}function hM(i,e){for(let t=0;t<3;t++){let n=-6-t*11,s=_n(n,.004,0,3.54,9,0,(r,a,o)=>{let c=i.id.charCodeAt(0)*99+e*11+t;function l(){return c=Math.imul(c,1664525)+1013904223>>>0,c/4294967296}r.fillStyle="#bcb7a4",r.textAlign="center",r.font="bold 94px Barlow,sans-serif",r.fillText(i.id+Nn(e)+"   /   0"+(t+1),a/2,310),r.lineWidth=12,r.strokeStyle="#bcb7a4";for(let h of[120,173])r.beginPath(),r.moveTo(a/2-108,h+40),r.lineTo(a/2,h),r.lineTo(a/2+108,h+40),r.stroke();for(let h of[45,a-45]){r.fillStyle="#be924c";for(let u=o-168;u<o-35;u+=39)r.fillRect(h-40,u,80,18);for(let u=400;u<o-250;u+=106)r.fillRect(h-4,u,8,33)}r.globalCompositeOperation="destination-out";for(let h=0;h<9200;h++)r.fillRect(a*l(),l()*(h<6e3?340:o),1+l()*6,1+l()*3);r.globalCompositeOperation="source-over",r.strokeStyle="rgba(14,21,24,.22)";for(let h=0;h<48;h++){let u=l()*o,f=a*(.27+.46*(h%2))+l()*37;r.lineWidth=1+l()*5,r.beginPath(),r.moveTo(f,u),r.lineTo(f+l()*9,u+l()*370),r.stroke()}},768);s.rotation.order="YXZ",s.rotation.set(-pe/2,pe/2,0),s.material.transparent=!0,s.material.depthWrite=!1,s.material.opacity=.51}}function uM(){fh(-34,0,34,!1,3,[0,11.5,22.5,34]);for(let i of[-1,1]){R(-17,.007,i*2.425,33.94,.017,.287,1055006);for(let e of[-1,1])R(-17,.02,i*2.425+e*.141,33.94,.028,.019,P);for(let e=0;e<423;e++)R(-.12-e*.08,.014,i*2.425,.033,.019,.26,E);for(let e of[-2.65,-9.34,-13.72,-20.3,-24.65,-31.41]){for(let t of[.18,.31,2.82,2.96])R(e,t,i*2.833,3.17,.095,.096,t<1?N:E);for(let t of[-1,1]){let n=e+1.39*t;R(n,1.46,i*2.84,.094,2.86,.094,N),R(n,1.46,i*2.782,.043,2.86,.045,E);for(let s of[.4,1.34,2.33])D([n,s,i*2.77],[n,s,i*2.74],.022,P)}}for(let e=0;e<11;e++){let t=-1.51-e*3;for(let n=0;n<3;n++){let s=i*(.55+n*.102);for(let r=0;r<10;r++){let a=o=>[t-.21-o*2.58,3.81-(.22+n*.061)*Math.sin(o*pe),s];D(a(r/10),a((r+1)/10),.03,n===1?E:1120026)}}}}}function fM(i,e){let{rooms:t,cuts:n,items:s}=id(i,e);R(-17,-.216,0,34,.3,34,N),R(-17,4.626,0,34,.275,34,N);for(let a=-33;a<0;a+=2)for(let o=-16;o<17;o+=2)R(a,-.054,o,1.98,.104,1.984,E);for(let a of[-33.75,-.25])for(let o of[-1,1])R(a,2.3,o*3,.51,4.6,.25,E);for(let a of[-34,0])for(let o of[-1,1])R(a,2.31,o*10,.243,4.73,14,E);for(let a of[-34,0])for(let o of[-1,1])R(a,2.3,o*2.82,.24,4.6,.52,E);N1(),uM(),hM(i,e),yc(-34,0,0,!0,"WASHROOM","RETURN",3.08,i.id+Nn(e),ah(i,e).at(-1));for(let a of[-1,1])R(-17,.016,a*1.84,33.95,.025,.074,re);for(let a=0;a<11;a++)R(-1.51-a*3,3.98,0,.38,.34,6,E),R(-1.51-a*3,3.745,0,.19,.09,1.62,Ft);let r=ah(i,e);for(let a of n)yc(a.x,0,0,!0,a.label,"RETURN",3,i.id+Nn(e),r.find(o=>o.id===a.zone+"-END"),1.45);li();for(let a of[-1,1]){let o=qe.children.length,c=zr.length;t.forEach((h,u)=>{h.s===a&&lM(h,u,r.find(f=>f.to===h.zone))}),a===1&&t[5].annex&&D1(i,e,yc,r),s.forEach((h,u)=>{let f=t.find(d=>d.zone===h.zone);(f?.s??Math.sign(h.z))===a&&(h.type==="personal"?J0(h):h.type==="partition"?S1(h):q0(h,u,f?.kind,f?.label))}),li();let l=new gt;l.position.z=a,l.add(...qe.children.slice(o)),qe.add(l);for(let h of zr.slice(c))h.bank=a}}var vc,Ii;function B1(){vc=new gt,vc.add(...qe.children.filter(i=>!i.isLight)),qe.add(vc);for(let i of sh)F1.push(O1(i,0,()=>cM(i)))}function U1(i,e,t,n,s){for(let r of i.userData.gates){let a=e-r.x,o=t-(r.bank||0)-r.z,c=Math.hypot(r.turn?a:o,Math.max(0,Math.abs(r.turn?o:a)-r.leaf.scale.x*1.14));r.reader&&(r.reader.mode=oh(r.reader.room,s,e,t-r.bank));let l=r.a*r.leaf.scale.x*(.594+((!r.reader||r.reader.mode==="OPEN"||c<.42)&&Math.abs(n-r.y)<.22?1.22*en.smoothstep(2.19-c,0,.91):0)),h=r.a*r.leaf.scale.x*(.594+1.26*th(r.leaf,(Math.abs(l)/r.leaf.scale.x-.594)/1.22));r.a===1&&i.visible&&hh(r.leaf,(h/r.leaf.scale.x-.594)/1.22),r.leaf.position.set(r.x+(r.turn?0:h),r.y,r.z+(r.turn?h:0))}}function dM(){Ii&&(qe.remove(Ii.group),Ii.group.traverse(i=>{i.userData.sharedDoor||(i.userData.vanity&&i.dispose(),i.geometry&&!i.isInstancedMesh&&i.geometry.dispose(),i.isInstancedMesh?i.dispose():i.material&&(i.material.map&&i.material.map.dispose(),i.material.dispose()))}),Ii=null)}function k1(i,e){let t=i.site,[n,s]=t?nd(t,i.x,i.z):[0,0];vc.visible=!t||i.y===0&&n<2.22,Ws.uniforms.inDeck.value=+!vc.visible;for(let a=0;a<3;a++){let o=sh[a],c=F1[a],[l,h]=nd(o,i.x,i.z);c.visible=!e&&(t?o===t:Math.abs(h)<47&&l<0&&l>-8),c.visible&&U1(c,l,h,i.y)}let r=Math.round(i.y/Zs);if(Ii&&(Ii.s!==t||Ii.k!==r)&&dM(),t&&r&&Math.abs(i.y-r*Zs)<1.31){Ii||(Ii={s:t,k:r,group:O1(t,r*Zs,()=>fM(t,r))});for(let a of Ii.group.children)a.userData.vanity&&(a.visible=n<-31&&Math.abs(s)<7);U1(Ii.group,n,s,i.y-r*Zs,i)}}var qw=yd(H1()),Yw=yd(W1());$t();Wi();qt();Wi();$t();var mM=13292232,Fn=1646888,bc=4286832;function q1(i,e,t){let n=(s,r,a)=>i?[a,r,-s]:[-s,r,a];for(let s=22;s<e;s++){R(...n(s+.5,-.17,0),i?5.6:.98,.34,i?.98:5.6,E);for(let r of[-1,1])R(...n(s+.5,.012,r*1.7),i?.09:.98,.022,i?.98:.09,re),s%2===0&&D(n(s,0,r*2.65),n(s,1.08,r*2.65),.06),s%4===0&&(D(n(s,-5,r*2.45),n(s,0,r*2.45),.2),Ye(...n(s,.42,r*2.53),.3,s%8===0,2))}for(let s of[-1,1]){for(let r of[.55,1.08])D(n(22,r,s*2.65),n(e,r,s*2.65),.05,r>1?re:E);D(n(22,-.46,s*3.2),n(e,-.46,s*3.2),.4,$)}gM(n,i?0:pe/2,t)}function gM(i,e,t){for(let n of[-1,1])D(i(23,0,n*2.48),i(23,4.44,n*2.48),.23,E,!0),Ye(...i(22.8,2.92,n*2.48),.26,!1,3);R(...i(23,3.87,0),e?.35:5.2,1.14,e?5.2:.35,N),wt(...i(22.79,3.87,0),t,4.82,e),wt(...i(23.21,3.87,0),"CENTRAL",4.82,e+pe)}q1(!0,33,"ALPHA");q1(!1,40,"DELTRA");for(let{bounds:[i,e,t,n],ports:s}of ic){let r=(i+e)/2,a=(t+n)/2;R(r,-.28,a,e-i,.4,n-t,N),R(r,4.8,a,e-i,.36,n-t,E);for(let o=i;o<e;o+=2)for(let c=t;c<n;c+=2)R(o+1,-.06,c+1,1.98,.12,1.98,E),i!==80&&i!==64&&(o-i)%6===0&&(c-t)%6===0&&(R(o+1,4.5,c+1,2.2,.28,.65,Fn),Ye(o+1,4.3,c+1,1.95,a>0,4));s.forEach((o,c)=>{let l=c<2,h=[i,e,t,n][c],u=l?t:i,f=l?n:e,d=(m,_)=>l?[h,_,m]:[m,_,h];for(let[m,_]of o===null?[[u,f]]:[[u,o-2],[o+2,f]])if(!(_<=m)){R(...d((m+_)/2,2.4),l?.29:_-m,4.8,l?_-m:.29,E);for(let g of[.26,3.6,4.08])D(d(m,g),d(_,g),.21,g===3.6?E:N);for(let g=m+.38;g<_;g+=2)R(...d(g,2.3),l?.55:.21,4.6,l?.21:.55,N)}})}qe.add(new za(12576500,5596528,1.33));var Y1=new Tr(16182223,2.1);Y1.position.set(7,11,5);qe.add(Y1);var j1=[];function Js(i,e,t,n,s,r,a,o){let c=new $e(new un(s,r,a),new Qt({color:o,roughness:.53,metalness:.26}));return c.position.set(e,t,n),i.add(c),c}for(let[i,e,t,n,s]of D0){let r=s1(i,e),a=r===1?1:1.22;nh(i,0,e,t,r,i===64&&e===0,a);let o=kf.find(h=>h.x===i&&h.z===e);if(o){let h=o.s,u=i-h*1.67*r;R(u,1.43,e-h*.531,.547,.768,.155,N),R(u,1.176,e-h*.615,.323,.039,.027,P),_n(u,1.52,e-h*.613,.477,.466,h>0?pe:0,(f,d,m)=>{f.fillStyle="#071820",f.fillRect(0,0,d,m),f.fillStyle=o.state==="SEALED"?"#ff896d":"#96e9e4",f.font="bold 94px monospace",f.fillText(o.zone,61,196),f.fillRect(61,286,898,12),f.font="bold 132px sans-serif",f.fillText(o.state==="OPEN"?"UNLOCKED":o.state==="SEALED"?"FLOOD LOCK":"[ E ] ACCESS",61,638,882)},384,!0)}let c=t?pe/2:0,l=e===-53||e===-24||e===-20||i===93&&e===-10?3.22:2.43;R(i,(5+2.42*a)/2,e,l*2,5-2.42*a,.65,N,c);for(let h of[-1,1]){let u=h*(l+1.175*r)/2;R(i+(t?0:u),1.29*a,e+(t?u:0),l-1.175*r,2.58*a,.56,N,c)}for(let h of[-1,1]){let u=t?0:h*1.67*r,f=t?h*1.67*r:0;for(let m of[-1,1])R(i+(t?m*.384:h*1.84*r),1.205*a,e+(t?h*1.84*r:m*.384),1.28*r,2.41*a,.045,N,c);R(i+u,1.65,e+f,1.03*r,3.3,.72,E,c),R(i+u,1.66,e+f,.083,3.32,.79,E,c),Ye(i+u,2.51*a,e+f,.3,!1,2),wt(i+(t?h*.352:0),2.85*a,e+(t?0:h*.352),h===1?n:s,1.73*r,c+(h===1?0:pe),zf(i,e)?i===0?"A1":"D1":void 0);let d=new gt;qe.add(d),d.rotation.y=c,d.scale.set(r,a,1),eh(d,h),j1.push({leaf:d,x:i,z:e,s:h,turn:t,room:o})}}function Z1(i){for(let{leaf:e,x:t,z:n,s,turn:r,room:a}of j1){a&&(a.state=oh(a,i,i.x,i.z));let o=s*(.59+1.18*en.smoothstep((r&&n===0||!r&&t===0?3.8:5.3)-Math.hypot(i.x-t,i.z-n),0,2.1)),c=a&&a.state!=="OPEN"&&Math.abs(i.z-n)>=.53||zf(t,n)||t===64&&n===0&&(!i.suited||i.travel||i.trip)?s*.59:o,l=s*(.594+1.26*th(e,(Math.abs(c)-.59)/1.18));s===1&&!i.site&&hh(e,(l-.59)/1.18);let h=l*e.scale.x;e.position.set(t+(r?0:h),0,n+(r?-h:0))}}function X1(i,e,t,n,s=0,r=!1){let a=_n(i,e,t,n,n*.56,s,(o,c,l,h)=>{o.fillStyle="#081e26",o.fillRect(0,0,c,l),o.fillStyle="#63c6c6",o.fillRect(0,0,c,68),o.fillStyle="#0b2228",o.font="35px Barlow, sans-serif",o.fillText(r?"AMRITA    /    BATHYMETRY":"AMRITA    /    ACOUSTIC ARRAY",20,48),o.strokeStyle="#234450",o.lineWidth=2;for(let f=0;f<22;f++)o.beginPath(),o.moveTo(f*36,82),o.lineTo(f*36,l),o.stroke();for(let f=0;f<13;f++)o.beginPath(),o.moveTo(12,90+f*36),o.lineTo(756,90+f*36),o.stroke();for(let f=0;f<19;f++){o.strokeStyle=f===9?"#ffb362":"#69dede",o.lineWidth=f===9?6:2,o.beginPath();for(let d=0;d<420;d++){let m=d*rt/419,_=(f+3)*(10+Math.sin(m*5+f*.11+h)+Math.cos(m*3)*2),g=r?385+1.48*_*Math.cos(m):20+d*1.72,p=r?318+_*Math.sin(m):129+f*20+Math.sin(d*.06+f*.2-h*3)*13+Math.sin(d*.2-h*5)*(7+3*Math.sin(h+f));o.lineTo(g,p)}o.stroke()}for(let f=0;f<10;f++)o.fillStyle=f%4?"#5fc3bf":"#fba64b",o.fillRect(785,95+f*46,144-f*10+32*Math.cos(h*2+f),11),o.fillStyle="#466573",o.fillRect(785,112+f*46,191,7);let u=20+(h%4+4)%4*180;o.fillStyle="#72f5ef55",o.fillRect(u,85,4,443)},1024,!0);r&&(a.rotation.x=-pe/2)}function xM(i,e,t){let n=t==="chart"||t==="decon";if(R(i,.44,e,n?2.8:3.6,.88,1.15,N),R(i,.92,e,n?4:3.9,.14,1.63,P),t==="chart"){R(i,1,e,3.3,.05,1.54,Fn),X1(i,1.035,e,2.65,0,!0);for(let s of[-1,1])D([i+s*1.8,.97,e],[i+s*1.8,4.6,e],.047,N),Ye(i+s*1.7,2.84,e,.42,!1,3)}if(t==="decon"){let s=i>-60;for(let r of[-1,1]){let a=i+r*1.73;D([a,.99,e],[a,2.46,e],.062,E),R(a,1.16,e,.23,.31,.21,re)}if(R(i,2.45,e,3.72,.19,.43,N),Ye(i,2.31,e,1.17,!1,2),s){R(i,1,e,3.17,.05,1.24,Fn);for(let r=-15;r<=15;r++)R(i+r*.099,1.033,e,.035,.038,1.21,E);for(let r of[-1,0,1])D([i+r,2.41,e],[i+r,2.13,e],.058,P),D([i+r,2.13,e],[i+r,2.05,e],.144,N),D([i+r,1.05,e],[i+r,1.45,e],.21,E),D([i+r,1.45,e],[i+r,1.52,e],.237,$)}else{let r=e>0?-1:1;R(i,1.48,e-.066*r,1.612,.941,.121,Fn),R(i,1.006,e,1.41,.039,.348,E);for(let a of[-1,1]){for(let o=0;o<4;o++)R(i+a*.783,1.24+o*.136,e-.002*r,.027,.066,.018,P);R(i+a*.62,1.951,e,.256,.036,.176,N)}X1(i,1.48,e,1.52,e>0?pe:0),R(i,1.48,e+(e>0?.04:-.04),1.59,.96,.07,N);for(let a of[-1,1])for(let o=0;o<3;o++){let c=i+a*1.27,l=e+.42*(o-1);D([c,1,l],[c,1.58,l],.143,bc),D([c,1.58,l],[c,1.64,l],.106,P)}}}if(t==="scope"){let s=e===-48?-1:1;for(let r of[-1,1]){let a=i+r*.94;R(a,1.51,e-s*.48,1.86,1.11,.18,N),R(a,1,e+.23*s,1.54,.078,.55,Fn);for(let o=0;o<12;o++)for(let c=0;c<3;c++)R(a+o*.111-.63,1.05,e+s*(.06+c*.13),.091,.055,.1,o===11?re:P)}}}for(let[i,e,t]of Nr)if(!(i==="suit"||i==="work"||i==="winch"))if(i==="bunk")for(let n of[.43,1.86]){R(e,n,t,2.93,.16,1.54,E),R(e,n+.18,t,2.79,.22,1.41,bc),R(e-1,n+.36,t,.56,.16,1.12,mM);for(let s of[-1,1])D([e+s*1.41,0,t+.72],[e+s*1.41,3.4,t+.72],.057,P);Ye(e-1,n+.81,t-.65,.38,!0,1.3)}else if(i==="tools"){R(e,.53,t,5.95,1.06,1.85,N),R(e,1.1,t,6,.12,1.9,P),R(e,1.86,t-.72,5.96,1.56,.15,E);for(let n=0;n<12;n++){let s=e-2.64+.48*n;D([s,1.55,t-.53],[s,2.12,t-.53],.045,P),R(s,1.65,t-.53,.128,.32,.14,n%2?$:N),D([s-.11,2.12,t-.53],[s+.11,2.12,t-.53],.08,Fn)}Ye(e,2.71,t-.61,4.5)}else xM(e,t,i);var Qi=new gt;qe.add(Qi);for(let i of[-1,1]){for(let e of[7,10.22])D([e,-52,i*1.69],[e,6,i*1.69],.145,E),Js(Qi,e,1.58,i*1.44,.13,3.4,.13,6650240);for(let e of[.18,.62,1.09,2.77])Js(Qi,8.6,e,i*1.42,3.4,.087,.09,11237689);Js(Qi,8.6,2.88,i*1.12,2.43,.065,.08,11403263);for(let e of[0,-48])D([10.42,e,i*1.02],[10.42,e+3.44,i*1.02],.09,re),D([10.4,e+1,i*1.04],[11.35,e+1,i*1.04],.054,re),Ye(10.53,e+2.1,i*1.03,.23,!0,2)}for(let i of[0,-48])R(10.94,i-.13,0,1.18,.26,2.14,E),R(10.43,i+3.24,0,.27,.72,2.89,N),R(10.48,i+1.3,.989,.21,.39,.21,N),Ye(10.61,i+1.34,.99,.1,!0,.55);R(8.6,6,0,4,.44,4,E);for(let i of[7.42,9.78])D([i,6,1.56],[i,-52,1.56],.045,N);Js(Qi,8.6,-.19,0,3.58,.37,3.1,4345685);Js(Qi,8.6,3.02,0,3.53,.23,3.1,2635584);for(let i=0;i<17;i++)Js(Qi,7+i*.2,.006,0,.034,.014,2.9,1648683);for(let i of[.15,.58,1.05,2.38])Js(Qi,6.97,i,0,.115,.1,3,11040054);var _M=e1(Qi);function K1(){Qi.position.y=In.y;for(let[i,e]of $1)e.position.y=i+(In.y===i?2.67-1.63*In.gate:1.04);_M()}var gh=document.createElement("canvas");gh.width=gh.height=128;var ad=gh.getContext("2d");ad.filter="blur(12px)";ad.fillStyle="#000";ad.fillRect(21,21,86,86);var yM=new Jt({map:new oi(gh),transparent:!0,opacity:.84,depthWrite:!1});for(let[,i,e,t,n]of[...Nr,...N0,...Fo.map(([s,r])=>["rack",s,r,1.18,1.54])]){let s=new $e(new fn(t*1.76,n*2.2),yM);s.position.set(i,.008,e),s.rotation.x=-pe/2,qe.add(s)}for(let{bounds:[i,e,t,n],ports:s}of ic){for(let r=i+2;r<e;r+=4){R(r,4.56,(t+n)/2,.32,.41,n-t,N);for(let a=t+2;a<n;a+=4)R(r,4.31,a,.53,.18,.83,E)}for(let r=0;r<3;r++)for(let a of[t+1.8+r*.38,n-1.8-r*.38]){D([i,4.12,a],[e,4.12,a],r===1?.17:.104,r===1?$:N);for(let o of[-1,1]){let c=o===1?i:e,l=(u,f,d,m)=>D([c+o*u,4.12,a],[c+o*f,4.12,a],d,m),h=r===1?.17:.104;l(.09,.31,h+.057,N),l(.31,.376,h+.045,P),l(.376,.48,h+.022,Fn)}for(let o=i+2;o<e;o+=4)D([o,4.12,a],[o+.12,4.12,a],.195,P)}for(let r of[.15,.81,2.98])for(let a=0;a<4;a++){let o=a<2?[i+.33,e-.33][a]:[t+.33,n-.33][a-2],c=a<2?t:i,l=a<2?n:e;for(let h=c;h<l;h++)s[a]!==null&&Math.abs(h+.5-s[a])<2.4||i===80&&a===2&&h>=90||(a<2?R(o,r,h+.5,.11,.11,1,N):R(h+.5,r,o,1,.11,.11,N))}}for(let i of[-1,1]){R(-5+i*1.8,1.42,-48,.634,.495,.736,N),R(-5+i*1.8,1.68,-48,.64,.042,.742,P),R(-5+i*1.8,4.48,-47.84,.674,.323,.648,N);for(let e=0;e<3;e++){let t=n=>[-5+i*1.8+Math.sin(4*n+e)*.21,4.38-n*2.77,-48+.16*e+Math.sin(5*n)*.21];for(let n of[0,1]){let[s,r,a]=t(n);D([s,r-.09,a],[s,r+.14,a],.044,E)}for(let n=0;n<16;n++)D(t(n/16),t((n+1)/16),.026,Fn)}}for(let i of[-69.47,-50.53])for(let e of[-4,4]){R(i,1.1,e,.42,2.2,2.3,bc);for(let t=0;t<4;t++)R(i,1.1,e-.9+t*.6,.52,2.07,.55,E)}wt(76.19,1.68,-3.57,"ALPHA   \u2192",1.5,pe/2);for(let i=0;i<96;i++){let e=rt*i/96;R(17.28*Math.cos(e),.026,17.28*Math.sin(e),.081,.024,1.11,re,-e)}function J1(i,e,t,n){let s=(a,o,c)=>[i+a,o,e+n*c];R(...s(0,.941,0),t,.092,1.32,P),R(...s(0,1.84,.54),t,.052+1.8,.14,N),R(...s(0,2.71,.13),t,.14,.97,E),Ye(...s(0,2.59,-.23),t*.57,n<0,3),vs(...s(0,2.51,-.23),1.67,1.43,n<0);for(let a of[-1,1]){let o=a*t*.33;for(let c of[-1,1]){let l=o+c*t*.118;D(s(l,.003,-.513),s(l,.067,-.513),.093,Fn),D(s(l,.056,-.513),s(l,.122,-.513),.069,E),D(s(l,.94,-.674),s(l,.94,-.656),.019,N)}R(...s(o,.841,-.612),t*.273,.046,.071,Fn),D(s(a*t*.47,3.72,.36),s(a*t*.47,4.58,.36),.074,E);for(let c of[1.026,2.49,3.79,4.42])D(s(a*t*.47,c-.037,.36),s(a*t*.47,c+.037,.36),.114,P);R(...s(o,.47,0),t*.31,.91,1.18,N);for(let c=0;c<4;c++)R(...s(o,.18+c*.2,-.601),t*.29,.171,.04,c===3?bc:E),R(...s(o,.22+c*.2,-.638),t*.16,.035,.06,P);D(s(a*t*.47,1,.36),s(a*t*.47,3.85,.36),.072,$)}R(...s(-.19*t,1.82,.31),t*.41,t*.223,.27,E),di(...s(-.19*t,1.82,.159),t*.37,-n,i===72.7?"ROV LINK":i===82.45?"SERVO":i===78.6?"COMMS":"DRIVE",Math.floor(i)%11);let r=t*.11+.45-.23;R(...s(r,1.026,.02),1.166,.081,.246,Fn),R(...s(r,1.071,.02),1.127,.022,.218,E);for(let a=0;a<6;a++){let o=t*.11+a*.18;D(s(o,1.51,.36),s(o,2.34,.36),.035,P),R(...s(o,2.325,.382),.118,.122,.193,N);for(let h of[1.822,2.257])D(s(o,h-.019,.36),s(o,h+.019,.36),.054,P);R(...s(o,1.65,.29),.113,.26,.14,a%2?bc:$);let c=o-.23;D(s(c,1.08,.02),s(c,1.115,.02),.066,P),D(s(c,1.115,.02),s(c,1.175,.02),.041,Fn),D(s(o,1.47,.29),s(o,1.55,.29),.047,E);let l=h=>{let u=h*h*(3-2*h);return s(o-.23*u,1.51-.36*h,.29-.27*u-.062*Math.sin(pe*h)**2)};for(let h=0;h<10;h++)D(l(h*.1),l((h+1)*.1),.022,a%3?Fn:re)}for(let a=0;a<3;a++){let o=t*.35-a*.31;D(s(o,1,-.35),s(o,1.28-a*.061,-.35),.121,N);let c=1.28-a*.061;D(s(o,.987,-.35),s(o,1.011,-.35),.144,Fn),D(s(o,c-.011,-.35),s(o,c+.014,-.35),.096,E),D(s(o,c+.014,-.35),s(o,c+.018,-.35),.064,Fn);for(let l=0;l<6;l++){let h=o+.079*Math.sin(l*pe/3),u=-.35+.079*Math.cos(l*pe/3);D(s(h,c+.012,u),s(h,c+.02,u),.008,P)}for(let l of[1.033,1.24-a*.061])D(s(o,l,-.35),s(o,l+.027,-.35),.146,P)}R(...s(-t*.24,1.04,-.34),.82,.095,.38,vM);for(let a=0;a<9;a++)R(...s(-t*.24-.32+.08*a,1.096,-.34),.054,.023,.23,a%4?E:$)}var vM=1647915;for(let[i,e,t,n]of Nr)i==="work"&&e!==67&&e!==92.5&&J1(e,t,n,1);for(let i of[-1,1])for(let e of[78.6,82.6,86.6])(i<0?e===86.6:e===78.6)&&J1(e,i*8.91,3.89,i);for(let i=0;i<2;i++){let e=67+i*2;R(e,.32,7.9,.36,.64,1.81,$),R(e,1.02,7.9,.21,1.01,1.05,E),D([e-.09,1.12,7.9],[e+.09,1.12,7.9],.83,E),D([e-.31,1.12,7.9],[e+.31,1.12,7.9],.28,$)}for(let i=0;i<23;i++)D([67.1+i*.078,1.12,7.9],[67.17+i*.078,1.12,7.9],.612,i%4?N:E);D([65.1,3.62,7.9],[75,3.62,7.9],.18,re,!0);for(let i of[68,72])Ye(i,3.34,7.9,1.8,!1,5),vs(i,3.24,7.9,3.26,1.7,!1);wt(95.79,1.61,0,"\u2190  ALPHA     SUIT  \u2192",1.93,-pe/2);var $1=[];for(let i of[0,-48])$1.push([i,Js(qe,10.58,i+1,0,.12,.16,1.94,13736518)]);for(let i of[-1,1]){for(let e=-51;e<5;e+=4)D([7,e,i*1.88],[10.22,e,i*1.88],.096,E,!0),D([7,e,i*1.88],[10.22,e+4,i*1.88],.076,P,!0);D([8.6,6,i*1.72],[8.6,-52,i*1.72],.044,N);for(let e of[1.52,1.68])D([8.6,5.45,i*e],[8.6,5.45,i*(e+.13)],.46,$);D([7,5.19,i*1.72],[10.22,5.19,i*1.72],.14,E,!0)}qt();$t();Wi();ec();var xh=new gt;Gs||qe.add(xh);function Q1(i){let e=[];if(i)for(let[r,a]of[[56,3.2],[48,-3.4],[31,3.28],[-28,3.2],[3,-29],[12,6],[-11,-5]])for(let o=0;o<68;o++)e.push(r+yt()*.45,yt()*14,a+yt()*.6);else for(let r=0;r<28e3;r++)e.push(yt()*110-50,yt()*64-4,yt()*84-48);if(!i)for(let r=0;r<2600;r++)e.push(yt()*28-14,yt()*56-54,yt()*28-14);let t=new Nt;t.setAttribute("position",new at(e,3));let n=new zt({uniforms:{time:{value:0},gas:{value:+i}},transparent:!0,depthWrite:!1,blending:ks,vertexShader:`uniform float time,gas;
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
 }`,fragmentShader:`uniform float gas; varying float visibility;
 void main(){
 vec2 uv=gl_PointCoord-.5;float d=length(uv)*2.;
 float a=gas>.5?(.64*smoothstep(.5,.9,d)+.9*(1.-smoothstep(0.,.16,length(uv+vec2(.19,.22))))):.67;
 gl_FragColor=vec4(.55,.86,.89,visibility*a*(1.-smoothstep(.78,1.,d)));
 }`}),s=new xr(t,n);s.frustumCulled=!1,xh.add(s)}Q1(!0);Q1(!1);function eg(i,e){let t=!Gs&&!i.site&&(i.travel?i.y<-2.6:i.y<-2.6||!Vf(i.x,i.z));Ws.uniforms.wet.value=+t,xh.visible=t;for(let n of xh.children)n.material.uniforms.time.value=e;return qe.fog.density=Gs?.0018:t?.024:.006,t}n1.forEach(q0);i1.forEach(J0);E1();li();B1();var qo=new Kt(52,16/9,.055,670);_1(qo);var vh=new b0({antialias:!0,preserveDrawingBuffer:!0});vh.setSize(1280,720,!1);var MM=Wm(vh);document.body.append(vh.domElement);qe.background=new Ee(795436);qe.fog=new ya(795436,.017);var bM=await new w0().loadAsync("./assets/cyber-wall-pipe-duct-kit/cyber-wall-pipe-duct-kit.glb"),tg={};for(let i of bM.scene.children){let e=i.name.split("_")[0];(tg[e]??=new gt).add(i.clone())}var Yo=new gt;Yo.rotation.y=Math.PI;Yo.position.set(89.36,0,21.854);qe.add(Yo);function mi(i,e,t,n,s,r=0,a=1,o=1){let c=tg[i].clone();c.scale.set(a,o,1),c.rotation.z=r,c.position.copy(new F(e,t,0).sub(new F(n*a,s*o,0).applyQuaternion(c.quaternion))),Yo.add(c)}mi("PE",-.62,2.26,-1.85,1.05);mi("PS",-.27,2.71,-2.5,.85,-Math.PI/2,1,.68);mi("PE",.76,2.26,-1.85,1.05,0,-1);mi("PS",-.62,1.26,-2.5,.85);mi("PV",.76,1.58,-.4,1.01);mi("PT",.76,.98,-1.15,1.05,0,-1);mi("PS",-.62,.98,-2.5,.85,0,1,.28);mi("PS",.46,1.28,-2.5,.85,Math.PI/2,1,.61);mi("DS",3.56,.98,.4,.85);mi("DB",3.56,1.98,1.2,1);mi("VH",4.39,1.479,2.1,1.35);mi("EO",4.39,1.479,2.85,1.35);function As(i,e,t,n,s,r,a=3754317){let o=new $e(new un(n,s,r),new Qt({color:a,metalness:.38,roughness:.54}));o.position.set(i,e,t),Yo.add(o)}for(let i of[-.62,.76])As(i,.932,.096,.213,.127,.192),As(i,.982,.13,.148,.041,.14,2239021);As(-.252,1.28,.098,.217,.227,.196);As(-.252,1.28,.201,.179,.186,.017,2107434);As(3.56,.94,.195,.433,.121,.39);As(3.56,.97,.196,.451,.04,.394,2238764);As(4.22,2.53,.194,.418,.52,.388);As(4.22,2.53,.392,.359,.445,.02,1648172);for(let i=0;i<8;i++)As(4.22,2.35+i*.05,.417,.314,.019,.044);var SM={wide:[87.87,1.68,16.08,87.39,1.42,21.7],valve:[89.43,1.68,19.23,89.34,1.83,21.69],duct:[85.22,1.68,19.19,85.39,1.85,21.7]},_h=new Map;window.compare=(i,e)=>{let t=i+e;if(!_h.has(t)){let[n,s,r,a,o,c]=SM[i],l={x:n,y:0,z:r};qo.position.set(n,s,r),qo.lookAt(a,o,c),y1(l,0),Z1(l),K1(),eg(l,0),Jm(qo),k1(l,!1),Gm(qe,qo),Yo.visible=e,MM.render(qe,qo),_h.set(t,vh.domElement.toDataURL("image/png"))}return document.querySelector("img").src=_h.get(t),_h.get(t)};var cd=document.querySelector("select"),ld=document.querySelector("button"),yh=!0;function hd(){window.compare(cd.value,yh),ld.textContent=yh?"\uBC30\uCE58 \uD6C4 \xB7 \uD074\uB9AD\uD558\uC5EC \uC774\uC804 \uBCF4\uAE30":"\uBC30\uCE58 \uC804 \xB7 \uD074\uB9AD\uD558\uC5EC \uC774\uD6C4 \uBCF4\uAE30"}ld.onclick=()=>{yh=!yh,hd()};cd.onchange=hd;hd();ld.disabled=cd.disabled=!1;
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
