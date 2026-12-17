let answers={}
const yesNo=['Selecione','Sim','Não','Preciso confirmar']
function decision(){
 const questions=[],warnings=[],blocked=[],evidence=[]
 const ask=(id,title,options=yesNo)=>{
   questions.push(field(id,title,options,answers[id]||0))
   return answers[id]||0
 }
 const requireYes=(id,title,reason)=>{
   let answer=ask(id,title)
   if(answer!==1)blocked.push(answer===2?reason:'Confirme — '+title)
 }
 if(mode===1||mode===4)return {questions,blocked,warnings,evidence}
 if(!profile)blocked.push('Escolha a situação do chamante para verificar o fundamento.')
 if(mode===2){
   if(new Date().toISOString().slice(0,10)>'2026-12-31')blocked.push('Prazo da última norma consultada encerrado. Consulte a legislação posterior antes de usar esta via.')
   if(profile!==2)blocked.push('A via especial requer chamante haitiano com residência humanitária. Se o título mudou, consulte o MRE.')
   requireYes('origin','Pessoa haitiana ou apátrida residente no Haiti?','Revise nacionalidade e residência exigidas pela 55.')
   requireYes('old','Pedido da 38 recebido até 31/12/2024?','A 38 não recebe novos pedidos.')
   requireYes('grant','Deferimento individual e visto ainda não emitido?','Consulte a decisão individual e a emissão antes de continuar.')
   requireYes('invite','Convite individual do MRE disponível?','Não use o SCI geral. Confira o e-mail e solicite orientação sobre o convite.')
 }else if([4,5].includes(profile))blocked.push('Há restrição ao fundamento do chamante. Confira o título e a via com a autoridade antes de preparar documentos.')
 if(k===8)blocked.push('O vínculo exige avaliação individual. Dependência isolada não cria nova categoria.')
 if(k===0&&mode===0){
   const proxy=ask('proxy','Casamento realizado por procuração?')
   if(proxy!==2)blocked.push(proxy===1?'O art. 2º, §4º da Portaria 12 impede a concessão do visto conjugal nessa hipótese.':'Confirme como foi celebrado o casamento.')
 }
 if(k===7)requireYes('guard','A pessoa chamada é responsável legal por brasileiro?','Verifique o sentido da guarda e a nacionalidade da pessoa protegida.')
 if(minor&&[0,1,3,6,7].includes(k))blocked.push('Vínculo e menoridade exigem avaliação individual de capacidade e representação.')
 if([4,5].includes(k)){
   let age=answers.years
   questions.push('<label>Idade em anos completos<input type="number" min="0" max="120" step="1" id="years" placeholder="Ex. 21" value="'+esc(age??'')+'"></label>')
   if(age===undefined||age===''||!Number.isInteger(+age)||age<0||age>120)blocked.push('Informe uma idade válida em anos completos.')
   else if((+age<18)!==!!minor)blocked.push('A faixa etária e a idade estão diferentes. Corrija antes de avançar.')
   else if(+age>=18){
     const study=+age<=24?ask('study','É estudante com comprovação?'):2
     const dep=ask('dep','Há dependência econômica comprovada?')
     if(study===1)evidence.push(['Estudo','Conferir matrícula e documento que comprove a condição atual de estudante.','HT-021'])
     else if(dep===1)evidence.push(['Dependência','Conferir provas da dependência econômica em relação ao chamante.','BR11'])
     else blocked.push(+age<=24?'É preciso comprovar estudo ou dependência econômica.':'Acima de 24 anos, exige-se dependência econômica comprovada para este vínculo.')
   }
 }
 if(minor){
   const legal=ask('parent','Representação do menor',['Selecione','Ambos os responsáveis disponíveis','Guarda ou representação judicial','Um genitor faleceu','Responsável ausente ou em conflito'])
   if(!legal||legal===4)blocked.push('Esclareça a representação e os consentimentos com o órgão competente.')
   if(legal===2)evidence.push(['Guarda','Conferir decisão, extensão de poderes e consentimentos exigidos.','HT-011'])
   if(legal===3)evidence.push(['Óbito','Conferir certidão de óbito e autoridade do responsável sobrevivente.','HT-009'])
 }
 if(mode===2&&evidence.length)warnings.push('Documentos de vínculo são para revisão interna. Anexe somente os itens exigidos na via especial.')
 return {questions,blocked,warnings,evidence}
}
function renderRoute(){
 const simple=mode===1||mode===4
 const {questions,blocked,warnings,evidence}=decision()
 const inputs=field('mode','Situação da pessoa chamada',routes,mode)+(simple?'':field('profile','Quem chama no Brasil',profileNames,profile)+field('kin','Vínculo de quem vem',kin,k)+field('age','Idade de quem vem',['18 anos ou mais','Menor de 18'],minor))
 const ref=mode===2?'p55 p59 p67 mw mail':'p12 emba dpu'
 const notice=[common,'A 38 não recebe novos pedidos. '+validity,validity,'Para pessoa já no Brasil que deseja pedir residência por vínculo familiar.','Verifique o registro em até 90 dias após o ingresso com visto temporário.'][mode]
 const controls='<div class="row"><h2>Monte seu roteiro</h2><div><button id="clear">Reiniciar</button> <button id="print">Imprimir</button></div></div><div class="bar">'+inputs+questions.join('')+'</div>'
 const stepsList=blocked.length?[]:steps()
 let body=blocked.length?'<section class="stop"><b>Antes de montar a pasta</b><ul>'+blocked.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ul>'+links(ref)+'</section>':
 '<p class="fine">Triagem preliminar. A autoridade decide o pedido. '+warnings.join(' ')+'</p>'+kit(evidence)+fees(mode)+'<div class="row"><h2>Passo a passo <small id="count"></small></h2></div><progress id="prog" max="'+stepsList.length+'"></progress><small>Marcação temporária. Alterar respostas ou recarregar limpa as marcações.</small>'+stepsList.map(([t,p,s],i)=>'<article><input type="checkbox" id="c'+i+'"><div><span class="num">ETAPA 0'+(i+1)+'</span><h3><label for="c'+i+'">'+t+'</label></h3><p>'+p+'</p>'+links(s)+'</div></article>').join('')
 out.innerHTML='<section class="fast"><div class="row"><b>Consultas rápidas</b><a href="#guias">Todas as pastas →</a></div>'+quick(['mw acom ec passht suivi','mw contamw externo','mw acom','loginpf agenda statuspf valrnm','loginpf agenda statuspf mov'][mode])+'</section>'+controls+body+'<div class="note">'+notice+'</div><h3>Consultar orientações</h3>'+more('ec mw manual sci55 loginpf die arq pol')
 function reset(){packOpen=false;xiChecked.clear();checks.clear();done.clear()}
 out.querySelectorAll('.bar select,.bar input').forEach(x=>x.onchange=()=>{
   let i=x.selectedIndex
   if(['mode','profile','kin','age'].includes(x.id))answers={}
   if(x.id==='mode'){mode=i;profile=k=minor=0}
   else if(x.id==='profile')profile=i
   else if(x.id==='kin')k=i
   else if(x.id==='age')minor=i
   else if(x.id==='years'){answers.years=x.value;delete answers.study;delete answers.dep}
   else answers[x.id]=i
   reset();renderRoute()
 })
 el('clear').onclick=()=>{if((done.size||xiChecked.size||checks.size)&&!confirm('Limpar todas as marcações desta sessão e reiniciar a triagem?'))return;reset();answers={};mode=k=profile=minor=0;renderRoute()}
 el('print').onclick=printReview
 if(blocked.length){el('print').disabled=true;return}
 reviewPack()
 function update(){el('prog').value=checks.size;el('count').textContent=checks.size+' de '+stepsList.length+' concluídas'}
 stepsList.forEach((_,i)=>{let c=el('c'+i);c.checked=checks.has(i);c.parentElement.classList.toggle('done',c.checked);c.onchange=()=>{checks[c.checked?'add':'delete'](i);c.parentElement.classList.toggle('done',c.checked);update()}})
 update()
}
