from playwright.sync_api import sync_playwright
import runpy,html
from pathlib import Path
data=runpy.run_path('build.py')['data']
names={k:v[0] for k,v in data['urls'].items()}|{d[0]:d[1] for d in data['docs']}
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 t=b.new_page()
 t.set_content(Path('index.html').read_text())
 order=t.evaluate("folders.flatMap(x=>ids(x[3]))")
 labels=t.evaluate("Object.fromEntries(Object.keys(guides).map(k=>[k,owner[k][1]]))")
 cover='<h1>Haiti Connect</h1><h2>Guias de execução • Haiti e Brasil</h2><p>ELONEX LAB • 17/12/2026 • Edição de pesquisa pública. Reconfirme validade, canal e operação local antes de agir. Os passos internos não foram testados com login. Marque apenas as etapas aplicáveis. Atalhos clicáveis nas fichas.</p>'
 for i,k in enumerate(order):
  if i%28==0:cover+='<h3>Índice • '+str(i//28+1)+'</h3>'
  if not i or labels[k]!=labels[order[i-1]] or i%28==0:cover+='<b>'+html.escape(labels[k])+'</b>'
  cover+=f'<div><a href="#f{i}">{i+1:03}　{html.escape(names[k])}</a></div>'
 body=t.evaluate("""keys=>keys.map((key,i)=>{showGuide(key);return '<section id="f'+i+'"><b>FICHA '+(i+1)+'</b><br>'+document.querySelector('.guide').innerHTML+'</section>'}).join('')""",order)
 t.set_content('''<style>@page{size:A4;margin:17mm;@bottom-right{content:counter(page)}@bottom-left{content:'ELONEX LAB   /   HAITI CONNECT     •     17.12.2026';font:9pt sans-serif}}body{font:10pt/1.38 sans-serif;color:#193539;overflow-wrap:anywhere}section,h3{break-before:page}section h3{break-before:auto}h1,h2,h3,a{color:#006454}.task{display:block;padding:5px;break-inside:avoid}progress,.pill,button{display:none}.note{padding:10px;background:#fff2da;margin:10px 0}.links a{display:inline-block;padding:5px}small{display:block;margin-top:14px}summary{display:none}</style>'''+cover+body)
 t.pdf(path='Guias-Haiti-Connect.pdf',prefer_css_page_size=True,print_background=True,outline=True)
 b.close()
