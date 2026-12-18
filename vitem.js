// A posição de cada campo corresponde à numeração do formulário.
const xiFields=[
 ['Nome do requerente','Confira a grafia completa no passaporte de quem pede o visto. O titular da conta pode ser outra pessoa.'],
 ['Data de nascimento','Use dd/mm/aaaa. Compare a certidão e o passaporte. Resolva divergências antes do envio.'],
 ['Estado civil','Informe a situação atual conforme o registro civil. União estável e casamento são situações distintas.'],
 ['Sexo','Confira o documento de viagem e as opções disponíveis no portal.'],
 ['Local de nascimento — país/estado/cidade','Consulte a certidão. Exemplo fictício: Haiti / Ouest / Port-au-Prince.'],
 ['Nacionalidade','Confira a nacionalidade no passaporte, independentemente do país de residência.'],
 ['Nome da mãe','Transcreva a filiação da certidão, sem abreviar.'],
 ['Nome do pai','Use o registro de nascimento. Se faltar filiação, solicite orientação ao posto antes de preencher.'],
 ['Dados do representante legal','Se houver representação, confira nome e poderes no documento de representação.'],
 ['Foto recente padrão OACI/ICAO','Prepare uma foto frontal recente, sem filtros. Confirme medidas e formato nas instruções.'],
 ['Passaporte','Verifique a validade e as páginas exigidas. A identificação e as linhas inferiores devem estar legíveis.','passht suivi'],
 ['Certidão de nascimento (Acte de Naissance)','Confira nome, data e filiação no ato do registro civil. Confirme com o posto antes de substituir por extrato dos Arquivos Nacionais.'],
 ['Motivo da viagem, período de permanência e cidade onde morará no Brasil','Informe o vínculo, o período previsto e a cidade real. Exemplo fictício — Reunião com minha esposa por dois anos em Curitiba, PR.'],
 ['Recibo de Entrega de Requerimento (RER)','O RER e o comprovante bancário são documentos distintos.','sci acom'],
 ['Comprovante de pagamento','Evite depósitos em contas pessoais ou antigas da OIM. A GRU da Polícia Federal se destina a outros serviços.'],
 ['Atestado de bons antecedentes — casier judiciaire','O posto recusa o Certificat de Bonne Vie et Mœurs.'],
 ['Carta-convite com firma reconhecida em cartório','Declare apenas despesas e hospedagem que você assumiu.'],
 ['Reservas dos bilhetes aéreos','Evite comprar passagens sem reembolso antes da decisão.'],
 ['Nome do chamante',''],
 ['Documento de identidade brasileiro do chamante (frente e verso)','A residência no Brasil não confere nacionalidade brasileira.'],
 ['Visto do chamante',''],
 ['Documento comprobatório do vínculo familiar entre o requerente e o chamante','A elegibilidade depende das regras da modalidade escolhida.'],
 ['Documentos que demonstrem união estável de fato','Imagens íntimas serão excluídas e podem levar ao indeferimento imediato.'],
 ['Formulário de autorização de emissão de visto para menor','A autorização de viagem ou de passaporte tem outra finalidade.'],
 ['Declaração de dependência econômica','O formulário menciona irmãos, irmãs, padrastos, madrastas, enteados e enteadas. Prevê firma reconhecida em cartório no Brasil. Verifique a elegibilidade separadamente.'],
 ['Documentos comprobatórios da dependência econômica','Quando aplicável, reúna comprovantes de transferências bancárias em nome do chamado. Confira beneficiário e datas.'],
 ...Array.from({length:5},(_,i)=>['Documento adicional '+(i+1),''])
]
const xiText=new Set([1,2,3,4,5,6,7,8,9,13,19]),xiRed=new Set([2,4,6,10,11,12,14,15,16,17,18,19,20,22])
const xiChecked=new Set()
function xiView(){
 out.innerHTML='<small>PORTO PRÍNCIPE · E-CONSULAR</small><h2>VITEM XI · Dados pessoais</h2><p>Para retomar um pedido, abra Meus serviços consulares → Visto temporário XI → Continuar → Instruções. Se recebeu um convite da Portaria 55, siga o link individual. Use “Salvar e fechar” para pausar. Avançar não reserva vaga.</p>'+quick('ec')+
 '<p>A borda vermelha não determina quais campos são obrigatórios. Consulte as instruções do posto sobre taxas, formatos de arquivo e agendamento.</p>'+
 '<div class="row"><h3 id="xiCount" aria-live="polite"></h3><button id="xiReset">Limpar marcações</button></div><p>Marque os itens revisados. Ao recarregar, as marcações serão apagadas.</p><div class="links" id="xiFilter"></div><div id="xiList"></div>'
 const count=()=>el('xiCount').textContent=xiChecked.size+' de 31 itens revisados'
 const filter=k=>{
 el('xiFilter').innerHTML=['Todos','Dados · 11','Anexos · 20','Borda vermelha · 14','A revisar'].map((t,i)=>'<button aria-pressed="'+(i===k)+'" data-x="'+i+'">'+t+'</button>').join('')
 const additional=[]
 const primary=xiFields.map(([name,tip,links],i)=>{
 const n=i+1,d=xiText.has(n),r=xiRed.has(n)
 if(![true,d,!d,r,!xiChecked.has(n)][k])return ''
 if(n>=27){
  additional.push('<label id="xi'+n+'"><input type="checkbox" value="'+n+'" '+(xiChecked.has(n)?'checked':'')+'> '+esc(name)+'</label>')
  return ''
 }
 return '<article class="box" id="xi'+n+'"><small>'+n+' / 31 · '+(d?'Dado':'Anexo')+(r?' · Borda vermelha':'')+'</small><h3><label><input type="checkbox" value="'+n+'" '+(xiChecked.has(n)?'checked':'')+'> '+esc(name)+'</label></h3>'+(tip?'<p>'+esc(tip)+'</p>':'')+xiGuide(n,links)+'</article>'
 }).join('')
 const group=additional.length?'<article class="box" id="xiExtra"><small>27–31 / 31</small><h3>Documentos adicionais</h3><p>Use estes espaços para os complementos solicitados pelo posto. Evite repetir anexos.</p>'+additional.join('')+quick('ec')+'</article>':''
 el('xiList').innerHTML=primary+group||'<p>Todos os itens foram revisados. Confira as instruções oficiais.</p>'
 count()
 }
 let mode=0
 el('xiFilter').onclick=e=>{if(e.target.dataset.x)filter(mode=+e.target.dataset.x)}
 el('xiList').onchange=e=>{const n=+e.target.value;xiChecked[e.target.checked?'add':'delete'](n);if(mode===4)filter(mode);else count()}
 el('xiReset').onclick=()=>{xiChecked.clear();filter(mode=0)}
 filter(0)
}

