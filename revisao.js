const glossary=[
 ['Chamante','Familiar que fundamenta o pedido no Brasil. Confira a nacionalidade ou o título de residência e a relação familiar.'],
 ['Chamado ou requerente do visto','Pessoa que pretende vir ao Brasil. O titular da conta que abre o formulário pode ser outra pessoa.'],
 ['VITEM XI','Visto temporário para reunião familiar. A via de emissão depende do caso.'],
 ['SCI','Sistema Consular Integrado. O formulário geral de visto e o convite individual da Portaria 55 têm entradas diferentes.'],
 ['RER','Recibo de Entrega de Requerimento. Identifica o preenchimento do formulário de visto. Não comprova pagamento, agendamento ou aprovação.'],
 ['CPF','Cadastro de Pessoas Físicas. Antes de pedir inscrição, confira se a pessoa já tem um número.'],
 ['RNM e RNE','Registro Nacional Migratório. O RNM é o número de registro. RNE é a denominação anterior.'],
 ['CRNM','Carteira de Registro Nacional Migratório. A emissão do documento e a retirada na unidade são etapas distintas.'],
 ['GRU','Guia de Recolhimento da União. Emitir a guia não comprova a quitação. Confira o código e a isenção antes de pagar.'],
 ['Protocolo','Identifica o pedido no sistema de origem. Guarde com a data e o nome do serviço.'],
 ['Exigência','Pedido de correção ou complemento. Confira a notificação, o prazo e o canal do processo original.'],
 ['Deferimento','Decisão favorável sobre o pedido analisado. Se for autorização prévia, confira separadamente a emissão do visto.'],
 ['Casier judiciaire','Documento de antecedentes indicado na tela VITEM XI de Porto Príncipe. O posto rejeita o Certificat de Bonne Vie et Mœurs nesse campo.']
]
function fees(route){
 const publicPF=anchor('Tabela de taxas da PF','https://www.gov.br/pf/pt-br/assuntos/imigracao/card/taxas')
 const text=[
 'No VITEM XI de Porto Príncipe há um campo para comprovante. Confirme a tabela consular, a isenção e o canal de pagamento nas instruções do posto. Não use uma GRU da Polícia Federal para pagar o visto.',
 'Antes de qualquer cobrança, confira o andamento no processo original. A Portaria 67 não reabriu pedidos pela Portaria 38.',
 'O art. 8º da Portaria 55 isenta o beneficiário de taxas, emolumentos e multas para visto, registro e autorização de residência prévia. O parágrafo único admite cobrança por serviços pré-consulares de terceiros contratados pelo governo brasileiro. Confirme a contratação e solicite recibo.',
 'A PF distingue a análise da autorização de residência (140066) da emissão da CRNM (140120). Verifique quais cobranças se aplicam e se há isenção antes de gerar cada guia.',
 'Para registrar visto temporário, a PF lista a emissão da CRNM (140120) quando aplicável. Confira o art. 8º se foi beneficiado pela Portaria 55. Não some automaticamente a taxa de análise de residência.'
 ][route]
 return '<div class="note"><b>Antes de pagar</b><p>'+text+'</p><div class="links">'+(route>=3?publicPF:'')+ids(['emba p12','mw p67','p55 p67','res hipo','registro p55'][route]).map(k=>anchor(...urls[k])).join('')+'</div></div>'
}
let packOpen=false
function reviewPack(){
 const panel=el("pack")
 panel.open=packOpen
 panel.ontoggle=()=>{if(panel.isConnected)packOpen=panel.open}
 const nodes=[...out.querySelectorAll('[data-pack]')]
 const status=el('packStatus'),filter=el('pending')
 function paint(){
  const count=nodes.filter(n=>n.checked).length
  status.textContent=count+' de '+nodes.length+' revisados · '+(nodes.length-count)+' a revisar'
  for(const n of nodes)n.closest('.task').hidden=filter.checked&&n.checked
 }
 nodes.forEach(n=>{
  const key='pack'+n.dataset.pack
  n.checked=done.has(key)
  n.onchange=()=>{done[n.checked?'add':'delete'](key);paint()}
 })
 filter.onchange=paint
 paint()
}
function printReview(){
 const pack=el('pack'),pending=el('pending')
 if(!pack)return window.print()
 const open=pack.open,filtered=pending.checked
 pack.open=true
 pending.checked=false
 pending.onchange()
 const restore=()=>{pack.open=open;pending.checked=filtered;pending.onchange()}
 window.addEventListener('afterprint',restore,{once:true})
 window.print()
}
