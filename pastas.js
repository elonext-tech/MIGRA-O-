// Uma única pasta por ficha. Mantenha os IDs públicos estáveis.
const library=[
 ['Brasil',[
 ['cpf','CPF','Inscrição, acompanhamento e comprovantes','cpfext cpffora cpfstatus cpf cpfval ins BR01'],
 ['gov','GOV.BR','Conta e recuperação de senha','gov senha'],
 ['registro','RNM e CRNM','Registro, carteira e consulta de protocolo','statuspf consulta valrnm rn pf registro BR02 BR03'],
 ['residencia','Residência','Autorização e comprovantes de endereço','res BR15 casa BR10 BR17'],
 ['pf','Polícia Federal e SISMIGRA','Agenda, unidades, formulários e taxas','loginpf agenda unidade form modelos hipo gru sis guia faqpf'],
 ['movimentos','Movimentos migratórios','Certidão de entradas e saídas','mov minhas'],
 ['trabalho','Trabalho e previdência','Carteira digital e extrato CNIS','ctps cnis BR06 BR18'],
 ['civil','Registro civil brasileiro','Nascimento, casamento e segunda via','cartorio BR08 BR09'],
 ['naturalizacao','Naturalização','Certidão positiva ou negativa','nat BR07'],
 ['passaporte-br','Passaporte brasileiro','Pedido e preparação','sinpa BR04'],
 ['penal','Antecedentes brasileiros','Certidão da PF, validação e declaração','cac valcac penal BR05'],
 ['assinatura','Assinatura digital','Assinar e verificar pelo ITI','assinar validar']]],
 ['Vistos e processos',[
 ['consular','e-Consular','Acesso, cadastro e Embaixada','ec cad rec emba'],
 ['visto','Visto e SCI','Formulário geral, RER e andamento','sci acom visto'],
 ['convite','Portaria 55','Convite individual, dúvidas e contato','sci55 faq mail p55'],
 ['migranteweb','MigranteWeb','Acesso, consulta e exigências','contamw mw manual'],
 ['sei','SEI do MJSP','Cadastro e acesso externo','externo sei'],
 ['normas','Legislação','Normas gerais, atos e alterações','p12 p38 p59 p67 ato'],
 ['apoio','Assistência e histórico','Defensoria e avisos anteriores','dpu noticia acnur iom']]],
 ['Haiti',[
 ['passaporte-ht','Passaporte haitiano','Solicitar, acompanhar ou informar perda','passht suivi die kids HT-001 HT-002 HT-031 HT-032'],
 ['cin','Identidade haitiana','CIN e postos da ONI','oni postosht HT-016'],
 ['fiscal','Documentos fiscais','NIF, aviso e recibo','HT-017 HT-033 HT-034'],
 ['arquivos','Registro civil haitiano','Arquivos Nacionais, certidões e extratos','arq HT-005 HT-006 HT-007 HT-008 HT-009 HT-026 HT-027 HT-029 HT-030'],
 ['antecedentes','Antecedentes haitianos','DCPJ e diferenças entre certificados','pol HT-013 HT-014 HT-015'],
 ['endereco','Residência no Haiti','Certificado de residência','HT-018'],
 ['escola','Estudos','Histórico escolar e diploma','HT-021 HT-022'],
 ['saude','Saúde','Atestado médico','HT-023']]],
 ['Família e autenticação',[
 ['uniao','União estável','Comprovação e declaração de convivência','casal BR14 HT-019'],
 ['menores','Menores e guarda','Autorização, conselho de família e adoção','HT-003 HT-010 HT-011 HT-012'],
 ['renda','Renda e dependência','Emprego, manutenção e sustento','BR11 BR12 BR13 HT-020 HT-024 HT-025'],
 ['representacao','Procurações','Representação no Brasil e no Haiti','BR16 HT-004'],
 ['legalizacao','Legalização e tradução','Assinatura, MAEC, Embaixada e PF','mae legal trad HT-028']]]
]
const folders=library.flatMap(([,rows])=>rows)
const owner=Object.fromEntries(folders.flatMap(row=>ids(row[3]).map(id=>[id,row])))
const folderIcon='<svg width="26" height="24" viewBox="0 0 26 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M2 19V5Q2 3 4 3H10L13 6H22Q24 6 24 8V19Q24 21 22 21H4Q2 21 2 19Z" fill="currentColor" fill-opacity=".09"/><path d="M2 10H24"/></svg>'
function directory(){
 out.innerHTML='<div class="row"><h2>Assuntos</h2><small>'+folders.length+' pastas</small></div><div class="links" id="regions"></div><div id="shelves"></div>'
 function paint(n){
 el('regions').innerHTML=['Todos',...library.map(x=>x[0])].map((s,i)=>'<button aria-pressed="'+(n===i)+'" data-region="'+i+'">'+s+'</button>').join('')
 el('shelves').innerHTML=library.map(([name,rows],i)=>n&&i+1!==n?'':'<h3>'+name+'</h3><div class="shelf">'+rows.map(([key,title,desc])=>'<a class="folder" href="#pasta-'+key+'">'+folderIcon+'<span><strong>'+title+'</strong><small>'+desc+'</small></span><b>›</b></a>').join('')+'</div>').join('')
 }
 el('regions').onclick=e=>{if(e.target.dataset.region)paint(+e.target.dataset.region)}
 paint(0)
}
const captions={die:'Requisitos para adultos',kids:'Requisitos para menores',ins:'Orientações da Receita',cpf:'Consultar situação e imprimir CPF',cpfstatus:'Acompanhar solicitação de CPF',sci55:'Instruções do convite',faq:'Perguntas frequentes',cpfext:'Inscrição de estrangeiro',cpffora:'Inscrição para residente no exterior'}
function shelfItems(list){
 const used=new Set()
 return list.map(id=>{
 const url=urls[id]?.[1],open=url&&!used.has(url)
 if(open)used.add(url)
 return '<div class="result shelfRow"><div><small>'+esc(registry[id]?(id.startsWith('HT')?'Documento · Haiti':'Documento · Brasil'):kindOf(id))+'</small><h3>'+esc(captions[id]||docName(id))+'</h3></div><div class="links">'+guided(id,'Ver passos')+(open?anchor(direct.has(id)?'Abrir serviço':id==='mail'?'Escrever':'Ver fonte',url):'')+'</div></div>'
 }).join('')
}
function shelf([key,title,desc,s],search=false){
 const list=ids(s)
 let html='<div class="row"><h2>'+title+'</h2><a href="#guias">Todas as pastas →</a></div><p>'+desc+'</p>'
 if(key==='cpf')html+='<div class="note">Já fez o pedido? Use o protocolo para acompanhar. Se já tem CPF, consulte a situação cadastral. Para conferir um comprovante recebido, escolha a validação.</div>'
 if(key==='antecedentes')html+='<div class="note">O formulário VITEM XI de Porto Príncipe pede casier judiciaire e rejeita Certificat de Bonne Vie et Mœurs.</div>'
 if(key==='apoio')html+='<p>O aviso do ACNUR e a lista da OIM são históricos. Não use valores antigos para pagar.</p>'
 if(key==='convite'||key==='normas')html+='<p>'+validity+' <a href="#pasta-'+(key==='normas'?'convite':'normas')+'">'+(key==='normas'?'Ver Portaria 55':'Ver demais normas')+'</a></p>'
 for(const [label,subset] of [['Serviços',list.filter(k=>direct.has(k))],['Orientações e fontes',list.filter(k=>!direct.has(k)&&urls[k])],['Preparação de documentos',list.filter(k=>registry[k])]]){
 if(subset.length)html+='<h3 class="shelfTitle">'+label+'</h3>'+shelfItems(subset)
 }
 if(search)return html
 out.innerHTML=html
}
