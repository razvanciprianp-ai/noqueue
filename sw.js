// NoQueue: keeps the whole app on the phone so it opens without signal.
const V='noqueue-3edc437f1e';
const FILES=["./", "bp-logo.png", "crowd-night.webp", "fonts/anton-latin-400-normal.woff2", "fonts/anton-latin-ext-400-normal.woff2", "fonts/anybody-latin-ext-wdth-normal.woff2", "fonts/anybody-latin-wdth-normal.woff2", "fonts/geist-latin-400-normal.woff2", "fonts/geist-latin-500-normal.woff2", "fonts/geist-latin-600-normal.woff2", "fonts/geist-latin-700-normal.woff2", "fonts/geist-latin-800-normal.woff2", "fonts/geist-latin-900-normal.woff2", "fonts/geist-latin-ext-400-normal.woff2", "fonts/geist-latin-ext-500-normal.woff2", "fonts/geist-latin-ext-600-normal.woff2", "fonts/geist-latin-ext-700-normal.woff2", "fonts/geist-latin-ext-800-normal.woff2", "fonts/geist-latin-ext-900-normal.woff2", "harta.webp", "harta3d-m.webp", "harta3d.webp", "holo.js", "icons/apple-touch-icon.png", "icons/favicon-32.png", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "logos/CITESTE.txt", "logos/logos.json", "manifest.webmanifest", "queue-golden.webp", "sat.js", "view-night.webp"];
const clean=r=>r.redirected?r.blob().then(b=>new Response(b,{status:r.status,statusText:r.statusText,headers:r.headers})):Promise.resolve(r);
// right after a new upload the host can still answer a new file with the page itself; such an answer is never kept for a picture or a script
const wrong=(f,r)=>!/(^|\/)$|\.html$/.test(f)&&(r.headers.get('content-type')||'').includes('text/html');
const grab=(c,f)=>fetch(f,{cache:'reload'}).then(r=>{if(!r.ok||wrong(f,r))throw new Error('sw '+f);return clean(r)}).then(r=>c.put(f,r));
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(FILES.map(f=>grab(c,f)))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);if(u.origin!==location.origin)return;
  if(r.mode==='navigate'){
    // open at once from the phone, refresh the copy in the background when there is signal
    e.respondWith(caches.open(V).then(c=>c.match('./').then(hit=>{
      const net=fetch(r).then(res=>res.ok?clean(res).then(x=>{c.put('./',x.clone());return x}):res).catch(()=>hit||Response.error());
      if(hit){e.waitUntil(net.catch(()=>{}));return hit}
      return net;
    })));
    return;
  }
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>hit&&!wrong(u.pathname,hit)?hit:fetch(r).then(res=>{if(res.ok&&!res.redirected&&!wrong(u.pathname,res)){const c=res.clone();caches.open(V).then(ca=>ca.put(r,c))}return res})));
});
