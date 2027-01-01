from playwright.sync_api import sync_playwright
from pathlib import Path
import os,sys
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROME'),headless=True,args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage','--ignore-gpu-blocklist'])
 p=b.new_page(viewport={'width':960 if os.environ.get('LIVE') else 1280,'height':540 if os.environ.get('LIVE') else 720})
 p.set_default_timeout(180000)
 errors=[]
 p.on('pageerror',lambda e:(errors.append(str(e)),print('ERROR',str(e))))
 p.on('console',lambda m:print('console',m.text[:300]) if m.type in ('warning','error') else None)
 if not os.environ.get('LIVE'):p.add_init_script("""let f=window.requestAnimationFrame.bind(window);window.requestAnimationFrame=fn=>fn.name==='loop'?window.cycle=fn:f(fn)""")
 p.goto(Path(sys.argv[1]).resolve().as_uri(),wait_until='load')
 print('boot',p.locator('#veil').inner_text(),p.title())
 assert p.locator('#veil').is_hidden()
 if os.environ.get('LIVE'):
  p.keyboard.press('Enter')
  p.keyboard.press('f')
  p.wait_for_function("document.querySelector('#keyMode').textContent==='Flight' && !document.querySelector('#playbar').hidden",polling=200)
  print('mode',p.locator('#keyMode').text_content(),'capture',p.evaluate('document.pointerLockElement?.id'))
  p.keyboard.down('w')
  p.wait_for_function("document.querySelector('#position').textContent.indexOf('114 E')===-1",polling=200)
  p.keyboard.up('w')
  print('after movement',p.locator('#position').text_content())
  assert p.locator('#veil').is_hidden() and not errors
  print('Live loop OK');b.close();sys.exit()
 def snap(tag):
  if os.environ.get('SHOTS'):p.screenshot(path=tag+'.jpg',quality=91)
 assert p.locator('#soundBtn').get_attribute('aria-pressed')=='true'
 snap('home')
 p.locator('#enter').click()
 p.wait_for_timeout(300)
 print('capture',p.evaluate('document.pointerLockElement?.id'))
 snap('walk')
 def key(k):p.keyboard.press(k)
 key('v');assert p.locator('#soundBtn').get_attribute('aria-pressed')=='false'
 key('v');assert p.locator('#soundBtn').get_attribute('aria-pressed')=='true'
 def active():return p.evaluate('document.pointerLockElement?.id')
 if active():
  key('Tab');assert p.locator('#keyList').is_hidden()
  key('Tab');assert p.locator('#keyList').is_visible()
 p.mouse.move(600,360);p.mouse.move(695,335)
 key('f')
 assert p.locator('#keyMode').text_content()=='Flight'
 key('p');key('t');snap('flight')
 key('h');key('f');assert p.locator('#hud').is_hidden();key('f');key('h')
 key('h');assert p.locator('#hud').is_hidden() and p.locator('#showHud').is_hidden()
 key('h');key('g');print('map release',active());assert not active()
 key('Escape')
 p.locator('#keyToggle').click();assert p.locator('#keyList').is_hidden()
 p.locator('#keyToggle').click()
 key('f');key('p');p.locator('#timeBtn').click()
 for selector in ['#timeBtn','#rateBtn']:
  print(selector,p.locator(selector).bounding_box())
 p.set_viewport_size({'width':900,'height':600});snap('laptop')
 p.set_viewport_size({'width':390,'height':844});snap('mobile')
 p.set_viewport_size({'width':1024,'height':630})
 with p.expect_download() as out:p.locator('#offline').click()
 out.value.save_as('saved.html')
 assert out.value.suggested_filename=='Eons-1.2.3.3-Nacre.html'
 assert Path('saved.html').read_text().split('<script>')[1].split('</script>')[0].strip()==Path(sys.argv[1]).read_text().split('<script>')[1].split('</script>')[0].strip()
 print('download',out.value.suggested_filename,Path('saved.html').stat().st_size)
 assert not errors
 b.close()