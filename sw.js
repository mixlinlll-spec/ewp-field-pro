// 離線快取：第一次開啟後，沒有網路（例如在外場）也能打開頁面。每次有網路時會更新。
// fw/（韌體版本與更新檔）一律走網路、不快取：避免離線時拿到舊的版本資訊。
const C='ewp-fp-v4-ble-file',F=['./','index.html','manifest.json','icon-192.png','icon-512.png','icon-maskable-192.png','icon-maskable-512.png','apple-touch-icon.png','favicon-32.png','favicon-48.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.origin===location.origin&&u.pathname.includes('/fw/'))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok&&u.origin===location.origin){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
