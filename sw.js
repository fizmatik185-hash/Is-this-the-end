
const cacheName="eto-konets-3cd908eaef722f";
const files=["./","./img/arc.webp","./img/beam.webp","./img/bite.webp","./img/cannon.webp","./img/cover.webp","./img/flame.webp","./game.css","./game.js","./game.webmanifest","./img/hive.webp","./fonts/ibm-plex-mono-cyrillic-600-normal.woff2","./fonts/ibm-plex-mono-latin-600-normal.woff2","./fonts/ibm-plex-mono-license.txt","./index.html","./img/laser.webp","./audio/line.ogg","./img/mark.svg","./img/mark192.png","./img/mark512.png","./fonts/oswald-cyrillic-700-normal.woff2","./fonts/oswald-latin-700-normal.woff2","./fonts/oswald-license.txt","./img/rifle.webp","./img/rift.webp","./fonts/roboto-condensed-cyrillic-500-normal.woff2","./fonts/roboto-condensed-latin-500-normal.woff2","./fonts/roboto-condensed-license.txt","./three-license.txt","./img/triple.webp"];
self.addEventListener("install",e=>e.waitUntil(caches.open(cacheName).then(async c=>{
  await c.addAll(files.map(path=>new Request(path,{cache:'reload'})));await self.skipWaiting();
})));
self.addEventListener("activate",e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k.startsWith('eto-konets-')&&k!==cacheName)await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener("fetch",e=>{
  let r=e.request;
  if(r.method!=="GET"||!r.url.startsWith(self.registration.scope)||r.headers.has('range'))return;
  e.respondWith((async()=>{
    const cache=await caches.open(cacheName);
    const v=await cache.match(r,{ignoreSearch:true});
    return v||fetch(r);
  })());
});
