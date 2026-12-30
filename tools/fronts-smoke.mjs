// Mobile end-to-end checks. All fixtures are real saves recorded by expedition,
// except the legacy one recorded on 3.1.0. Use Chromium touch events for UI
// and fixed-step input replay for the long retreat and its 120-second wait.
import {chromium} from 'playwright-core';
import {execFileSync} from 'node:child_process';
import {mkdir,readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {serve} from './serve.mjs';
import {Driver} from './patrol.mjs';
import {Battle,freshInput,STEP} from '../src/game.js';
import {profile,earned} from '../src/career.js';

const cases=process.env.ONLY?.split(',');
const selected=id=>!cases||cases.includes(id);
const out='.work/fronts';
await mkdir(out,{recursive:true});
if(!cases||!process.env.CACHED){
  execFileSync(process.execPath,['tools/expedition.mjs'],{stdio:'inherit'});
}
execFileSync(process.execPath,['tools/build.mjs','--debug']);
execFileSync(process.execPath,['tools/build.mjs','--single']);
const server=serve(0,'.work/test-build');
await new Promise(r=>server.once('listening',r));
const url='http://127.0.0.1:'+server.address().port+'/';
const single=url+'standalone.html';
const browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/chromium',headless:true,args:['--enable-unsafe-swiftshader']});
const failures=[],key='eto-konec-v1-';
let current;
const shot=(p,n)=>p.screenshot({path:out+'/'+n+'.png',animations:'disabled'});
const tap=(p,k)=>p.locator('button[data-action="'+k+'"]:visible').last().tap();
const until=(p,fn,arg)=>p.waitForFunction(fn,arg,{timeout:35000});
const tip=(p,t)=>until(p,t=>document.querySelector('#tips').textContent===t,t);
const wait=(p,t)=>until(p,a=>qa.battle.s.time>a,t);
const fixture=async name=>JSON.parse(await readFile(name==='legacy'?'tests/fixtures/3.1.0.json':'.work/scenarios/'+name+'.json','utf8'));
async function open(width,height,name='',file=false){
  const p=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width,height},deviceScaleFactor:1});
  current=p;
  const tag=name|| (file?'file':'fresh');
  p.setDefaultTimeout(26000);
  p.on('pageerror',e=>failures.push([tag,e.message]));
  p.on('console',m=>{if(m.type()==='error')failures.push([tag,m.text().slice(0,180)])});
  const snapshot=name?await fixture(name):null;
  await p.addInitScript(({key,snapshot})=>{
    if(sessionStorage.getItem('begun'))return;
    sessionStorage.setItem('begun','1');
    localStorage.setItem(key+'settings',JSON.stringify({quality:'eco',mute:true,autoPick:true,autoStats:true}));
    if(snapshot)for(const k of ['run','career'])localStorage.setItem(key+k,JSON.stringify(snapshot[k]));
  },{key,snapshot});
  if(file){
    // Chromium policies may block file: navigation. Hand the raw bytes of the
    // single HTML to a new origin without enabling the network or a worker.
    const html=await readFile('delivery/eto-konets.html');
    await p.route(single,r=>r.fulfill({contentType:'text/html; charset=utf-8',body:html}));
    p.on('request',r=>{if(/^https?:/.test(r.url())&&r.url()!==single)failures.push(['external request',r.url().slice(0,140)])});
    await p.context().setOffline(true);
  }
  await p.goto(file?single:url);
  await p.evaluate(()=>document.fonts.ready);
  await tap(p,name?'continue':'start');
  if(!file)await until(p,()=>window.qa?.battle&&qa.mode==='battle'&&!qa.sheet);
  await p.locator('#moveStick').waitFor({state:'visible'});
  p.session=await p.context().newCDPSession(p);
  return p;
}
async function down(p,selector,dx=0,dy=0){
  const pt=await p.locator(selector).evaluate(el=>{
    const r=el.getBoundingClientRect();
    return {x:r.x+r.width/2,y:r.y+r.height/2,id:1};
  });
  const send=(type,pts)=>p.session.send('Input.dispatchTouchEvent',{type,touchPoints:pts});
  await send('touchStart',[pt]);
  if(dx||dy)await send('touchMove',[{...pt,x:pt.x+dx,y:pt.y+dy}]);
  return ()=>send('touchEnd',[]);
}
async function move(p,dx,dy,fn,arg){
  const up=await down(p,'#moveStick',dx,dy);
  try{await until(p,fn,arg)}finally{await up()}
}
async function resumeFromDisk(p,file=false){
  await tap(p,'pause');await p.reload();
  await tap(p,'continue');
  if(!file)await until(p,()=>window.qa?.battle&&qa.mode==='battle'&&!qa.sheet);
  await p.locator('#moveStick').waitFor({state:'visible'});
}
async function fit(p){
  const overflow=await p.evaluate(()=>{
    const errors=[];
    for(const el of document.querySelectorAll('.liaison,.liaison .head,.liaison .primary,.request,.task-report,.guide-actions,.hardware,.dispatch,.report,.comm-rule,#tips,#interact')){
      const r=el.getBoundingClientRect();
      if(!r.width||!r.height)continue;
      if(el.scrollWidth>el.clientWidth+4||r.left<-2||r.right>innerWidth+2||
        !el.closest('.scroll')&&(r.top<-2||r.bottom>innerHeight+2))
        errors.push([el.className||el.id,el.scrollWidth,el.clientWidth,Math.round(r.top),Math.round(r.bottom)]);
    }
    for(const name of ['#interact','#tips']){
      const item=document.querySelector(name);
      if(!item||!item.offsetWidth)continue;
      const r=item.getBoundingClientRect();
      for(const selector of ['#moveStick .knob','#aimStick .knob','#orders','#jump']){
        const c=document.querySelector(selector).getBoundingClientRect();
        if(r.top<c.bottom&&r.bottom>c.top&&r.left<c.right&&r.right>c.left)errors.push([name,selector]);
      }
    }
    return errors;
  });
  assert.deepEqual(overflow,[]);
}
async function fresh(){
  const p=await open(320,568);
  await tip(p,'Левый стик — движение');await fit(p);await shot(p,'phone');
  await move(p,26,29,()=>document.querySelector('#interact').dataset.mode==='talk');
  await fit(p);await shot(p,'belov');
  await tap(p,'talk');await until(p,()=>qa.sheet==='dialogue');
  const t=await p.evaluate(()=>qa.battle.s.time);
  assert.equal(await p.locator('.liaison .request').count(),4);
  for(const [width,height] of [[320,568],[568,320],[768,1024],[1024,768],[320,568]]){
    await p.setViewportSize({width,height});
    await p.waitForFunction(([w,h])=>innerWidth===w&&innerHeight===h,[width,height]);
    await fit(p);await shot(p,'orders-'+width);
  }
  assert.equal(await p.evaluate(()=>qa.battle.s.time),t);
  await tap(p,'accept/nests');await until(p,()=>qa.battle.s.world.activeQuest?.kind==='nests'&&!qa.sheet);
  await tap(p,'map');await fit(p);await shot(p,'quest-map');
  assert.match(await p.locator('.report').textContent(),/Тишина в эфире/);
  await tap(p,'resume');
  await move(p,-26,-29,()=>qa.battle.s.player.x<.8);
  await tip(p,'Зажми правый — огонь по ближайшему. Потяни — прицел');
  const up=await down(p,'#aimStick');
  await tip(p,'Уничтожь улей, чтобы остановить выводок');
  await until(p,()=>qa.battle.s.world.activeQuest.ready);await up();
  await until(p,()=>!qa.battle.s.training.active);
  await move(p,24,27,()=>document.querySelector('#interact').dataset.mode==='talk');
  await tap(p,'talk');await fit(p);await shot(p,'reward');
  const base=await p.evaluate(()=>qa.battle.s.player.form);
  await tap(p,'reward/form');await until(p,()=>!qa.battle.s.world.activeQuest);
  await resumeFromDisk(p);
  assert.deepEqual(await p.evaluate(()=>{
    const s=qa.battle.s;return [s.player.form,s.forms.includes('laser'),Object.keys(s.world.contracts).length,s.tour.missions,!!s.training.active];
  }),[base,true,1,1,false]);
  await tap(p,'pause');await tap(p,'help');await fit(p);await tap(p,'lesson/repeat');
  await until(p,()=>qa.battle.s.training.active&&!qa.sheet);
  await tap(p,'pause');await tap(p,'help');await tap(p,'lesson/skip');
  await until(p,()=>qa.battle.s.training.skip&&!qa.sheet);
  await p.close();console.log('Fresh phone, three prompts, paused dialogue in four layouts, task, reward and lesson controls OK');
}
async function locked(l){
  const d=new Driver(1234),name=l<0?'need-copper':'need-iron',target=l<0?'В джунгли':'На ледник';
  d.walk(l*29.4,0);d.snapshot(name);
  const p=await open(...(l<0?[320,568]:[568,320]),name);
  await until(p,()=>document.querySelector('#interact').dataset.mode==='locked');
  const button=p.locator('#interact'),text=await button.textContent();
  assert.ok(await button.isDisabled());
  assert.ok(text.includes(target)&&text.includes(l<0?'/300':'/500')&&text.includes('ещё'));
  assert.doesNotMatch(text,/страж/i);
  await fit(p);await shot(p,name);await tap(p,'map');await fit(p);
  const counters=await p.locator('.hardware').textContent();
  assert.match(counters,/В джунглиУбито в центре\d+\/300 · ещё \d+/);
  assert.match(counters,/На ледникУбито в джунглях\d+\/500 · ещё \d+/);
  await shot(p,name+'-map');
  await p.close();console.log('Locked fence and map show biome kills and remaining targets',name);
}
async function cut(l){
  const name=l<0?'copper':'iron',biome=l<0?'jungle':'glacier';
  const p=await open(...(l<0?[568,320]:[768,1024]),name);
  await until(p,()=>document.querySelector('#interact').dataset.mode==='cut');
  await fit(p);await shot(p,name);
  const hold=await down(p,'#interact');
  await until(p,()=>qa.battle.s.world.cut?.t>.08);
  await shot(p,name+'-cut');
  await until(p,l=>Object.values(qa.battle.s.world.cuts).some(c=>c.l===l),l);await hold();
  await move(p,l*49,0,l=>qa.battle.s.player.x*l>34.5,l);
  await until(p,l=>qa.battle.s.allies.some(a=>a.role&&a.x*l>30.6),l);
  await shot(p,biome);await tap(p,'map');await fit(p);await shot(p,biome+'-map');
  await tap(p,'resume');await resumeFromDisk(p);
  assert.equal(await p.evaluate(l=>qa.battle.s.player.x*l>30.5&&Object.values(qa.battle.s.world.cuts).some(c=>c.l===l),l),true);
  await move(p,-l*49,0,l=>qa.battle.s.player.x*l<26,l);
  await until(p,l=>qa.battle.s.allies.some(a=>a.role&&a.x*l<30),l);
  await p.close();console.log('Touch hold, cut, ally through, reload and return',biome);
}
async function review(name,w,h){
  const p=await open(w,h,name);
  const t=await p.evaluate(()=>qa.battle.s.time);
  if(name==='legacy'){
    const before=(await fixture(name)).run;
    const after=await p.evaluate(()=>[qa.battle.s.player.skin,qa.career.skin,qa.battle.s.forms,qa.battle.s.training.skip]);
    assert.deepEqual(after,[before.player.skin,before.player.skin,before.forms,true]);
    await resumeFromDisk(p);
  }else if(name==='turn-in'){
    await tap(p,'talk');await fit(p);await shot(p,'recruit');
    await tap(p,'reward/recruit');await resumeFromDisk(p);
    assert.equal(await p.evaluate(()=>qa.battle.s.allies.some(a=>a.callsign==='Гончар')&&!qa.battle.s.world.activeQuest),true);
  }else if(name==='cleared'){
    await wait(p,t+1);await tap(p,'map');await shot(p,'clear-map');await fit(p);await tap(p,'resume');
    assert.equal(await p.evaluate(()=>qa.battle.s.foes.length),0);
    for(const [width,height] of [[568,320],[320,568],[768,1024],[1024,768],[844,390]]){
      await p.setViewportSize({width,height});
      await until(p,([width,height])=>{
        if(qa.view.w!==width||qa.view.h!==height)return false;
        const m=qa.hud.waymark;
        return m&&m.left>=0&&m.right<=width&&m.top>=0&&m.bottom<=height&&
          qa.hud.widgets.every(el=>{
            const b=el.getBoundingClientRect();
            return !b.width||!b.height||m.left>=b.right||m.right<=b.left||m.top>=b.bottom||m.bottom<=b.top;
          });
      },[width,height]);
      await shot(p,'direction-'+width);
    }
  }else{
    await wait(p,t+1.18);
    assert.equal(await p.evaluate(name=>qa.battle.s.foes.some(e=>e.kind===name),name),true);
    await fit(p);
  }
  await shot(p,name);await p.close();console.log('Resumed',name);
}
// Replay walks computed from the current save. Only control inputs return
// to the page. The game handles obstacles, camera streaming and persistence.
async function retreat(){
  const saved=await fixture('last-brood');
  assert.ok(saved.run.foes.length>0&&saved.run.world.destroyed===1);
  const p=await open(720,360,'last-brood');
  const observe=async expectedTile=>{
    const state=await p.evaluate(()=>{
      qa.refresh();qa.persist();
      const s=qa.battle.s,h=Object.values(s.world.sites).flat().find(m=>m.intro);
      return {tile:qa.view.terrain.tiles.has('0_-1'),uid:h.uid,dead:h.dead,career:qa.career,
        score:s.score,wave:s.wave,paid:s.world.paid,phase:s.phase,foes:s.foes.length,strikes:s.strikes.length};
    });
    assert.equal(state.tile,expectedTile);
    assert.ok(state.dead&&state.phase==='rest'&&state.wave===1&&state.paid===1);
    assert.equal(state.foes+state.strikes,0);
    return [state.uid,state.score,earned(state.career)];
  };
  const walk=async(x,z)=>{
    const {s,c}=await p.evaluate(()=>JSON.parse(JSON.stringify({s:qa.battle.s,c:qa.career})));
    const inputs=[];
    class Trace extends Driver{
      step(input){inputs.push({...freshInput(),...input});super.step(input)}
    }
    const d=new Trace(s.seed);
    d.g=new Battle(s,0,profile(c));
    d.walk(x,z,{timeout:23});
    const pos=await p.evaluate(({inputs,dt})=>{
      const g=qa.battle;
      for(let i=0;i<inputs.length;i++){
        g.step(dt,inputs[i]);
        if(g.s.offering)g.chooseAuto();
        if(i%60===0)qa.refresh();
      }
      return [g.s.player.x,g.s.player.z];
    },{inputs,dt:STEP});
    assert.ok(Math.hypot(pos[0]-x,pos[1]-z)<.9);
  };
  // Freeze the browser frame loop so slow GPUs cannot add unrecorded ticks.
  await p.evaluate(({input,dt})=>{
    qa.pause();
    const g=qa.battle;
    for(let i=0;i<15/dt&&g.s.phase!=='rest';i++)g.step(dt,input);
  },{input:{...freshInput(),trigger:true},dt:STEP});
  const expected=await observe(true);
  await p.evaluate(({input,dt})=>{
    const g=qa.battle;
    for(let i=0;i<120/dt;i++){
      g.step(dt,input);
      if(g.s.foes.length||g.s.strikes.length||g.s.wave!==1)throw Error('Attack on cleared ground at tick '+i);
    }
  },{input:freshInput(),dt:STEP});
  assert.deepEqual(await observe(true),expected);
  await walk(2.5,42);assert.deepEqual(await observe(false),expected);
  await p.reload();await tap(p,'continue');
  await until(p,()=>window.qa?.battle&&qa.mode==='battle'&&!qa.sheet);
  await p.evaluate(()=>qa.pause());assert.deepEqual(await observe(false),expected);
  await walk(0,0);assert.deepEqual(await observe(true),expected);
  await p.close();console.log('Last brood, 120 quiet seconds, tile eviction, reload and safe return OK',expected);
}
async function offline(){
  const p=await open(412,915,'',true);
  assert.equal(await p.evaluate(()=>!window.qa&&!!window.LOCAL_ASSETS&&!navigator.onLine),true);
  const up=await down(p,'#aimStick');
  await until(p,()=>JSON.parse(localStorage.getItem('eto-konec-v1-run'))?.world?.destroyed>0);
  await up();await resumeFromDisk(p,true);await tap(p,'map');await shot(p,'offline-file');
  assert.match(await p.locator('.report').textContent(),/Ульи\s*1/);
  await p.close();console.log('Standalone file offline from first visit, combat, persisted destruction and resume OK');
}
try{
  if(selected('fresh'))await fresh();
  if(selected('locked'))for(const l of [-1,1])await locked(l);
  for(const l of [-1,1])if(selected(l<0?'copper':'iron'))await cut(l);
  for(const [id,w,h] of [['legacy',390,844],['turn-in',320,568],['cleared',568,320],['bastion',844,390],['matron',768,1024],['breaker',1024,768]])if(selected(id))await review(id,w,h);
  if(selected('last-brood'))await retreat();
  if(selected('file'))await offline();
  assert.deepEqual(failures,[]);
}catch(e){
  if(current&&!current.isClosed()){
    await shot(current,'failure').catch(()=>{});
    console.error(await current.evaluate(()=>{
      const s=window.qa?.battle?.s,p=s?.player;
      return [window.qa?.sheet,s?.time,p?.x,p?.z,p?.shots,s?.world?.activeQuest?.kind,s?.world?.destroyed,document.querySelector('#tips')?.textContent];
    }).catch(()=>{}));
  }
  console.error(failures);throw e;
}finally{await browser.close();server.close()}
