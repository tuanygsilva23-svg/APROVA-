// Transporte opcional: um único recurso JSON privado com validação por ETag.
const Exchange21=(()=>{
 let folder=null,remote=null,etag=null,base=null,pending=false,writing=false,dirty=false
 const status=text=>{const el=$('status21');if(el)el.textContent=text}
 function panel(){
 return '<section class="card"><h3>Cópia externa</h3>'+pairPanel21()+'<p>Escolha uma pasta privada para salvar arquivos JSON enquanto esta aba estiver aberta. Mantém um arquivo por dia e grava após alterações. A autorização termina ao fechar ou recarregar.</p><button data-file21="folder" '+(window.showDirectoryPicker?'':'disabled')+'>Escolher pasta</button> <button data-file21="stop">Parar cópias</button><small>'+(window.showDirectoryPicker?'':' Este navegador permite apenas o download manual.')+'</small><details><summary>Transferência entre aparelhos · experimental</summary><p>Exige endereço HTTPS privado já configurado para GET e PUT, autenticação, CORS e ETag forte. Não use links públicos. A cópia contém seus registros e anexos. A transferência é manual.</p><input id="url21" type="url" placeholder="URL privada do arquivo .json"><input id="token21" type="password" autocomplete="off" placeholder="Token de acesso temporário"><p><button data-file21="check">Conferir versão remota</button> <button data-file21="push">Enviar cópia</button></p><small>O envio só ocorre após confirmação. Para receber, confira o arquivo na área de restauração.</small></details><p role="status" id="status21">'+(folder?'Cópia externa ativa nesta aba':'Cópia externa desligada')+'</p></section>'
 }
 async function external(){
  if(!folder)return;if(writing){dirty=true;return}
  const dir=folder;writing=true
  try{
   const iso=new Date().toISOString(),data=JSON.stringify(Backup21.migrate({...s,lastBackup:iso}))
   const f=await dir.getFileHandle('APROVA21_'+clock207(iso).file.slice(0,10)+'_'+session+'.json',{create:true})
   const stream=await f.createWritable()
   await stream.write(data);await stream.close()
   if((await (await f.getFile()).text())!==data)throw Error('Arquivo não confirmado.')
   status('Cópia externa conferida às '+clock207(iso).time+' de Brasília.')
  }catch(e){folder=null;notify21('Cópia externa interrompida. Gere um backup manual. '+e.message)}
  finally{writing=false;if(dirty&&folder){dirty=false;setTimeout(external,50)}}
 }
 const session=Date.now().toString(36)
 let delay
 const prior=storage187.write
 storage187.write=function(data,reason){
  const ok=prior.call(this,data,reason)
  if(folder&&ok&&writing)dirty=true;else if(folder&&ok&&!delay)delay=setTimeout(()=>{delay=null;external()},12000)
  return ok
 }
 async function exchange(op){
  const url=new URL($('url21').value),token=$('token21').value.trim()
  if(url.protocol!=='https:'||url.username||url.password||!token||url.search||url.hash)throw Error('Use um endereço HTTPS privado sem credenciais na URL e informe o token.')
  const headers={Authorization:'Bearer '+token}
  const options={cache:'no-store',redirect:'error',credentials:'omit',referrerPolicy:'no-referrer',headers}
  if(op==='check'){
   remote=null;etag=null;base=null
   const r=await fetch(url,options)
   if(r.status===404){remote=url.href;status('Arquivo não encontrado. O envio tentará criar uma cópia sem substituir outra.');return}
   if(!r.ok)throw Error('Servidor indisponível ou acesso recusado.')
   const text=await r.text(),obj=Backup21.migrate(Backup21.parse(text)),tag=r.headers.get('ETag')
   await Backup21.preview({name:'Versão remota · '+url.hostname,text:async()=>text})
   if(!tag||!/^".+"$/.test(tag))throw Error('Servidor sem ETag forte. Envio desativado.')
   remote=url.href;etag=tag;base=obj
   status('Confira a versão remota antes de escolher qual manter.');return
  }
  if(remote!==url.href)throw Error('Confira o arquivo remoto antes de enviar.')
  if(base&&!Backup21.compatible(s,base))throw Error('Bases incompatíveis. Compare os backups antes de enviar.')
  const msg='Enviar os dados completos e anexos para '+url.hostname+'? '
  if(base){
   if(!await backupChoice11(msg+'A cópia remota será substituída.','Enviar',()=>Backup21.exportRemote(base),true))return
  }else if(!await ask18(msg+'Será criado um arquivo novo.'))return
  headers['Content-Type']='application/json';headers[etag?'If-Match':'If-None-Match']=etag||'*'
  const body=JSON.stringify(Backup21.migrate({...s,lastBackup:new Date().toISOString()}))
  remote=null
  const r=await fetch(url,{...options,method:'PUT',body})
  if(!r.ok)throw Error(r.status===412?'O outro aparelho alterou a cópia. Confira novamente.':'Servidor recusou o envio.')
  const verify=await fetch(url,{...options,headers:{Authorization:headers.Authorization}})
  if(!verify.ok||canonical21(Backup21.parse(await verify.text()))!==canonical21(JSON.parse(body)))throw Error('Confira o arquivo remoto. Não foi possível validar o conteúdo.')
  const nextTag=verify.headers.get('ETag')
  if(nextTag&&/^".+"$/.test(nextTag)){etag=nextTag;base=JSON.parse(body);remote=url.href}
  status('Envio validado. Confira a cópia no outro aparelho.')
 }
 document.addEventListener('click',async e=>{
  const cmd=e.target.closest?.('[data-file21]')?.dataset.file21
  if(!cmd||pending)return
  pending=true
  try{
   if(cmd==='stop'){folder=null;status('Cópia externa desligada.')}
   else if(cmd==='folder'){folder=await window.showDirectoryPicker({mode:'readwrite'});await external()}
   else await exchange(cmd)
  }catch(e){status(e.name==='AbortError'?'Cancelado.':e.message)}finally{pending=false}
 })
 return {panel}
})()

