// Ruta Lima: guarda la app y los recorridos para abrir sin internet
const V="rutalima-v1",CORE=["./","index.html","data/buses.js","data/zonas.js","manifest.webmanifest","icon-192.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;
 // páginas y datos: primero la red (para tener lo último), si no hay red, lo guardado; fotos: primero lo guardado
 const photo=u.pathname.includes("/fotos/");
 e.respondWith(photo?caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{const c=res.clone();caches.open(V).then(k=>k.put(e.request,c));return res}))
  :fetch(e.request).then(res=>{const c=res.clone();caches.open(V).then(k=>k.put(e.request,c));return res}).catch(()=>caches.match(e.request).then(r=>r||caches.match("index.html"))))});
