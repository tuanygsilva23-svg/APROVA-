const prefix='aprova21-'+self.registration.scope,cacheName=prefix+'-292729ccbf530cd7'
const assets=['index.html','manifest.webmanifest','icon-192.png','icon-512.png'].map(v=>new URL(v,self.registration.scope).href)
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(assets))))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix+'-')&&k!==cacheName).map(k=>caches.delete(k)))).then(()=>clients.claim())))
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url)
 if(e.request.method!=='GET'||u.origin!==location.origin)return
 const key=u.href===self.registration.scope?assets[0]:u.href
 if(assets.includes(key))e.respondWith(caches.open(cacheName).then(c=>c.match(key)).then(r=>r||fetch(e.request)))
})
