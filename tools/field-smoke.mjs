// Touch end-to-end checks for the command post and the two special operations.
// We shorten waits inside the simulation. All UI actions are real pointer events.
import {chromium} from 'playwright-core';
import {execFileSync} from 'node:child_process';
import {mkdir} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {serve} from './serve.mjs';
execFileSync(process.execPath,['tools/build.mjs','--debug']);
await mkdir('.work/field',{recursive:true});
const server=serve(0,'.work/test-build');
const browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/chromium',headless:true,args:['--enable-unsafe-swiftshader']});
const errors=[],url='http://127.0.0.1:'+server.address().port+'/';
async function create(width,height){
  const p=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width,height},deviceScaleFactor:1});
  p.setDefaultTimeout(20000);
  p.on('pageerror',err=>errors.push(err.message));
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,160))});
  await p.goto(url);
  await p.waitForSelector('[data-action=start]');
  await p.evaluate(()=>document.fonts.ready);
  const tap=k=>p.locator('button[data-action="'+k+'"]:visible').last().tap();
  const shot=async n=>{
    await p.waitForTimeout(240);
    await p.screenshot({path:'.work/field/'+n+'.png',animations:'disabled'});
  };
  const sheet=k=>p.waitForFunction(k=>qa.mode==='battle'&&qa.sheet===k,k);
  const saved=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('eto-konec-v1-run')));
  const size=(width,height)=>p.setViewportSize({width,height});
  return {p,tap,shot,sheet,saved,size};
}
async function headquarters(){
  const {p,tap,shot,sheet,saved,size}=await create(393,852);
  await tap('start');await sheet('');
  await tap('orders');await sheet('orders');
  const t=await p.evaluate(()=>qa.battle.s.time);
  await shot('orders');assert.equal(await p.evaluate(()=>qa.battle.s.time),t);
  await tap('command/medic');await sheet('');
  await tap('pause');await tap('home');
  const first=await saved();
  assert.equal(first.tour.orders,1);assert.ok(first.unit.ready>first.time);
  await tap('hq/drill');await tap('hq/genes');await tap('hq/genes/air');
  assert.match(await p.locator('.hq-portrait footer').innerText(),/только полигон/i);
  const profile=await p.evaluate(()=>JSON.stringify(qa.career));
  await tap('tryGene/air');await sheet('assembly');
  assert.deepEqual(await p.evaluate(()=>qa.battle.s.tour.genes),['air']);
  await tap('rangeGenes');await tap('gene/tank');await tap('gene/all');await tap('resume');
  await tap('all');await tap('testGun');await sheet('');
  assert.deepEqual(await p.evaluate(()=>[qa.battle.s.forms.length,qa.battle.s.tour.genes.length]),[16,10]);
  assert.ok(await p.evaluate(()=>!!qa.battle.s.player.ride));
  assert.equal(await p.getAttribute('#jump','aria-label'),'Таран');
  await p.keyboard.down('f');await p.keyboard.press('Space');
  await p.waitForFunction(()=>qa.battle.s.range.total>0);
  await shot('range');await p.keyboard.up('f');
  await tap('pause');await tap('home');
  assert.deepEqual(await saved(),first);
  assert.equal(await p.evaluate(()=>JSON.stringify(qa.career)),profile);
  await p.reload();await tap('continue');await sheet('');
  await tap('orders');assert.ok(await p.locator('[data-action="command/medic"]').isDisabled());
  await tap('resume');await p.evaluate(()=>{
    const {s}=qa.battle;
    s.foes=[];s.loot=[];s.ops.next=0;s.spawnCD=1000;s.player.invul=100;
  });
  await p.waitForFunction(()=>qa.battle.s.ops.job?.id==='help');
  await p.evaluate(()=>{
    const {s}=qa.battle,j=s.ops.job;Object.assign(s.player,{x:j.x,z:j.z});j.n=1.95;
  });
  await sheet('upgrade');await p.waitForSelector('.rare');
  const offer=(await saved()).offering;
  assert.equal(offer[2].rare,true);
  await size(320,568);await shot('rare320');
  await p.reload();await tap('continue');await sheet('upgrade');await shot('rare-reload');
  assert.deepEqual(await p.evaluate(()=>qa.battle.s.offering),offer);
  await tap('roll');await p.waitForTimeout(250);await tap('pick/2');await sheet('');
  assert.equal(await p.evaluate(()=>qa.battle.s.tour.genes.length),1);
  await p.evaluate(()=>{
    const {s}=qa.battle;
    s.foes=[];s.spawned=s.total;s.waveBoss=false;s.loot=[];
  });
  await p.waitForFunction(()=>qa.career.stats.clears>0);
  await p.evaluate(()=>{
    const g=qa.battle,p=g.s.player;p.invul=0;g.hurt(p,1e5,true);
  });
  await sheet('dead');await shot('dead320');
  assert.equal(await saved(),null);
  await tap('hq/honors');await shot('awards320');
  await tap('hq/drill');await tap('buy/body');
  await tap('hq/kit');await tap('hq/kit/snow');await tap('equip/kit/snow');
  await tap('hq/team');await tap('hq/team/gunner');await tap('equip/team/gunner');
  await tap('home');await p.reload();
  assert.deepEqual(await p.evaluate(()=>[qa.career.skin,qa.career.ranks.body,qa.career.partner,qa.career.stats.runs]),['snow',1,'gunner',1]);
  await tap('start');await sheet('');
  await p.evaluate(()=>{qa.battle.s.player.invul=200;qa.battle.s.loot=[]});
  assert.deepEqual(await p.evaluate(()=>{
    const {s}=qa.battle;
    return [s.player.maxHp,s.player.skin,s.allies.find(a=>a.role)?.role];
  }),[118,'snow','gunner']);
  await tap('pause');await tap('home');await shot('menu-save320');
  await size(568,320);await shot('menu-save568');
  await tap('hq/drill');await tap('buy/force');await shot('hq568');
  await tap('continue');await sheet('');
  assert.equal(await p.evaluate(()=>qa.battle.s.tour.ranks.force),0);
  await tap('orders');await shot('orders568');
  assert.equal(await p.locator('[data-action="command/gunner"]').evaluate(b=>b.getBoundingClientRect().bottom<=b.closest('.scroll').getBoundingClientRect().bottom),true);
  await tap('command/gunner');
  await p.evaluate(()=>{
    const {s}=qa.battle;s.foes=[];s.loot=[];s.time=300;s.spawnCD=1000;s.artillery=1e3;s.player.invul=300;
  });
  await p.waitForFunction(()=>qa.battle.s.foes.some(e=>e.kind==='ark'&&e.screen));
  await size(844,390);await shot('beacon');
  await tap('orders');await tap('command/gunner');
  await p.waitForFunction(()=>qa.battle.s.foes.some(e=>e.kind==='ark'&&!e.screen));
  await shot('ark-battle');await tap('pause');await tap('home');
  await tap('archive');await p.evaluate(()=>qa.archive('ark'));await shot('ark');
  await tap('home');await p.close();
  console.log('Awards, radio, rare cards, reload, practice isolation, new run and Ark passed');
}

