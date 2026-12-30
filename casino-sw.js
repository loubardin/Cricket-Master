/* Casino hors ligne : réseau d'abord, copie gardée si pas de réseau. Ne touche ni à Bulle ni à la v2. */
const C='casino-1',F=['apercu-casino.html','casino.webmanifest','casino-180.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(f=>c.add(new Request(f,{cache:'reload'}))))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
  e.respondWith((async()=>{const c=await caches.open(C),n=fetch(q,{cache:'no-store'}).then(r=>{if(r.ok)c.put(q,r.clone());return r}).catch(()=>null);
    return await Promise.race([n,new Promise(o=>setTimeout(()=>o(null),3000))])||await c.match(q,{ignoreSearch:true})||await n||Response.error()})())});
