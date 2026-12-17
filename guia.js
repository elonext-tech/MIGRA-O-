const guides=data.guias,registry=Object.fromEntries(docs.map(d=>[d[0],d]))
const done=new Set(), docName=id=>urls[id]?.[0]||registry[id][1]
const shortcuts={ec:'cad rec emba visto sci55',mw:'manual sei p38 p67',manual:'mw p38',sci55:'faq mail acom p55 p59 p67',sci:'visto emba',loginpf:'guia form registro agenda consulta',pf:'registro loginpf agenda',res:'loginpf casa casal penal',registro:'loginpf trad unidade',die:'HT-006 HT-016 HT-033 HT-031',kids:'HT-003 HT-011 HT-009',arq:'HT-005 HT-007 HT-027',pol:'HT-013 HT-034',mae:'legal trad',faq:'sci55 mail acom',cad:'ec rec'}
const gotoGuide=id=>'<button class="how" data-open="'+id+'">'+esc(docName(id))+'　›</button>'
const more=s=>'<div class="links">'+ids(s).map(gotoGuide).join('')+'</div>'
const guided=(key,t)=>'<button class="how" data-open="'+key+'">'+esc(t)+'</button>'
function intro(){return '<h2>Guias de execução</h2><p>Abra uma tarefa para ver o preparo, a sequência, os erros e as fontes. Marque uma etapa só depois de conferir o resultado.</p>'+groups.map(([t,s])=>'<h3>'+t+'</h3>'+more(s)).join('')+'<h2>Documentos por país</h2>'+more(docs.map(d=>d[0]).join(' '))}
let priorScroll=0
const extra={
 ec:['Meus serviços consulares → Novo serviço. Essa sequência é documentada em outros postos. Confirme se aparece no Haiti.','Leia o título e as instruções locais. Se o serviço não aparecer, interrompa e consulte a Embaixada.','Nos campos exibidos, use a identidade do beneficiário correto. Confira documento de origem, acentos, sobrenomes e datas antes de avançar.','Se o serviço pedir anexos, confira extensão e limite na própria tela. Digitalize a peça inteira e os versos com selos.','Antes de enviar, confira o resumo. Se houver devolução, volte ao serviço existente, leia o motivo e substitua apenas o que foi pedido. Guarde a confirmação de reenvio.','Se o posto liberar agenda após validação, escolha uma vaga real, guarde a confirmação e prepare os originais. Envio e confirmação de horário são marcos separados.'],
 manual:['Referência técnica do manual, pp. 25–26. No Painel → Acompanhar Processos, localize o número, imigrante e situação EM EXIGÊNCIA.','Na coluna de ações, procure o triângulo Cumprir Exigência. Leia todas as descrições e anote o prazo da notificação.','Quando o controle existir, confira Reenviar Documento? e o item marcado NOK. Escolha Efetuar upload do arquivo no item correspondente.','Selecione o PDF e use Salvar. Confira o nome e use o download para validar o conteúdo salvo. Se estiver errado, corrija antes da conclusão.','Repita por documento. Siga a instrução final da tela e procure recibo ou alteração do andamento. Se continuar pendente, confirme com o MJSP antes do prazo. Salvar um anexo não comprova o cumprimento inteiro.'],
 mw:['Se aparecer exigência, abra o guia Manual MigranteWeb abaixo. Se estiver em análise, acompanhe o mesmo número.','Se houver deferimento, leia o ato e verifique emissão individual. Se houver indeferimento, preserve decisão e data de ciência e procure orientação de recurso.']
}
function showGuide(id){
 let [prep,steps,error,url]=guides[id],d=registry[id],title=docName(id)
 const list=[...steps.split('|'),...(extra[id]||[])],notes={
 ec:'Entrada verificada publicamente em Porto Príncipe. O fluxo após login é referência de outros postos e orientação de conferência. Serviços, botões, anexos e agenda podem mudar.',
 manual:'Manual técnico geral. Só siga se o processo existente mostrar essa ação. A Portaria 38 não aceita pedidos novos.',
 sci:'Roteiro de preparação para formulário geral, sem acesso à tela privada. Não use para iniciar a via 55.',
 sci55:'O convite é pessoal. O botão de referência leva ao FAQ, não a uma solicitação pública.',
 gru:'Não pagar sem confirmar a cobrança. O agendamento da PF é gratuito.',
 iom:'Lista histórica. Não efetue nenhum pagamento com base nesta ficha.'}
 const src=[...new Set([url,...(d?.[6]||[]),...(id==='manual'?['https://portaldeimigracao.mj.gov.br/images/manuais/MANUAL_MIGRANTEWEB_Ver._2.pdf#page=25']:[]),...(id==='ec'?['https://ec-madri.itamaraty.gov.br/','https://ec-portoprincipe.itamaraty.gov.br/']:[])])]
 let info=notes[id]||d?.[7]||data.status[id]||'Referência pública'
 out.innerHTML='<div class="row"><button id="return">← Voltar</button><button id="print">Imprimir ficha</button></div><section class="guide"><span class="num">GUIA DE EXECUÇÃO　 /　 '+esc(id.toUpperCase())+'</span><h2>'+esc(title)+'</h2>'+(d?'<p>'+esc(d[2]+' · '+d[3])+'</p><b>'+esc(d[4])+'</b>':'')+'<div class="note">'+esc(info)+' • 17/12/2026</div><h3>Antes de começar</h3><p>'+esc(prep)+'</p>'+(d?'<details><summary>Contexto e requisitos registrados</summary><p>'+esc(d[5])+'</p></details>':'')+'<div class="row"><h3>Checklist de execução</h3><span class="pill" id="score"></span></div><progress id="measure" max="'+list.length+'"></progress>'+list.map((s,i)=>'<label class="task"><input type="checkbox" data-item="'+id+'-'+i+'"><span><b>'+(i+1)+'. </b>'+esc(s)+'</span></label>').join('')+'<div class="note"><b>Erro a evitar e como corrigir</b><br>'+esc(error)+'</div><div class="links">'+(urls[id]?anchor(id==='sci55'?'Ler instruções oficiais':urls[id][0],urls[id][1],'primary'):'')+(id==='manual'?anchor('Acesso à conta vinculada','https://migrante.mj.gov.br/login'):'')+src.map((u,i)=>anchor((i+1)+' · '+esc(new URL(u).hostname),u)).join('')+'</div><small>Fontes de orientação podem não emitir o documento. Confirme o atendimento antes de pagar ou se deslocar. Marcações temporárias.</small></section>'+(shortcuts[id]?'<h3>Guias relacionados</h3>'+more(shortcuts[id]):'')+(['manual','faq','sci55','loginpf','guia'].includes(id)?'<p><a href="#conferir">Conferir arquivos neste dispositivo →</a></p>':'')
 const tasks=[...out.querySelectorAll('[data-item]')]
 function update(){let n=tasks.filter(t=>t.checked).length;el('measure').value=n;el('score').textContent=n+' / '+tasks.length}
 tasks.forEach(t=>{t.checked=done.has(t.dataset.item);t.onchange=()=>{done[t.checked?'add':'delete'](t.dataset.item);update()}});update()
 el('print').onclick=()=>window.print()
 el('return').onclick=()=>{if(history.state?.guide)history.back();else location.hash='guias'}
}
out.addEventListener('click',e=>{let b=e.target.closest('[data-open]');if(!b)return
 history.replaceState({...history.state,search:q.value,y:scrollY},'')
 history.pushState({guide:true},'','#guia-'+b.dataset.open);q.value='';draw();el('tabs').scrollIntoView()})
