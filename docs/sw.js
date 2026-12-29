const cacheName='campo-ensaios-app-0.8.1'
const assets=['./index.html','./jsQR-1.4.0.js','./app.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png',
 './eq-transformador.png','./eq-seccionadora.png','./eq-tc.png','./eq-tp.png','./eq-rele.png','./eq-condutores.png','./eq-para-raios.png','./eq-disjuntor.png']
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(cacheName)
 await cache.addAll(assets.map(path=>new Request(new URL(path,self.registration.scope),{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await self.clients.claim()
 for(const key of await caches.keys()){
  if(key.startsWith('campo-ensaios-app-')&&key!==cacheName)await caches.delete(key)
 }
})()))
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url)
 if(e.request.method!=='GET'||!url.href.startsWith(self.registration.scope))return
 if(/^icon-(180|192|512)\.png$/.test(url.pathname.split('/').pop()))url.search=''
 const item=e.request.mode==='navigate'?'./index.html':assets.find(k=>new URL(k,self.registration.scope).href===url.href)
 if(item)e.respondWith(caches.open(cacheName).then(async cache=>(await cache.match(item))||fetch(e.request)))
})

self.addEventListener('message',event=>{
 if(event.data==='campo-version')event.ports[0]?.postMessage(cacheName)
})
