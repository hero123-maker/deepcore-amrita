"""Advance the bundled browser controls with a deterministic clock.
Only replace the WebGL draw call between stops. Never assign the player pose.
"""
import re, shutil
from pathlib import Path
from playwright.sync_api import sync_playwright

html=Path("Habitat.html").read_text()
html,n=re.subn(r'(![\w$]+&&![\w$]+\?[\w$]+\.render\([\w$]+,([\w$]+)\):[\w$]+\.render\([\w$]+,[\w$]+\))}onresize=',r'(window.eye=\2.position.toArray(),window.paint&&(\1))}onresize=',html)
assert n==1
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox','--enable-unsafe-swiftshader'])
 page=b.new_page(viewport={'width':360,'height':216})
 page.set_default_timeout(120000)
 page.route('**/*',lambda route:route.fulfill(content_type='text/html',body=html))
 page.add_init_script('window.requestAnimationFrame=f=>window.tick=f')
 page.goto('http://localhost:4180/#deltra')
 page.wait_for_selector("canvas")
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
 def tour(name,keys,x,z,sign,turn=False):
  out,back,left,right=keys
  if sign<0:left,right=right,left
  run(out,4.75)
  def flight(first,second):
   run(first,1.25);run(out,6.8);run(second,2.5);run(back,6.8);run(first,1.25)
  flight(left,right)
  run(back,7.5);run(left,1);page.keyboard.press("e");run(left,8)
  u,v=-2.75,-9*sign
  stop(name+" room",x+(v if turn else u),z+(-u if turn else v),sign*4.8,True)
  run(right,9)
  if name=="Deltra":
   run(back,30.93);run(left,4.3);stop("Washroom",x-33.68,z-4.3,4.8,True)
   run(right,4.3);run(out,30.93)
   run(back,22);run(right,1);page.keyboard.press("e");run(right,19);run(out,6)
   stop("Private cabin",-78.75,-8,4.8,True)
   run(back,6);run(right,24);stop("Club",-84.75,16,4.8,True)
   run(left,44);run(out,22)
  run(out,7.5)
  if name=="Alpha":
   flight(left,right);flight(left,right)
   run(back,29.5);run(left,1);page.keyboard.press("e");run(left,26)
   stop("AEGIS",59,-28.25,-14.4,True)
   run(out,7);run(left,23);run(back,14);run(right,23);run(out,7)
   run(right,27);run(out,29.5)
   flight(right,left);flight(right,left)
  flight(right,left)
  run(back,4.75);stop(name+" return",x,z)
 run("d",28);tour("Deltra","swda",-60,-28,1)
 run("d",25);run("s",60);stop("Alpha",0,-53,draw=True)
 run("s",32);tour("Alpha","daws",32,-53,-1,True)
 run("s",61);run("a",9);tour("Berta","swda",93,-44,-1)
 run("a",44);stop("Berta",93,0)
 run("w",27);stop("Suit",66,0,draw=True)
 page.keyboard.press("e")
 run("w",4);stop("Pod",62,0,draw=True)
 page.keyboard.press("e")
 def wait_ticks(n):page.evaluate("n=>{for(let i=0;i<n;i++)tick(now+=100)}",n)
 wait_ticks(60);stop("Flood",62,0,-4,True)
 wait_ticks(70);stop("Seal",62,0,-8)
 wait_ticks(60);stop("Transit",44,0,-8,True)
 wait_ticks(61);stop("Arrival",26,0,-8,True)
 run("d",11);run("s",14);run("a",3);run("w",14);run("a",8)
 run("w",8);stop("Derrick",18,0,draw=True)
 run("w",9);stop("Lift",9,0)
 page.keyboard.press("e")
 page.evaluate("for(let i=0;i<161;i++)tick(now+=100)")
 stop("Docked",9,0,-48)
 run("s",4.6);run("a",4);run("w",1.6);run("a",4);run("w",3);run("a",3);run("w",2)
 stop("Work deck",7,11,-48,True)
 b.close()
