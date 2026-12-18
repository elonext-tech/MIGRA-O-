function linked(s){
 return String(s).split(/(https?:\/\/[^\s<>"]+|[\w.-]+@[\w.-]+\.[a-z]{2,})/gi).map(x=>{
  if(!/^https?:\/\//.test(x)&&!x.includes('@'))return esc(x)
  let url=x.replace(/[.,;)]+$/,'')
  return anchor(esc(url),url.startsWith('http')?url:'mailto:'+url)+esc(x.slice(url.length))
 }).join('')
}
const aliases={
 passht:'paspo paspoort passeport haiti haitiano renovar pedir fazer agendamento primeira via delidoc demanda',
 suivi:'suivi demande consultar acompanhar andamento rastrear passaporte haitiano paspo passeport haiti',
 statuspf:'verificar consultar acompanhar consultar protocolo carteira pronta rnm rne crnm migracao andamento retirada consulta pf',
 valrnm:'verificar autenticidade registro migratorio protocolo rnm pf certidao',
 mov:'comprovante movimentacao historico movimentos migratorios entrada saida viagem pf',
 cpfext:'cpf haitiano estrangeiro inscricao emitir solicitar cadastrar formulario primeira via',
 cpffora:'cpf exterior haiti estrangeiro residente exterior',cpfstatus:'andamento consulta protocolo cpf',
 cac:'antecedentes criminais certidao policia federal pf emitir nada consta brasil',valcac:'validar antecedentes criminais pf',
 nat:'naturalizado naturalizacao brasileira positiva negativa',oni:'cin kat idantite carteira identidade haitiana oni haiti',
 cartorio:'segunda via certidao nascimento casamento obito brasileira registro civil',
 hipo:'nao tenho dinheiro isencao taxas pf hipossuficiencia declaracao',contamw:'login entrar migrante web acesso conta',externo:'login entrar sei externo mjsp',
 mw:'migrante web processo pesquisar andamento consulta protocolo exigencia',
 manual:'migrante web cumprir exigencia reenviar documento nok',
 ec:'econsular e consular entrar consulado porto principe agendar novo servico',
 cad:'cadastro econsular criar conta sem cpf',rec:'esqueci senha econsular',
 faq:'foto tamanho limite megabytes arquivos 55',sci55:'convite link pessoal 55 aprovado',
 mail:'mudar alterar email e mail haiti',loginpf:'sismigra login entrar estrangeiros registro',
 agenda:'agendar pf marcar horario agendamento policia federal reagendar',rn:'rne ren rnm certidao migratoria',
 die:'passaporte haitiano passeport paspo haiti renovar',arq:'achiv archives certidao nascimento casamento extrato',
 pol:'policia certificado dcpj antecedentes criminais haiti',senha:'esqueci senha govbr gov br',cpf:'imprimir comprovante cpf',gov:'govbr criar conta',pf:'crnm rne rnm registro primeira via',p55:'portaria visto eletronico',acom:'acompanhar visto sci andamento'
}
function splitWords(s){
 return norm(s).replace(/\u00ad/g,'').replace(/\b(autenticar|validacao|autenticidade|validar|verificar)\b/g,'validar').replace(/\b(consulta|consultar|consulte)\b/g,'consulta').replace(/\b(emitir|emissao|pedir|solicitar|solicitacao)\b/g,'pedir').replace(/[^a-z0-9]+/g,' ').split(' ').filter(w=>w&&!['da','do','de','dos','das','o','a','e','como','para','um','uma','no','na','fazer','quero','meu','minha','ver','se','esta','ja','qual','preciso','gostaria','posso','pra','pelo','por','online','onde','tirar'].includes(w))
}
function searchAll(value){
 const terms=splitWords(value.replace(/migrante\s*web/ig,'migrante web').replace(/e[- ]consular/ig,'econsular')),match=text=>terms.every(w=>text.includes(w))
 if(!terms.length){out.innerHTML='<p>Digite o nome de um documento, órgão ou serviço.</p>';return}
 const hits=[]
 for(const [id,v] of Object.entries(guides)){
  const d=registry[id],title=docName(id),name=splitWords([title,id,d?.[2],d?.[3]]).join(' '),tags=name+' '+splitWords(aliases[id]||'').join(' ')
  const text=tags+' '+splitWords(vocabulary.get(owner[id]?.[1])||'').join(' ')+' '+splitWords([v.slice(0,3),d?.[4],d?.[5]]).join(' ')
  if(!match(text))continue
  const score=(direct.has(id)?155:0)+(name.startsWith(terms.join(' '))?80:0)+(match(name)?50:0)+(match(tags)?35:0)+(urls[id]?4:0)+terms.filter(x=>name.includes(x)).length*5
  hits.push({id,title,score,url:urls[id]?.[1]||v[3],sub:d?d[2]+' · '+d[3]:v[0]})
 }
 hits.sort((a,b)=>b.score-a.score)
 const matches=issues.filter(x=>match(splitWords(x).join(' ')))
 const examples=cases.filter(x=>match(splitWords(Object.values(x)).join(' ')))
 let html='<div class="row"><h2>Busca em todo o acervo</h2><button id="resetSearch">Limpar busca</button></div>'
 const definitions=glossary.filter(([name])=>match(splitWords(name).join(' ')))
 if(definitions.length)html+=definitions.map(([name,desc])=>'<details class="term"><summary>'+name+'</summary><p>'+desc+'</p></details>').join('')
 const exact=folders.find(([key,title])=>norm(title)===value||key===value)
 if(exact){
  out.innerHTML=html+shelf(exact,true)
  el('resetSearch').onclick=()=>{q.value='';draw();q.focus()}
  return
 }
 if(terms.some(w=>['reuniao','familiar','familia','vitem'].includes(w)))html+='<div class="fast"><a href="#roteiro" id="matchRoute">Reunião familiar • conferir o meu caso →</a>'+quick('mw ec acom')+'</div>'
 const xiHits=xiFields.filter((row,i)=>match(splitWords(['vitem xi econsular reuniao familiar',...row.slice(0,2),...(data.anexos.itens[i-13]||[]),data.anexos.notes[i-13]||'']).join(' ')))
 if(xiHits.length)html+='<div class="fast"><a id="xiGo" href="#vitem">VITEM XI · '+esc(xiHits.length===31?'Conferir 31 campos':xiHits[0][0])+' →</a></div>'
 const specificCPF=terms.includes('cpf')&&hits.some(x=>owner[x.id]===owner.cpf)&&!terms.some(w=>['gov','conta','senha','consular','econsular','sismigra','pf'].includes(w))
 const grouped=new Map()
 for(const {id} of hits){
  if(specificCPF&&owner[id]!==owner.cpf)continue
  const row=owner[id]
  if(!grouped.has(row))grouped.set(row,[])
  grouped.get(row).push(id)
 }
 for(const [[key,title],list] of grouped)html+='<h2><a href="#pasta-'+key+'">'+title+' →</a></h2>'+shelfItems(list)
 if(!specificCPF&&matches.length)html+='<h2>Dificuldades</h2>'+matches.map(x=>entry(...x)).join('')
 if(!specificCPF&&examples.length)html+='<h2>Simulações</h2>'+examples.map(r=>entry(r.id+' · '+r.caso,[r.procedimento,r.solucao,r.risco].join('. '),'p12 faqpf')).join('')
 if(!definitions.length&&!xiHits.length&&!hits.length&&!matches.length&&!examples.length)html+='<p>Nada encontrado. Tente menos palavras ou um dos temas abaixo.</p>'+more('mw ec die agenda')
 out.innerHTML=html
 if(el('xiGo'))el('xiGo').onclick=()=>{q.value='';if(location.hash==='#vitem')draw()}
 if(el('matchRoute'))el('matchRoute').onclick=()=>{q.value='';if(location.hash==='#roteiro')draw()}
 el('resetSearch').onclick=()=>{q.value='';draw();q.focus()}
}
