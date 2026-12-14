/* Separate family pension origin/scope; never deletes regular pension caches. */
const CACHE='gyaan-family-pension-beta4.2.1-disclaimer-20261214';
const ROOT=new URL('./', self.location.href);
const url=p=>new URL(p,ROOT).href;
const paths=['index.html','manifest.webmanifest','gyaan-logo.png','benisson-logo.png','icon-192.png','icon-512.png'];
const assetURL=paths.map(url);
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 await cache.addAll(assetURL.map(p=>new Request(p,{cache:'reload'})));
 const response=await cache.match(url('index.html'));
 if(!response||!(await response.text()).includes('FAMILY RELEASE 1.0-beta4.2.1;'))throw Error('Incomplete family-pension release');
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('gyaan-family-pension-')&&key!==CACHE)await caches.delete(key);await self.clients.claim();})()));
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url);
 if(req.method!=='GET'||u.origin!==ROOT.origin||!u.pathname.startsWith(ROOT.pathname))return;
 const navigation=req.mode==='navigate'&&(u.pathname===ROOT.pathname||u.pathname===new URL('index.html',ROOT).pathname);
 if(!navigation&&!assetURL.includes(u.href))return;
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  if(navigation){try{const r=await fetch(req,{cache:'no-cache'});if(r.ok&&(await r.clone().text()).includes('FAMILY RELEASE 1.0-beta4.2.1;')){await cache.put(url('index.html'),r.clone());return r;}return (await cache.match(url('index.html')))||r;}catch{return (await cache.match(url('index.html')))||Response.error();}}
  const cached=await cache.match(req);if(cached)return cached;
  try{return await fetch(req);}catch{return Response.error();}
 })());
});
