const crypto=globalThis.crypto??require('node:crypto').webcrypto
// Simulação das transações para testar o adaptador, inclusive conflitos.
const assert=require('node:assert/strict'),fs=require('fs'),vm=require('node:vm')
const map=new Map()
const req=result=>{const r={result};queueMicrotask(()=>r.onsuccess?.());return r}
const database={
 transaction(names,mode){
 const copy=structuredClone(map)
 const tx={abort(){this.aborted=true;this.onabort?.()},objectStore(name){
 const kv=copy.get(name)
 return {get:k=>req(kv.get(k)),getAll:()=>req([...kv.values()]),getAllKeys:()=>req([...kv.keys()]),put:(obj,key)=>kv.set(key,obj),delete:key=>kv.delete(key)}
 }}
 setImmediate(()=>{if(!tx.aborted){if(mode==='readwrite')for(const [k,v] of copy)map.set(k,v);tx.oncomplete?.()}})
 return tx
 }}
const local=new Map()
const open=async(useDb=true)=>{
 const ctx=vm.createContext({TextEncoder,crypto,console:{error(){}},document:{getElementById:()=>({})},addEventListener(){},location:{reload(){}},localStorage:{getItem:k=>local.get(k)??null,setItem:(k,v)=>local.set(k,v)},indexedDB:{open(){if(!useDb)throw Error();return req(database)}}})
 let storage=vm.runInContext(fs.readFileSync('src/storage.js','utf8')+';storage187',ctx)
 await storage.init();return storage
}
;(async()=>{
 for(let name of ['state','history','assets'])map.set(name,new Map())
 const a=await open(),b=await open()
 const pdf='data:application/pdf;base64,'+'a'.repeat(6000)
 const one=JSON.stringify({a:1,pdf,pdf2:pdf}),two=JSON.stringify({b:2})
 a.write(one);assert(await a.flush(one))
 assert.equal(map.get('assets').size,1)
 assert(!map.get('state').get('main').body.includes(pdf))
 assert.equal((await open()).read(),one)
 b.write(two);assert.equal(await b.flush(two),false)
 assert.equal((await open()).read(),one)
 await a.replace(two)
 assert.equal(await a.recover(1),one)
 assert.equal((await open()).read(),two)
 for(let i=0;i<6;i++){const d=JSON.stringify({i});a.locked=false;await (await open()).replace(d)}
 assert.equal((await a.history()).length,5)
 assert.equal(map.get('assets').size,0)
 const offline=await open(false);offline.write(one);assert.equal((await open(false)).read(),one)
 console.log('OK: anexos, reabertura, conflito de abas, histórico, retenção e armazenamento alternativo')
})()
