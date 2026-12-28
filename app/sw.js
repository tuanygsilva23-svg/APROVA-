const prefix='aprova21-'+self.registration.scope,cacheName=prefix+'-355323e6feaba893'
const assets=['index.html','manifest.webmanifest','icon-192.png','icon-512.png'].map(v=>new URL(v,self.registration.scope).href)
const index=assets[0],root=self.registration.scope
// A new worker can activate without reloading any open page or touching IndexedDB.
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(assets)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix+'-')&&k!==cacheName).map(k=>caches.delete(k)))).then(()=>clients.claim())))
async function latestIndex(request){
 const cache=await caches.open(cacheName)
 try{
  const response=await fetch(request,{cache:'no-store'})
  if(response.ok&&/text\/html/i.test(response.headers.get('content-type')||'')&&!response.redirected){
   try{await cache.put(index,response.clone())}catch(error){console.warn('Cache não atualizado',error)}
   return response
  }
  // A temporary hosting error must not destroy offline access to the last valid copy.
  return await cache.match(index)||response
 }catch(error){
  const saved=await cache.match(index)
  if(saved)return saved
  throw error
 }
}
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url)
 if(e.request.method!=='GET'||u.origin!==location.origin)return
 const path=u.origin+u.pathname
 // Prefer the published version whenever connected. Query strings still support the Radar deep link.
 if(e.request.mode==='navigate'&&(path===root||path===index)){e.respondWith(latestIndex(e.request));return}
 if(assets.includes(u.href))e.respondWith(caches.open(cacheName).then(c=>c.match(u.href)).then(r=>r||fetch(e.request)))
})
