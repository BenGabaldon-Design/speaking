// Keeps the app working when the Wi-Fi drops. Uses the network first, so updates arrive normally.
const C='talk-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&display=swap'])).catch(()=>caches.open(C).then(c=>c.add('./'))))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith((async()=>{const c=await caches.open(C);
 const net=fetch(e.request).then(r=>{if(r.ok||r.type==='opaque')c.put(e.request,r.clone());return r});net.catch(()=>{});
 const hit=await c.match(e.request);if(!hit)return net;
 return Promise.race([net,new Promise(r=>setTimeout(r,2500,hit))]).catch(()=>hit)})())});
