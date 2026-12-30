// Read-only production check. Only the isolated browser context saves a run.
import {chromium} from 'playwright-core';
import {mkdir,readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';

const base='https://fizmatik185-hash.github.io/Is-this-the-end/';
const release=JSON.parse(await readFile('package.json','utf8')).version;
const app='fronts-'+release,url=base+'play.html?v='+release,out='.work/live/';
await mkdir(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/chromium',headless:true,args:['--enable-unsafe-swiftshader']});
const p=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:844,height:390},deviceScaleFactor:1});
p.setDefaultTimeout(60000);
const errors=[],tap=k=>p.locator('button[data-action="'+k+'"]:visible').last().tap();
const shot=n=>p.screenshot({path:out+n+'.png',animations:'disabled'});
const save=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('eto-konec-v1-run')));
const hash=b=>createHash('sha256').update(b).digest('hex');
p.on('pageerror',e=>errors.push(e.message));
p.on('response',r=>{if(r.status()>=400)errors.push([r.status(),r.url().slice(0,180)])});
try{
  const loaded=await p.goto(url,{waitUntil:'domcontentloaded'});
  assert.equal(loaded.status(),200);
  assert.equal(p.url(),url);
  assert.match(await p.title(),/Ульи и три фронта/);
  assert.equal(await p.evaluate(()=>!!window.qa||!!window.LOCAL_ASSETS),false);
  await tap('settings');
  assert.ok((await p.locator('.version').textContent()).includes(release));
  await tap('set/quality/eco');
  await p.waitForFunction(()=>document.getElementById('offlineStatus')?.textContent==='Доступно без сети');
  await shot('version');await tap('back');await tap('start');
  await p.locator('#game').waitFor({state:'visible'});
  await p.waitForFunction(()=>document.querySelector('#tips').textContent==='Левый стик — движение');
  await shot('battle');
  const cdp=await p.context().newCDPSession(p);
  const aim=await p.locator('#aimStick').evaluate(el=>{
    const b=el.getBoundingClientRect();return {x:b.x+b.width/2,y:b.y+b.height/2,id:2};
  });
  await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[aim]});
  await p.waitForFunction(()=>JSON.parse(localStorage.getItem('eto-konec-v1-run'))?.world?.destroyed>=1);
  await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  await p.waitForFunction(()=>document.getElementById('waveInfo')?.textContent==='Затишье');
  await shot('cleared');await tap('pause');
  const s=await save();
  assert.ok(s.player.shots>0&&s.world.destroyed===1&&s.wave===1&&s.phase==='rest');
  console.log('PUBLIC',url,release,'time',s.time,'shots',s.player.shots,'hives',s.world.destroyed,'wave',s.wave,'score',s.score);
  // Check the actual public bytes through a separate Chromium profile. This
  // uses the browser's network configuration and has no game service worker.
  const clean=await browser.newPage({serviceWorkers:'block'});
  await clean.goto(base+app+'.css');
  for(const path of ['play.html','fronts.html',app+'.js',app+'.css','sw.js','index.html','looks.html','squad.html','winter.html','']){
    const [status,checksum]=await clean.evaluate(async url=>{
      const response=await fetch(url,{cache:'no-store'});
      const bytes=await crypto.subtle.digest('SHA-256',await response.arrayBuffer());
      return [response.status,Array.from(new Uint8Array(bytes),c=>c.toString(16).padStart(2,'0')).join('')];
    },base+path);
    assert.equal(status,200,path);
    assert.equal(checksum,hash(await readFile('dist/'+(path||'index.html'))),path+' differs from local release');
    console.log('Release matches',path||'/');
  }
  for(const path of ['','index.html','looks.html','squad.html','winter.html']){
    await clean.goto(base+path+'?from=test#play',{waitUntil:'commit'});
    await clean.waitForURL(base+'fronts.html?from=test#play',{waitUntil:'commit',timeout:15000});
    console.log('Redirect OK',path||'/');
  }
  await clean.close();
  await p.context().setOffline(true);
  await p.reload();
  await tap('continue');await p.locator('#game').waitFor({state:'visible'});
  await tap('map');await shot('offline-map');
  const restored=await save();
  assert.equal(restored.world.seed,s.world.seed);assert.equal(restored.world.destroyed,1);
  assert.equal(restored.score,s.score);assert.equal(restored.wave,1);
  await tap('resume');await tap('pause');
  assert.deepEqual(errors,[]);
  console.log('Public service worker restored the same cleared run offline');
}catch(e){
  console.error('Page',p.url(),(await p.title().catch(()=>'')),errors);
  await shot('failure').catch(()=>{});throw e;
}finally{await browser.close()}
