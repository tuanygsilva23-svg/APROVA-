// Cada extensão recebe a função anterior por captura explícita em seu módulo.
const flow21=(()=>{
 const chain=new Map()
 function current(k){return chain.get(k)?.fn??(k==='render'?renderCore21:parse75Core21)}
 function use(k,id,fn){
  const ids=chain.get(k)?.ids||new Set()
  if(ids.has(id))throw Error('Etapa já registrada: '+id)
  ids.add(id);chain.set(k,{ids,fn})
 }
 return {current,use}
})()
function render(...args){return flow21.current('render')(...args)}
function parse75(...args){return flow21.current('parse75')(...args)}
function catalog21(id){return JSON.parse((document.getElementById('data21-'+(id==='original'?'mestre':id))).textContent)}
let pdfModule21,worker21
function pdf21(){
 if(!pdfModule21){
  const objectURL=id=>URL.createObjectURL(new Blob([Uint8Array.from(atob(document.getElementById(id).textContent),x=>x.charCodeAt(0))],{type:'text/javascript'}))
  worker21=objectURL('pdf-worker21')
  pdfModule21=import(objectURL('pdf-lib21'))
 }
 return pdfModule21
}
function autoReview21(n){
 if(!s.spaced21||!n.reviewEnabled||!n.id)return
 const count=s.plans.filter(p=>p.errorNote38===n.id&&p.done).length
 const intervals=[1,3,7,15,30]
 return intervals[Math.min(Math.max(0,count-1),4)]
}
function welcome21(){
 if(s.contests.length||s.logs.length||s.welcome21||page!==11||$('welcome21'))return
 $('view').insertAdjacentHTML('afterbegin','<div class="card" id="welcome21"><b>Primeiro acesso · APROVA+ 21</b><p>Esta cópia usa uma base separada. Para continuar seus estudos, abra o backup mais recente do computador.</p><button class="m164primary" data-v21="import">Conferir backup</button> <button data-v21="dismiss">Começar com a base inicial</button></div>')
}
document.addEventListener('click',e=>{
 const cmd=e.target.closest?.('[data-v21]')?.dataset.v21
 if(cmd==='import'){configTab='Backup e segurança';go(10)}
 if(cmd==='dismiss'){s.welcome21=true;save()}
})

function canonical21(o){
 return JSON.stringify(o,(_,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.keys(v).sort().map(k=>[k,v[k]])):v)
}
function groupInfo21(r){
 if(!String(r.topicId).startsWith('group30:'))return null
 try{
  const [d,label,ids]=JSON.parse(r.topicId.slice(8))
  if(Array.isArray(ids)&&ids.every(i=>typeof i==='string')&&typeof label==='string')return {label,ids:[...new Set(ids)]}
 }catch{}
 return null
}
function refs21(r){
 return groupInfo21(r)?.ids??(r.topicId?[r.topicId]:Array.isArray(r.topicIds)?r.topicIds:[])
}
function indexRecords21(v){
 for(const k of ['topics','logs','plans','errorNotes','notes'])for(const r of v[k]||[]){
  if(!r||typeof r!=='object')continue
  if(Number.isInteger(r.d)&&v.disciplineIds21[r.d])r.disciplineId21=v.disciplineIds21[r.d]
  if(k==='logs'||k==='plans'){
   const g=groupInfo21(r)
   if(g){r.topicIds=g.ids;r.groupLabel=g.label}
   else if(r.groupLabel!=null&&r.topicId){delete r.groupLabel;delete r.topicIds}
  }
 }
}
function metrics21(units,topics,logs){
 const namesById=new Map(),metrics=new Map()
 function bind(id,name){
  if(!id||!name)return
  if(!namesById.has(id))namesById.set(id,new Set())
  namesById.get(id).add(name)
 }
 for(const [id,name] of units)bind(id,name)
 for(const t of topics)for(const id of t.baseIds||[])bind(id,units.get(t.id))
 for(const t of topics)for(const id of t.baseIds||[])for(const name of namesById.get(id)||[])bind(t.id,name)
 for(const l of logs){
  const ids=refs21(l)
  if(!ids.length||ids.some(id=>namesById.get(id)?.size!==1))continue
  const names=new Set(ids.map(id=>[...namesById.get(id)][0]))
  const n=Number(l.n),a=Number(l.a??0)
  if(names.size!==1||!Number.isInteger(n)||!Number.isInteger(a)||n<=0||a<0||a>n)continue
  const [name]=names,z=metrics.get(name)||[0,0]
  metrics.set(name,[z[0]+n,z[1]+a])
 }
 return metrics
}
function lawIdentity21(v){
 const a=String(v).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\b(n[º°o]?\.?)\s*(?=\d)/g,'').replace(/(\d)\.(?=\d)/g,'$1').trim()
 const m=a.match(/^(resolucao|res\.?|instrucao normativa|in|lei complementar|lc|lei|decreto)\s+(?:(\w+)\s+)?(\d+)\s*\/\s*(\d{4}|\d{2})\b(.*)$/)
 if(!m)return ''
 const [,kind,org,num,year,rest]=m
 const type=kind.startsWith('res')?'resolucao':kind.startsWith('in')?'instrucao normativa':kind==='lei complementar'?'lc':kind
 let scope=org||''
 if(['instrucao normativa','resolucao'].includes(type)){
  scope=scope||rest.match(/^\s*[-–·,]?\s*([a-z]{2,12})\s*$/)?.[1]||''
 }else if(!['estadual','municipal','distrital'].includes(scope))return ''
 if(['estadual','municipal'].includes(scope))scope+=':'+norm34(rest.split('›')[0])
 return type+':'+num+':'+year.slice(-2)+(scope?':'+scope:'')
}
async function docxXml21(f){
 const b=new Uint8Array(await f.arrayBuffer()),view=new DataView(b.buffer)
 const u16=i=>view.getUint16(i,true),u32=i=>view.getUint32(i,true)
 for(let i=b.length-22;i>=Math.max(0,b.length-65557);i--){
  if(u32(i)!==0x06054b50)continue
  let p=u32(i+16)
  for(let j=0;j<u16(i+10);j++){
   if(u32(p)!==0x02014b50)break
   const name=new TextDecoder().decode(b.subarray(p+46,p+46+u16(p+28)))
   if(name==='word/document.xml'){
    const h=u32(p+42),start=h+30+u16(h+26)+u16(h+28),method=u16(p+10),size=u32(p+24)
    if(size>32*1024*1024||![0,8].includes(method)||u16(p+8)&1)break
    let stream=new Blob([b.slice(start,start+u32(p+20))]).stream()
    if(method)stream=stream.pipeThrough(new DecompressionStream('deflate-raw'))
    const reader=stream.getReader(),parts=[]
    let length=0
    while(true){
     const {value,done}=await reader.read()
     if(done)break
     if((length+=value.length)>size){await reader.cancel();throw Error('DOCX inválido.')}
     parts.push(value)
    }
    if(length===size)return new Blob(parts).text()
    break
   }
   p+=46+u16(p+28)+u16(p+30)+u16(p+32)
  }
  break
 }
 throw Error('DOCX incompatível. Use um arquivo sem senha ou cole o texto.')
}
