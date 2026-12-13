import shutil
from playwright.sync_api import sync_playwright
p=sync_playwright().start()
b=p.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox','--enable-unsafe-swiftshader'])
t=b.new_page(viewport={'width':800,'height':540})
errors=[]
t.on('pageerror',lambda e:errors.append(str(e)))
t.add_init_script("""window.requestAnimationFrame=f=>window.nextFrame=f
for(const name of ['drawElements','drawElementsInstanced','drawArrays']){
 const api=WebGL2RenderingContext.prototype, draw=api[name]
 api[name]=function(...args){if(window.paint)return draw.apply(this,args)}
}""")
t.goto('http://localhost:4173')
t.evaluate('window.now=performance.now();nextFrame(now)')
t.mouse.click(400,270)
t.wait_for_function('!!document.pointerLockElement',polling=50)
def step(seconds,key=None):
 if key:t.keyboard.down(key)
 t.evaluate('ms=>{while(ms>0.001){let n=Math.min(250,ms);nextFrame(now+=n);ms-=n}}',seconds*1000)
 if key:t.keyboard.up(key)
def expect(s):
 task=t.locator('#task').inner_text()
 print(task.splitlines()[-1])
 assert s in task,task
def use(s):
 t.keyboard.press('e');step(.01);expect(s)
# Verify yaw against the heading marker, then restore the starting heading.
def turn(dx):
 t.evaluate("dx=>dispatchEvent(new MouseEvent('mousemove',{movementX:dx}))",dx)
 step(.01)
 return t.locator('#map').evaluate('c=>c.toDataURL()')
original=turn(0)
assert turn(628)!=original
assert turn(-628)==original
use('슈트')
t.keyboard.down('ShiftLeft')
step(.33,'w')
use('반응 측정')
step(16/6,'w')
use('점검 요청')
step(.5,'w')
use('점검 중')
step(5)
use('시추 중')
step(3)
use('재개')
step(2)
expect('33%')
use('시추 중')
step(7)
expect('카트 대기')
step(4)
use('인계')
step(3,'w') # The shaft rail must stop the player.
expect('인계')
step(1.45,'d')
step(.58,'w')
step(2.6,'d')
use('복귀')
step(2.6,'a')
step(2,'s')
step(1.45,'a')
step(12/6,'s')
use('근무 완료')
step(4,'s')
assert 'BERTA' in t.locator('#zone').inner_text()
step(3.4,'w')
step(.85,'a')
step(4,'w')
step(.85,'d')
step(2,'w')
assert 'DELTRA' in t.locator('#zone').inner_text()
assert not errors,errors
b.close()
