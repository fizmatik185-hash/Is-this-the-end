import {chromium} from 'playwright-core';
import {execFileSync} from 'node:child_process';
import {mkdir,readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {serve} from './serve.mjs';
execFileSync(process.execPath,['tools/build.mjs','--debug']);
execFileSync(process.execPath,['tools/build.mjs','--single']);
await mkdir('.work/checks',{recursive:true});
const server=serve(0,'.work/test-build'),prod=serve(0,'dist');
const browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/chromium',headless:true,args:['--enable-unsafe-swiftshader']});
const debugURL='http://127.0.0.1:'+server.address().port+'/',baseURL='http://127.0.0.1:'+prod.address().port+'/';
const errors=[];
async function page(width,height){
  const p=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width,height},deviceScaleFactor:1});
  p.setDefaultTimeout(25000);
  p.on('pageerror',err=>errors.push(err.message));
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,160))});
  return p;
}
const tap=(p,k)=>p.locator('button[data-action="'+k+'"]:visible').first().tap();
const shot=(p,n)=>p.screenshot({path:'.work/checks/'+n+'.png',animations:'disabled'});
const center=(p,selector,id)=>p.locator(selector).evaluate((el,id)=>{
  const b=el.getBoundingClientRect();return {x:b.x+b.width/2,y:b.y+b.height/2,id};
},id);
async function exercise(){
  const p=await page(844,390);
  await p.goto(debugURL);
  await p.evaluate(()=>document.fonts.ready);
  await shot(p,'menu-landscape');
  await tap(p,'settings');await tap(p,'set/quality/eco');await tap(p,'set/size/large');
  await tap(p,'toggle/shake');await tap(p,'back');
  await tap(p,'start');
  await p.waitForFunction(()=>window.qa.battle&&qa.mode==='battle');
  await shot(p,'fight');
  const cd=await p.context().newCDPSession(p);
  const dispatch=(type,touchPoints)=>cd.send('Input.dispatchTouchEvent',{type,touchPoints});
  const move=await center(p,'#moveStick',1),aim=await center(p,'#aimStick',2),jump=await center(p,'#jump',3);
  await dispatch('touchStart',[aim]);await dispatch('touchEnd',[]);
  await p.waitForFunction(()=>qa.battle.s.player.shots>0);
  await dispatch('touchStart',[move,aim]);
  await p.waitForFunction(()=>qa.battle.s.player.trigger&&qa.battle.s.player.target>0);
  const aimStart=await p.evaluate(()=>qa.battle.s.player.shots);
  move.x+=39;aim.y+=51;
  await dispatch('touchMove',[move,aim]);
  await p.waitForFunction(()=>qa.battle.s.player.x>.2&&qa.input.i.manual);
  await dispatch('touchStart',[move,aim,jump]);
  await p.waitForFunction(()=>qa.battle.s.player.h>.05);
  const result=await p.evaluate(()=>{let a=qa.battle.s.player;return {x:a.x,z:a.z,h:a.h,angle:a.a,shots:a.shots,trigger:a.trigger}});
  assert.ok(result.trigger&&result.x>0&&result.h>0&&Math.abs(result.angle)<.02&&result.shots>=aimStart);
  await dispatch('touchEnd',[]);
  await p.waitForFunction(()=>!qa.input.i.trigger&&qa.input.i.x===0);
  await p.waitForFunction(()=>!!qa.sound.track);
  console.log('Multi-touch, audio and manual aim passed',result);
  await tap(p,'pause');
  let frozen=await p.evaluate(()=>qa.battle.s.time);
  await tap(p,'settings');await tap(p,'set/zoom/far');await tap(p,'back');
  await tap(p,'help');await tap(p,'back');
  assert.equal(await p.evaluate(()=>qa.battle.s.time),frozen);
  await tap(p,'resume');
  await p.evaluate(()=>{const g=qa.battle,p=g.s.player;g.drop('gun',p.x,p.z,1)});
  await p.waitForSelector('.choice');await shot(p,'evolution');
  await tap(p,'roll');assert.equal(await p.locator('[data-action=roll]').count(),0);
  await p.waitForTimeout(235);const form=await p.evaluate(()=>qa.battle.s.offering[0].key);
  await tap(p,'pick/0');await p.waitForFunction(()=>qa.battle.s.level===2);
  assert.equal(await p.evaluate(()=>qa.battle.s.player.form),form);
  await tap(p,'pause');await tap(p,'home');
  await p.reload();await tap(p,'continue');
  await p.waitForFunction(()=>qa.mode==='battle');
  assert.equal(await p.evaluate(()=>qa.battle.s.player.form),form);
  assert.equal(await p.evaluate(()=>qa.settings.size),'large');
  await p.setViewportSize({width:390,height:844});
  await p.waitForFunction(()=>qa.view.w===390);
  await shot(p,'portrait');
  await p.evaluate(()=>{const g=qa.battle;g.s.player.invul=0;g.s.player.h=0;g.hurt(g.s.player,9999)});
  await p.waitForSelector('.over');await shot(p,'defeat');
  await tap(p,'start');await p.waitForFunction(()=>qa.mode==='battle'&&qa.battle.s.level===1);
  assert.equal(await p.evaluate(()=>qa.battle.s.player.form),'rifle');
  await tap(p,'pause');await tap(p,'home');
  await tap(p,'archive');await p.waitForFunction(()=>qa.mode==='archive');
  await shot(p,'soldier');await tap(p,'jumpTo/beetle');
  await shot(p,'monster');
  const drag=await center(p,'#dragModel',1);drag.y=180;
  await dispatch('touchStart',[drag]);drag.x+=96;await dispatch('touchMove',[drag]);await dispatch('touchEnd',[]);
  await tap(p,'next');await tap(p,'previous');await tap(p,'home');
  await tap(p,'new');await tap(p,'back');assert.equal(await p.locator('.home-panel').count(),1);
  console.log('Pause, settings, upgrade, save/resume, rotate, defeat, restart and archive passed');
  await p.close();
}
async function layouts(){
  const p=await page(360,740);
  await p.goto(debugURL);await p.evaluate(()=>{qa.settings.quality='eco';qa.settings.mute=true});
  await tap(p,'start');await p.waitForFunction(()=>qa.battle!==null);
  await p.evaluate(()=>{let s=qa.battle.s;qa.battle.open(3,'Биомасса собрана');s.offering=[{form:true,key:'laser',grade:3},{form:true,key:'rift',grade:3},{key:'splash',grade:3,bonus:32}]});
  await p.waitForSelector('.choice');await p.evaluate(()=>document.fonts.ready);
  for(let [width,height] of [[320,568],[360,640],[390,844],[412,915],[568,320],[640,360],[844,390],[915,412],[1024,768],[1280,800],[768,1024],[1440,900]]){
    await p.setViewportSize({width,height});
    await p.waitForFunction(w=>window.innerWidth===w,width);
    const trouble=await p.evaluate(()=>{
      const issues=[];
      for(const el of document.querySelectorAll('.choice,.options,.upgrade-head,.card-text,.card-text>span,.card-text>strong,.card-label,.graphic,.top-left,.top-right,.top-mid,#jump')){
        let b=el.getBoundingClientRect();
        if(b.left<-.5||b.top<-.5||b.right>innerWidth+1||b.bottom>innerHeight+1||el.matches('.card-text>span,.card-text>strong,.card-label')&&el.scrollWidth>el.clientWidth+4)issues.push([el.className,el.textContent.substring(0,13),b.left|0,b.top|0,b.width|0,b.height|0,el.scrollHeight]);
      }
      const cards=[...document.querySelectorAll('.choice')];
      const a=cards.at(-1).getBoundingClientRect(),b=document.querySelector('.options').getBoundingClientRect();
      if(a.bottom>b.top+1)issues.push(['overlap',a.bottom,b.top]);
      for(const card of cards){
        const a=card.getBoundingClientRect(),text=card.querySelector('.card-text>span').getBoundingClientRect();
        if(text.bottom>a.bottom||text.right>a.right)issues.push(['text',card.textContent.slice(0,40)]);
      }
      return issues;
    });
    if(trouble.length)console.log('Check size',width,height,JSON.stringify(trouble));
    assert.deepEqual(trouble,[]);
    if([320,568,844,390,1280,768].includes(width)||trouble.length)await shot(p,'cards-'+width);
  }
  console.log('12 phone, tablet and desktop layouts checked');await p.close();
}
async function checkQualityChanges(){
  const p=await page(844,390);
  await p.goto(debugURL);
  await p.evaluate(()=>{qa.settings.quality='normal';qa.settings.mute=true});
  await tap(p,'start');await p.waitForFunction(()=>qa.battle!==null);
  const results=await p.evaluate(()=>{
    qa.pause();
    const v=qa.view,gl=v.renderer.getContext(),results=[];
    const part=v.terrain.groups3D.parts.find(o=>o.mesh.visible&&o.mesh.geometry.drawRange.count>1000);
    const mesh=part.mesh;
    mesh.onAfterRender=()=>{
      const program=v.renderer.properties.get(mesh.material).currentProgram.program;
      const loc=gl.getAttribLocation(program,'color');
      results.push([v.level,loc>=0&&gl.getVertexAttrib(loc,gl.VERTEX_ATTRIB_ARRAY_ENABLED)]);
    };
    for(const q of ['normal','eco','high','eco','normal']){
      qa.settings.quality=q;v.resetQuality();qa.refresh();
    }
    return results;
  });
  assert.deepEqual(results,['normal','eco','high','eco','normal'].map(q=>[q,true]));
  console.log('Terrain colors preserved through quality changes');
  await p.close();
}
async function release(url,offline=false){
  const p=await page(740,360);
  if(url)await p.goto(url);
  else {
    await p.context().setOffline(true);
    await p.setContent(await readFile('delivery/eto-konets.html','utf8'));
  }
  await p.waitForSelector('[data-action=start]');
  if(offline){
    await p.evaluate(async()=>{await navigator.serviceWorker.ready});
    await p.waitForFunction(()=>!!navigator.serviceWorker.controller);
    const count=await p.evaluate(async()=>{let cache=await caches.open((await caches.keys())[0]);return (await cache.keys()).length});
    assert.ok(count>=27);
    await p.context().setOffline(true);await p.reload();await p.waitForSelector('[data-action=start]');
  }
  assert.equal(await p.evaluate(()=>typeof window.qa),'undefined');
  await tap(p,'settings');await tap(p,'set/quality/eco');await tap(p,'back');
  await tap(p,'start');await p.waitForSelector('#game:visible');await tap(p,'pause');
  await p.waitForSelector('[data-action=resume]');
  assert.ok(await p.evaluate(()=>document.querySelector('#world').width>300));
  console.log(offline?'Installed cache works offline':'Standalone HTML works');
  await p.close();
}
try{
  await exercise();await layouts();await checkQualityChanges();await release(baseURL,true);await release(null);
  assert.deepEqual(errors,[]);console.log('Browser checks passed');
}finally{server.close();prod.close();await browser.close()}