async function operations(){
  const {p,tap,shot,sheet,saved,size}=await create(844,390);
  await tap('sorties');
  for(const [w,h] of [[844,390],[568,320],[320,568],[393,852],[768,1024]]){
    await size(w,h);await shot('orders-'+w);
  }
  await tap('sortie/siege');await sheet('');
  assert.equal((await saved()).sortie.goal,8);
  await shot('siege-tablet');await size(844,390);await shot('siege');
  await p.evaluate(()=>qa.battle.nextWave(2));
  await tap('orders');await shot('unit');
  for(const [w,h] of [[320,568],[568,320],[640,360],[844,390],[768,1024]]){
    await size(w,h);await shot('unit'+w);
    const inside=await p.locator('.squad-row button').evaluateAll(bs=>bs.map(b=>{
      const r=b.getBoundingClientRect(),v=b.closest('.scroll').getBoundingClientRect();
      return r.top>=v.top-1&&r.bottom<=v.bottom+1&&r.left>=v.left&&r.right<=v.right+1;
    }));
    assert.deepEqual(inside,[true,true,true],'offscreen command on '+w);
  }
  await size(844,390);await tap('resume');
  await tap('pause');await tap('home');
  await tap('sorties');await tap('sortie/raid');
  await sheetInHome('replace');
  assert.equal((await saved()).sortie.id,'siege');
  await tap('sorties');await tap('back');await tap('continue');await sheet('');
  await p.evaluate(()=>{const g=qa.battle;g.hurt(g.s.sortie,10000)});
  await sheet('dead');await shot('lost');
  assert.equal(await p.evaluate(()=>qa.career.stats.siege),0);
  await tap('deploy/siege');await sheet('');
  await p.evaluate(()=>{
    const g=qa.battle,s=g.s;g.nextWave(8);s.foes=[];s.loot=[];s.spawned=s.total;s.waveBoss=true;
  });
  await p.waitForFunction(()=>qa.battle.s.foes.some(e=>e.kind==='ark'));
  await tap('orders');await tap('command/medic');
  await p.evaluate(()=>{const g=qa.battle;g.damage(g.s.foes.find(e=>e.kind==='ark'),1e9,true)});
  await p.waitForFunction(()=>qa.battle.s.foes.some(e=>e.kind==='ark'&&e.phase===2));
  await tap('orders');await tap('command/gunner');
  await p.evaluate(()=>{const g=qa.battle;for(const a of g.s.foes)g.damage(a,1e9,true)});
  await sheet('dead');await shot('siege-win');
  assert.equal(await p.evaluate(()=>qa.career.stats.siege),1);
  await tap('home');await tap('start');await sheet('');
  await tap('pause');await tap('home');await tap('sorties');await tap('sortie/raid');
  await tap('deploy/raid');await sheet('');
  assert.equal((await saved()).sortie.until,240);
  await p.evaluate(()=>{
    const {s}=qa.battle,r=s.sortie;
    s.loot=[];s.front.cleared=3;s.front.gate=3;s.foes=[];s.spawnCD=50;
    Object.assign(s.player,{x:r.x,z:r.z+.7,invul:100});
    s.front.wakeX=s.player.x;s.front.wakeZ=s.player.z;qa.refresh();
  });
  await p.waitForFunction(()=>qa.battle.s.sortie.count>.5);
  await shot('landing');
  await sheet('dead');await shot('raid-win');
  assert.equal(await p.evaluate(()=>qa.career.stats.raid),1);
  await tap('home');await p.reload();
  await tap('hq/drill');await tap('hq/kit');
  for(const k of ['pilot','sailor']){
    await tap('hq/kit/'+k);await tap('equip/kit/'+k);
    assert.equal(await p.evaluate(()=>qa.career.skin),k);
    await shot(k);
  }
  await p.close();
  console.log('Siege, lost radio, save replacement, extraction and both combat uniforms passed');
  function sheetInHome(k){return p.waitForFunction(k=>qa.mode==='home'&&qa.sheet===k,k)}
}
try{
  if(!process.env.ONLY_SORTIES)await headquarters();
  if(!process.env.ONLY_HQ)await operations();
  assert.deepEqual(errors,[]);
}finally{
  if(errors.length)console.log('Browser errors',errors);
  server.close();await browser.close();
}
