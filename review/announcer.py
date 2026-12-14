"""Play the bundled elevator and transfer announcements without skipping control ticks."""
import json, re, shutil
from pathlib import Path
from playwright.sync_api import sync_playwright
html=Path("Habitat.html").read_text()
html,n=re.subn(r'(![\w$]+&&![\w$]+\?[\w$]+\.render\([\w$]+,([\w$]+)\):[\w$]+\.render\([\w$]+,[\w$]+\))}onresize=',r'(window.eye=\2.position.toArray(),window.paint&&(\1))}onresize=',html)
assert n==1
lines=json.loads(Path("seabed/pa/lines.json").read_text())
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which("chromium"),args=["--no-sandbox","--enable-unsafe-swiftshader"])
 page=b.new_page(viewport={"width":864,"height":486})
 errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.route('**/*',lambda route:route.fulfill(content_type='text/html',body=html))
 page.add_init_script("""window.requestAnimationFrame=f=>window.tick=f;
 window.started=[];window.decoded=0;
 const decode=AudioContext.prototype.decodeAudioData;
 AudioContext.prototype.decodeAudioData=async function(data){
 const b=await decode.call(this,data);if(b.duration>1)decoded++;return b};
 const start=AudioBufferSourceNode.prototype.start;
 AudioBufferSourceNode.prototype.start=function(...args){
 if(this.buffer.sampleRate===this.context.sampleRate && this.buffer.duration!=3) started.push(this.buffer.duration);
 return start.apply(this,args)};""")
 for pose,out,back in [
 ("cage",[(1,"warning"),(35,"down"),(88,"brake"),(37,"bottom")],[(1,"warning"),(35,"up"),(88,"brake"),(37,"top")]),
 ("pod",[(1,"seal"),(28,"dive"),(75,"equal"),(31,"rail"),(116,"mine")],[(1,"return"),(125,"equal"),(34,"rise"),(91,"home")])]:
  page.goto("about:blank")
  page.goto("http://localhost/#"+pose)
  page.wait_for_selector("canvas",timeout=120000)
  page.evaluate("window.now=performance.now()+160;tick(now)")
  page.keyboard.press("a",delay=1)
  page.wait_for_function("decoded===16",polling=100)
  for seq in [out,back]:
   page.keyboard.press("e")
   for count,key in seq:
    before=page.evaluate("started.length")
    page.evaluate("n=>{for(let i=0;i<n;i++)tick(now+=100)}",count)
    msg=page.locator('[role=status]').inner_text()
    assert msg==lines[key],(key,msg,errors)
    assert page.evaluate("started.length")>before,(key,errors)
    print(key,msg,flush=True)
    if key in ["down","rail"]:
     page.evaluate("window.paint=true;onresize();document.querySelector('canvas').toDataURL();window.paint=false")
     page.screenshot(path=f"review/hoist/after/{key}-pa.jpg",quality=95,timeout=120000)
 assert not errors,errors
 b.close()
