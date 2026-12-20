const base=self.registration.scope, prefix='turf-note@'+base, version=prefix+'v1';
const list=['./','index.html','icon-192.png','icon-512.png','manifest.webmanifest'].map(x=>new URL(x,base).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(list)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==version).map(k=>caches.delete(k)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);u.search='';
 if(e.request.method!=='GET'||!list.includes(u.href))return;
 e.respondWith((async()=>{let c=await caches.open(version);try{let r=await fetch(e.request);if(r.ok&&!r.redirected){await c.put(u.href,r.clone());return r}return await c.match(u.href)||r}catch{return await c.match(u.href)||Response.error()}})())
});
