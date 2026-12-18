// Ordem observada nas seis capturas de Dados pessoais, sem dados de conta.
const xiFields=[
 ['Nome do requerente','Confira a grafia completa no passaporte de quem pede o visto. O titular da conta pode ser outra pessoa.'],
 ['Data de nascimento','Use dd/mm/aaaa. Compare a certidão e o passaporte. Resolva divergências antes do envio.'],
 ['Estado civil','Informe a situação atual conforme o registro civil. União estável e casamento são situações distintas.'],
 ['Sexo','Confira o documento de viagem e as opções disponíveis no portal.'],
 ['Local de nascimento — país/estado/cidade','Consulte a certidão. Exemplo fictício para o Haiti — Haiti / Ouest / Port-au-Prince.'],
 ['Nacionalidade','Confira a nacionalidade no passaporte, independentemente do país de residência.'],
 ['Nome da mãe','Transcreva a filiação da certidão, sem abreviar.'],
 ['Nome do pai','Use o registro de nascimento. Se faltar filiação, solicite orientação ao posto antes de preencher.'],
 ['Dados do representante legal','Se houver representação, confira nome e poderes no documento de representação.'],
 ['Foto recente padrão OACI/ICAO','Prepare uma foto frontal recente, sem filtros. Confirme medidas e formato nas instruções.'],
 ['Passaporte','Confira validade e legibilidade da página de identificação, inclusive as linhas inferiores. Confira quais páginas anexar.','passht suivi'],
 ['Certidão de nascimento (Acte de Naissance)','Confira nome, data e filiação no ato do registro civil. Confirme com o posto antes de substituir por extrato dos Arquivos Nacionais.'],
 ['Motivo da viagem, período de permanência e cidade onde morará no Brasil','Informe o vínculo, o período previsto e a cidade real. Exemplo fictício — Reunião com minha esposa por dois anos em Curitiba, PR.'],
 ['Recibo de Entrega de Requerimento (RER)','O RER é gerado pelo formulário eletrônico de visto. Confira se já existe um recibo. Use o formulário geral apenas quando indicado para sua via. Preserve o convite individual se houver.','sci acom'],
 ['Comprovante de pagamento','Confirme a modalidade, eventual isenção, valor e canal oficial antes de pagar. Se houver isenção, consulte o posto sobre este campo.'],
 ['Atestado de bons antecedentes — casier judiciaire','O posto rejeita Certificats de Bonne Vie et Mœurs neste campo. Confirme o título do documento, emissor e validade antes de pagar pela emissão.'],
 ['Carta-convite com firma reconhecida em cartório','Peça ao chamante uma carta com os dados coerentes com o pedido. Confira o reconhecimento de firma e digitalize também o selo.'],
 ['Reservas dos bilhetes aéreos','Confira nome e itinerário na reserva. A tela não exige expressamente compra definitiva. Evite custos irreversíveis.'],
 ['Nome do chamante','Confira o nome do familiar que chama para o Brasil no documento dele.'],
 ['Documento de identidade brasileiro do chamante (frente e verso)','Prepare os dois lados legíveis. Se o chamante for estrangeiro, confirme qual documento o posto aceita.'],
 ['Visto do chamante','Para chamante não brasileiro. Se não houver visto, confirme com o posto a alternativa aceita antes de anexar outro documento.'],
 ['Documento comprobatório do vínculo familiar entre o requerente e o chamante','Confira a ligação entre os nomes. Exemplos para verificar com o posto — certidão de casamento para cônjuges ou nascimento para filiação.'],
 ['Documentos que demonstrem união estável de fato','Se aplicável, selecione fotos comuns do casal, e-mails ou mensagens pertinentes. Fotos íntimas serão excluídas e podem causar indeferimento imediato.'],
 ['Formulário de autorização de emissão de visto para menor','Para menor, confira o modelo e os responsáveis exigidos pelo posto. A autorização de viagem tem outra finalidade.'],
 ['Declaração de dependência econômica','A tela menciona irmãos, irmãs, padrastos, madrastas, enteados e enteadas. Prevê firma reconhecida em cartório no Brasil. Verifique a elegibilidade separadamente.'],
 ['Documentos comprobatórios da dependência econômica','Quando aplicável, reúna comprovantes de transferências bancárias em nome do chamado. Confira beneficiário e datas.'],
 ...Array.from({length:5},(_,i)=>['Documentos adicionais ('+(i+1)+')','Reserve para complementos pertinentes conforme as instruções. Evite duplicar documentos.'])
]
const xiText=new Set([1,2,3,4,5,6,7,8,9,13,19]),xiRed=new Set([2,4,6,10,11,12,14,15,16,17,18,19,20,22])
const xiChecked=new Set()
function xiView(){
 out.innerHTML='<small>PORTO PRÍNCIPE · E-CONSULAR</small><h2>VITEM XI · Dados pessoais</h2><p>Meus serviços consulares → Visto temporário XI → Continuar → Instruções. Se já existe um pedido, evite abrir outro. Confira a modalidade antes de usar este roteiro, especialmente se recebeu convite da Portaria 55.</p>'+quick('ec')+
 '<p>Fonte — seis capturas da etapa Dados pessoais. Os nomes dos campos foram resumidos. As dicas são de preparação. A borda vermelha sozinha não confirma obrigatoriedade. Taxas, isenções, limites dos arquivos e agendamento dependem das instruções ainda não verificadas.</p>'+
 '<div class="row"><h3 id="xiCount" aria-live="polite"></h3><button id="xiReset">Limpar marcações</button></div><p>Marque o que já conferiu, inclusive se o item se aplica ao seu caso. As marcas somem ao recarregar. Nenhum arquivo é enviado.</p><div class="links" id="xiFilter"></div><div id="xiList"></div><p>No portal, abaixo do quinto espaço adicional, aparecem Instruções, Salvar e fechar e Próxima etapa. A captura não mostra calendário nem confirmação de vaga.</p>'
 const count=()=>el('xiCount').textContent=xiChecked.size+' de 31 itens revisados'
 const filter=k=>{
 el('xiFilter').innerHTML=['Todos','Dados · 11','Anexos · 20','Borda vermelha · 14','A revisar'].map((t,i)=>'<button aria-pressed="'+(i===k)+'" data-x="'+i+'">'+t+'</button>').join('')
 el('xiList').innerHTML=xiFields.map(([name,tip,links],i)=>{
 const n=i+1,d=xiText.has(n),r=xiRed.has(n)
 if(![true,d,!d,r,!xiChecked.has(n)][k])return ''
 return '<article class="box" id="xi'+n+'"><small>'+n+' / 31 · '+(d?'Dado':'Anexo')+(r?' · Borda vermelha':'')+'</small><h3><label><input type="checkbox" value="'+n+'" '+(xiChecked.has(n)?'checked':'')+'> '+esc(name)+'</label></h3><p>'+esc(tip)+'</p>'+xiGuide(n)+(links?quick(links):'')+'</article>'
 }).join('')||'<p>Todos os itens foram revisados. Confira as instruções oficiais.</p>'
 count()
 }
 let mode=0
 el('xiFilter').onclick=e=>{if(e.target.dataset.x)filter(mode=+e.target.dataset.x)}
 el('xiList').onchange=e=>{const n=+e.target.value;xiChecked[e.target.checked?'add':'delete'](n);if(mode===4)filter(mode);else count()}
 el('xiReset').onclick=()=>{xiChecked.clear();filter(mode=0)}
 filter(0)
}

