let pdfEngine
async function loadEngine(){
 if(!pdfEngine)pdfEngine=(async()=>{
   const mod=id=>URL.createObjectURL(new Blob([Uint8Array.from(atob(el(id).textContent),c=>c.charCodeAt(0))],{type:'text/javascript'}))
   const lib=await import(mod('pdf-core'))
   lib.GlobalWorkerOptions.workerSrc=mod('pdf-worker')
   return lib
 })()
 return pdfEngine
}
function quality(ctx,label){
 const {width:w,height:h}=ctx.canvas
 const d=ctx.getImageData(0,0,w,h).data
 let min=255,max=0,ink=0
 for(let i=0;i<d.length;i+=4){
   const v=(d[i]+d[i+1]+d[i+2])/3
   min=Math.min(min,v);max=Math.max(max,v)
   if(v<238)ink++
 }
 if(max-min<12||ink<w*h*.0002)return label+' possivelmente em branco ou uniforme. Confira o original.'
 if(max-min<60)return label+' com contraste baixo. Revise a leitura.'
 return ''
}
async function pdfAudit(f){
 const data=new Uint8Array(await f.arrayBuffer())
 const part=(s)=>new TextDecoder('latin1').decode(s)
 if(!/^%PDF-[12]\.\d/.test(part(data.slice(0,10)))||!/startxref\s+\d+\s+%%EOF\s*$/.test(part(data.slice(-2048))))return ['O arquivo precisa ser PDF íntegro. Cabeçalho ou final inválido. Gere um novo PDF.']
 let job,timer
 try{
  const engine=await loadEngine()
  job=engine.getDocument({data,stopAtErrors:true,isEvalSupported:false,disableAutoFetch:true,disableStream:true,useWasm:false,useSystemFonts:true,maxImageSize:30000000})
  const timeout=new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('tempo')),30000)})
  const doc=await Promise.race([job.promise,timeout])
  if(!doc.numPages)throw Error()
  let notices=[]
  if(doc.numPages>30)notices.push('Mais de 30 páginas. Apenas as primeiras 30 foram analisadas.')
  for(let i=1;i<=Math.min(30,doc.numPages);i++){
   let p=await Promise.race([doc.getPage(i),timeout])
   let size=p.getViewport({scale:1}),viewport=p.getViewport({scale:700/Math.max(size.width,size.height)})
   const c=document.createElement('canvas');c.width=Math.ceil(viewport.width);c.height=Math.ceil(viewport.height)
   const ctx=c.getContext('2d',{willReadFrequently:true})
   await Promise.race([p.render({canvas:c,canvasContext:ctx,viewport}).promise,timeout])
   let problem=quality(ctx,'Página '+i)
   if(problem)notices.push(problem)
   p.cleanup()
  }
  return notices
 }catch(e){
   if(e.name==='PasswordException')return ['PDF protegido por senha. Solicite uma via aceita pelo órgão.']
   if(e.message==='tempo')return ['Análise interrompida por tempo. Revise o PDF antes de usar.']
   return ['Não foi possível abrir e renderizar o PDF. Pode estar corrompido ou ser incompatível com este navegador.']
 }finally{clearTimeout(timer);if(job)await job.destroy().catch(()=>{})}
}
async function inspectFile(f,mode,i){
 const a=[]
 if(!f.size)return ['Arquivo vazio.']
 if(mode===0&&i===0&&f.size>3e6)return ['Foto acima de 3 MB.']
 if(mode===2&&f.size>1e7)return ['Acima de 10 MB. Confira o limite da tela.']
 if(f.size>25e6)return ['Arquivo acima do limite local de análise de 25 MB. Verificação incompleta.']
 if(mode===2&&/[^a-z0-9_.-]/i.test(f.name))a.push('Prefira nome curto, sem caracteres especiais.')
 const head=new Uint8Array(await f.slice(0,5).arrayBuffer())
 const pdf=String.fromCharCode(...head)==='%PDF-',jpeg=head[0]===255&&head[1]===216&&head[2]===255
 if(mode&&!pdf)return ['O anexo precisa ser PDF.']
 if(!mode&&i===1&&!pdf&&!jpeg)return ['Passaporte fora dos formatos JPEG e PDF.']
 if(!mode&&i===0&&pdf)return ['Escolha uma imagem para a foto.']
 if(pdf){
   if(!/\.pdf$/i.test(f.name))a.push('Extensão diferente de PDF. Confira o formato solicitado.')
   return a.concat(await pdfAudit(f))
 }
 if(jpeg&&!/\.jpe?g$/i.test(f.name))a.push('Confira a extensão do JPEG.')
 if(!jpeg&&!(head[0]===137&&head[1]===80))return ['Imagem não reconhecida. O verificador lê somente JPEG, PNG e PDF. Confirme o formato oficial.']
 try{
   if(jpeg){let end=new Uint8Array(await f.slice(-2).arrayBuffer());if(end[0]!==255||end[1]!==217)a.push('Final JPEG inesperado. Confira se a imagem está completa.')}
   let im=await createImageBitmap(f)
   if(!i&&(im.width<413||im.height<531||im.width>6000||im.height>6000))a.push('Foto fora da faixa de 413 × 531 a 6000 × 6000 px.')
   const c=document.createElement('canvas');c.width=350;c.height=350
   const ctx=c.getContext('2d');ctx.drawImage(im,0,0,350,350);im.close()
   let issue=quality(ctx,'Imagem');if(issue)a.push(issue)
 }catch{a.push('Não foi possível ler a imagem. Exporte novamente.')}
 return a
}
function files(){
 out.innerHTML='<section class="guide"><h2>Conferir arquivos</h2><p>Leitura local, sem envio. Verifica formatos, limites conhecidos, abertura do PDF e indícios de páginas em branco ou com pouco contraste. Não certifica legibilidade, autenticidade, dpi ou aceitação oficial.</p><select id="kind" aria-label="Sistema"><option>SCI • Portaria 55</option><option>SISMIGRA • identificação</option><option>MigranteWeb • manual técnico</option></select><div id="inputs"></div><div id="result" role="status"></div><button id="empty">Limpar arquivos</button><h3>Compare com os originais</h3>'+['Nome, filiação, nascimento e número coincidem com o formulário','Todas as páginas, bordas, assinaturas e selos estão visíveis','Documento válido e versão exigida pelo órgão confirmados'].map(x=>'<label class="task"><input type="checkbox">'+x+'</label>').join('')+'<div id="official"></div></section>'
 let counter=0
 const input=el('inputs'),kind=el('kind'),result=el('result')
 function reset(){
 counter++;result.innerHTML=''
 let m=kind.selectedIndex
 input.innerHTML=(m?['Identificação ou anexo PDF']:['Foto','Passaporte • JPEG ou PDF','Outros anexos aplicáveis']).map((s,i)=>'<label class="task">'+s+'<input type="file" '+(i===2?'multiple':'')+'></label>').join('')
 el('official').innerHTML=links(['faq','guia','manual'][m])
 out.querySelectorAll('[type=checkbox]').forEach(c=>c.checked=false)
 }
 kind.onchange=el('empty').onclick=reset;reset()
 input.onchange=async()=>{
 let run=++counter,mode=kind.selectedIndex,total=0,alerts=[]
 out.querySelectorAll('[type=checkbox]').forEach(c=>c.checked=false)
 result.textContent='Conferindo neste dispositivo…'
 for(const [i,label] of [...input.children].entries()){
  const files=label.querySelector('input').files
  if(!files.length&&i!==2)alerts.push('Falta selecionar '+label.textContent+'.')
  for(const [j,f] of [...files].entries()){
   if(run!==counter||!input.isConnected)return
   total+=f.size
   try{for(let msg of await inspectFile(f,mode,i))alerts.push(label.textContent+' '+(j+1)+' — '+msg)}
   catch{alerts.push('Não foi possível concluir a leitura. Revise o arquivo manualmente.')}
  }
 }
 if(!mode&&total>1e7)alerts.push('Conjunto acima de 10 MB.')
 if(mode===1)alerts.push('Confira manualmente 300 a 500 dpi no digitalizador.')
 if(run===counter)result.innerHTML='<div class="note">'+(total/1e6).toFixed(2)+' MB • '+(alerts.map(esc).join('<br>')||'Sem alertas automáticos. Revise os originais antes de enviar.')+'</div>'
 }
}