// Comparação a três vias. As ausências são exclusões apenas em relação à origem.
function reconcile21(origin,local,other){
 const eq=(a,b)=>canonical21(a)===canonical21(b)
 if(!origin.pair21||origin.pair21!==local.pair21||origin.pair21!==other.pair21)
  throw Error('Use a mesma cópia inicial de pareamento nos dois aparelhos.')
 for(const k of ['customDisciplines','disciplineIds21','discNames100','contests','eq213']){
  if(!eq(origin[k],local[k])||!eq(origin[k],other[k]))throw Error('Estrutura ou concursos divergentes. Confira os cadastros antes de combinar.')
 }
 if(local.timer||other.timer||origin.timer)throw Error('Use cópias sem cronômetro em andamento.')
 const out=JSON.parse(JSON.stringify(local))
 for(const k of ['topics','plans','logs','notes','errorNotes','documents']){
  const index=x=>{
   const m=new Map()
   for(const r of x[k]||[]){
    const id=r.id??(k==='plans'?r.sessionId:null)
    if(!id||m.has(id))throw Error('Há registros sem identificação única em '+k+'.')
    m.set(id,r)
   }
   return m
  }
  if(eq(local[k],other[k])||eq(origin[k],other[k]))continue
  const a=index(origin),b=index(local),c=index(other),rows=[]
  for(const id of new Set([...b.keys(),...c.keys(),...a.keys()])){
   const first=a.get(id),here=b.get(id),there=c.get(id)
   if(!eq(here,there)&&!eq(first,here)&&!eq(first,there))throw Error('Conflito em '+k+'. As duas cópias alteraram o mesmo registro.')
   const choice=eq(first,here)?there:here
   if(choice)rows.push(choice)
  }
  out[k]=rows
 }
 const ids=new Set(out.topics.map(t=>t.id))
 if([...out.logs,...out.plans].some(r=>refs21(r).some(id=>!ids.has(id)))||out.topics.some(t=>t.baseIds?.some(id=>!ids.has(id))))throw Error('Há referências sem conteúdo. Confira a integridade nas duas bases.')
 return Backup21.migrate(out)
}
function pairPanel21(){
 return '<details><summary>Combinar estudos de dois aparelhos</summary><p>Use apenas com a mesma base inicial. Crie uma cópia comum, guarde o arquivo e restaure essa mesma cópia nos dois aparelhos antes de estudar. Preserve os backups anteriores. Não use para unir bases independentes.</p><button data-pair21="start">Criar cópia comum</button><p>Depois de estudar, gere backups completos nos dois aparelhos. Selecione aqui os arquivos para baixar um novo JSON combinado. As configurações locais prevalecem. Exclusões desde a cópia comum são mantidas. Mudanças incompatíveis interrompem a operação.</p><label>Cópia comum original <input type="file" id="origin21" accept=".json"></label><label>Backup atualizado do outro aparelho <input type="file" id="other21" accept=".json"></label><button data-pair21="combine">Gerar arquivo combinado</button><p id="pairStatus21" role="status"></p></details>'
}
document.addEventListener('click',async ev=>{
 const cmd=ev.target.closest?.('[data-pair21]')?.dataset.pair21
 if(!cmd)return
 const status=$('pairStatus21')
 try{
  if(s.timer)throw Error('Finalize o cronômetro.')
  const local=Backup21.migrate(JSON.parse(JSON.stringify(s)))
  let out=local
  if(cmd==='combine'){
   const read=async id=>{
    const f=$(id).files[0]
    if(!f)throw Error('Selecione os dois arquivos.')
    return Backup21.migrate(Backup21.parse(await f.text()))
   }
   out=reconcile21(await read('origin21'),local,await read('other21'))
  }
  out.pair21=crypto.randomUUID()
  Backup21.exportPair(out,cmd)
  status.textContent='Confira o download. '+out.logs.length+' registros e '+out.plans.length+' blocos. Confira e restaure este arquivo nos dois aparelhos para iniciar o próximo ciclo. Nenhuma troca foi aplicada aqui.'
 }catch(e){status.textContent=e.message}
})
