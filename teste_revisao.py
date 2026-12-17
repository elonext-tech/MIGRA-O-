"""Auditoria local. Não abre serviços externos nem envia dados."""
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 t=b.new_page(viewport={'width':360,'height':810})
 t.set_default_timeout(3000)
 errors=[]
 t.on('pageerror',lambda e:errors.append(str(e)))
 t.goto('http://127.0.0.1:8741/index.html')
 counts=t.evaluate("""()=>{
   const result={}
   for(const id of Object.keys(guides)){
     showGuide(id)
     const steps=[...out.querySelectorAll('[data-item]')]
     for(const box of steps){
       if(!box.labels.length||!box.labels[0].innerText.trim())throw Error(id)
       box.click()
     }
     if(el('measure').value!==steps.length)throw Error(id)
     steps.forEach(x=>x.click())
     if(el('measure').value!==0)throw Error(id)
     result[id]=steps.length
   }
   draw()
   return result
 }""")
 assert len(counts)==127 and min(counts.values())>0
 print(len(counts),'guias,',sum(counts.values()),'etapas marcadas e desmarcadas')
 for i in range(5):
  t.evaluate("""i=>{mode=i;profile=2;k=2;minor=0;done.clear();answers={origin:1,old:1,grant:1,invite:1};renderRoute()}""",i)
  if i==2 and t.locator('.stop').count():
   assert t.evaluate("new Date().toISOString().slice(0,10)>'2026-12-31'")
   continue
  if not t.evaluate('el("pack").open'):t.click('#pack summary')
  n=t.locator('[data-pack]').count()
  assert n>0
  t.check('#pack0')
  t.check('#pending')
  assert t.locator('[data-pack]:visible').count()==n-1
  assert '1 de ' in t.inner_text('#packStatus')
  assert t.evaluate('document.body.scrollWidth<=innerWidth')
  if i==3:assert t.locator('#pack [data-open="die"]').count()==0
  if i==4:assert '140066' not in t.inner_text('#out')
  t.evaluate("()=>{window.print=()=>{if(!el('pack').open||el('pending').checked)throw Error('impressão');dispatchEvent(new Event('afterprint'))}}")
  t.click('#print')
  assert t.is_checked('#pending')
  t.uncheck('#pending')
  t.click('#pack [data-open] >> nth=0')
  t.click('#return')
  t.wait_for_selector('#pack0',state='attached')
  assert t.is_checked('#pack0')
 t.on('dialog',lambda d:d.dismiss())
 t.click('#clear')
 assert t.is_checked('#pack0')
 for term in ('RER','GRU','CRNM','casier judiciaire','deferimento'):
  t.fill('#q',term)
  assert t.locator('.term').count(),term
 assert not errors,errors
 print('Revisão das cinco rotas, impressão, retorno, cancelamento e termos OK')
 b.close()
