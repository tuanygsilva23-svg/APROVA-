const crypto=globalThis.crypto??require('node:crypto').webcrypto
const vm=require('vm'),fs=require('fs'),b=process.argv[2]?JSON.parse(fs.readFileSync(process.argv[2])):{},scripts=[...fs.readFileSync('APROVA-mais-v21-11.html','utf8').matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)]
let data=JSON.stringify(b),el=()=>new Proxy({style:{},options:[],dataset:{},children:[],classList:{add(){},remove(){},toggle(){},contains(){return false}},querySelector:()=>null,querySelectorAll:()=>[],innerHTML:'',textContent:'',value:'',getBoundingClientRect:()=>({width:800,height:200}),getContext:()=>null},{get:(o,k)=>k in o?o[k]:()=>{}})
let els={},doc=el();doc.getElementById=k=>els[k]??=el();doc.createElement=el;doc.body=el();doc.documentElement=el();doc.head=el()
doc.createTreeWalker=()=>({nextNode:()=>null});doc.querySelector=k=>k.includes('contest48')||k.includes('restore77')?null:el();let ctx={scrollTo(){},NodeFilter:{SHOW_TEXT:4},document:doc,console,storage187:{read:()=>data,write:x=>{data=x},mode:()=>'IndexedDB'},location:{protocol:'file:'},navigator:{},localStorage:{getItem:()=>null,setItem(){}},matchMedia:()=>({matches:false}),requestAnimationFrame(){},addEventListener(){},setInterval(){},setTimeout(){},alert(){},confirm:()=>true,MutationObserver:class{observe(){}},crypto,URL,Blob,structuredClone,performance,queueMicrotask(){},innerWidth:1280,innerHeight:900}
ctx.TextEncoder=TextEncoder;ctx.window=ctx;vm.createContext(ctx)
let run=x=>vm.runInContext(x,ctx,{timeout:150000})
const assert=require('assert')
for(const [_,a,v] of scripts){
 if(a.includes('application/json'))els[a.match(/id="([^"]+)/)[1]]={textContent:v}
 else if(!a.includes('application/')&&!v.includes('storage187.init()')&&!v.includes('const storage187='))run(v)
}
for(let [_,a,v] of scripts)if(a.includes('x-aprova'))run(v.replace('function schedule07(config){','window.schedule07=schedule07; function schedule07(config){'))
run("install61();render();configTab='Backup e segurança'")
run("notify21=message=>{window.testNotice08=message};Integrity08.show()")
const stats=run(`(()=>{
 const original=JSON.stringify(s)
 const a=Integrity08.scan(s),pick=a.problems.filter(v=>v.refs)
 const y=Integrity08.repair(s,pick),clean=Integrity08.cleanCopy(y)
 if(JSON.stringify(s)!==original)throw Error('Mutação do original')
 if(JSON.stringify(s.errorNotes)!==JSON.stringify(clean.errorNotes)||y.topics.length!==s.topics.length||clean.logs.length||clean.plans.length||clean.topics.some(t=>t.done||t.q||t.reviews.length))throw Error('Cópia ou proteção inválida')
 const output=[a.problems.length,pick.length,Integrity08.scan(y).problems.length,a.notes.length,a.broken.length,s.errorNotes.length]
 if(pick.length){
  const removed=pick[0].refs[0]
  if(!protected08([removed],y))throw Error('Exclusão sem proteção')
  const changed={...s,topics:s.topics.filter(t=>t.id!==removed.id)}
  let refused=false;try{Integrity08.repair(changed,pick)}catch{refused=true}
  if(!refused)throw Error('Sugestão antiga aceita')
 }
 return output
})()`)
console.log('Pendências, sugestões, restantes, notas e histórico sem referência, notas totais',stats)
if(process.argv[3]==='real')assert.deepStrictEqual(Array.from(stats),[14,14,0,0,0,8])
assert(run(`(()=>{
 const ref={id:'ref',d:1,t:'Art. 36',group:'Lei nº 8.112/1990 › Capítulo III — Da Remoção e da Redistribuição › Seção I — Da Remoção'}
 const item={id:'c1',d:1,t:'Remoção',group:'Lei 8112/90',baseIds:['old'],contestId:'test'}
 const x={topics:[ref,item],plans:[],logs:[],errorNotes:[],contests:[{id:'test',name:'Teste'}],customDisciplines:[],intervals:[]}
 const scan=()=>Integrity08.scan(x).problems[0]
 if(scan()?.refs?.[0]?.id!=='ref'||Integrity08.scan(Integrity08.repair(x,[scan()])).problems.length)return false
 x.topics.push({...ref,id:'dup'})
 if(scan()?.refs)return false
 x.topics.pop()
 ref.group='Lei 14.133/2021 › Seção I — Da Remoção'
 return !scan()?.refs
})()`))
console.log('OK: reparo, nomes repetidos e normas distintas')
assert(run(`(()=>{
 const mk=()=>{const boxes=[{checked:false},{checked:false}],topics=[{open:false},{open:false},{open:false}]
 return {boxes,topics,querySelectorAll:q=>q==='[data-fix08]'?boxes:topics}}
 const a=mk(),b=mk()
 Integrity08.updateDisc(a,'selectDisc')
 Integrity08.updateDisc(a,'openDisc')
 if(!a.boxes.every(x=>x.checked)||!a.topics.every(x=>x.open)||b.boxes.some(x=>x.checked)||b.topics.some(x=>x.open))return false
 Integrity08.updateDisc(a,'closeDisc')
 if(a.topics.some(x=>x.open)||!a.boxes.every(x=>x.checked))return false
 Integrity08.updateDisc(b,'selectDisc')
 Integrity08.updateDisc(a,'clearDisc')
 return a.boxes.every(x=>!x.checked)&&b.boxes.every(x=>x.checked)
})()`))
if(process.argv[3]==='real')assert(run("($('v21history').innerHTML.match(/data-disc09/g)||[]).length===2&&($('v21history').innerHTML.match(/data-fix08=/g)||[]).length===14"))
console.log('OK: seleção e expansão por disciplina')
if(process.argv[3]==='real')assert(run(`(()=>{
 const prior=Integrity08.repair(s,Integrity08.scan(s).problems.filter(r=>r.t.d===1))
 const rows=Integrity08.scan(prior).problems
 if(rows.length!==1||rows[0].refs.length!==13)return false
 const repaired=Integrity08.repair(prior,rows)
 const incomplete={...prior,topics:prior.topics.filter(r=>r.id!==rows[0].refs[0].id)}
 return !Integrity08.scan(incomplete).problems[0].refs&&Integrity08.scan(repaired).problems.length===0&&
  repaired.topics.length===s.topics.length&&JSON.stringify(s.errorNotes)===JSON.stringify(repaired.errorNotes)
})()`))
