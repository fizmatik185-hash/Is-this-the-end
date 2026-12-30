
const cacheName="eto-konets-ad3c248c038beb";
const files=["./","./img/arc.webp","./img/beam.webp","./img/bile.webp","./img/bite.webp","./img/cannon.webp","./img/flame.webp","./audio/front.ogg","./fronts-4.0.1.css","./fronts-4.0.1.js","./fronts.html","./img/frost.webp","./game.webmanifest","./img/harpoon.webp","./img/hive.webp","./fonts/ibm-plex-mono-cyrillic-600-normal.woff2","./fonts/ibm-plex-mono-latin-600-normal.woff2","./fonts/ibm-plex-mono-license.txt","./index.html","./img/laser.webp","./audio/line.ogg","./looks.html","./img/mark.svg","./img/mark192.png","./img/mark512.png","./img/mortar.webp","./fonts/oswald-cyrillic-700-normal.woff2","./fonts/oswald-latin-700-normal.woff2","./fonts/oswald-license.txt","./img/pairs.webp","./play.html","./img/rifle.webp","./img/rift.webp","./fonts/roboto-condensed-cyrillic-500-normal.woff2","./fonts/roboto-condensed-latin-500-normal.woff2","./fonts/roboto-condensed-license.txt","./img/saw.webp","./img/skins.webp","./squad.html","./img/stage.webp","./three-license.txt","./img/triple.webp","./img/watch.webp","./winter.html"];
self.addEventListener("install",e=>e.waitUntil(caches.open(cacheName).then(async c=>{
  await c.addAll(files.map(path=>new Request(path,{cache:'reload'})));await self.skipWaiting();
})));
self.addEventListener("activate",e=>e.waitUntil((async()=>{
  await self.clients.claim();
  // A previous cache-first worker may have served the old game on this visit.
  // Navigation fetches wait for activation, so do not await navigate here.
  const old=["","index.html","winter.html","squad.html","looks.html"].map(path=>new URL(path,self.registration.scope).pathname);
  const previous=(await caches.keys()).filter(k=>k.startsWith('eto-konets-')&&k!==cacheName);
  const front=new URL('fronts.html',self.registration.scope);
  // Refresh the canonical address only if an older offline edition had it.
  // Going via index also refreshes an otherwise identical URL with a hash.
  const stale=(await Promise.all(previous.map(cacheName=>caches.match(new URL('fronts.js',front).href,{cacheName})))).some(Boolean);
  for(const tab of await self.clients.matchAll({type:'window'})){
    if(tab.visibilityState!=='visible')continue;
    const url=new URL(tab.url);
    if(old.includes(url.pathname))url.pathname=front.pathname;
    else if(stale&&url.pathname===front.pathname)url.pathname=new URL('index.html',front).pathname;
    else continue;
    tab.navigate(url.href).catch(()=>{});
  }
  for(const k of previous)await caches.delete(k);
})()));
self.addEventListener("message",e=>{
  if(e.data!=="offline-ready"||!e.ports[0])return;
  e.waitUntil(caches.open(cacheName).then(async c=>{
    if((await c.keys()).length>=files.length)e.ports[0].postMessage("4.0.1");
  }));
});
self.addEventListener("fetch",e=>{
  let r=e.request;
  if(r.method!=="GET"||!r.url.startsWith(self.registration.scope)||r.headers.has('range'))return;
  e.respondWith((async()=>{
    const cache=await caches.open(cacheName);
    // Recheck only the small HTML on entry. Assets are versioned, so a new
    // build loads together even before a background worker update completes.
    if(r.mode==='navigate'&&/\/(fronts|play)\.html$/.test(new URL(r.url).pathname)){
      try{
        const live=await fetch(r,{cache:'no-cache'});
        if(live.ok)return live;
      }catch{}
    }
    const v=await cache.match(r,{ignoreSearch:true});
    return v||fetch(r);
  })());
});
