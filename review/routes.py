"""Advance the bundled browser controls with a deterministic clock.
Only replace the WebGL draw call between stops. Never assign the player pose.
"""
import re, shutil
from pathlib import Path
from playwright.sync_api import sync_playwright

html=Path("Habitat.html").read_text()
html,n=re.subn(r'(\w+\.render\(\w+,(\w+)\))}onresize=',r'(window.eye=\2.position.toArray(),window.paint&&\1)}onresize=',html)
assert n==1
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox','--enable-unsafe-swiftshader'])
 page=b.new_page(viewport={'width':360,'height':216})
 page.set_default_timeout(120000)
 page.route('**/*',lambda route:route.fulfill(content_type='text/html',body=html))
 page.add_init_script('window.requestAnimationFrame=f=>window.tick=f')
 page.goto('http://localhost:4180/#deltra')
 page.evaluate('window.now=performance.now()+160;tick(now)')
 page.keyboard.down("Shift")
 def run(key,distance):
  page.keyboard.down(key)
  page.evaluate("""ms=>{while(ms>0.000001){let d=Math.min(ms,100);tick(now+=d);ms-=d}}""",1000*distance/7)
  page.keyboard.up(key)
 def stop(label,x,z,y=0,draw=False):
  if draw:page.evaluate("window.paint=true;onresize();document.querySelector('canvas').toDataURL();window.paint=false")
  pos=page.evaluate("eye")
  print(label,[round(k,3) for k in pos],flush=True)
  assert all(abs(v-w)<.005 for v,w in zip(pos,[x,y+1.68,z]))
 stop("Deltra",-60,0)
 run("d",53);run("s",60);stop("Alpha",0,-53,draw=True)
 run("s",93);run("a",53);stop("Berta",93,0)
 run("w",33);stop("Lock",60,0)
 run("w",42);stop("Derrick",18,0,draw=True)
 run("w",9);stop("Lift",9,0)
 page.keyboard.press("e")
 page.evaluate("for(let i=0;i<121;i++)tick(now+=100)")
 stop("Docked",9,0,-48)
 run("s",4.6);run("a",4);run("w",1.6);run("a",4);run("w",3);run("a",3);run("w",2)
 stop("Work deck",7,11,-48,True)
 b.close()
