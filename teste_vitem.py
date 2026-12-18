from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for width in (360,1280):
  t=b.new_page(viewport={'width':width,'height':800})
  t.set_default_timeout(2500)
  t.goto('http://127.0.0.1:8741/index.html')
  t.fill('#q','casier judiciaire')
  t.click('#xiGo')
  t.wait_for_selector('#xiList input')
  assert t.locator("#xiList .xiGuide").count()==26
  for j in range(1,27):assert t.locator(f"#xi{j} .xiGuide a[href^=https]").count()>0
  assert t.locator("#xiExtra a").count()==1
  assert t.locator("#xiExtra input").count()==5
  t.check("#xi27 input")
  t.click('[data-x="4"]')
  assert t.locator("#xiExtra input").count()==4
  assert t.locator("#xiExtra a").count()==1
  for j in range(28,32):t.click(f"#xi{j} input")
  assert not t.locator("#xiExtra").count()
  t.click("#xiReset")
  for j in range(14,25):t.locator(f"#xi{j} .xiGuide summary").first.click()
  assert t.evaluate("document.body.scrollWidth<=innerWidth")
  with t.expect_download() as dl:t.locator("#xi17 a[download]").evaluate("a=>a.click()")
  assert "Embaixada" in dl.value.path().read_text()
  for i,n in enumerate([31,11,20,14]):
   t.click(f'[data-x="{i}"]')
   assert t.locator('#xiList input').count()==n
   assert t.evaluate('document.body.scrollWidth<=innerWidth')
  t.check('#xi16 input')
  t.click('[data-x="4"]')
  assert t.locator('#xiList input').count()==30
  t.click('#xiReset')
  assert t.locator('#xiList input:checked').count()==0
  t.click('#tabs a[href="#roteiro"]')
  t.click('#clear')
  print(width,'OK')
 b.close()
