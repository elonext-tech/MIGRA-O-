from html import escape as e
from pathlib import Path
import json

entries = [
('pt-BR','Antes de iniciar o pedido','Revisão editorial','Quem pode solicitar?',
'Na via geral, o familiar no Brasil pode ser brasileiro ou imigrante com residência elegível. Cônjuges, companheiros, filhos e pais estão entre os vínculos previstos. Para irmãos, verifique idade, estudos e dependência econômica. A residência do chamante e o vínculo precisam atender à regra da modalidade.',
'Quais documentos separar?',
'A pasta é uma lista de conferência. Guarde os originais e digitalize cada documento conforme o campo do portal. Só reúna tudo em um PDF se houver essa instrução.',
['Passaporte do viajante e identificação de quem o recebe no Brasil. Para um residente estrangeiro, confira a prova de residência migratória exigida.',
'Para pai, mãe ou filho, separe a certidão de nascimento com filiação. Para casamento, a certidão de casamento. Confira nomes e datas nos dois países.',
'Para menores, confirme quem assina a autorização de visto. Antes de contratar tradução ou legalização, verifique as exigências do órgão que receberá o documento.'],
'Onde fazer o pedido?',
'No Haiti, consulte a Embaixada sobre o canal para o VITEM XI. Se recebeu convite individual, siga as instruções dele. O recibo do formulário (RER) e o comprovante de pagamento têm funções distintas. Confirme cobrança ou isenção antes de pagar.',
'Já está no Brasil? Consulte a Polícia Federal para pedir residência ou registrar o visto temporário, conforme o caso. A aprovação de residência prévia, por si só, não emite um visto.',
'Fontes oficiais','Abrir biblioteca · 127 guias em português','As normas vigentes e as instruções oficiais prevalecem. A data indica a edição do guia, sem certificação de vigência.'),
('ht','Anvan ou fè demann lan','Dènye koreksyon tèks la','Kiyès ki ka fè demann lan?',
'Nan pwosedi jeneral la, moun k ap envite w nan Brezil la ka yon Brezilyen oswa yon imigran ki gen yon estati rezidans ki pèmèt sa. Mari oswa madanm, patnè nan yon inyon estab, pitit ak paran ka kalifye. Pou frè ak sè, verifye laj, etid ak depandans ekonomik. Verifye si lyen fanmi an ak estati moun k ap envite a satisfè kondisyon yo.',
'Ki dokiman pou w prepare?',
'Dosye a se yon lis pou w verifye dokiman yo. Kenbe orijinal yo epi eskane chak dokiman selon sa pòtal la mande. Mete tout dokiman yo nan yon sèl PDF sèlman si yo mande sa.',
['Paspò moun k ap vwayaje a ak pyès idantite moun k ap resevwa l nan Brezil la. Si moun sa a se yon etranje, verifye ki prèv estati rezidans li dwe bay.',
'Pou paran ak pitit, prepare ak nesans ki montre non paran yo. Pou maryaj, prepare ak maryaj la. Konpare non ak dat sou dokiman toude peyi yo.',
'Pou minè, verifye kiyès ki dwe siyen otorizasyon pou bay viza a. Anvan ou peye pou tradiksyon oswa legalizasyon, mande sèvis k ap resevwa dokiman an sa li egzije.'],
'Ki kote pou w fè demann lan?',
'Ann Ayiti, mande anbasad la ki kanal pou w itilize pou VITEM XI. Si w resevwa yon envitasyon pèsonèl, suiv enstriksyon li yo. Resi fòmilè a (RER) pa sèvi kòm prèv peman. Verifye si w dwe peye oswa si w egzante.',
'Ou deja nan Brezil? Kontakte Polis Federal la pou w mande rezidans oswa anrejistre viza tanporè a selon ka w la. Apwobasyon davans pou rezidans pa vle di ou deja gen viza.',
'Sous ofisyèl','Tout 127 gid detaye yo disponib an pòtigè sèlman','Règ ki an vigè ak enstriksyon ofisyèl yo gen priyorite. Dat la se dat koreksyon gid la sèlman.'),
('fr','Avant la demande','Révision du texte','Qui peut présenter une demande ?',
'Dans la procédure générale, la personne au Brésil peut être brésilienne ou titulaire d’un titre de séjour admissible. Les conjoints, les partenaires en union stable, les enfants et les parents figurent parmi les proches concernés. Pour les frères et sœurs, vérifiez les conditions d’âge, d’études et de dépendance financière. Vérifiez aussi le titre de séjour de la personne qui invite.',
'Quelles pièces préparer ?',
'Le dossier est une liste de vérification. Gardez les originaux et numérisez chaque pièce selon la rubrique du portail. Regroupez les pièces en un seul PDF uniquement sur demande.',
['Passeport du voyageur et pièce d’identité de la personne qui l’accueille au Brésil. Si elle est étrangère, vérifiez le justificatif de séjour exigé.',
'Pour un parent ou un enfant, préparez l’acte de naissance avec filiation. Pour un mariage, préparez l’acte de mariage. Comparez les noms et les dates sur les pièces des deux pays.',
'Pour un mineur, vérifiez qui doit signer l’autorisation de délivrance du visa. Avant de payer une traduction ou une légalisation, consultez le service destinataire.'],
'Où déposer la demande ?',
'En Haïti, demandez à l’ambassade quelle procédure suivre pour le VITEM XI. Si vous avez reçu une invitation individuelle, suivez ses consignes. Le reçu du formulaire (RER) ne prouve pas le paiement. Vérifiez les frais et les exonérations avant de payer.',
'Déjà au Brésil ? Consultez la Police fédérale pour demander un titre de séjour ou enregistrer le visa temporaire selon votre situation. L’autorisation préalable de séjour ne vaut pas délivrance du visa.',
'Sources officielles','Les 127 guides détaillés sont disponibles uniquement en portugais','Les règles en vigueur et les consignes officielles prévalent. La date indique uniquement la révision du texte.')]
def reading(data):
 urls=data['urls']
 refs=[('Portaria 12/2018',json.loads(Path('anexos.json').read_text())['links'][3][1])]+[('Embaixada',urls['emba'][1]),('e-Consular',urls['ec'][1]),('Polícia Federal',urls['pf'][1])]
 labels={
  'pt-BR':[name for name,_ in refs],
  'ht':['Portaria 12/2018 · règ pou reyinyon fanmi (PDF)','Anbasad Brezil nan Pòtoprens','e-Consular · sèvis konsilè','Polis Federal · enskripsyon nan Brezil'],
  'fr':['Portaria 12/2018 · regroupement familial (PDF)','Ambassade du Brésil à Port-au-Prince','e-Consular · services consulaires','Police fédérale · enregistrement au Brésil']}
 zone={'pt-BR':'horário de Brasília','ht':'lè Brasília','fr':'heure de Brasília'}
 html=''
 for lang,title,date,h1,a,h2,b,docs,h3,c,d,official,allguides,warning in entries:
  links=''.join(f'<a href="{e(url)}">{e(label)} ↗</a>' for label,(_,url) in zip(labels[lang],refs,strict=True))
  items=''.join(f'<li>{s}</li>' for s in docs)
  html+=f'''<section class="reading" id="read-{lang}" lang="{lang}">
<h2>{title}</h2><div class="readingGrid">
<div><h3>{h1}</h3><p>{a}</p><h3>{h3}</h3><p>{c}</p><p>{d}</p></div>
<div><h3>{h2}</h3><p>{b}</p><ul>{items}</ul></div></div>
<h3>{official}</h3><div class="readingLinks">{links}<a href="leitura.html">{allguides} →</a></div>
<p class="revision">{date} · <time datetime="2026-12-17">17/12/2026</time> ({zone[lang]}). {warning}</p></section>'''
 names={k:v[0] for k,v in urls.items()}|{d[0]:d[1] for d in data['docs']}
 rows=sorted(data['guias'].items(),key=lambda x:names[x[0]].casefold())
 index=''.join(f'<li><a href="#{k}">{e(names[k])}</a></li>' for k,_ in rows)
 body=''
 for k,(prep,steps,error,url) in rows:
  tasks=''.join(f'<li>{e(s)}</li>' for s in steps.split('|') if s.strip())
  body+=f'<article id="{k}"><h2>{e(names[k])}</h2><p>{e(prep)}</p><ol>{tasks}</ol><p>{e(error)}</p><a href="{e(url)}">Consultar fonte ↗</a> · <a href="#indice">Índice ↑</a></article>'
 Path('leitura.html').write_text(f'''<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="referrer" content="no-referrer"><title>Haiti Connect • Guias em texto</title><style>body{{margin:auto;padding:20px;max-width:820px;background:#101010;color:#eee;font:17px/1.6 system-ui;overflow-wrap:anywhere}}a{{color:#a9c6ff}}article{{padding:18px 0;border-top:1px solid #444}}li{{margin:.5em 0}}@media print{{body,a{{background:white;color:black}}}}</style><a href="./">← Haiti Connect</a><h1 id="indice">Guias por assunto</h1><p>Guia independente · Edição de 17/12/2026 (horário de Brasília). As fontes incluem referências históricas. Confira a norma vigente e o serviço disponível antes de iniciar um pedido ou efetuar um pagamento.</p><ol>{index}</ol>{body}</html>''')
 return html
