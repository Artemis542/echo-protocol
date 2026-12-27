from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 a=b.new_page(viewport={'width':1366,'height':820},has_touch=True)
 errors=[]
 a.on('pageerror',lambda e:errors.append(str(e)))
 a.set_default_timeout(3500)
 a.set_content('<!doctype html><script>window.requestAnimationFrame=f=>window.renderNext=f</script>'+Path('index.html').read_text().replace('<!doctype html>',''))
 a.wait_for_function('window.renderNext!==undefined',polling=50)
 def advance(n=1):
  a.evaluate('n=>{for(let i=0;i<n;i++) renderNext(last+100.00000001)}',n)
 advance()
 a.screenshot(path='/tmp/first.png')
 a.keyboard.down('ArrowLeft');advance(40);a.keyboard.up('ArrowLeft')
 assert a.evaluate('room.contact()')
 a.keyboard.press('Space');advance()
 assert a.evaluate('room.tracks.length===1')
 a.keyboard.down('ArrowRight');advance(46)
 a.screenshot(path='/tmp/replay.png')
 a.keyboard.press('Escape');a.get_by_role('button', name='Examiner les échos').click()
 a.locator('input').fill('600');advance()
 assert a.evaluate('room.tick===276 && inspect')
 a.locator('#back').click();a.get_by_text('Reprendre').click()
 a.keyboard.up('ArrowRight');a.keyboard.down('d');advance(22);a.keyboard.up('d')
 assert a.evaluate("room.mode==='won'")
 a.get_by_text('Rejouer').click();advance()
 for w,h in [(375,812),(320,640),(844,390)]:
  a.set_viewport_size({'width':w,'height':h})
  assert a.evaluate('document.documentElement.scrollWidth<=innerWidth')
  a.screenshot(path='/tmp/view%d.png'%w)
 a.locator('canvas').tap(position={'x':110,'y':205});advance(40)
 assert a.evaluate('room.x===-240')
 a.tap('#record');advance()
 a.locator('canvas').tap(position={'x':650,'y':232});advance(60)
 assert a.evaluate("room.mode==='won'")
 assert not errors,errors
 print('Chromium OK')
