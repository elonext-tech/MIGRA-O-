from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for width in (390,1280):
  t=b.new_page(viewport={'width':width,'height':870})
  t.set_default_timeout(2000)
  t.on('dialog',lambda d:d.accept())
  err=[];t.on('pageerror',lambda e:err.append(str(e)))
  t.goto('http://127.0.0.1:8741/index.html')
  def check():
   assert not err,err
   assert t.evaluate('document.body.scrollWidth<=innerWidth'),t.url
  for i in range(5):
   t.select_option('#mode',index=i)
   if i in (0,2,3):
    t.select_option('#profile',index=2);t.select_option('#age',index=1)
    for j in range(9):
     t.select_option('#kin',index=j);check()
    t.select_option('#kin',index=2)
    t.select_option('#parent',index=1)
    if i==2:
     for item in ['origin','old','grant','invite']:t.select_option('#'+item,index=1)
   t.check('#c0');assert t.locator('progress').evaluate('e=>e.value')==1
   t.click('#clear');check()
  for page,n in [('problemas',25),('casos',100)]:
   t.click('nav a[href="#'+page+'"]');t.wait_for_timeout(90);check()
   assert t.locator('#out '+'details').count()==n,page
  t.click('nav a[href="#guias"]')
  t.wait_for_selector('.folder')
  assert t.evaluate("JSON.stringify(folders.flatMap(r=>ids(r[3])).sort())===JSON.stringify(Object.keys(guides).sort())")
  for key in t.evaluate("folders.map(r=>r[0])"):
   t.evaluate("k=>{history.replaceState({},'', '#pasta-'+k);draw()}",key)
   check()
   assert t.evaluate("(()=>{const a=[...out.querySelectorAll('a[target]')].map(x=>x.href);return a.length===new Set(a).size})()"),key
  t.fill('#q','CPF')
  assert t.locator('.shelfRow').count()==7
  for term in ['RNM','paspò','cpf','senha','guarda']:
   t.fill('#q',term);check();assert t.locator('#out h2').count()
  t.goto('http://127.0.0.1:8741/links/index.html');t.wait_for_timeout(180);assert t.url.endswith('#links')
  print(width,'ok')
 b.close()
