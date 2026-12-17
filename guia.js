const guides=data.guias,registry=Object.fromEntries(docs.map(d=>[d[0],d]))
const done=new Set(), docName=id=>urls[id]?.[0]||registry[id][1]
const shortcuts={ec:'cad rec emba visto sci55',mw:'contamw manual sei externo p38 p67',contamw:'mw manual',externo:'sei mw',sei:'externo mw',manual:'mw p38',sci55:'faq mail acom p55 p59 p67',sci:'visto emba',loginpf:'guia form registro agenda consulta',pf:'registro loginpf agenda',res:'loginpf casa casal penal',registro:'loginpf trad unidade',die:'HT-006 HT-016 HT-033 HT-031',kids:'HT-003 HT-011 HT-009',arq:'HT-005 HT-007 HT-027',pol:'HT-013 HT-034',mae:'legal trad',faq:'sci55 mail acom',cad:'ec rec'}
const gotoGuide=id=>'<button class="how" data-open="'+id+'">'+esc(docName(id))+'　›</button>'
const more=s=>'<div class="links">'+ids(s).map(gotoGuide).join('')+'</div>'
const guided=(key,t)=>'<button class="how" data-open="'+key+'">'+esc(t)+'</button>'
let priorScroll=0
const extra={
 ec:['Meus serviços consulares → Continuar para um pedido existente. Para um novo pedido, use Iniciar Serviço.','Leia o título e as instruções locais. Se o serviço não aparecer, interrompa e consulte a Embaixada.','Nos campos exibidos, use a identidade do beneficiário correto. Confira documento de origem, acentos, sobrenomes e datas antes de avançar.','Se o serviço pedir anexos, confira extensão e limite na própria tela. Digitalize a peça inteira e os versos com selos.','Antes de enviar, confira o resumo. Se houver devolução, volte ao serviço existente, leia o motivo e substitua apenas o que foi pedido. Guarde a confirmação de reenvio.','Se o posto liberar agenda após validação, escolha uma vaga real, guarde a confirmação e prepare os originais. Envio e confirmação de horário são marcos separados.'],
 manual:['Referência técnica do manual, pp. 25–26. No Painel → Acompanhar Processos, localize o número, imigrante e situação EM EXIGÊNCIA.','Na coluna de ações, procure o triângulo Cumprir Exigência. Leia todas as descrições e anote o prazo da notificação.','Quando o controle existir, confira Reenviar Documento? e o item marcado NOK. Escolha Efetuar upload do arquivo no item correspondente.','Selecione o PDF e use Salvar. Confira o nome e use o download para validar o conteúdo salvo. Se estiver errado, corrija antes da conclusão.','Repita por documento. Siga a instrução final da tela e procure recibo ou alteração do andamento. Se continuar pendente, confirme com o MJSP antes do prazo. Salvar um anexo não comprova o cumprimento inteiro.'],
 mw:['Se aparecer exigência, abra o guia Manual MigranteWeb abaixo. Se estiver em análise, acompanhe o mesmo número.','Se houver deferimento, leia o ato e verifique emissão individual. Se houver indeferimento, preserve decisão e data de ciência e procure orientação de recurso.']
}
function showGuide(id){
 let [prep,steps,error,url]=guides[id],d=registry[id],title=docName(id)
 const list=[...steps.split('|'),...(extra[id]||[])],notes={
 ec:'Entrada verificada publicamente em Porto Príncipe. Botões do painel identificados em captura de Porto Príncipe. Serviços, botões, anexos e agenda podem mudar.',
 manual:'Manual técnico geral. Só siga se o processo existente mostrar essa ação. A Portaria 38 não aceita pedidos novos.',
 sci:'Roteiro de preparação para formulário geral, sem acesso à tela privada. Não use para iniciar a via 55.',
 sci55:'O convite é pessoal. O botão de referência leva ao FAQ, não a uma solicitação pública.',
 gru:'Não pagar sem confirmar a cobrança. O agendamento da PF é gratuito.',
 iom:'Lista histórica. Não efetue nenhum pagamento com base nesta ficha.'}
 const src=[...new Set([url,...(d?.[6]||[]),...(id==='manual'?['https://portaldeimigracao.mj.gov.br/images/manuais/MANUAL_MIGRANTEWEB_Ver._2.pdf#page=25']:[]),...(id==='ec'?['https://ec-madri.itamaraty.gov.br/','https://ec-portoprincipe.itamaraty.gov.br/']:[])])]
 let info=notes[id]||d?.[7]||data.status[id]||'Referência pública'
 out.innerHTML='<div class="row"><button id="return">← Voltar</button><a href="#pasta-'+owner[id][0]+'">Pasta · '+owner[id][1]+'</a><button id="print">Imprimir ficha</button></div><section class="guide"><span class="num">GUIA DE EXECUÇÃO　 /　 '+esc(id.toUpperCase())+'</span><h2>'+esc(title)+'</h2>'+(d?'<p>'+esc(d[2]+' · '+d[3])+'</p><b>'+esc(d[4])+'</b>':'')+'<div class="note">'+esc(info)+' • 17/12/2026</div><h3>Antes de começar</h3><p>'+linked(prep)+'</p>'+(d?'<details><summary>Contexto e requisitos registrados</summary><p>'+linked(d[5])+'</p></details>':'')+'<div class="row"><h3>Checklist de execução</h3><span class="pill" id="score"></span></div><progress id="measure" max="'+list.length+'"></progress>'+list.map((s,i)=>'<label class="task"><input type="checkbox" data-item="'+id+'-'+i+'"><span><b>'+(i+1)+'. </b>'+linked(s)+'</span></label>').join('')+'<div class="note"><b>Erro a evitar e como corrigir</b><br>'+linked(error)+'</div><div class="links">'+(urls[id]?anchor(id==='sci55'?'Ler instruções oficiais':urls[id][0],urls[id][1],'primary'):'')+(id==='manual'||id==='mw'?anchor('Acesso à conta vinculada','https://migrante.mj.gov.br/login'):'')+src.map((u,i)=>anchor((i+1)+' · '+esc(new URL(u).hostname),u)).join('')+'</div><small>Fontes de orientação podem não emitir o documento. Confirme o atendimento antes de pagar ou se deslocar. Marcações temporárias.</small></section>'+(shortcuts[id]?'<h3>Guias relacionados</h3>'+more(shortcuts[id]):'')+(['manual','faq','sci55','loginpf','guia'].includes(id)?'<p><a href="#conferir">Conferir arquivos neste dispositivo →</a></p>':'')
 if(actions[id])out.querySelector('.guide h2').insertAdjacentHTML('afterend','<div class="fast"><b>Serviços relacionados</b>'+quick(actions[id])+'</div>')
 if(urls[id]&&direct.has(id))out.querySelector('.guide h2').insertAdjacentHTML('afterend','<div class="fast"><small>'+esc(kindOf(id))+'</small>'+quick(id)+'</div>')
 const seen=new Set()
 out.querySelectorAll('.guide a[target]').forEach(a=>{
  if(!seen.has(a.href)){seen.add(a.href);return}
  if(a.parentElement.classList.contains('links'))a.remove()
  else a.replaceWith(a.textContent.replace('↗',''))
 })
 const tasks=[...out.querySelectorAll('[data-item]')]
 function update(){let n=tasks.filter(t=>t.checked).length;el('measure').value=n;el('score').textContent=n+' / '+tasks.length}
 tasks.forEach(t=>{t.checked=done.has(t.dataset.item);t.onchange=()=>{done[t.checked?'add':'delete'](t.dataset.item);update()}});update()
 el('print').onclick=()=>window.print()
 el('return').onclick=()=>{if(history.state?.guide)history.back();else location.hash='guias'}
}
out.addEventListener('click',e=>{let b=e.target.closest('[data-open]');if(!b)return
 history.replaceState({...history.state,y:scrollY},'')
 history.pushState({guide:true},'','#guia-'+b.dataset.open);q.value='';draw();el('tabs').scrollIntoView()})