function xiGuide(n,shortcuts){
 const a=data.anexos,i=n-14,card=a.itens[i]
 const route=card?a.routes[i]:n===11?[14,1]:[2,3,5,7,8,12].includes(n)?[7,2]:[9,25,26].includes(n)?[3,11]:[1,2]
 const used=new Set(route.map(k=>a.links[k][1]))
 const more=ids(shortcuts||'').filter(k=>!used.has(urls[k][1])).join(' ')
 const links=route.map(key=>{
  const [label,url]=a.links[key]
  return '<a target="_blank" rel="noopener noreferrer" href="'+esc(url)+'">'+esc(label)+' ↗</a>'
 }).join('')
 const txt=a.texts[i]
 const model=txt?'<details><summary>'+(n===17?'Carta-convite editável · modelo não oficial':'Mensagem para adaptar')+'</summary><p class="xiSample">'+esc(txt)+'</p><a download="'+(n===17?'carta-convite':'consulta-'+n)+'.txt" href="data:text/plain;charset=utf-8,'+encodeURIComponent(txt)+'">Baixar texto (.txt)</a></details>':''
 const extra=n===25?'Descreva quem sustenta quem, desde quando e quais despesas cobre. Peça o modelo e as regras de assinatura ao posto.':n===26?'Organize remessas ou despesas comprovadas por data, pagador e beneficiário. Confirme os meios de prova aceitos.':''
 return '<div class="xiGuide">'+(card?'<details><summary>'+esc(a.labels[i])+'</summary><p><b>'+esc(card[1])+'</b></p><p>'+esc(card[2])+'</p><p>'+esc(a.notes[i])+'</p>'+(n===15?'<p>'+esc(a.payment)+'</p>':'')+'</details>':extra?'<p>'+extra+'</p>':'')+model+links+(more?quick(more):'')+'</div>'
}
