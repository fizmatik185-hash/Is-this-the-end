import {chromium} from 'playwright-core';
import {execFileSync} from 'node:child_process';
import {mkdir,readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {serve} from './serve.mjs';
import {order} from '../src/catalog.js';
import {recipes} from '../src/reactions.js';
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
const tap=(p,k)=>p.locator('button[data-action="'+k+'"]:visible').last().tap();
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
  await p.waitForFunction(()=>!!qa.sound.track&&qa.sound.foley?.duration>23);
  assert.equal(await p.evaluate(()=>qa.sound.sample('clicks',.11,1.02,-.78,.78)),true);
  console.log('Multi-touch, audio and manual aim passed',result);
  await tap(p,'pause');
  let frozen=await p.evaluate(()=>qa.battle.s.time);
  await tap(p,'settings');await tap(p,'set/zoom/far');await tap(p,'back');
  await tap(p,'help');await tap(p,'back');
  assert.equal(await p.evaluate(()=>qa.battle.s.time),frozen);
  await tap(p,'resume');
  await dispatch('touchStart',[await center(p,'#aimStick',9)]);
  await p.waitForFunction(()=>qa.input.i.trigger);
  await p.evaluate(()=>{const g=qa.battle,p=g.s.player;g.drop('gun',p.x,p.z,1)});
  await p.waitForSelector('.choice');await shot(p,'evolution');
  // Select via keyboard while a single real touch stays on the fire stick.
  await p.evaluate(()=>document.querySelector('[data-action=roll]').click());
  assert.equal(await p.locator('[data-action=roll]').count(),0);
  await p.waitForTimeout(235);const form=await p.evaluate(()=>qa.battle.s.offering[0].key);
  await p.keyboard.press('1');await p.waitForFunction(()=>qa.battle.s.level===2);
  await p.waitForFunction(()=>qa.battle.s.player.trigger&&qa.battle.s.player.shots>0);
  await dispatch('touchEnd',[]);await p.waitForFunction(()=>!qa.input.i.trigger);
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
  await tap(p,'retryBuild');await p.waitForSelector('.practice');
  assert.equal(await p.evaluate(()=>qa.battle.s.player.form),form);
  assert.deepEqual(await p.evaluate(()=>qa.battle.s.forms),['rifle',form]);
  await tap(p,'back');
  assert.equal(await p.evaluate(()=>localStorage.getItem('eto-konec-v1-run')),null);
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
  await p.evaluate(()=>{
    const s=qa.battle.s;
    s.forms=['rifle','laser','cannon'];s.player.form='cannon';s.prefer=0;
    qa.battle.open(3,'Биомасса собрана');
    s.offering=[{form:true,key:'flame',grade:3,goal:true},{form:true,key:'bite',grade:3},{key:'splash',grade:3,bonus:32}];
  });
  await p.waitForSelector('.choice');await p.evaluate(async()=>{
    await document.fonts.ready;
    await Promise.all(document.querySelector('.choices').getAnimations({subtree:true}).map(a=>a.finished));
  });
  assert.equal(await p.locator('svg.hybrid-art').count(),2);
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
  const moving=await p.evaluate(()=>{
    const v=qa.view,shadow=v.renderer.shadowMap;
    const freshShadows=shadow.enabled&&shadow.autoUpdate;
    qa.settings.quality='auto';v.resetQuality();
    for(let i=0;i<54;i++)v.measure(.084);
    const input=qa.input.sample;
    qa.input.sample=()=>({x:1,z:0,trigger:false,manual:false,yaw:0,jump:false,cut:false});
    const frames=[];
    try{
      for(let i=0;i<3;i++)qa.frame(1/15,0);
      for(let i=0;i<9;i++){
        qa.frame(1/90,0);
        const x=mesh=>v.batch.entries.get(mesh).mesh.instanceMatrix.array[12];
        frames.push([x(v.libs.hero.body),x(v.libs['unit-medic'].body)]);
      }
    }finally{qa.input.sample=input}
    return {freshShadows,frames,width:v.canvas.width,height:v.canvas.height};
  });
  assert.ok(moving.freshShadows);
  assert.equal(moving.width,844);assert.equal(moving.height,390);
  for(let i=1;i<moving.frames.length;i++)for(const k of [0,1]){
    const dx=moving.frames[i][k]-moving.frames[i-1][k];
    assert.ok(dx>.035&&dx<.075,'90 Hz body step '+dx);
  }
  console.log('90 Hz hero and medic meshes, moving shadows and auto resolution checked');
  const canLose=await p.evaluate(()=>{
    const v=qa.view,gl=v.renderer.getContext();
    window.unplug=gl.getExtension('WEBGL_lose_context');
    if(!unplug)return false;
    unplug.loseContext();return true;
  });
  if(canLose){
    await p.waitForSelector('#loading:visible');await p.waitForTimeout(240);
    await p.evaluate(()=>unplug.restoreContext());
    await p.waitForSelector('#loading',{state:'hidden'});
    const checks=await p.evaluate(()=>{
      const v=qa.view,s=qa.battle.s,gl=v.renderer.getContext(),out=[];
      for(let z of [0,-60,-118,-275,43,0]){
        s.player.z=z;qa.refresh();
        out.push(gl.getError()===gl.NO_ERROR&&v.renderer.info.render.triangles>3000);
      }
      return out;
    });
    assert.ok(checks.every(Boolean));console.log('Lost context restored and old buffers released');
  }
  await p.close();
}
async function frontline(){
  const p=await page(854,393);
  await p.goto(debugURL);await p.evaluate(()=>{qa.settings.mute=true;qa.settings.quality='eco'});
  await tap(p,'start');await p.waitForFunction(()=>qa.mode==='battle');
  await tap(p,'map');await p.waitForSelector('#chart:visible');
  const frozen=await p.evaluate(()=>qa.battle.s.time);
  assert.equal(await p.evaluate(()=>qa.sheet),'map');
  const initial=await p.locator('#chart').evaluate(el=>el.toDataURL().slice(-5000));
  await tap(p,'chart/1');
  assert.notEqual(await p.locator('#chart').evaluate(el=>el.toDataURL().slice(-5000)),initial);
  await tap(p,'chart/0');
  await p.setViewportSize({width:390,height:844});await p.waitForFunction(()=>qa.view.w===390);
  await shot(p,'map-phone');
  assert.equal(await p.evaluate(()=>qa.battle.s.time),frozen);
  await tap(p,'back');assert.equal(await p.evaluate(()=>qa.sheet),'');
  await tap(p,'pause');await tap(p,'map');await tap(p,'back');
  assert.equal(await p.evaluate(()=>qa.sheet),'pause');
  await p.setViewportSize({width:844,height:390});await p.waitForFunction(()=>qa.view.w===844);
  const results=await p.evaluate(()=>{
    const g=qa.battle,s=g.s,p=s.player;
    const step=n=>{for(let j=0;j<n;j++)g.step(1/60,{x:0,z:0})};
    s.loot=[];s.foes=[];s.artillery=1000;s.spawnCD=1000;
    p.z=-28;step(1);
    const pilot=s.allies.find(a=>a.key==='p1_1');
    p.x=pilot.homeX;p.z=pilot.homeZ;p.hp=34;step(1);
    s.spawnCD=900;step(64);
    qa.refresh();document.querySelector('#modal').hidden=true;
    return [!!s.front.air,s.front.air?.pass,s.front.posts,s.strikes.some(u=>u.source===-2),p.hp>34];
  });
  assert.deepEqual(results,[true,1,1,true,true]);await shot(p,'air');
  const counts=await p.evaluate(()=>{
    const g=qa.battle,s=g.s,p=s.player,v=qa.view;
    s.loot=[];s.front.air=null;s.strikes=[];
    const visit=z=>{p.x=0;p.z=z;g.step(1/60,{x:0,z:0})};
    visit(-57);
    const first=s.foes.find(e=>e.guardian===0);
    visit(-170);
    const barrier=[first?.kind,p.z,s.front.gate];
    g.damage(first,1e7,true);s.loot=[];
    visit(-137);
    const b=s.foes.find(e=>e.guardian===1);
    const id=b.id,original=[b.x,b.z,b.hp];
    visit(12);
    const sleeping=Object.values(s.world.sleep).flat().find(e=>e.id===id);
    visit(-137);
    const awake=s.foes.find(e=>e.id===id);
    // Independently sweep the camera. Normal play must respect each gate.
    const snaps=[];
    for(const z of [-57,-68,-100,-137,-173,-216,-279,-384,-668,-175,-57,12,42,-137]){
      p.z=z;qa.refresh();
      snaps.push([s.foes.filter(e=>e.kind==='queen').length,v.terrain.tiles.size,v.renderer.info.memory.geometries,v.renderer.info.render.triangles]);
    }
    return {barrier,asleep:!!sleeping,same:awake===b&&original.every((n,j)=>n===[awake.x,awake.z,awake.hp][j]),snaps};
  });
  assert.deepEqual(counts.barrier,['bastion',-66,1]);
  assert.ok(counts.asleep&&counts.same);
  assert.ok(counts.snaps.every(([boss,tiles,geo,tris])=>boss===1&&tiles<=36&&geo<130&&tris>3000),JSON.stringify(counts.snaps));
  const trophy=await p.evaluate(()=>{
    const g=qa.battle,s=g.s,b=s.foes.find(e=>e.kind==='queen');
    g.damage(b,b.hp+1,true);const loot=s.loot.find(l=>l.organ==='queen');
    s.player.x=loot.x;s.player.z=loot.z;g.collect(1/60);
    qa.refresh();
    return [s.organ,s.player.organs.queen,qa.sheet,s.front.best];
  });
  assert.deepEqual(trophy,['queen',1,'upgrade',137]);
  await p.waitForSelector('.gifted');await shot(p,'trophy');
  await p.reload();await tap(p,'continue');await p.waitForSelector('.gifted');await p.waitForTimeout(233);
  await tap(p,'pick/0');await p.waitForFunction(()=>qa.sheet==='');
  await tap(p,'pause');
  assert.equal(await p.evaluate(()=>qa.battle.s.player.organs.queen),1);
  const depth=await p.evaluate(()=>{
    const g=qa.battle,s=g.s,p=s.player;
    for(let k=2;k<=7;k++){
      s.loot=[];p.x=0;p.z=-57-80*k;
      g.step(1/60,{x:0,z:0});
      const e=s.foes.find(e=>!e.dead&&e.guardian===k);
      if(!e)break;
      g.damage(e,1e7,true);
    }
    p.z=-668;s.loot=[];g.step(1/60,{x:0,z:0});return [s.front.best,s.front.cleared];
  });
  assert.deepEqual(depth,[668,8]);
  await tap(p,'home');await tap(p,'archive');await tap(p,'previous');await tap(p,'previous');
  await p.touchscreen.tap(576,188);await p.waitForFunction(()=>qa.view.actedAt>0);
  await shot(p,'herald');
  console.log('Map, air support, retreat, streaming, guardian and saved mutation passed');
  await p.close();
}
async function hybrids(){
  const p=await page(844,390);
  await p.goto(debugURL);
  await p.evaluate(()=>{qa.settings.mute=true;qa.settings.quality='eco'});
  await tap(p,'start');await p.waitForFunction(()=>qa.mode==='battle');
  await tap(p,'assembly');await p.waitForSelector('#components');
  assert.equal(await p.locator('.part').count(),1);
  await tap(p,'links');
  assert.equal(await p.locator('.recipe').count(),recipes.length);
  assert.equal(await p.locator('.linked').count(),0);
  await tap(p,'links/1');
  assert.equal(await p.locator('.loadout h2').innerText().then(t=>t.toLowerCase()),'лазерная кусака');
  assert.deepEqual(await p.evaluate(()=>qa.battle.s.forms),['rifle']);
  assert.equal(await p.evaluate(()=>qa.battle.s.player.form),'rifle');
  await tap(p,'back');assert.equal(await p.evaluate(()=>qa.sheet),'');
  await tap(p,'pause');
  const time=await p.evaluate(forms=>{
    const g=qa.battle,s=g.s;
    s.forms=forms;s.foes=[];s.spawnCD=999;s.loot=[];s.artillery=999;
    g.setBase('bile');s.player.stats.force=49;
    qa.refresh();
    return s.time;
  },order);
  await tap(p,'assembly');
  assert.equal(await p.locator('.part').count(),order.length);
  await tap(p,'core/laser');await tap(p,'core/bite');await tap(p,'core/cannon');
  assert.equal(await p.locator('button.part.fitted').getAttribute('data-action'),'core/cannon');
  assert.equal(await p.evaluate(()=>qa.battle.s.player.stats.force),49);
  await tap(p,'links');
  assert.equal(await p.locator('.recipe.linked').count(),recipes.length);
  await tap(p,'links/23');
  await p.setViewportSize({width:320,height:568});await p.waitForFunction(()=>qa.view.w===320);
  await tap(p,'links/1');await shot(p,'pair-example');
  await tap(p,'loadout');
  await p.locator('#benchDrag').tap();await p.waitForFunction(()=>qa.view.actedAt>0);
  await shot(p,'full');
  for(const [width,height] of [[320,568],[393,873],[568,320],[768,1024],[1280,800]]){
    await p.setViewportSize({width,height});await p.waitForFunction(w=>qa.view.w===w,width);
    const issues=await p.evaluate(()=>{
      const a=[];
      for(const n of document.querySelectorAll('.tabs,.assembly-hint,.bench-head,#benchDrag,.loadout,.spec,.loadout .primary,#components,.part b,.part small')){
        const r=n.getBoundingClientRect();
        if(r.left<0||r.right>innerWidth+1||(!n.matches('.part *')&&(r.top<0||r.bottom>innerHeight+1))||n.scrollWidth>n.clientWidth+2)a.push(n.tagName+' '+n.className);
      }
      return a;
    });
    assert.deepEqual(issues,[]);
  }
  await tap(p,'back');
  assert.equal(await p.evaluate(()=>qa.sheet),'pause');
  assert.equal(await p.evaluate(()=>qa.battle.s.time),time);
  await tap(p,'home');await p.reload();await tap(p,'continue');
  await p.waitForFunction(()=>qa.mode==='battle');
  assert.equal(await p.evaluate(()=>qa.battle.s.player.form),'cannon');
  assert.deepEqual(await p.evaluate(()=>qa.battle.s.forms),order);
  await tap(p,'assembly');await tap(p,'core/flame');await tap(p,'resume');
  await p.locator('#aimStick').tap({force:true});
  await p.waitForFunction(()=>qa.battle.s.player.shots>0);
  assert.equal(await p.evaluate(()=>qa.battle.s.player.form),'flame');
  await p.close();
  console.log('All 16 forms, recipe previews, smaller phones, trigger changes and persistence passed');
}
async function practice(){
  const p=await page(844,390);
  await p.goto(debugURL);
  await p.evaluate(()=>{qa.settings.mute=true;qa.settings.quality='eco'});
  await tap(p,'start');await p.waitForFunction(()=>qa.mode==='battle');
  await tap(p,'assembly');await tap(p,'links');await tap(p,'links/1');
  await tap(p,'pin/1');
  assert.equal(await p.evaluate(()=>qa.battle.s.prefer),1);
  await shot(p,'pin-pair');
  await tap(p,'loadout');await tap(p,'links/1');await tap(p,'resume');
  await p.evaluate(()=>{const g=qa.battle,p=g.s.player;g.drop('gun',p.x,p.z,1)});
  await p.waitForSelector('.choice.chosen');await shot(p,'prioritized');
  assert.equal(await p.evaluate(()=>qa.battle.s.offering[0].key),'bite');
  await p.waitForTimeout(201);await tap(p,'pick/0');
  await tap(p,'pause');await tap(p,'settings');await tap(p,'toggle/autoPick');
  await tap(p,'back');await tap(p,'resume');
  await p.evaluate(()=>{const g=qa.battle,p=g.s.player;g.s.front.best=67;g.drop('gun',p.x,p.z,1)});
  await p.waitForFunction(()=>qa.battle.s.forms.includes('cannon'));
  assert.equal(await p.evaluate(()=>qa.sheet),'');
  await tap(p,'pause');await tap(p,'home');
  const snapshot=()=>p.evaluate(()=>['run','best'].map(k=>localStorage.getItem('eto-konec-v1-'+k)));
  const original=await snapshot();assert.ok(original.every(Boolean));
  await tap(p,'range');await p.waitForSelector('.practice');
  assert.deepEqual(await p.evaluate(()=>qa.battle.s.forms),['rifle','laser','flame']);
  await tap(p,'all');await tap(p,'core/cannon');await shot(p,'range-all');
  assert.deepEqual(await p.evaluate(()=>qa.battle.s.forms),order);
  await tap(p,'strip');await tap(p,'attach/bite');await tap(p,'core/laser');await tap(p,'detach/bite');
  assert.deepEqual(await p.evaluate(()=>qa.battle.s.forms),['rifle','laser']);
  await p.setViewportSize({width:320,height:568});await p.waitForFunction(()=>qa.view.w===320);
  await tap(p,'links');await tap(p,'links/1');await tap(p,'testGun');
  await p.waitForFunction(()=>!qa.sheet&&qa.battle.s.range.lane===0);
  assert.equal(await p.evaluate(()=>qa.battle.s.player.form),'cannon');
  await p.locator('#aimStick').tap({force:true});
  await p.waitForFunction(()=>qa.battle.s.range.total>0);
  await shot(p,'range-phone');
  assert.ok(await p.evaluate(()=>{
    const gun=document.getElementById('gunName');
    const bottom=document.getElementById('aimStick').getBoundingClientRect().bottom;
    return gun.scrollWidth<=gun.clientWidth+1&&document.getElementById('tips').getBoundingClientRect().top>bottom;
  }));
  await tap(p,'map');await tap(p,'map');
  assert.equal(await p.evaluate(()=>qa.battle.s.foes[0].kind),'queen');
  await tap(p,'pause');await tap(p,'lane');
  assert.equal(await p.evaluate(()=>qa.battle.s.foes[0].kind),'herald');
  await tap(p,'home');
  assert.deepEqual(await snapshot(),original);
  await p.reload();await tap(p,'range');await p.waitForSelector('.practice');
  assert.deepEqual(await p.evaluate(()=>qa.battle.s.forms),['rifle','bite','cannon']);
  await tap(p,'back');await tap(p,'archive');await tap(p,'jumpTo/rifle');await tap(p,'next');await tap(p,'range/triple');
  await p.waitForSelector('.practice');
  assert.deepEqual(await p.evaluate(()=>qa.battle.s.forms),['rifle','triple']);
  await tap(p,'back');await p.reload();
  assert.deepEqual(await snapshot(),original);
  await tap(p,'continue');await p.waitForFunction(()=>qa.mode==='battle');
  assert.equal(await p.evaluate(()=>qa.battle.s.player.form),'cannon');
  assert.equal(await p.evaluate(()=>!!qa.battle.s.range),false);
  await p.close();
  console.log('Targeted recipes, auto-pick, range controls and campaign isolation passed');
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
    assert.deepEqual(await (await p.context().newCDPSession(p)).send('Page.getAppManifest').then(r=>r.errors.filter(e=>e.critical)),[]);
    await p.evaluate(async()=>{await navigator.serviceWorker.ready});
    await p.waitForFunction(()=>!!navigator.serviceWorker.controller);
    const count=await p.evaluate(async()=>{let cache=await caches.open((await caches.keys())[0]);return (await cache.keys()).length});
    assert.ok(count>=40);
    await p.context().setOffline(true);
    await p.goto(baseURL+'play.html?offline');await p.waitForSelector('[data-action="hq/drill"]');
    for(const page of ['','index.html','winter.html','squad.html','looks.html','fronts.html']){
      await p.goto(baseURL+page+'?from=test#play',{waitUntil:'commit'});
      await p.waitForURL(baseURL+'fronts.html?from=test#play');
      await p.waitForSelector('[data-action="hq/drill"]');
    }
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
  await practice();await hybrids();await exercise();await layouts();await checkQualityChanges();await frontline();await release(baseURL,true);await release(null);
  assert.deepEqual(errors,[]);console.log('Browser checks passed');
}finally{server.close();prod.close();await browser.close()}
