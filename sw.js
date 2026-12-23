const D="zr-1";
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",(e)=>e.waitUntil(caches.keys().then((l)=>Promise.all(l.filter((k)=>k.startsWith("zr-")&&k!==D).map((k)=>caches.delete(k)))).then(()=>self.clients.claim())));
const koy=async(k,y)=>{const c=await caches.open(D),u=new URL(k,self.location.origin);if(u.search)for(const o of await c.keys()){const p=new URL(o.url);if(p.pathname===u.pathname&&p.search!==u.search)await c.delete(o)}await c.put(u.href,y)};
const yok=()=>new Response('<!doctype html><html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>İnternet yok</title><body style="font:17px/1.5 system-ui;padding:12vh 24px;text-align:center;color:#12305E"><b>İnternet bağlantın yok</b><p>Bu sayfa daha önce açılmamış. Hazırladığın rota için <a href="/harita/">haritayı aç</a>.</p>',{status:503,headers:{"Content-Type":"text/html; charset=utf-8"}});
self.addEventListener("fetch",(e)=>{const r=e.request,u=new URL(r.url);
if(r.method!=="GET"||u.origin!==self.location.origin||u.pathname.startsWith("/yonetim/")||u.pathname==="/a/yonetim.js"||u.pathname==="/a/yonetim.css"||r.headers.has("range"))return;
if(r.mode==="navigate"){e.respondWith(fetch(r).then((y)=>{if(y.ok&&!y.redirected)e.waitUntil(koy(u.pathname,y.clone()).catch(()=>{}));return y},async()=>(await caches.match(u.origin+u.pathname))||yok()));return}
if(!/^\/(a|bogaz|harita|kaynak\/vendor\/maplibre)\//.test(u.pathname)&&!u.pathname.startsWith("/onizleme/zr-z"))return;
if(u.search.startsWith("?v="))e.respondWith(caches.match(r.url).then((v)=>v||fetch(r).then((y)=>{if(y.ok)e.waitUntil(koy(r.url,y.clone()).catch(()=>{}));return y})));
else e.respondWith(fetch(r).then((y)=>{if(y.ok)e.waitUntil(koy(r.url,y.clone()).catch(()=>{}));return y},async()=>(await caches.match(r.url))||Response.error()))});
