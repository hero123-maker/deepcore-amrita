"""Validate the bundled screen and audio output in offline Chromium."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import shutil,base64
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which("chromium"),args=['--no-sandbox','--enable-unsafe-swiftshader'])
 t=b.new_page(viewport={'width':640,'height':360})
 t.set_default_timeout(120000)
 errors=[]
 t.on("pageerror",lambda e:errors.append(str(e)))
 t.route('**/*',lambda r:r.fulfill(content_type='text/html',body=Path('Habitat.html').read_text()))
 t.add_init_script("""window.requestAnimationFrame=f=>window.tick=f;
 const connect=AudioNode.prototype.connect
 AudioNode.prototype.connect=function(to,...rest){
 if(to===this.context.destination){
 window.meter=this.context.createAnalyser();
 connect.call(this,meter)
 }
 return connect.call(this,to,...rest)
 }
 window.amplitude=()=>{
 const a=new Float32Array(meter.fftSize);meter.getFloatTimeDomainData(a)
 return Math.max(...a.map(Math.abs))
 }
 """)
 t.goto('http://localhost:4180/#acoustic')
 t.wait_for_selector("canvas")
 def read():
  return t.evaluate("""()=>document.querySelector("canvas").toDataURL("image/jpeg",.95)""")
 a=read()
 t.keyboard.press("w")
 t.wait_for_function("window.meter && amplitude()>.001",polling=50)
 print("audio",t.evaluate("amplitude()"))
 t.keyboard.press("m")
 t.wait_for_function("amplitude()<.00001",polling=50)
 t.keyboard.press("m")
 t.wait_for_function("amplitude()>.001",polling=50)
 t.evaluate('tick(performance.now()+1000)')
 c=read()
 assert not errors,errors
 assert a!=c
 for name,data in [('wave1',a),('wave2',c)]:
  Path('review/pulse/after/'+name+'.jpg').write_bytes(base64.b64decode(data.split(',')[1]))
 print("Mute, resume and fixed-camera redraw passed")
 b.close()
