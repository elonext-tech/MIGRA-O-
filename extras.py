from playwright.sync_api import sync_playwright
import json
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 t=b.new_page(viewport={'width':360,'height':780})
 t.set_default_timeout(2500)
 err=[];t.on('pageerror',lambda e:err.append(str(e)))
 t.goto('http://127.0.0.1:8741/index.html#guias')
 keys=t.evaluate('Object.keys(guides)')
 assert len(keys)==127
 for k in keys:
  t.evaluate("k=>{history.replaceState({},'', '#guia-'+k);draw()}",k)
  assert t.evaluate("document.body.scrollWidth<=innerWidth && document.querySelectorAll('[data-item]').length>0 && document.querySelectorAll('.guide a').length>0"),k
  assert t.evaluate("(()=>{const a=[...out.querySelectorAll('.guide a[target]')].map(x=>x.href);return a.length===new Set(a).size})()"),k
  t.evaluate("document.querySelector('[data-item]').click()")
  assert t.locator('#measure').evaluate('e=>e.value')==1,k
 t.goto('http://127.0.0.1:8741/index.html#roteiro')
 t.select_option('#profile',index=1);t.select_option('#kin',index=2);t.check('#c0');t.locator('[data-open="mw"]').first.click()
 t.click('#return');t.wait_for_selector('#c0');assert t.is_checked('#c0')
 t.click('nav a[href="#conferir"]')
 t.locator('input[type=file]').nth(0).set_input_files({'name':'teste.png','mimeType':'image/png','buffer':b'x'*3100000})
 t.wait_for_selector('#result .note');assert '3 MB' in t.inner_text('#result')
 t.select_option('#kind',index=1)
 t.locator('input[type=file]').first.set_input_files({'name':'falso.pdf','mimeType':'application/pdf','buffer':b'not a pdf'})
 t.wait_for_selector('#result .note');assert 'precisa ser PDF' in t.inner_text('#result')
 assert not err,err
 print('127 guias, navegação e anexos ok')
 b.close()
