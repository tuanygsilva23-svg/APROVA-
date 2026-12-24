// Interface síncrona mantida para os formulários antigos. Confirmação via flush.
const storage187=(()=>{
 const key='aprova-21-11', stores=['state','assets','history']
 let db,cache=null,saved=null,rev=0,queue=Promise.resolve(),locked=false,failed=false
 const request=q=>new Promise((ok,no)=>{q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)})
 const closed=t=>new Promise((ok,no)=>{t.oncomplete=ok;t.onabort=t.onerror=()=>no(t.error||Error('Gravação cancelada'))})
 const channel=typeof BroadcastChannel==='function'&&typeof window!=='undefined'?new BroadcastChannel('aprova2111-sync'):null
 if(channel)channel.onmessage=ev=>{if(!db||ev.data>rev)warn(Error('Outra aba salvou alterações. Confira antes de continuar.'))}
 function warn(e){
  console.error(e);let n=document.getElementById('storageWarning187')
  if(!n){n=document.createElement('div');n.id='storageWarning187';document.body.append(n)}
  n.style='position:fixed;bottom:0;left:0;right:0;background:#8b2929;color:white;padding:12px;z-index:99999'
  n.textContent='Gravação não confirmada. Exporte um backup antes de sair. '+e.message
  if(n.append)for(const [title,fn] of [['Exportar estado atual',()=>Backup21.exportRemote(s)],['Recarregar base salva',()=>{if(confirm('Descartar edições locais não salvas e recarregar?'))location.reload()}]]){
   const b=document.createElement('button');b.textContent=title;b.onclick=fn;n.append(b)
  }
 }
 async function split(data){
  const assets=new Map(),refs=new Map()
  const body=JSON.stringify(JSON.parse(data),(k,v)=>{
   if(typeof v!=='string'||v.length<512||(!v.includes(';base64,')&&!/^[\w+/=]{4096}/.test(v)))return v
   if(!refs.has(v))refs.set(v,refs.size)
   return {assetV21:refs.get(v)}
  })
  const ids=[]
  for(const text of refs.keys()){
   const id=crypto.subtle?Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(text))),b=>b.toString(16).padStart(2,'0')).join(''):String(Date.now())+'-'+Math.random()
   ids.push(id);assets.set(id,text)
  }
  return {body,ids,assets}
 }
 async function readRecord(store='state',id='main'){
  const tx=db.transaction([store,'assets']),rec=await request(tx.objectStore(store).get(id))
  if(!rec)return null
  const values=await Promise.all(rec.ids.map(i=>request(tx.objectStore('assets').get(i))))
  if(values.some(v=>typeof v!=='string'))throw Error('Anexo ausente. Use uma cópia anterior.')
  const obj=JSON.parse(rec.body,(k,v)=>v&&typeof v==='object'&&Number.isInteger(v.assetV21)?values[v.assetV21]:v)
  return {data:JSON.stringify(obj),rev:rec.rev}
 }
 async function commit(data,reason){
  const {body,ids,assets}=await split(data)
  const tx=db.transaction(stores,'readwrite'),done=closed(tx)
  const state=tx.objectStore('state'),history=tx.objectStore('history'),files=tx.objectStore('assets')
  const [old,backups,keys]=await Promise.all([request(state.get('main')),request(history.getAll()),request(files.getAllKeys())])
  if((old?.rev||0)!==rev){tx.abort();await done.catch(()=>{});throw Error('Outra aba alterou esta base. Reabra após exportar.')}
  const now=Date.now(),keep=backups.sort((a,b)=>b.at-a.at)
  if(old&&(reason||!keep.length||now-keep[0].at>=30*60*1000)){
   const snap={...old,at:now,reason:reason||'Automática'}
   history.put(snap,old.rev);keep.unshift(snap)
  }
  for(const r of keep.splice(5))history.delete(r.rev)
  const active=new Set(ids.concat(keep.flatMap(r=>r.ids))),exists=new Set(keys)
  for(const [k,v] of assets)if(!exists.has(k))files.put(v,k)
  for(const k of keys)if(!active.has(k))files.delete(k)
  state.put({body,ids,at:now,rev:rev+1},'main')
  await done;rev++;channel?.postMessage(rev)
 }
 async function init(){
  try{
   const q=indexedDB.open(key,1)
   q.onupgradeneeded=()=>stores.forEach(n=>q.result.createObjectStore(n))
   db=await request(q)
   const rec=await readRecord()
   if(rec){rev=rec.rev;cache=saved=rec.data}
   else {let prior=null;try{prior=localStorage.getItem(key)}catch{}if(prior){cache=saved=prior;await commit(cache);localStorage.removeItem(key)}}
  }catch(e){
   if(db){warn(e);throw e}
   try{cache=saved=localStorage.getItem(key)}catch{warn(e);throw e}
  }
  addEventListener('beforeunload',e=>{if(failed||cache!==saved){e.preventDefault();e.returnValue=''}})
 }
 function write(data,reason=''){
  if(locked)return false
  if(data===saved&&data===cache&&!failed)return true
  cache=data
  if(!db){
   try{if(localStorage.getItem(key)!==saved)throw Error('Alterações em outra aba.');localStorage.setItem(key,data);channel?.postMessage(0);saved=data;failed=false;return true}
   catch(e){failed=true;warn(e);throw e}
  }
  queue=queue.then(async()=>{
   if(data!==saved)await commit(data,reason)
   saved=data;failed=false
  }).catch(e=>{failed=true;warn(e)})
  return true
 }
 async function replace(data){
  if(locked)throw Error('Restauração em andamento.')
  await queue
  if(failed)throw Error('Corrija a gravação pendente primeiro.')
  if(!write(data,'Antes de restaurar'))throw Error('Base indisponível.')
  locked=true;await queue
  if(failed||saved!==data){locked=false;cache=saved;throw Error('Falha ao restaurar. A versão anterior foi mantida.')}
  location.reload()
 }
 return {init,read:()=>cache,write,replace,saved:()=>saved,mode:()=>db?'IndexedDB':'localStorage',
  flush:async data=>{await queue;return !failed&&saved===data},
  history:async()=>db?(await request(db.transaction('history').objectStore('history').getAll())).reverse().map(({rev,at,reason})=>({rev,at,reason})):[],
  recover:async id=>(await readRecord('history',id)).data,split}
})()
