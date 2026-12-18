from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 t=b.new_page()
 t.set_default_timeout(3000)
 t.goto('http://127.0.0.1:8741/index.html'+'#guias')
 for width in [320,360,768,1024,1280]:
  t.set_viewport_size({'width':width,'height':850})
  for lang,folder in [('ht','Paspò ayisyen'),('fr','Passeport haïtien'),('pt-BR','Passaporte haitiano')]:
   t.select_option('#language',lang)
   assert folder in t.inner_text('#shelves')
   assert t.locator('.folder').count()==32
   assert t.evaluate('document.body.scrollWidth<=innerWidth'),(width,lang)
 t.select_option('#language','ht')
 t.click('.actions a[href="#roteiro"]')
 t.wait_for_selector('#mode')
 assert 'Nouvo demann' in t.inner_text('#mode')
 t.select_option('#mode',index=3)
 t.select_option('#language','fr')
 assert t.eval_on_selector('#mode','e=>e.selectedIndex')==3
 print('Idiomas OK')
