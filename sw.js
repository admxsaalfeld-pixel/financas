self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{e.respondWith(fetch(e.request).catch(()=>new Response('<meta charset="utf-8"><p style="font-family:sans-serif;padding:24px">Sem internet. Conecte-se e abra de novo.</p>',{headers:{'Content-Type':'text/html; charset=utf-8'}})))});
