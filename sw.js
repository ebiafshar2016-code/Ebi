const C='taghvim-man-v7';
const F=["./", "./index.html", "./apple-touch-icon.png", "./p01.txt", "./p02.txt", "./p03.txt", "./p04.txt", "./p05.txt", "./p06.txt", "./p07.txt", "./p08.txt", "./p09.txt", "./p10.txt", "./p11.txt", "./p12.txt", "./p13.txt", "./p14.txt"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp));return res}).catch(()=>caches.match('./index.html'))))});
