from playwright.sync_api import sync_playwright
import io,base64
from reportlab.pdfgen.canvas import Canvas
from pypdf import PdfReader,PdfWriter

with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 t=b.new_page(viewport={'width':390,'height':840})
 t.set_default_timeout(3000)
 errors=[]
 t.on('pageerror',lambda err:errors.append(str(err)))
 t.goto('http://127.0.0.1:8741/index.html')
 for profile in (0,4,5):
  t.select_option('#profile',index=profile)
  assert not t.locator('[data-pack]').count()
 t.select_option('#profile',index=1)
 t.select_option('#proxy',index=1)
 assert not t.locator('[data-pack]').count()
 for kin in [4,5]:
  for age,minor,study,dep,allowed in [(17,1,0,0,True),(18,0,2,2,False),(24,0,1,2,True),(25,0,1,2,False),(31,0,0,1,True),(16,0,0,0,False)]:
   t.evaluate('([a,b,c,d,e])=>{k=a;minor=b;answers={years:c,study:d,dep:e,parent:1};renderRoute()}',[kin,minor,age,study,dep])
   assert bool(t.locator('[data-pack]').count())==allowed,(kin,age)
 t.evaluate('mode=2;profile=1;k=2;answers={origin:1,old:1,grant:1,invite:1};renderRoute()')
 assert not t.locator('[data-pack]').count()
 t.evaluate("profile=2;window.Date=class extends Date {constructor(){super('2027-01-01T15:00:00Z')}};renderRoute()")
 assert not t.locator('[data-pack]').count()
 t.reload()
 for term,key in [('entrar migranteweb','contamw'),('e-consular','ec'),('agendar pf','agenda'),('paspò','die'),('RNE','rn'),('CPF','cpf'),('SEI externo','externo')]:
  t.fill('#q',term)
  assert t.locator('.result [data-open="'+key+'"]').count(),term
  assert t.evaluate("document.body.scrollWidth<=innerWidth"),term
 assert t.evaluate("direct.size===37 && [...direct].every(k=>urls[k][1].startsWith('https://') && guides[k])")
 for term,key in [('ver se minha carteira está pronta','statuspf'),('autenticar protocolo','valrnm'),('CPF estrangeiro','cpfext'),('consultar andamento do meu visto','acom'),('passaporte haitiano','passht')]:
  t.fill('#q',term)
  first=t.locator('.result').first
  assert first.locator('[data-open]').first.get_attribute('data-open')==key,(term,first.inner_text())
  assert first.locator('a').first.get_attribute('href')==t.evaluate('k=>urls[k][1]',key)
 t.fill('#q','')
 t.click('#theme')
 assert t.evaluate("document.documentElement.classList.contains('light')")
 for variant,msg in [('valid',''),('empty','branco'),('encrypted','senha'),('bad','íntegro')]:
  f=io.BytesIO();c=Canvas(f)
  if variant!='empty':c.drawString(40,500,'Documento para teste de leitura')
  c.showPage();c.save()
  if variant=='encrypted':
   wr=PdfWriter(clone_from=PdfReader(f));wr.encrypt('abc');f=io.BytesIO();wr.write(f)
  result=t.evaluate("s=>pdfAudit(new File([Uint8Array.from(atob(s),c=>c.charCodeAt(0))],'test.pdf'))",base64.b64encode(f.getvalue() if variant!='bad' else b'%PDF-fake').decode())
  assert (msg in str(result) if msg else result==[]),(variant,result)
 assert not errors,errors
 b.close()
 print('Triagem, idade, expiração, busca, tema e 4 testes PDF aprovados')
