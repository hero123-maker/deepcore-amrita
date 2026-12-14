"""Check the rendered bulkhead geometry independently of movement bounds."""
from playwright.sync_api import sync_playwright
import subprocess,shutil
source="""
import {scene,flush} from './seabed/kit.js';
import './seabed/station.js';
import {fitLeaf,engage} from './seabed/bulkhead.js';
import {doors} from './seabed/habitat.js';
import {portals,sealedSpoke,portalScale} from './seabed/layout.mjs';
import * as T from 'three';
flush();
const walls=[], m=new T.Matrix4();
for(const item of scene.children){
 if(!item.isInstancedMesh || item.geometry.type!=='BoxGeometry')continue;
 item.geometry.computeBoundingBox();
 for(let i=0;i<item.count;i++){
 item.getMatrixAt(i,m);
 walls.push(item.geometry.boundingBox.clone().applyMatrix4(m))
 }
}
window.gaps=[];
// Sample both hands in both directions. No lateral movement while the
// lower shoe is still below the crest of the receiver.
for(const hand of [-1,1]){
 const leaf=new T.Group();
 fitLeaf(leaf,hand);
 const [body,shoe]=leaf.children.map(o=>o.geometry.boundingBox);
 if(body.max.z-body.min.z<.366)window.gaps.push("leaf depth");
 for(let j=0;j<=200;j++){
  const t=1-Math.abs(100-j)/100;
  const travel=engage(leaf,t);
  const low=shoe.min.y+leaf.children[1].position.y;
  if(travel>0 && low<.115)window.gaps.push(["shoe contact",hand,t,low]);
  if(t===0 && low>.05)window.gaps.push("unseated");
  if(t===1 && Math.min(Math.abs(hand*1.854+body.min.x),Math.abs(hand*1.854+body.max.x))<1.15)window.gaps.push("obstructed");
 }
}
// Sample actual slabs, independent of walkable regions. Leave the moving carrier pit free.
for(const v of [-.7,0,.7]){
 for(let i=0;i<100;i++){
 const f=(i+.5)/100;
 for(const p of [new T.Vector3(-50+10*f,-.1,v),new T.Vector3(v,-.1,-43+10*f),new T.Vector3(64+4*f,-.1,v)])
 if(!walls.some(b=>b.containsPoint(p)))window.gaps.push(p.toArray());
 }
 const pit=new T.Vector3(62,-.1,v);
 if(walls.some(b=>b.containsPoint(pit)))window.gaps.push(pit.toArray());
}
for(const [x,z,turn] of portals){
 const scale=portalScale(x,z),sy=scale===1?1:1.22;
 doors({x,z,suited:true});
 scene.updateMatrixWorld(true);
 const boxes=walls.filter(b=>b.distanceToPoint(new T.Vector3(x,1,z))<5);
 for(const item of scene.children)if(item.isGroup&&item.position.distanceTo(new T.Vector3(x,0,z))<2.6)boxes.push(new T.Box3().setFromObject(item));
 for(let h of [.17,1,1.68,2.25,2.63,3.14,4.25]){
 for(let i=-47;i<=47;i++){
 const u=i*.05,p=new T.Vector3(x+(turn?0:u),h,z+(turn?u:0));
 if(h<2.42*sy && Math.abs(u)>1.05*scale && Math.abs(u)<1.18*scale)continue;
 const covered=boxes.some(b=>b.containsPoint(p));
 if(covered!==(sealedSpoke(x,z)||h>2.42*sy||Math.abs(u)>1.15*scale))window.gaps.push([x,z,h,u])
 }
 }
}
"""
js=subprocess.check_output(['node_modules/.bin/esbuild','--bundle','--loader=js'],input=source.encode()).decode()
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox'])
    page=browser.new_page()
    page.evaluate('()=>{'+js+'}')
    gaps=page.evaluate('gaps')
    assert not gaps,(len(gaps),gaps[:8])
    print("Both lock strokes, open clearance and seven frame heights checked")
    browser.close()
