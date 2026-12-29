// Real mobile taps, two-finger gestures, filter navigation and save migration.
// The debug surface is used to inspect the rig, never to trigger the control.
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {mkdir} from 'node:fs/promises';
import {serve} from './serve.mjs';
import {skinIds} from '../src/wardrobe.js';
import {medals} from '../src/career.js';
execFileSync(process.execPath,['tools/build.mjs','--debug']);
await mkdir('.work/wardrobe',{recursive:true});
const server=serve(0,'.work/test-build');
const browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/chromium',args:['--enable-unsafe-swiftshader']});
const url='http://127.0.0.1:'+server.address().port+'/',errors=[];
async function screen(width,height,reduced=false){
  const p=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width,height},deviceScaleFactor:1,
    reducedMotion:reduced?'reduce':'no-preference'});
  p.setDefaultTimeout(25000);
  p.on('pageerror',e=>errors.push(e.message));
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,150))});
  p.on('response',r=>{if(r.status()>=400)errors.push([r.status(),r.url()])});
  const tap=k=>p.locator('button[data-action="'+k+'"]:visible').first().tap();
  const shot=async k=>{
    await p.evaluate(()=>new Promise(f=>requestAnimationFrame(()=>requestAnimationFrame(f))));
    await p.screenshot({path:'.work/wardrobe/'+k+'.png',animations:'disabled'});
  };
  const live=async()=>{await p.waitForSelector('#front.live');await p.evaluate(()=>document.fonts.ready)};
  const goto=async()=>{await p.goto(url);await live()};
  const size=async(width,height)=>{
    await p.setViewportSize({width,height});
    await p.waitForFunction(()=>qa.look&&qa.look.rect.width===document.querySelector('#turntable').getBoundingClientRect().width);
    await p.evaluate(()=>new Promise(f=>requestAnimationFrame(f)));
  };
  return {p,tap,shot,goto,live,size};
}
async function gestures(){
  const {p,tap,goto,live,size,shot}=await screen(393,852);
  await goto();
  const s=await p.context().newCDPSession(p);
  const dispatch=(type,...touchPoints)=>s.send('Input.dispatchTouchEvent',{type,touchPoints});
  const point=(x,y,id=1)=>({x,y,id});
  const checks=async()=>p.evaluate(()=>[qa.look.id,qa.career.skin]);
  assert.equal(await p.evaluate(()=>!!qa.view.libs.foes),false);
  await shot('first-portrait');
  const yaw=await p.evaluate(()=>qa.look.angle);
  await dispatch('touchStart',point(116,247));await dispatch('touchMove',point(266,282));await dispatch('touchEnd');
  assert.ok(await p.evaluate(a=>Math.abs(qa.look.angle-a)>1&&qa.look.tilt>0,yaw));
  await dispatch('touchStart',point(158,262),point(222,262,2));
  await dispatch('touchMove',point(74,262),point(295,262,2));await dispatch('touchEnd');
  assert.ok(await p.evaluate(()=>qa.look.zoom>.89));
  await tap('look/zoom');await p.waitForFunction(()=>qa.look.zoom<.01);
  await tap('look/next');assert.deepEqual(await checks(),['tanker','field']);
  await tap('look/wear');assert.deepEqual(await checks(),['tanker','tanker']);
  await tap('look/open');
  assert.equal(await p.locator('.sample').count(),24);
  assert.equal(await p.locator('.sample.locked').count(),21);
  await tap('look/filter/own');assert.equal(await p.locator('.sample').count(),3);
  await tap('look/filter/locked');assert.equal(await p.locator('.sample').count(),21);
  await tap('look/show/deep');assert.deepEqual(await checks(),['deep','tanker']);
  assert.equal(await p.locator('[data-action="look/wear"]').count(),0);
  assert.match(await p.locator('#description').innerText(),/450/);
  await shot('diver');await tap('look/turn');await p.waitForFunction(()=>!qa.look.busy);
  await shot('diver-back');
  await tap('look/pose');await p.waitForFunction(()=>!qa.look.busy);assert.equal(await p.evaluate(()=>qa.look.pose),2);
  await shot('moving');await tap('look/pose');await p.waitForFunction(()=>!qa.look.busy);assert.equal(await p.evaluate(()=>qa.look.pose),1);
  await shot('aiming');await tap('look/pose');await p.waitForFunction(()=>!qa.look.busy);assert.equal(await p.evaluate(()=>qa.look.pose),0);
  await tap('look/show/abyss');await size(844,390);await shot('landscape');
  await p.keyboard.press('Escape');await p.waitForSelector('#closet',{state:'hidden'});
  assert.deepEqual(await checks(),['tanker','tanker']);
  await p.reload();await live();assert.deepEqual(await checks(),['tanker','tanker']);
  await tap('look/next');await tap('look/next');assert.deepEqual(await checks(),['snow','tanker']);
  await tap('start');await p.waitForSelector('#game:visible');await tap('pause');await tap('home');await live();
  const saved=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('eto-konec-v1-run')));
  const previous=await saved();
  assert.equal(previous.player.skin,'tanker');
  await tap('look/next');await tap('look/wear');
  assert.deepEqual(await saved(),previous);
  await shot('resume');await tap('continue');await p.waitForSelector('#game:visible');await tap('pause');
  const resumed=await saved();
  assert.equal(resumed.player.skin,'scout');assert.ok(resumed.time>=previous.time);
  assert.equal(resumed.player.form,previous.player.form);assert.equal(resumed.player.maxHp,previous.player.maxHp);
  await tap('home');await live();await tap('hq/drill');await tap('hq/kit');
  assert.equal(await p.locator('.file-row .portrait').count(),24);
  await tap('hq/kit/tanker');await tap('equip/kit/tanker');await tap('home');await live();
  assert.deepEqual(await checks(),['tanker','tanker']);
  await tap('settings');await tap('set/quality/eco');await tap('back');await live();
  await p.waitForFunction(()=>!qa.view.renderer.shadowMap.enabled);
  await p.close();console.log('Touch, pinch, skins, three poses, pause/resume, equipment sync and power saving passed');
}
async function all(){
  const {p,tap,shot,goto,size}=await screen(844,390,true);
  const data={skin:'snow',stats:{}};
  for(const m of medals)data.stats[m.stat]=Math.max(data.stats[m.stat]||0,m.n);
  await p.addInitScript(d=>localStorage.setItem('eto-konec-v1-career',JSON.stringify(d)),data);
  await goto();await tap('look/open');
  assert.equal(await p.locator('.sample.locked').count(),0);
  assert.equal(await p.locator('[data-action="look/filter/locked"]').isDisabled(),true);
  for(const id of skinIds){
    await tap('look/show/'+id);
    if(await p.locator('[data-action="look/wear"]').count())await tap('look/wear');
    await p.waitForFunction(id=>qa.career.skin===id&&qa.look.id===id,id);
  }
  await tap('look/close');
  await tap('look/next');
  assert.equal(await p.evaluate(()=>qa.look.id),'field');
  await tap('look/wear');
  await shot('field-landscape');
  await tap('look/open');await tap('look/show/medic');
  for(const [width,height] of [[320,568],[360,640],[393,852],[568,320],[844,390],[768,1024],[1024,768],[1296,840]]){
    await size(width,height);
    const issues=await p.evaluate(()=>{
      const errors=[];
      for(const e of document.querySelectorAll('#nameplate button,.sample b,#turn-tools button,#filters button')){
        const r=e.getBoundingClientRect();
        if(!r.width)continue;
        if(e.clientWidth&&e.scrollWidth>e.clientWidth+1)errors.push(['overflow',e.textContent]);
        if(!e.matches('button'))continue;
        if(!e.contains(document.elementFromPoint(r.x+r.width*.5,r.y+r.height*.5)))errors.push(['covered',e.dataset.action]);
      }
      const box=selector=>document.querySelector(selector).getBoundingClientRect();
      const sample=box('.sample[aria-pressed=true]'),area=box('#samples');
      if(sample.y>=area.bottom||sample.bottom<=area.y||sample.height<59)errors.push(['tile',sample.width,sample.height]);
      return errors;
    });
    assert.deepEqual(issues,[],width+'x'+height+' '+JSON.stringify(issues));
  }
  await tap('look/close');
  const passes=await p.evaluate(async()=>{
    const v=qa.view,out=[];
    for(let i=0;i<3;i++){
      let caches=0,geometries=0,draws=0;
      for(let j=0;j<24;j++){
        qa.look.run('next');await new Promise(done=>requestAnimationFrame(done));
        caches=Math.max(caches,v.costumes.size);geometries=Math.max(geometries,v.renderer.info.memory.geometries);
        draws=Math.max(draws,v.renderer.info.render.calls);
        if(v.renderer.getContext().getError()!==0)throw Error('WebGL error');
      }
      out.push([caches,geometries,draws]);
    }
    return out;
  });
  assert.equal(passes[2][0],4);assert.deepEqual(passes[2],passes[1]);assert.ok(passes[2][2]<16);
  console.log('Veteran profile, all 24 uniforms, small screens and stable WebGL resources',passes);
  await p.close();
}
try{await gestures();await all();assert.deepEqual(errors,[])}
finally{await browser.close();server.close()}
