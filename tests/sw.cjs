const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path')
const origin='https://test.local',index=origin+'/index.html',listeners={}
let lastResponse='cached',mode='online',activated=false,installed=false,claimed=false,cacheWriteFailed=false
const cache={async addAll(){installed=true},async match(key){return key===index?lastResponse:undefined},async put(key,response){assert.equal(key,index);if(cacheWriteFailed)throw Error('quota');lastResponse=response.tag}}
const response=(tag,ok=true)=>({tag,ok,redirected:false,headers:{get:()=> 'text/html'},clone:()=>({tag})})
const ctx={URL,console:{warn(){}},self:{registration:{scope:origin+'/'},addEventListener:(n,fn)=>listeners[n]=fn,skipWaiting:async()=>{activated=true}},location:{origin},clients:{claim:async()=>{claimed=true}},caches:{open:async()=>cache,keys:async()=>[],delete:async()=>true},fetch:async(r,opt)=>{assert.equal(opt.cache,'no-store');if(mode==='offline')throw Error('offline');return response(mode==='server-error'?'error':'fresh',mode!=='server-error')}}
vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../app/sw.js'),'utf8'),ctx)
async function navigate(url){let p;listeners.fetch({request:{url,method:'GET',mode:'navigate'},respondWith(x){p=x}});assert(p);return await p}
;(async()=>{
 let p;listeners.install({waitUntil(x){p=x}});await p;assert(installed&&activated)
 listeners.activate({waitUntil(x){p=x}});await p;assert(claimed)
 assert.equal((await navigate(origin+'/?radar=1')).tag,'fresh');assert.equal(lastResponse,'fresh')
 mode='offline';assert.equal(await navigate(index),'fresh')
 mode='server-error';assert.equal(await navigate(index+'?v=21.12'),'fresh')
 mode='online';cacheWriteFailed=true;assert.equal((await navigate(index)).tag,'fresh')
 console.log('OK: PWA atualiza online, preserva cache offline, tolera erro do servidor e quota')
})().catch(e=>{console.error(e);process.exitCode=1})
