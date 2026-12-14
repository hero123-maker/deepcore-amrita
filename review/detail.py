from playwright.sync_api import sync_playwright
from pathlib import Path
import os,base64,sys,shutil
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox','--enable-unsafe-swiftshader'])
 w=int(sys.argv[1])
 t=b.new_page(viewport={'width':w,'height':w*9//16})
 t.add_init_script('window.requestAnimationFrame=f=>window.nextFrame=f')
 t.on('pageerror',lambda e:print(e))
 t.on('console',lambda m:print(m.text[:1400]) if m.type=='error' else None)
 t.set_default_timeout(120000)
 t.route('**/*',lambda route:route.fulfill(content_type='text/html',body=Path('Habitat.html').read_text()))
 for name in sys.argv[2:]:
  t.goto('about:blank')
  t.goto('http://localhost:4180/#'+name)
  t.wait_for_selector("canvas")
  data=t.evaluate("document.querySelector('canvas').toDataURL('image/jpeg',.96)")
  (Path(os.getenv('CAPTURES','review/detail'))/(name+'.jpg')).write_bytes(base64.b64decode(data.split(',')[1]))
  print(name,flush=True)
 b.close()