function files(){
 out.innerHTML='<section class="guide"><h2>Conferir arquivos</h2><p>Conferência local opcional. Nenhum arquivo é transmitido ou guardado. Use apenas em dispositivo de confiança. A análise não verifica assinatura, resolução em dpi, autenticidade ou aceitação pelo órgão.</p><select id="kind" aria-label="Sistema"><option>SCI • Portaria 55</option><option>SISMIGRA • identificação</option><option>MigranteWeb • orientação do manual</option></select><div id="inputs"></div><div id="result" role="status"></div><button id="empty">Limpar arquivos</button></section>'
 let counter=0
 function reset(){
 counter++;el('result').innerHTML=''
 el('inputs').innerHTML=(el('kind').selectedIndex?['Identificação ou anexo PDF']:['Foto','Passaporte • JPEG ou PDF','Outros anexos aplicáveis']).map((s,i)=>'<label class="task">'+s+'<input type="file" '+(i===2?'multiple':'')+'></label>').join('')
 }
 el('kind').onchange=el('empty').onclick=reset;reset()
 el('inputs').onchange=async()=>{
 let run=++counter,mode=el('kind').selectedIndex,total=0,alerts=[]
 for(const [i,input] of [...el('inputs').children].entries()){
 let fs=input.querySelector('input').files
 if(!fs.length&&i!==2)alerts.push('Falta selecionar '+input.textContent+'.')
 for(let f of fs){
 total+=f.size
 if(!f.size)alerts.push('Arquivo vazio.')
 let sig=Array.from(new Uint8Array(await f.slice(0,5).arrayBuffer())).join(',')
 let pdf=sig==='37,80,68,70,45',jpeg=sig.startsWith('255,216,255,')
 if(mode&&!pdf)alerts.push('O anexo precisa ser PDF.')
 if(mode===1)alerts.push('Confira manualmente 300 a 500 dpi no digitalizador.')
 if(mode===2&&f.size>1e7)alerts.push('Acima de 10 MB. Confira o limite da tela.')
 if(mode===2&&/[^a-z0-9_.-]/i.test(f.name))alerts.push('Prefira nome curto, sem caracteres especiais.')
 if(!mode&&i===1&&!pdf&&!jpeg)alerts.push('Passaporte fora dos formatos JPEG e PDF.')
 if(!mode&&!i){if(f.size>3e6)alerts.push('Foto acima de 3 MB.')
 else try{let im=await createImageBitmap(f);if(im.width<413||im.height<531||im.width>6000||im.height>6000)alerts.push('Foto fora da faixa de 413 × 531 a 6000 × 6000 px.');im.close()}catch{alerts.push('Não foi possível ler as dimensões da foto.')}}
 }}
 if(!mode&&total>1e7)alerts.push('Conjunto acima de 10 MB.')
 if(run===counter)el('result').innerHTML='<div class="note">'+(total/1e6).toFixed(2)+' MB • '+(alerts.join(' ')||'Nenhum alerta nos itens medidos. Confira visualmente os originais e a tela oficial.')+'</div>'
 }
}
function kit(){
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
 add('Reunião familiar','Documento de identificação do chamante','rn')
 add('Se aplicável','Confirmar isenção ou comprovante da taxa 140120','p55')
 add('Se solicitado','Foto 3×4 em caso de indisponibilidade biométrica ou certidões atualizadas em caso de dúvida','registro')
 }else{
 add('Requerimento',mode===0?'Formulário indicado pelo posto após confirmar canal aberto':'Formulário de autorização de residência na PF',mode===0?'visto':'res')
 add('Identificação',mode===0?'Documento de viagem válido':'Identidade ou documento de viagem. Conferir filiação e certidão se faltar','die')
 add('Chamante','Identidade e verificação da residência ou nacionalidade','rn')
 add('Declaração',mode===0?'Residência atual ou futura no Brasil':'Residência atual no Brasil',mode===0?'p12':'casa')
 add('Vínculo',proofs[k],['HT-007','HT-019','HT-005','HT-005','HT-006','HT-005','HT-006','HT-011','p12'][k])
 if(k<2)add('Casal','Declaração conjunta de continuidade da união e convivência. Modelo PF apenas para a via compatível',mode===0?'p12':'casal')
 if(k===4||k===5)add('Se necessário','Comprovação de estudo ou dependência segundo a hipótese','HT-020')
 if(minor)add('Menor','Verificar representação, autorização aplicável, situação dos dois responsáveis e eventual decisão de guarda','HT-011')
 if(!mode){
 add('Entrada','Comprovante de transporte aceito pelo posto','p12')
 add('Antecedentes','Atestado de origem ou equivalente aceito. Confirmar tratamento de menores e exceções para refugiados','HT-013')
 add('Se aplicável','Imunização exigida pela Anvisa e comprovante de emolumentos se devidos','visto')
 }else{
 add('Antecedentes','Certidões ou equivalente judicial dos locais de residência nos últimos cinco anos. Verificar exceções','p12')
 add('Declaração','Ausência de antecedentes em qualquer país nos cinco anos anteriores, se verdadeira','penal')
 add('Conferência PF','Verificar fotos 3×4, tradução, legalização e taxas ou isenção conforme lista atual','trad')
 }}
 return '<details><summary>Conferir a pasta • '+rows.length+' verificações</summary><p>Triagem para a rota escolhida. Confirme elegibilidade e exceções primeiro. Marque os itens condicionais depois de verificar se se aplicam.</p>'+rows.map(([a,b,c],i)=>'<div class="task"><input type="checkbox" data-pack="'+i+'" id="pack'+i+'"><span><label for="pack'+i+'"><b>'+a+'</b> · '+b+'</label><br>'+gotoGuide(c)+'</span></div>').join('')+'</details>'
}
