import {build} from 'esbuild';
import {cp,mkdir,writeFile,readFile,readdir,rename,rm} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {extname} from 'node:path';

const release=JSON.parse(await readFile('package.json','utf8')).version;
const debug=process.argv.includes('--debug'),dir=debug?'.work/test-build':'dist';
await mkdir(dir,{recursive:true});await cp('public',dir,{recursive:true});
await build({entryPoints:['src/entry.js'],outfile:dir+'/game.js',bundle:true,minify:!debug,target:'es2020',
  define:{__TEST__:String(debug),__VERSION__:JSON.stringify(release)},legalComments:'inline',charset:'utf8'});
// Previous editions cached every URL even with a query string. Offer a stable
// edition link and distinct entry assets so returning players load the
// correct interface on the first visit, without losing their save.
const aliases=['index.html','winter.html','squad.html','looks.html'];
const app='fronts-'+release;
if(!debug){
  for(const name of await readdir(dir)){
    if(/^fronts(?:-\d+\.\d+\.\d+)?\.(js|css)$/.test(name))await rm(dir+'/'+name);
  }
  await rename(dir+'/game.js',dir+'/'+app+'.js');
  await rename(dir+'/game.css',dir+'/'+app+'.css');
  const html=(await readFile(dir+'/index.html','utf8')).replace('game.js',app+'.js')
    .replace('game.css',app+'.css');
  const redirect=html.slice(0,html.indexOf('<link rel="preload"'))+`
<link rel="canonical" href="./fronts.html">
<script>location.replace('./fronts.html'+location.search+location.hash)</script>
<noscript><meta http-equiv="refresh" content="0;url=./fronts.html"></noscript>
</head><body><a href="./fronts.html">Открыть «Ульи и три фронта»</a></body></html>`;
  for(const name of aliases)await writeFile(dir+'/'+name,redirect);
  await writeFile(dir+'/fronts.html',html);
  // A previous offline installation doesn't know this entry point. Both
  // pages share the exact same versioned bundle and localStorage origin.
  await writeFile(dir+'/play.html',html);
}
let files=['./'];
const hash=createHash('sha256');
for(const f of (await readdir(dir,{recursive:true,withFileTypes:true})).sort((a,b)=>a.name.localeCompare(b.name))){
  if(f.isFile()&&f.name!=='sw.js'&&f.name!=='.nojekyll'&&f.name!=='preview.jpg'){
    if(!debug&&/^(?:winter|squad|looks)\.(js|css)$/.test(f.name))continue;
    const path=f.parentPath.replaceAll('\\','/')+'/'+f.name;
    hash.update(await readFile(path));files.push('./'+path.slice(dir.length+1));
  }
}
const version=hash.digest('hex').slice(0,14);
const worker=`
const cacheName="eto-konets-${version}";
const files=${JSON.stringify(files)};
self.addEventListener("install",e=>e.waitUntil(caches.open(cacheName).then(async c=>{
  await c.addAll(files.map(path=>new Request(path,{cache:'reload'})));await self.skipWaiting();
})));
self.addEventListener("activate",e=>e.waitUntil((async()=>{
  await self.clients.claim();
  // A previous cache-first worker may have served the old game on this visit.
  // Navigation fetches wait for activation, so do not await navigate here.
  const old=${JSON.stringify(debug?[]:['',...aliases])}.map(path=>new URL(path,self.registration.scope).pathname);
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
    if((await c.keys()).length>=files.length)e.ports[0].postMessage(${JSON.stringify(release)});
  }));
});
self.addEventListener("fetch",e=>{
  let r=e.request;
  if(r.method!=="GET"||!r.url.startsWith(self.registration.scope)||r.headers.has('range'))return;
  e.respondWith((async()=>{
    const cache=await caches.open(cacheName);
    // Recheck only the small HTML on entry. Assets are versioned, so a new
    // build loads together even before a background worker update completes.
    if(r.mode==='navigate'&&/\\/(fronts|play)\\.html$/.test(new URL(r.url).pathname)){
      try{
        const live=await fetch(r,{cache:'no-cache'});
        if(live.ok)return live;
      }catch{}
    }
    const v=await cache.match(r,{ignoreSearch:true});
    return v||fetch(r);
  })());
});
`;
await writeFile(dir+'/sw.js',worker);
await writeFile(dir+'/.nojekyll','');
console.log(dir,'version',version,'files',files.length);
if(!debug&&process.argv.includes('--single')){
  const data={};
  const mimes={'.woff2':'font/woff2','.webp':'image/webp','.svg':'image/svg+xml','.ogg':'audio/ogg'};
  for(let file of files){
    let mime=mimes[extname(file)];if(mime){data[file.slice(2)]='data:'+mime+';base64,'+(await readFile(dir+'/'+file)).toString('base64')}
  }
  const inline=s=>s.replace(/(?:img|audio|fonts)\/[\w.-]+/g,n=>data[n]||n);
  const js=(await readFile(dir+'/'+app+'.js','utf8')).replace(/<\/script/gi,'<\\/script');
  const inlineCSS=inline(await readFile(dir+'/'+app+'.css','utf8'));
  let html=inline((await readFile(dir+'/fronts.html','utf8')).replace(/<link rel="preload"[^>]*>/,'').replace(/<meta property="og:image[^>]*>/g,'')).replace(/<link rel="manifest"[^>]*>/,'')
    .replace('<link rel="stylesheet" href="'+app+'.css">',()=>'<style>'+inlineCSS+'</style>');
  function attach(source){return source.replace('<script src="'+app+'.js" defer></script>',()=>'<script>window.LOCAL_ASSETS='+JSON.stringify(Object.fromEntries(Object.entries(data).filter(([k])=>k.endsWith('.ogg')||k.endsWith('.webp')&&!['img/stage.webp','img/skins.webp'].includes(k))))+';<\/script><script>'+js+'<\/script>')}
  await mkdir('delivery',{recursive:true});
  const notices=await Promise.all(files.filter(n=>n.endsWith('license.txt')).map(n=>readFile(dir+'/'+n,'utf8')));
  const license=notices.join('\n\n').replaceAll('&','&amp;').replaceAll('<','&lt;');
  await writeFile('delivery/eto-konets.html',attach(html).replace('</body>',()=>'<pre hidden id="licenses">'+license+'</pre>\n</body>'));
}
