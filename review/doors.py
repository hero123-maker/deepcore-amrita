"""Check the rendered bulkhead geometry independently of movement bounds."""
from playwright.sync_api import sync_playwright
import subprocess,shutil
source="""
import {scene,flush} from './seabed/kit.js';
import './seabed/station.js';
import {doors} from './seabed/habitat.js';
import {portals} from './seabed/layout.mjs';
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
for(const [x,z,turn] of portals){
 doors({x,z,suited:true});
 scene.updateMatrixWorld(true);
 const boxes=walls.filter(b=>b.distanceToPoint(new T.Vector3(x,1,z))<5);
 for(const item of scene.children)if(item.isGroup&&item.position.distanceTo(new T.Vector3(x,0,z))<2.1)boxes.push(new T.Box3().setFromObject(item));
 for(let h of [.17,1,1.68,2.25,2.63,4.25]){
 for(let i=-47;i<=47;i++){
 const u=i*.05,p=new T.Vector3(x+(turn?0:u),h,z+(turn?u:0));
 if(h<2.42 && Math.abs(u)>1.05 && Math.abs(u)<1.18)continue;
 const covered=boxes.some(b=>b.containsPoint(p));
 if(covered!==(h>2.42||Math.abs(u)>1.15))window.gaps.push([x,z,h,u])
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
    print("All door frames checked at six heights")
    browser.close()
