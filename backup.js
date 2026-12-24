const Backup21=(()=>{
 const VERSION=2
 function check(x,depth=0){
  if(depth>100)throw Error('Estrutura muito profunda.')
  if(x&&typeof x==='object')for(const k of Object.keys(x)){
   if(['__proto__','prototype','constructor','assetV21'].includes(k))throw Error('Campo reservado no arquivo.')
   check(x[k],depth+1)
  }
 }
 function parse(text){return validate(JSON.parse(text))}
 function validate(x){
  check(x)
  if(!x||Object.getPrototypeOf(x)!==Object.prototype||['__proto__','constructor','prototype'].some(k=>Object.hasOwn(x,k)))throw Error('Estrutura inválida.')
  if(!Number.isInteger(x.schema21??0)||(x.schema21??0)>VERSION)throw Error('Este backup exige uma versão mais recente.')
  for(const k of ['topics','plans','logs','contests','intervals','customDisciplines'])if(!Array.isArray(x[k]))throw Error('Campo ausente ou inválido: '+k)
  if(['logs','plans'].some(k=>x[k].some(r=>!r||typeof r!=='object'||Array.isArray(r)||typeof r.day!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(r.day))))throw Error('Registro ou data inválida.')
  if(['notes','errorNotes','documents','deletedTopics'].some(k=>x[k]!=null&&!Array.isArray(x[k])))throw Error('Lista de dados inválida.')
  if(x.customDisciplines.some(n=>typeof n!=='string')||x.intervals.some(n=>!Number.isFinite(+n)))throw Error('Confira as disciplinas e revisões.')
  for(const k of ['topics','contests']){
   const ids=new Set()
   for(const row of x[k]){
    if(!row?.id||ids.has(String(row.id)))throw Error('Identificador inválido ou repetido em '+k)
    ids.add(String(row.id))
    if(k==='topics'&&(!Number.isInteger(row.d)||row.d<0||row.d>=9+x.customDisciplines.length||typeof row.t!=='string'))throw Error('Disciplina ou conteúdo inválido.')
    if(k==='topics'&&row.baseIds!=null&&!Array.isArray(row.baseIds))throw Error('Lista de vínculos inválida.')
    if(k==='contests'&&typeof row.name!=='string')throw Error('Concurso sem nome.')
   }
  }
  return x
 }
 function migrate(x){
  validate(x)
  x.schema21=VERSION
  const old=x.disciplineIds21||[]
  x.disciplineIds21=Array.from({length:9+x.customDisciplines.length},(_,i)=>old[i]||(i<9?'base-'+i:'disc-'+uid16()))
  if(new Set(x.disciplineIds21).size!==x.disciplineIds21.length)throw Error('Disciplinas com o mesmo identificador.')
  indexRecords21(x)
  return x
 }
 function compatible(a,b){
  if(JSON.stringify(a.customDisciplines)!==JSON.stringify(b.customDisciplines)||JSON.stringify(a.discNames100||{})!==JSON.stringify(b.discNames100||{}))return false
  const by=new Map(a.topics.map(t=>[t.id,t]))
  return b.topics.every(t=>{const v=by.get(t.id);return !v||v.d===t.d&&v.contestId===t.contestId&&v.t===t.t})
 }
 function merge(a,b){
  if(!compatible(a,b))throw Error('As disciplinas ou os conteúdos divergem. Exporte ambas as cópias e confira a origem.')
  const result=JSON.parse(JSON.stringify(a))
  for(const k of ['topics','plans','logs','contests','errorNotes','notes','documents']){
   const arr=result[k]??=[],ids=new Map(arr.map(v=>[key164(k,v),v]))
   for(const v of b[k]||[]){
    const id=key164(k,v)
    if(ids.has(id)){
     if(k==='contests'&&JSON.stringify(ids.get(id).linked)!==JSON.stringify(v.linked))throw Error('O mesmo concurso possui vínculos diferentes. Mesclagem cancelada.')
     continue
    }
    if(k==='topics'&&result.deletedTopics?.includes(v.id))throw Error('O backup inclui conteúdos excluídos nesta base.')
    arr.push(v);ids.set(id,v)
   }
  }
  return migrate(result)
 }
 function download(data,name){
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:'application/json'}));a.download=name;a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 }
 function exportNow(){
  const iso=new Date().toISOString()
  const data=JSON.stringify(migrate({...s,lastBackup:iso,appVersion21:'21.11'}))
  download(data,'APROVA_Backup_'+clock207(iso).file+'.json')
  s.lastBackup=iso;persist16()
 }
 let token=0
 async function preview(file){
  const id=++token;incoming164=null
  const el=$('restore164');el.textContent='Conferindo arquivo…'
  try{
   const x=migrate(parse(await file.text()))
   if(id!==token)return
   incoming164=x
   const labels=['Questões','Horas de estudo','Concursos','Anotações','Documentos','Conteúdos do Mestre','Blocos no calendário']
   const counts=v=>[...stats164(v),v.topics.filter(t=>!t.contestId).length,v.plans.length]
   const a=counts(s),b=counts(x),safe=compatible(s,x)
   el.innerHTML='<h3>Conferir antes de restaurar</h3><small>'+esc(file.name)+'</small><p>'+esc(x.contests.map(c=>c.name).join(' · ')||'Nenhum concurso')+'</p><table><tr><th>Dados</th><th>Atuais</th><th>Arquivo</th></tr>'+labels.map((l,i)=>'<tr><td>'+l+'</td><td>'+esc(count212(a[i],true))+'</td><td>'+esc(count212(b[i],true))+'</td></tr>').join('')+'</table>'+(a.some((v,i)=>i!==1&&+v>+b[i])||pSum(s.logs,'m')>pSum(x.logs,'m')||s.contests.some(c=>!x.contests.some(d=>d.id===c.id))?'<p role="alert"><b>O arquivo tem menos dados em alguma categoria ou faltam concursos atuais. Substituir pode remover registros.</b></p>':'')+'<p><label><input type="radio" name="restoreMode164" value="merge" '+(safe?'':'disabled')+'> Mesclar registros</label></p><small>'+(safe?'Em conflitos de identificador, mantém os registros locais. As configurações continuam locais.':'Mesclagem indisponível. Os cadastros usam estruturas diferentes.')+'</small><p><label><input type="radio" name="restoreMode164" value="replace"> Substituir a base da V21</label></p><small>Você escolhe se quer baixar um backup antes da troca. O aplicativo será reaberto.</small><p><button onclick="incoming164=null;render()">Cancelar</button> <button class="m164primary" onclick="apply164()">Revisar e confirmar</button></p>'
   el.scrollIntoView({block:'center'})
  }catch(e){if(id===token)el.textContent='Não foi possível abrir o backup. '+e.message}
 }
 async function apply(mode){
  if(!incoming164||!['merge','replace'].includes(mode))return notify21('Selecione como restaurar.')
  if(s.timer)return notify21('Finalize o cronômetro antes de restaurar.')
  const x=incoming164
  try{
   const action=mode==='replace'?'Substituir':'Mesclar'
   const msg=action+' os dados da V21 com esta cópia de '+x.contests.length+' concurso(s)? O aplicativo será reaberto.'
   const downloadCurrent=()=>{
    try{exportNow()}catch(err){
     if(mode!=='replace')throw err
     download(JSON.stringify(s),'APROVA_recuperacao_'+Date.now()+'.json')
    }
   }
   if(!await backupChoice11(msg,action,downloadCurrent))return
   const data=JSON.stringify(mode==='merge'?merge(s,x):migrate(x))
   if(!persist16()||!await storage187.flush(JSON.stringify(s)))throw Error('Não foi possível proteger os dados atuais.')
   await storage187.replace(data)
  }catch(e){notify21('Restauração interrompida. '+e.message)}
 }
 async function history(){
  const node=$('v21history')
  const list=await storage187.history()
  node.innerHTML=list.map(r=>'<p><button data-restore21="'+r.rev+'">Conferir</button> '+esc(new Date(r.at).toLocaleString('pt-BR'))+' · '+esc(r.reason)+'</p>').join('')||'Ainda não há cópias locais disponíveis.'
 }
 document.addEventListener('click',async e=>{
  const b=e.target.closest?.('[data-restore21],[data-v21]')
  if(!b)return
  try{
   if(b.dataset.restore21)await preview({name:'Histórico local',text:()=>storage187.recover(+b.dataset.restore21)})
   if(b.dataset.v21==="audit")Integrity08.show()
   if(b.dataset.v21==='history')await history()
   if(b.dataset.v21==='persist'){
    const ok=await navigator.storage?.persist?.()
    $('v21history').textContent=ok?'Armazenamento persistente autorizado. Mantenha uma cópia externa.':'O navegador não concedeu persistência. Mantenha uma cópia externa.'
   }
  }catch(e){notify21(e.message)}
 })
 function panel(){
  return '<section class="card"><h3>Base deste aparelho · V21</h3><p>'+s.contests.length+' concurso(s) · '+s.logs.length+' registros · '+esc(storage187.mode())+'</p><p>'+esc(s.contests.map(c=>c.name).join(' · ')||'Para trazer seus dados, selecione um backup da versão anterior.')+'</p><small>Até 5 cópias neste navegador. Ao salvar, guarda o estado anterior a cada 30 minutos e antes de restaurar. Limpar o navegador também remove essas cópias.</small><p><button data-v21="audit">Conferir integridade</button> <button data-v21="history">Histórico local</button> <button data-v21="persist">Solicitar persistência</button></p><div id="v21history" role="status"></div></section>'
 }
 return {parse,exportClean:x=>download(JSON.stringify({...x,lastBackup:new Date().toISOString(),appVersion21:'21.11'}),'APROVA_sem_testes_'+Date.now()+'.json'),exportPair:(x,cmd)=>download(JSON.stringify(x),'APROVA_'+(cmd==='start'?'comum':'combinado')+'_'+Date.now()+'.json'),exportRemote:x=>download(JSON.stringify(x),'APROVA_remoto_'+Date.now()+'.json'),validate,migrate,merge,exportNow,preview,apply,panel,compatible}
})()
function backup(){return Backup21.exportNow()}
function preview164(f){if(f)return Backup21.preview(f)}
function restore(f){return preview164(f)}
function apply164(){return Backup21.apply(document.querySelector('input[name="restoreMode164"]:checked')?.value)}

function registerDisciplines21(){
 const ids=s.disciplineIds21??=[]
 for(let i=0;i<names.length;i++)if(!ids[i])ids[i]=i<9?'base-'+i:'disc-'+uid16()
 s.schema21=2
}
registerDisciplines21()
indexRecords21(s)
