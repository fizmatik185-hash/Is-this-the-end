import {build} from 'esbuild';
import {cp,mkdir,writeFile,readFile,readdir,rename} from 'node:fs/promises';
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
if(!debug){
  await rename(dir+'/game.js',dir+'/squad.js');
  await rename(dir+'/game.css',dir+'/squad.css');
  await rename(dir+'/img/cover.webp',dir+'/img/winter.webp');
  const html=(await readFile(dir+'/index.html','utf8')).replace('game.js','squad.js')
    .replace('game.css','squad.css').replace('img/cover.webp','img/winter.webp');
  await writeFile(dir+'/index.html',html);
  await writeFile(dir+'/winter.html',html);
  await writeFile(dir+'/squad.html',html);
  const css=(await readFile(dir+'/squad.css','utf8')).replace('img/cover.webp','img/winter.webp');
  await writeFile(dir+'/squad.css',css);
}
let files=['./'];
const hash=createHash('sha256');
for(const f of (await readdir(dir,{recursive:true,withFileTypes:true})).sort((a,b)=>a.name.localeCompare(b.name))){
  if(f.isFile()&&f.name!=='sw.js'&&f.name!=='.nojekyll'&&f.name!=='preview.jpg'){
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
  for(const k of await caches.keys())if(k.startsWith('eto-konets-')&&k!==cacheName)await caches.delete(k);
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
  const js=(await readFile(dir+'/squad.js','utf8')).replace(/<\/script/gi,'<\\/script');
  const inlineCSS=inline(await readFile(dir+'/squad.css','utf8'));
  let html=inline((await readFile(dir+'/index.html','utf8')).replace(/<link rel="preload"[^>]*>/,'').replace(/<meta property="og:image[^>]*>/g,'')).replace(/<link rel="manifest"[^>]*>/,'')
    .replace('<link rel="stylesheet" href="squad.css">',()=>'<style>'+inlineCSS+'</style>');
  function attach(source){return source.replace('<script src="squad.js" defer></script>',()=>'<script>window.LOCAL_ASSETS='+JSON.stringify(Object.fromEntries(Object.entries(data).filter(([k])=>k.endsWith('.ogg')||k.endsWith('.webp')&&!k.includes('winter'))))+';<\/script><script>'+js+'<\/script>')}
  await mkdir('delivery',{recursive:true});
  const notices=await Promise.all(files.filter(n=>n.endsWith('license.txt')).map(n=>readFile(dir+'/'+n,'utf8')));
  const license=notices.join('\n\n').replaceAll('&','&amp;').replaceAll('<','&lt;');
  await writeFile('delivery/eto-konets.html',attach(html).replace('</body>',()=>'<pre hidden id="licenses">'+license+'</pre>\n</body>'));
}
