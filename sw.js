/* Loubard Fléchard — hors ligne + mises à jour automatiques.
   Page : réseau d'abord (version la plus récente), cache si pas de réseau.
   Change VERSION à chaque mise à jour publiée. */
const VERSION='lf-513';
const FILES=['./','index.html','sync.js','scenes.js','manifest.json','art/lexend.woff','art/ui-300.woff','art/ui-600.woff','art/ui-750.woff','art/ui-900.woff','art/fun.woff','art/funl.woff','art/funtxt.woff','art/lbl.woff','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION)
  .then(c=>Promise.all(FILES.map(f=>fetch(f,{cache:'reload'}).then(r=>r.ok&&c.put(f,r)).catch(()=>{}))))
  .then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==VERSION).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const q=e.request;if(q.method!=='GET')return;
  const path=new URL(q.url).pathname;if(/\/apercu[^/]*\.html$/.test(path))return;
   /* pages d'aperçu : jamais mises en cache */
  if(/\/v2\//.test(path))return;   /* lf-511 : la v2 (dossier /v2/) a son propre service worker */
  const page=/\/(index\.html)?$/.test(path)||(q.mode==='navigate'&&!/\.html$/.test(path));
  e.respondWith(caches.open(VERSION).then(async c=>{
    if(page){
      /* réseau d'abord, sans cache HTTP ; au bout de 3 s sans réponse → version en cache */
      const net=fetch(q.url,{cache:'no-store'}).then(r=>{if(r&&r.ok)c.put('index.html',r.clone());return r}).catch(()=>null);
      const slow=new Promise(ok=>setTimeout(()=>ok(null),3000));
      const r=await Promise.race([net,slow]);
      return r||await c.match('index.html')||await net||Response.error();
    }
    const same=new URL(q.url).origin===location.origin;
    const hit=await c.match(q,{ignoreSearch:same});
    if(same&&/\.js$/.test(path)){   /* scripts : réseau d'abord (corrections prises tout de suite), cache si pas de réseau */
      const n2=fetch(q,{cache:'no-store'}).then(r=>{if(r&&r.ok)c.put(q,r.clone());return r}).catch(()=>null);
      return await Promise.race([n2,new Promise(ok=>setTimeout(()=>ok(null),3000))])||hit||await n2||Response.error()}   /* ailleurs (Google Fonts…) l'adresse complète compte : une police par adresse */
    const net=fetch(q).then(r=>{if(r&&r.ok)c.put(q,r.clone());return r}).catch(()=>null);
    return hit||await net||Response.error();
  }));
});
