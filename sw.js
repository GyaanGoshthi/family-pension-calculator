/* Temporary Family Pension maintenance release. No calculator or personal data. */
const ROOT=new URL('./',self.location.href);
const HOLD_HTML="<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<meta name=\"robots\" content=\"noindex\">\n<meta name=\"theme-color\" content=\"#153d47\">\n<title>Family Pension Calculator — Temporarily Under Review</title>\n<style>\n*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;padding:20px;font:17px/1.6 system-ui,sans-serif;background:#f1f5f4;color:#153d47}main{width:min(100%,540px);background:white;border:1px solid #cfdcd7;border-radius:20px;padding:28px;box-shadow:0 10px 30px #153d4710}header{font-weight:700;letter-spacing:.04em;color:#27664c;font-size:16px}h1{font-size:clamp(25px,6vw,34px);line-height:1.22;margin:20px 0 12px}p{margin:0 0 16px}.status{display:inline-block;color:#79510b;background:#fff0ce;border-radius:8px;padding:7px 12px;font-weight:700}a{color:#075b68;font-weight:650}footer{margin-top:22px;font-size:14px;color:#54645f}\n</style>\n</head>\n<body>\n<main>\n<header>Gyaan Goshthi</header>\n<h1>Family Pension Calculator</h1>\n<p class=\"status\">Temporarily Under Review</p>\n<p>The utility is temporarily unavailable pending further verification of calculation parameters.</p>\n<p>We regret the inconvenience and thank you for your patience.</p>\n<p><a href=\"https://pension.gyaangoshthi.com/\">Regular Bank Pension Calculator</a></p>\n<footer>Benisson Softech · <a href=\"mailto:benissonsoftech@gmail.com\">Contact us</a></footer>\n</main>\n<!-- FAMILY RELEASE PAUSED 2026-12-15 -->\n<script>\nif ('serviceWorker' in navigator && window.isSecureContext) {\n navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).then(r=>r.update()).catch(()=>{});\n}\n</script>\n</body>\n</html>\n";
const isFamilyNavigation=url=>{
 const u=new URL(url);
 return u.origin===ROOT.origin && (u.pathname===ROOT.pathname || u.pathname===new URL('index.html',ROOT).pathname);
};
const holdResponse=()=>new Response(HOLD_HTML,{headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}});
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('gyaan-family-pension-'))await caches.delete(key);
 await self.clients.claim();
 const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true});
 for(const client of windows.filter(c=>isFamilyNavigation(c.url)))client.navigate(client.url).catch(()=>{});
})()));
self.addEventListener('fetch',e=>{
 if(e.request.method==='GET' && e.request.mode==='navigate' && isFamilyNavigation(e.request.url)){
  e.respondWith(Promise.resolve(holdResponse()));
 }
});
