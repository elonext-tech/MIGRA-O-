from pathlib import Path as P
import json,base64
def read(f):return json.loads(P(f+'.json').read_text())
data=read('dados')
data['anexos']=read('anexos')
urls=data['urls']
urls.update(registro=['Documentos para registrar o visto','https://www.gov.br/pf/pt-br/assuntos/imigracao/registrar-se-como-estrangeiro-no-brasil/registro-de-imigrante-detentor-de-visto/'],trad=['Tradução e legalização • PF','https://www.gov.br/pf/pt-br/assuntos/imigracao/duvidas-frequentes/autorizacao-de-residencia-e-registro-nacional-migratorio-rnm/e-necessaria-a-legalizacao-e'],unidade=['Localizar unidade da PF','https://www.gov.br/pf/pt-br/acesso-a-informacao/institucional/quem-e-quem'],gru=['GRU • conferir isenção primeiro','https://servicos.pf.gov.br/gru2/gru?nac=1&rec=9'],sci55=['SCI • instruções do convite 55',urls['faq'][1]])
urls['contamw']=['Entrar no MigranteWeb','https://migrante.mj.gov.br/login']
urls['externo']=['SEI do MJSP • usuário externo','https://sei.mj.gov.br/sei/controlador_externo.php?acao=usuario_externo_logar&id_orgao_acesso_externo=0']
for key in ['contamw','externo']:data['status'][key]='Autenticação do órgão'
fichas=read('haiti')|read('brasil')|read('portais')
for row in P('servicos.txt').read_text().splitlines():
 k,*v=row.split(';')
 fichas[k]=v+[urls[k][1]]
fichas['sci']=['Formulário geral somente se o posto indicar. Separe documento de viagem válido, prova do vínculo e dados de quem chama.','Confirme primeiro canal de protocolo e jurisdição|Escolha a solicitação de visto indicada pelo posto|Transcreva os dados do passaporte sem adaptar grafia. Confira nascimento e nacionalidade|Revise o tipo de visto, finalidade e contato no Brasil|Siga o checklist exibido e guarde o recibo. Confirme entrega, assinatura e originais com o posto','Para a via 55, use exclusivamente o link individual. Etapas gerais orientativas, sem conferência da tela interna.',urls['visto'][1]]
import csv
data['types']={'mw':'Consulta pública','contamw':'Login MJSP','externo':'Login SEI','agenda':'Agendamento','loginpf':'Login PF','acom':'Consulta SCI','sci':'Início do visto geral','ec':'Entrada do posto','cad':'Cadastro','rec':'Recuperação','cpf':'Consulta Receita','gru':'Guia se devida','mail':'E-mail','iom':'Histórico','acnur':'Prazo encerrado','sci55':'FAQ • convite privado'}
for key in ['casa','casal','penal']:
 assert urls[key][1].endswith('.pdf/view')
 urls[key][1]=urls[key][1][:-4]+'%40%40download/file'
 data['types'][key]='PDF oficial'
urls['sci'][1]='https://formulario-mre.serpro.gov.br/sci/pages/web/ui/#/instrucoes-iniciais-visto'
with open('operacoes.csv') as file:
 for r in csv.DictReader(file,delimiter=';'):
  key=r['id']
  assert key not in urls and r['url'].startswith('https://') and None not in r
  urls[key]=[r['titulo'],r['url']]
  data['types'][key]=r['tipo']
  fichas[key]=[r[k] for k in ['preparo','passos','alerta','origem']]
assert set(fichas)==set(urls)|{r[0] for r in data['docs']}
for k,v in fichas.items():
 assert len(v)==4 and all(isinstance(s,str) and s.strip() for s in v) and v[3].startswith('https://'),(k,v)
for key,extra in read('etapas').items(): fichas[key][1]+='|'+'|'.join(extra)
data['guias']=fichas
page=P('estrutura.html').read_text()
from leitura import reading
page=page.replace('__READING__',reading(data))
for tag,file in [('REVISAO','revisao.js'),('PASTAS','pastas.js'),('VITEM','vitem.js'),('IDIOMAS','idiomas.js'),('GUIA','guia.js'),('OPERACOES','operacoes.js'),('STYLE','design.css'),('BUSCA','busca.js'),('TRIAGEM','triagem.js'),('VALIDAR','validar.js')]:
 page=page.replace('__'+tag+'__',P(file).read_text())
for tag,file in [('CORE','pdf.min.mjs'),('WORKER','pdf.worker.min.mjs'),('FONT','manrope.woff2')]:
 page=page.replace('__'+tag+'__',base64.b64encode(P('vendor',file).read_bytes()).decode())
P('index.html').write_text(page.replace('__DATA__',json.dumps(data,ensure_ascii=False).replace('</','<\\/')))
for key in ['vitem','roteiro','links','documentos','problemas','casos','normas','guias','conferir']:
 p=P(key);p.mkdir(exist_ok=True)
 (p/'index.html').write_text(f'<!doctype html><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=../index.html#{key}"><a href="../index.html#{key}">Abrir {key}</a>')
