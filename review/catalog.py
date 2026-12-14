"""Compare actual primitive transforms without paint, serials or placement."""
from playwright.sync_api import sync_playwright
import subprocess,shutil
source="""
import {batches} from './seabed/kit.js';
import {device} from './seabed/plant.js';
import {sites,levels,getPlan} from './seabed/decks.mjs';
const shapes=new Set(), heads=new Set();
let total=0;
for(const s of sites)for(const k of levels)for(const r of getPlan(s,k).rooms)for(const spec of r.kits){
 batches.clear();
 device(spec,0,0,0,[0,0,1],1);
 const pieces=[];
 for(const {geo,items} of batches.values())for(const [matrix] of items){
 if(!matrix.elements.every(Number.isFinite))throw Error('Invalid transform');
 pieces.push(geo.type+matrix.elements.map(x=>Math.round(x*10000)).join(','))
 }
 shapes.add(pieces.sort().join('|'));
 heads.add(spec.part);total++;
}
window.counts=[total,heads.size,shapes.size]
"""
js=subprocess.check_output(['node_modules/.bin/esbuild','--bundle','--loader=js'],input=source.encode()).decode()
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox'])
    page=browser.new_page()
    page.evaluate('()=>{'+js+'}')
    counts=page.evaluate('counts')
    print('placements, heads, distinct assemblies:',counts)
    assert counts[1]==56 and counts[2]>=3000
    browser.close()
