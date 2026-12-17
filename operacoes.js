const actions={
 BR01:'cpfext cpffora cpfstatus cpf cpfval',BR02:'loginpf valrnm statuspf',BR03:'statuspf loginpf agenda',BR04:'sinpa',BR05:'cac valcac',BR06:'ctps',BR07:'nat',BR08:'cartorio',BR09:'cartorio',BR10:'casa assinar validar',BR11:'ctps cnis',BR12:'ctps cnis',BR13:'ctps cnis',BR14:'casal',BR15:'loginpf agenda statuspf',BR18:'cnis',
 'HT-001':'passht suivi','HT-002':'passht suivi','HT-016':'oni postosht',
 ins:'cpfext cpffora cpfstatus',cpf:'cpfstatus cpfval',res:'loginpf agenda statuspf',consulta:'statuspf loginpf',pf:'loginpf agenda statuspf',form:'loginpf',sis:'loginpf',die:'passht suivi',kids:'passht suivi',manual:'contamw mw',sei:'externo',visto:'sci acom',emba:'ec cad rec',rn:'valrnm',guia:'loginpf',modelos:'casa casal penal hipo',sci55:'acom mail',faq:'acom mail',
 statuspf:'loginpf',mov:'minhas',passht:'suivi oni',suivi:'passht',oni:'postosht',cac:'valcac',assinar:'validar',contamw:'mw',mw:'contamw'
}
const tasks=[
 ['Consultas e acompanhamento','mw acom statuspf suivi cpfstatus minhas'],
 ['Solicitações e agenda','loginpf agenda ec contamw externo sci'],
 ['Documentos do Haiti','passht oni postosht'],
 ['CPF e documentos brasileiros','cpfext cpffora cpf cpfval cartorio nat sinpa ctps cnis'],
 ['Certidões e validação','mov cac valcac valrnm assinar validar'],
 ['Modelos e taxas','casal casa penal hipo gru'],
 ['Acesso ao e-Consular','cad rec']
]
const direct=new Set(tasks.flatMap(g=>ids(g[1])))
function kindOf(id){
 return data.types[id]||(!direct.has(id)?'Orientação':'Serviço externo')
}
function quick(s){
 return '<div class="links">'+ids(s).map(id=>anchor(urls[id][0],urls[id][1])).join('')+'</div>'
}
