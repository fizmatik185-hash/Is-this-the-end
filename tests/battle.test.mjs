import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Battle,STEP,freshInput} from '../src/game.js';
import {foes,order,weapons,calculate,pickOffers,boosts} from '../src/catalog.js';
import {LIMIT,rubble,elevation,coverDistance,clearSpot,randomSource,sight} from '../src/field.js';
function blank(){
  let g=new Battle(null,213),s=g.s;
  s.foes=[];s.allies=[];s.loot=[];s.spawnCD=300;s.artillery=400;
  return g;
}
function advance(g,n,i={}){
  for(let j=0;j<n;j++)g.step(STEP,{...freshInput(),...i});
}
function unit(g,x,z,kind='beetle',hp=100){
  let a=g.spawn();Object.assign(a,{x,z,kind,hp,maxHp:hp,fly:foes[kind].fly||0,h:foes[kind].fly||0,speed:0,r:foes[kind].r,cd:99,hunter:true});
  return a;
}
test('tapped aim seeks the nearest opponent, a drag overrides it, altitude is automatic',()=>{
  let g=blank(),a=unit(g,0,3,'wing'),b=unit(g,3,0);
  b.x=4;advance(g,1,{trigger:true});
  assert.equal(g.s.player.target,a.id);
  assert.ok(a.hp<100);assert.equal(b.hp,100);
  g.s.player.cd=0;
  advance(g,1,{trigger:true,manual:true,yaw:Math.PI/2});
  assert.equal(g.s.player.target,b.id);assert.ok(b.hp<100);
});
test('the cover ray stops at a bunker, jumping can clear low obstacles',()=>{
  const rock=rubble.find(o=>o.kind==='bunker'),o=rubble.find(o=>o.kind==='sacks');
  assert.ok(coverDistance(rock.x,rock.z-4,1,0,1,8)<3);
  assert.equal(coverDistance(o.x,o.z-1,1.2,0,1,2),2);
  let g=blank();let p=g.s.player;
  p.x=o.x;p.z=o.z-1.6;
  advance(g,50,{z:1});assert.ok(p.z<o.z-1.22);
  advance(g,1,{jump:true,z:1});advance(g,21,{z:1});assert.ok(p.h>1.4);assert.ok(p.z>o.z);
  const hp=p.hp;g.hurt(p,14);assert.equal(p.hp,hp);
  advance(g,40,{z:1});assert.equal(p.h,0);assert.ok(p.z>o.z+1);
});
test('overlapping health kits wait for damage and heal only to max health',()=>{
  let g=blank();g.drop('aid',0,0,30);
  advance(g,2);assert.equal(g.s.loot.length,1);
  g.s.player.hp-=12;advance(g,1);
  assert.equal(g.s.player.hp,g.s.player.maxHp);assert.equal(g.s.loot.length,0);
});
test('a kill by another soldier yields collectible remains and triggers a choice',()=>{
  let g=blank(),s=g.s;s.need=1;
  let enemy=unit(g,0,1);
  g.damage(enemy,1000,false);advance(g,32);
  assert.equal(s.alliedKills,1);assert.equal(s.kills,0);assert.ok(s.offering);
  assert.equal(s.offering.length,3);assert.equal(s.source,'Биомасса собрана');
  const time=s.time;advance(g,10,{trigger:true});assert.equal(s.time,time);
  assert.ok(g.reroll());assert.equal(g.reroll(),false);
  g.choose(0);assert.equal(s.level,2);assert.equal(s.offering,null);
});
test('absorb a found gun and keep the existing bonuses after a mutation',()=>{
  const g=blank(),s=g.s,p=s.player;
  p.stats.force=42;
  g.drop('gun',0,0,1);advance(g,1);
  const k=s.offering.findIndex(c=>c.form),key=s.offering[k].key;
  assert.ok(g.choose(k));assert.equal(p.form,key);
  assert.equal(p.stats.force,42);
  assert.ok(Math.abs(g.stats.damage-weapons[p.form].damage*1.42)<.01);
  assert.equal(g.choose(k),false);
});
test('all forms can be played and cause damage in their respective modes',()=>{
  for(let key of order){
    const g=blank(),p=g.s.player;
    p.form=key;g.stats=calculate(p);
    const e=unit(g,0,2,'demon',10000);
    advance(g,90,{trigger:true});
    assert.ok(e.hp<10000,key);
    assert.ok(Number.isFinite(e.hp)&&Number.isFinite(p.hp),key);
    if(key==='flame')assert.ok(e.burn>0);
    if(key==='rift')assert.ok(g.s.zones.length>0);
    if(key==='triple')assert.equal(g.fx.filter(f=>f.t==='ray').length,p.shots*3);
    if(key==='beam')assert.ok(p.focus>1.4);
  }
});
test('laser rifle pierces three, beam pierces the whole line, chain arcs sideways',()=>{
  for(let key of ['laser','beam','arc']){
    const g=blank(),p=g.s.player;
    p.form=key;g.stats=calculate(p);
    const group=Array.from({length:5},(_,j)=>unit(g,key==='arc'?j:0,1+j*.84,'beetle',1000));
    advance(g,1,{trigger:true});
    assert.equal(group.filter(t=>t.hp<1000).length,key==='laser'?3:5,key);
  }
});
test('feeding jaws help in close quarters and the flame keeps burning after release',()=>{
  let g=blank(),p=g.s.player;p.hp=45;p.form='bite';g.stats=calculate(p);
  const e=unit(g,1,0,'demon',5000);advance(g,2,{trigger:true});assert.ok(p.hp>45);
  p.form='flame';p.cd=0;g.stats=calculate(p);advance(g,1,{trigger:true});
  const after=e.hp;advance(g,60);assert.ok(e.hp<after);
});
test('the fifth wave spawns a boss and later cohorts are larger and stronger',()=>{
  let g=blank(),start=g.s.total;
  const h=g.spawn().maxHp;
  g.nextWave(5);assert.ok(g.s.total>start);
  g.spawn();g.spawn();const boss=g.spawn();assert.equal(boss.kind,'boss');assert.ok(boss.hp>h*5);
  let grade=g.grade();assert.ok(grade>0);
  g.nextWave(16);assert.equal(g.grade(),3);
  assert.equal(weapons.rift.wave,7);
  g.nextWave(4);g.s.spawned=g.s.total;g.s.foes=[];advance(g,1);assert.equal(g.s.phase,'rest');
  advance(g,302);assert.equal(g.s.wave,5);
});
test('no missing choices after all finite upgrades are capped',()=>{
  const g=blank();g.nextWave(85);
  for(let [k,b] of Object.entries(boosts))g.s.player.levels[k]=b.cap||400;
  for(let j=0;j<100;j++){
    let c=pickOffers(g.s,3,g.rng);
    assert.equal(c.length,3);assert.equal(new Set(c.map(x=>x.key)).size,3);
    assert.ok(c.every(x=>x.key&&x.key!==g.s.player.form));
  }
});
test('saves replay the same wave and attack state at fixed time steps',()=>{
  let a=new Battle(null,399);advance(a,184,{trigger:true});
  const b=new Battle(JSON.parse(JSON.stringify(a.s)));
  for(let g of [a,b]){advance(g,160,{trigger:true,x:.69,z:.8});if(g.s.offering)g.choose(1);advance(g,30)}
  assert.deepEqual(JSON.parse(JSON.stringify(a.s)),JSON.parse(JSON.stringify(b.s)));
});
test('simultaneous movement is normalized, clamped to the field and does not depend on fire',()=>{
  const g=blank(),p=g.s.player;advance(g,1,{trigger:true,x:1,z:1});
  assert.ok(Math.abs(Math.hypot(p.x,p.z)-5.25*STEP)<1e-6);
  p.x=LIMIT-.001;p.z=0;advance(g,1,{x:1});assert.equal(p.x,LIMIT-p.r);
  for(let x=-LIMIT;x<=LIMIT;x+=.74)assert.ok(Number.isFinite(elevation(x,x)));
});
test('contained particle event queue, corpses and hostile units under long sessions',()=>{
  const g=new Battle(null,1754),s=g.s;g.nextWave(30);
  for(let i=0;i<1300;i++){
    s.player.invul=3;
    if(s.offering)g.choose(1);
    g.step(STEP,{...freshInput(),trigger:true});
    assert.ok(s.foes.length<=42);
    for(let e of s.foes)assert.ok(Number.isFinite(e.x)&&Number.isFinite(e.z));
  }
  assert.ok(g.fx.length<=420);assert.ok(s.shots.length<120);
});
test('groups of beetles get out of narrow pockets between sandbags and bunkers',()=>{
  const rng=randomSource(13);
  for(let j=0;j<10;j++){
    const g=blank(),p=g.s.player;
    do{p.x=(rng()-.5)*41;p.z=(rng()-.5)*41}while(!clearSpot(p.x,p.z,.6));
    p.invul=180;
    for(let i=0;i<19;i++){
      // Deliberate test fixtures on clear ground, independent of brood placement.
      let x,z;
      do{x=p.x+(rng()-.5)*17;z=p.z+(rng()-.5)*17}while(!clearSpot(x,z,.55));
      const a=g.spawn('beetle',{x,z,lane:0,uid:'path-test'});
      Object.assign(a,{speed:3.6,kind:'beetle',h:0,fly:0,r:.45,cd:0});
    }
    for(let i=0;i<600;i++){g.updateFoes(.033);g.fx.length=0}
    for(const a of g.s.foes)assert.ok(Math.hypot(p.x-a.x,p.z-a.z)<5.5);
  }
});
test('incoming artillery is telegraphed, a moving player can leave the area',()=>{
  const g=blank(),s=g.s,p=s.player;
  s.artillery=0;s.waveTime=3;
  advance(g,1);assert.equal(s.strikes.length,1);
  assert.equal(p.hp,p.maxHp);
  const still=new Battle(structuredClone(s));
  advance(g,115,{x:1});advance(still,115);
  assert.equal(p.hp,p.maxHp);
  assert.ok(still.s.player.hp<still.s.player.maxHp);
  assert.equal(still.s.strikes.length,0);
});
test('mobile allies take damage and tanks block ground movement',()=>{
  const g=new Battle(null,37),s=g.s,tank=s.allies.find(e=>e.kind==='tank');
  const air=s.allies.find(e=>e.kind==='plane'),infantry=s.allies.find(e=>e.kind==='soldier');
  s.player.x=tank.x;s.player.z=tank.z;g.avoidTanks(s.player);
  assert.ok(Math.hypot(s.player.x-tank.x,s.player.z-tank.z)>tank.r);
  for(const a of [infantry,tank,air]){
    g.hurt(a,12);assert.equal(a.hp,a.maxHp-12);
    g.hurt(a,10000);assert.ok(a.dead);
  }
});
test('an active battle can be paused in the middle of a choice and restored once',()=>{
  const g=blank();g.nextWave(6);g.open(2,'Биомасса собрана');
  const h=new Battle(JSON.parse(JSON.stringify(g.s)));
  assert.deepEqual(h.s.offering,g.s.offering);
  const selected=h.s.offering[0];h.choose(0);
  assert.equal(h.s.player.form,selected.key);
  assert.equal(h.s.level,2);assert.equal(h.s.offering,null);
});
test('no shots through high cover, targeting falls back to the nearest exposed foe',()=>{
  let g=blank(),s=g.s,p=s.player;
  p.x=-9.3;p.z=-5.1;
  const hidden=unit(g,-9.3,1.28),open=unit(g,-2.2,-5.1);
  assert.equal(sight(p,hidden,1.24),false);assert.ok(sight(p,open,1.24));
  advance(g,1,{trigger:true});assert.equal(p.target,open.id);assert.ok(open.hp<100);
  p.cd=0;advance(g,1,{trigger:true,manual:true,yaw:0});assert.equal(hidden.hp,100);
});
