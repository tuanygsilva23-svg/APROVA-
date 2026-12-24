
const [labels209,units209]=catalog21("portugues")
function install209(){
 if((s.pt209&&s.topics.some(t=>t.pt209))||kind115(0)!=='port')return
 const old=s.topics.filter(t=>!t.contestId&&+t.d===0),pool=new Map(old.map(t=>[t.t,t]))
 const groups=labels209.map((n,i)=>({id:'pt'+(i+1),n,icon:i===5||i===6?2:0})),assign={},removed=new Set(s.deletedTopics||[])
 const add=[]
 units209.forEach(([m,path,titles],u)=>{
 assign[norm61(path[0])]='pt'+m
 titles.forEach((title,j)=>{
 const id='pt209-'+(u+1)+'-'+j
 let t=old.find(a=>a.id===id)||pool.get(title)
 if(t?.pt209&&t.pt209!==u+1)t=null
 if(!t){
 if(removed.has(id))return
 t={id,d:0,t:title,sources:['APROVA+ · Português'],done:false,q:false,reviews:[]}
 add.push(t)
 }
 t.pt209=u+1;setPath52(t,[...path])
 })
 })
 s.topics.push(...add)
 const slots=[],rows=[]
 s.topics.forEach((t,i)=>{if(t.pt209){slots.push(i);rows.push(t)}})
 rows.sort((a,b)=>a.pt209-b.pt209||units209[a.pt209-1][2].indexOf(a.t)-units209[b.pt209-1][2].indexOf(b.t))
 slots.forEach((i,j)=>s.topics[i]=rows[j])
 s.macros115??={};s.macros115[0]={groups,assign};s.pt209=true
}
function targets209(t){
 if(+t.d!==0)return []
 const n=norm61(t.t)
 if(/tempos e modos verbais/.test(n)&&(!t.pt209||n==='emprego de tempos e modos verbais'))return [29,30,31,33]
 if(t.pt209)return [t.pt209]
 if(/^(presente do indicativo|preterito perfeito|preterito imperfeito|preterito mais que perfeito|futuro do presente|futuro do preterito)$/.test(n))return [29]
 if(/modo indicativo|^indicativo$/.test(n))return [29]
 if(/modo subjuntivo/.test(n))return [30]
 if(/modo imperativo/.test(n))return [31]
 if(/concordancia (nominal e verbal|verbal e nominal)/.test(n))return [52,53]
 if(/transitividade verbal.*regencia/.test(n))return [43,54,55]
 if(/regencia (nominal e verbal|verbal e nominal)/.test(n))return [54,55]
 if(/termos da oracao/.test(n))return [41,42,44,45]
 if(/coordenacao.*subordinacao/.test(n))return [46,47,48,49]
 if(/colocacao.*pronom/.test(n))return [60,61,62,63]
 if(/crase/.test(n))return [56,57,58,59]
 if(/formacao e flexao de palavras/.test(n))return [19,20]
 if(/referenciacao.*substituicao/.test(n))return [8]
 if(/emprego dos sinais de pontuacao/.test(n))return [64,65]
 if(n==='ortografia')return [15,16]
 const hits=units209.flatMap(([,path,ts],i)=>norm61(path.at(-1))===n||ts.some(v=>norm61(v)===n)?[i+1]:[])
 return hits.length===1?hits:[]
}
function expand209(ts){
 const blocks=new Map(),seen=new Set(),out=[]
 for(const t of s.topics)if(t.pt209){
 if(!blocks.has(t.pt209))blocks.set(t.pt209,[])
 blocks.get(t.pt209).push(t)
 }
 for(const t of ts){
 const units=targets209(t).filter(u=>blocks.has(u))
 if(!units.length||t.done||t.review172){out.push(t);continue}
 for(const u of units){
 if(seen.has(u))continue
 seen.add(u)
 const all=blocks.get(u),pending=all.filter(v=>!v.done&&!v.review172)
 const path=path52(all[0])
 for(const v of pending.length?pending:all)out.push({...v,t:path.join(' › '),path52:[],group:labels209[units209[u-1][0]-1],lesson209:u,source209:t.id})
 }
 }
 return out
}
function sync209(p){
 const units=new Set(s.topics.filter(t=>t.pt209&&p.joint07.ids.includes(t.id)).map(t=>t.pt209))
 if(!units.size)return
 for(const t of s.topics)if(t.contestId&&p.joint07.scopes?.includes(String(t.contestId))){
 const us=targets209(t)
 if(us.some(u=>units.has(u))&&us.every(u=>s.topics.some(x=>x.pt209===u)&&!s.topics.some(x=>x.pt209===u&&!x.done)))t.done=true
 }
}
install209()

