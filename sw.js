/* Family pension only. Offline viewing of public shell; never cache verification status. */
const CACHE='gyaan-family-pension-beta6.1-20261216';
const ROOT=new URL('./',self.location.href);
const url=p=>new URL(p,ROOT).href;
const MARK='FAMILY RELEASE 1.0-beta6.1; ENGINE family-1.6.1-contact-update';
const paths=['index.html','manifest.webmanifest','gyaan-logo.png','benisson-logo.png','icon-192.png','icon-512.png'];
const assets=paths.map(url);
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 await cache.addAll(assets.map(p=>new Request(p,{cache:'reload'})));
 const response=await cache.match(url('index.html'));
 if(!response||!(await response.text()).includes(MARK))throw Error('Incomplete family-pension release');
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('gyaan-family-pension-')&&key!==CACHE)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url);
 if(req.method!=='GET'||u.origin!==ROOT.origin||!u.pathname.startsWith(ROOT.pathname))return;
 if(u.pathname===new URL('release-status.json',ROOT).pathname||u.searchParams.has('check'))return;
 const navigation=req.mode==='navigate'&&(u.pathname===ROOT.pathname||u.pathname===new URL('index.html',ROOT).pathname);
 if(!navigation&&!assets.includes(u.href))return;
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  if(navigation){
   try{const r=await fetch(req,{cache:'no-store'});if(r.ok&&(await r.clone().text()).includes(MARK))await cache.put(url('index.html'),r.clone());return r;}
   catch{return (await cache.match(url('index.html')))||Response.error();}
  }
  return (await cache.match(req))||fetch(req);
 })());
});
