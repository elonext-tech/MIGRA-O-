from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 base='http://127.0.0.1:8741/'
 for js in (False,True):
  t=b.new_page(java_script_enabled=js,viewport={'width':360,'height':780})
  t.set_default_timeout(3000)
  t.goto(base)
  assert t.locator('header').is_visible()==js
  assert t.locator('.staticLanguages a').count()==(0 if js else 3)
  assert t.locator('noscript style').count()==0
  assert t.locator('time[datetime="2026-12-17"]').count()==3
  assert 'Anbasad' in t.locator('#read-ht').text_content()
  assert 'Ambassade' in t.locator('#read-fr').text_content()
  for lang in ('pt-BR','ht','fr'):
   if js:
    t.select_option('#language',lang)
    t.focus('#jumpRead')
    t.keyboard.press('Enter')
    assert t.locator('.reading:visible').count()==1
    assert t.locator(':focus').get_attribute('id')=='read-'+lang
   section=t.locator('#read-'+lang)
   assert section.is_visible() and section.locator('li').count()==3
   assert section.locator('a[href^=https]').count()==4
   assert t.evaluate('document.body.scrollWidth<=innerWidth')
  t.goto(base+'#read-ht')
  t.wait_for_selector('#read-ht')
  if js: assert t.input_value('#language')=='ht'
  t.goto(base+'leitura.html')
  assert t.locator('article').count()==127 and t.locator('article li').count()==433
  assert t.evaluate('document.body.scrollWidth<=innerWidth')
  print('Leitura OK, JS',js)
 b.close()
