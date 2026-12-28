const CACHE='fitforge-v5-real-exercise-media-20261228';
const CORE=['./','./index.html','./app.js','./manifest.json','./icon-192.svg','./icon-512.svg'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('fitforge-')&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET'||new URL(event.request.url).origin!==location.origin)return;
 const url=new URL(event.request.url),isDoc=event.request.mode==='navigate'||event.request.destination==='document';
 if(isDoc){event.respondWith(fetch(event.request).then(response=>{if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put('./index.html',copy))}return response}).catch(()=>caches.match('./index.html')));return}
 if(url.pathname.endsWith('/app.js')||url.pathname.endsWith('/manifest.json')){event.respondWith(caches.open(CACHE).then(async cache=>{const hit=await cache.match(event.request);const network=fetch(event.request).then(response=>{if(response.ok)cache.put(event.request,response.clone());return response});return hit||network.catch(()=>caches.match('./index.html'))}));return}
 event.respondWith(caches.match(event.request).then(hit=>hit||fetch(event.request).then(response=>{if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy))}return response}).catch(()=>caches.match('./index.html'))));
});