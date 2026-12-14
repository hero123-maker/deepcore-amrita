import base64
from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--enable-unsafe-swiftshader'])
 p=b.new_page()
 p.on("pageerror",lambda e:print(e))
 p.on("console",lambda m: print(m.text[:500]) if m.type=='error' else None)
 p.goto("http://127.0.0.1:8037/quality-lab/Wall.html",timeout=180000)
 p.wait_for_function('!!window.compare',timeout=180000)
 for view in ['wide','valve','duct']:
  for on in [True,False]:
   data=p.evaluate("([v,a])=>window.compare(v,a)",[view,on])
   path=Path(__file__).parent/(view+('-after' if on else '-before')+'.png')
   path.write_bytes(base64.b64decode(data.split(',')[1]))
   print(path,flush=True)
 b.close()