function xiGuide(n){
 const a=data.anexos,i=n-14,card=a.itens[i]
 const route=card?a.routes[i]:n===11?[14,1]:[2,3,5,7,8,12].includes(n)?[7,2]:[9,25,26].includes(n)?[3,11]:n>=27?[2]:[1,2]
 const links=route.map(key=>{
  const [label,url]=a.links[key]
  return '<a target="_blank" rel="noopener noreferrer" href="'+esc(url)+'">'+esc(label)+' ↗</a>'
 }).join('')
 const txt=a.texts[i]
 const model=txt?'<details><summary>'+(n===17?'Carta-convite editável · modelo não oficial':'Mensagem para adaptar')+'</summary><p class="xiSample">'+esc(txt)+'</p><a download="'+(n===17?'carta-convite':'consulta-'+n)+'.txt" href="data:text/plain;charset=utf-8,'+encodeURIComponent(txt)+'">Baixar texto (.txt)</a></details>':''
 const extra=n>=27?'Use este espaço apenas para complemento pertinente. Confira a instrução do posto antes de incluir documentos pessoais.':n===25?'Descreva quem sustenta quem, desde quando e quais despesas cobre. Peça o modelo e as regras de assinatura ao posto.':n===26?'Organize remessas ou despesas comprovadas por data, pagador e beneficiário. Confirme os meios de prova aceitos.':''
 return '<div class="xiGuide">'+(card?'<details><summary>'+esc(a.labels[i])+' · passo a passo</summary><p><b>'+esc(card[1])+'</b></p><p>'+esc(card[2])+'</p><p>'+esc(a.notes[i])+'</p><p>'+esc(card[3])+'</p>'+(n===15?'<p>'+esc(a.payment)+'</p>':'')+'</details>':extra?'<p>'+extra+'</p>':'')+model+links+'</div>'
}