__VALIDAR__
function kit(evidence=[]){
 let rows=[]
 const add=(id,label,ref='')=>rows.push([id,label,ref])
 if(mode===1){
 add('Pasta original','Recibo, número, data de recebimento e beneficiário','mw')
 add('Andamento','Última notificação e prazo. Se houver exigência, organizar cada resposta na mesma ordem.','manual')
 add('Decisão','Confirmar deferimento individual e emissão antes de avaliar a 55','p55')
 }else if(mode===2){
 add('Condição','Autorização deferida e vínculo do art. 2º conferidos. Prova para controle interno, sem recolocar o anexo revogado.','p59')
 add('Acesso','Convite individual recebido no e-mail correto','sci55')
 add('Anexo','Páginas de identificação de viagem válida','die')
 add('Anexo','Foto OACI, limites de imagem e tamanho somados conferidos','faq')
 if(minor)add('Menor','Autorização para emissão com firmas reconhecidas','p55')
 }else if(mode===4){
 add('Registro','Requerimento de registro de visto temporário','form')
 add('Identificação','Documento de viagem ou equivalente aceito','registro')
 add('Visto','Formulário original do visto. Confirmar equivalente da via eletrônica','registro')
 add('Reunião familiar','Documento de identificação do chamante','registro')
 add('Se aplicável','Confirmar isenção ou comprovante da taxa 140120','p55')
 add('Se solicitado','Foto 3×4 em caso de indisponibilidade biométrica ou certidões atualizadas em caso de dúvida','registro')
 }else{
 add('Requerimento',mode===0?'Formulário indicado pelo posto após confirmar canal aberto':'Formulário de autorização de residência na PF',mode===0?'visto':'res')
 add('Identificação',mode===0?'Documento de viagem válido':'Identidade ou documento de viagem. Conferir filiação e certidão se faltar',mode===0?'die':'res')
 add('Chamante','Identidade e verificação da residência ou nacionalidade',mode===0?'p12':'res')
 add('Declaração',mode===0?'Residência atual ou futura no Brasil':'Residência atual no Brasil',mode===0?'p12':'casa')
 add('Vínculo',proofs[k],['HT-007','HT-019','HT-005','HT-005','HT-006','HT-005','HT-006','HT-011','p12'][k])
 if(k<2)add('Casal','Declaração conjunta de continuidade da união e convivência. Modelo PF apenas para a via compatível',mode===0?'p12':'casal')

 if(minor)add('Menor','Verificar representação, autorização aplicável, situação dos dois responsáveis e eventual decisão de guarda','HT-011')
 if(!mode){
 add('Transporte','A tela pede reservas de bilhetes aéreos. Confirme o que o posto aceita antes de comprar.','p12')
 add('Porto Príncipe','Conferir foto OACI, Acte de Naissance, recibo RER e carta-convite com firma reconhecida no checklist VITEM XI.','ec')
 add('Antecedentes','Para a tela VITEM XI de Porto Príncipe, confira o casier judiciaire. O campo rejeita Certificat de Bonne Vie et Mœurs. Confirmar tratamento de menores e exceções para refugiados','p12')
 add('Se aplicável','Imunização exigida pela Anvisa e comprovante de emolumentos se devidos','visto')
 }else{
 add('Antecedentes','Certidões ou equivalente judicial dos locais de residência nos últimos cinco anos. Verificar exceções','p12')
 add('Declaração','Ausência de antecedentes em qualquer país nos cinco anos anteriores, se verdadeira','penal')
 add('Conferência PF','Verificar fotos 3×4, tradução, legalização e taxas ou isenção conforme lista atual','trad')
 }}
 rows.push(...evidence)
 return '<details id="pack"><summary>Conferir a pasta · <span id="packStatus" aria-live="polite"></span></summary><label class="pending"><input type="checkbox" id="pending"> Mostrar só o que falta revisar</label>'+(!mode?'<p><a href="#vitem">Ver os 31 campos observados em Porto Príncipe →</a></p>':'')+'<p>Triagem para a rota escolhida. Confirme elegibilidade e exceções primeiro. Marque os itens condicionais depois de verificar se se aplicam.</p>'+rows.map(([a,b,c],i)=>'<div class="task"><input type="checkbox" data-pack="'+i+'" id="pack'+i+'"><span><label for="pack'+i+'"><b>'+a+'</b> · '+b+'</label><br>'+gotoGuide(c)+(direct.has(c)?quick(c):actions[c]?quick(actions[c]):'')+'</span></div>').join('')+'</details>'
}
