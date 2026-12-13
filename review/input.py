from playwright.sync_api import sync_playwright
import shutil
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox','--enable-unsafe-swiftshader'])
 t=b.new_page(viewport={'width':360,'height':216})
 errors=[]
 t.on('pageerror',lambda e:errors.append(str(e)))
 t.on('console',lambda e:errors.append(e.text) if e.type=='error' else None)
 t.add_init_script("window.requestAnimationFrame=f=>window.nextFrame=f")
 t.goto('http://localhost:4180/',timeout=120000)
 def pixels():
  return t.evaluate("document.querySelector('canvas').toDataURL()")
 before=pixels()
 t.mouse.click(180,108)
 t.wait_for_function('!!document.pointerLockElement',polling=100)
 t.keyboard.down('w')
 t.evaluate('window.now=performance.now()+151;nextFrame(now)')
 t.keyboard.up('w')
 after=pixels()
 assert after!=before
 t.mouse.move(287,84)
 t.evaluate('nextFrame(now+=151)')
 assert after!=pixels()
 assert not errors,errors
 print('Pointer lock, W movement, mouse rotation and rendered frames passed')
 b.close()
