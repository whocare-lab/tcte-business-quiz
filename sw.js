importScripts('catalog.js')
const prefix='tcte-business-quiz:',name=prefix+version,root=self.registration.scope
self.addEventListener('install',e=>e.waitUntil(caches.open(name).then(c=>c.addAll(['./index.html','app.js','catalog.js','icon192.png','icon512.png','app.webmanifest']))))
self.addEventListener('activate',e=>e.waitUntil((async()=>{await self.clients.claim()})()))
self.addEventListener('fetch',e=>{
if(e.request.method!=='GET'||!e.request.url.startsWith(root))return
const key=e.request.mode==='navigate'?root+'index.html':e.request
e.respondWith((async()=>{let c=await caches.open(name)

return await c.match(key)||fetch(e.request)})())})
