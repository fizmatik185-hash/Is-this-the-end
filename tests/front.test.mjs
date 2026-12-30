import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Battle,STEP,freshInput} from '../src/game.js';
import {REAR,WIDTH,bossDepth,chiefs,getBand,indexAt,isChief,postAt,recordOf,survivors,objective,stationKey,medic,region,unlockWave} from '../src/front.js';
import {clearSpot,dist2,elevation,resolve,randomSource} from '../src/field.js';
import {streamEnemies} from '../src/hives.js';
import {command,checkStrikes} from '../src/campaign.js';
import {heatAt,groundTile} from '../src/surface.js';

// A quiet stretch for testing one event at a time. A normal wave still runs
// clock, collision, targeting, garrison and pickup logic on every tick.
function field(){
  const g=new Battle(null,1729),s=g.s;
  s.loot=[];s.foes=[];s.artillery=900;s.spawnCD=900;
  return g;
}
function advance(g,n,moves={}){
  for(let j=0;j<n;j++){g.step(STEP,{...freshInput(),...moves});g.fx.length=0}
}
function move(g,x,z){
  Object.assign(g.s.player,{x,z});advance(g,1);
}
const restore=g=>new Battle(JSON.parse(JSON.stringify(g.s)));

test('the road has a hard rear boundary and an open northern end',()=>{
  const g=field(),p=g.s.player;
  move(g,0,REAR-1);
  advance(g,90,{z:1,jump:true});assert.equal(p.z,REAR);
  assert.equal(region(p.z),'Блокпост');
  const guards=g.s.allies.filter(a=>a.kind==='soldier');
  assert.ok(guards.length>=16);assert.ok(g.s.allies.filter(a=>a.kind==='tank').length>=3);
  let traveller={x:0,z:-8192.2,r:.41,h:0};resolve(traveller);
  assert.equal(traveller.z,-8192.2);
  traveller.x=500;resolve(traveller);assert.equal(traveller.x,WIDTH);
  assert.ok(getBand(-1).obstacles.filter(o=>o.kind==='tower').length===2);
  assert.ok(getBand(-1).obstacles.filter(o=>o.kind==='truck').length>=4);
});
test('the further outposts contain fewer soldiers, progressively giving way to the dead',()=>{
  const first=[-1,0,1,2,3].map(i=>getBand(i).guards.length);
  assert.deepEqual(first,[27,20,7,2,0]);
  let rescued=0,abandoned=0;
  for(let i=1;i<=160;i++){
    const u=postAt(i),b=getBand(i);
    assert.equal(indexAt(u.z),i);
    assert.ok(clearSpot(u.x,u.z,.49),'blocked radio at '+i);
    assert.ok(b.extras.some(o=>o[0]==='radio'));
    if(i>6){
      if(!u.count){abandoned++;assert.ok(b.fallen.length>=5)}
      else rescued++;
    }
  }
  assert.ok(abandoned>139);assert.ok(rescued>0);
  assert.deepEqual([1,2,3,4].map(i=>postAt(i).count),[3,2,0,1]);
});
test('post locations, landmarks, and ground height survive unload and recreation',()=>{
  const old=JSON.stringify(getBand(2)),coords=[[5.7,-64.17],[-11.4,-98.6],[1.1,-60],[8,-88]].map(([x,z])=>[x,z,elevation(x,z)]);
  for(let i=6;i<103;i++){
    let b=getBand(i);assert.ok(Number.isFinite(elevation(6.2,b.z0)));
    assert.ok(b.fallen.length>0);
  }
  assert.equal(JSON.stringify(getBand(2)),old);
  for(let [x,z,y] of coords)assert.equal(elevation(x,z),y);
  assert.ok(heatAt(-193)>heatAt(-235));assert.ok(heatAt(-275)<heatAt(-385));
  assert.equal(new Set(Array.from({length:17},(_,i)=>region(-i*40))).size,12);
});
test('adjacent mesh edges match in height, normals and pigment at a sector boundary',()=>{
  for(const j of [-1,-3,-11,1]){
    const a=groundTile(0,j-1),b=groundTile(0,j);
    for(let k=0;k<41;k++){
      const n=(40*41+k)*3;
      assert.equal(a.position[n+1],b.position[k*3+1]);
      for(let key of ['color','normal'])assert.deepEqual(a[key].subarray(n,n+3),b[key].subarray(k*3,k*3+3));
    }
  }
});
test('the field hospital restores health only once in each wave',()=>{
  const g=field(),p=g.s.player;p.hp=40;
  move(g,medic.x,medic.z);assert.equal(p.hp,p.maxHp);
  p.hp=27;advance(g,3);assert.equal(p.hp,27);
  const copy=restore(g);advance(copy,3);assert.equal(copy.s.player.hp,27);
  g.nextWave(2);advance(g,2);assert.equal(p.hp,p.maxHp);
});
test('a working radio calls in two air strikes and cannot be farmed on return',()=>{
  const g=field(),s=g.s,p=s.player,a=postAt(1);
  p.hp=37;move(g,a.x,a.z);
  assert.ok(p.hp>37);assert.equal(s.front.rescued,1);assert.ok(s.front.air);
  assert.ok(s.loot.some(l=>l.kind==='gun'&&l.grade>0));
  assert.equal(s.rerolls,2);assert.equal(recordOf(s,1).used,true);
  assert.equal(objective(s).i,2);
  s.spawnCD=999;advance(g,16);
  assert.equal(s.strikes.filter(z=>z.source===-2).length,5);
  const copy=restore(g);advance(copy,182);assert.equal(copy.s.front.air.pass,2);
  assert.equal(copy.s.strikes.filter(z=>z.source===-2).length,5);
  move(copy,0,6);move(copy,a.x,a.z);
  assert.equal(copy.s.front.rescued,1);assert.equal(copy.s.front.posts,1);
  assert.equal(copy.s.rerolls,2);
});
test('friendly strikes kill enemies without wounding an ally or the player; their remains are loot',()=>{
  const g=field(),s=g.s,p=s.player,target=g.spawn('beetle');
  const a=s.allies.find(a=>a.kind==='soldier');a.x=p.x;a.z=p.z;target.x=p.x;target.z=p.z;
  s.strikes.push({x:p.x,z:p.z,source:-2,life:STEP,r:2.94});checkStrikes(g,STEP);
  assert.ok(target.dead);assert.equal(p.hp,p.maxHp);assert.equal(a.hp,a.maxHp);
  assert.equal(s.kills,0);assert.equal(s.alliedKills,1);
  g.collect(STEP);assert.ok(s.xp>0);
});
test('abandoned posts and killed defenders stay lost after retreat, a new wave and a reload',()=>{
  let g=field(),s=g.s,u=postAt(1);
  move(g,u.x+3.7,u.z);
  for(let a of s.allies.filter(a=>a.band===1&&[0,1,2].some(k=>a.key===stationKey(1,k))))g.hurt(a,999);
  advance(g,2);assert.equal(survivors(s,1),0);
  g.nextWave(2);move(g,0,30);g=restore(g);s=g.s;
  move(g,u.x,u.z);
  assert.equal(s.front.posts,1);assert.equal(s.front.cache,1);assert.equal(s.front.air,null);
  assert.equal(survivors(s,1),0);assert.equal(s.offering.length,3);
  assert.match(s.source,/погибших/);
  g=restore(g);assert.ok(g.choose(0));advance(g,5);
  assert.equal(g.s.front.posts,1);assert.equal(g.s.offering,null);
});
test('at each new depth a single guardian appears and retreating cannot duplicate it',()=>{
  for(let k=0;k<6;k++){
    const g=field(),s=g.s,f=s.front,d=bossDepth(k);
    f.gate=k;
    move(g,0,-d+.12);assert.ok(!s.foes.some(e=>isChief(e.kind)));
    move(g,0,-d-.15);
    let e=s.foes.find(e=>isChief(e.kind));assert.ok(e);
    assert.equal(e.kind,['bastion','queen','herald','boss'][k%4]);assert.equal(f.gate,k+1);
    move(g,0,-d+7);move(g,0,-d-3);
    assert.equal(s.foes.filter(e=>isChief(e.kind)).length,1);
    assert.equal(f.gate,k+1);assert.equal(f.best,d+3);
    g.damage(e,1e7,true);advance(g,3);
    assert.equal(f.cleared,1);assert.equal(s.bosses,1);
    assert.equal(s.foes.filter(e=>isChief(e.kind)).length,0);
  }
});
test('crossing a guarded boundary ends the rest and starts a fresh wave',()=>{
  const g=field(),s=g.s;s.spawned=s.total;advance(g,1);
  assert.equal(s.phase,'rest');
  move(g,0,-57);
  assert.equal(s.wave,2);assert.equal(s.phase,'fight');assert.ok(s.total>20);
  assert.equal(s.foes.filter(e=>e.kind==='bastion').length,1);
});
test('the queen summons escorts and exposes a weak spot after the acid fan',()=>{
  const g=field(),s=g.s,e=g.spawn('queen');e.age=3;
  command(g,e,STEP);
  assert.equal(s.shots.filter(b=>b.kind==='acid').length,7);
  assert.equal(s.foes.filter(a=>a.kind==='skitter').length,2);
  const hp=e.hp;g.damage(e,100,true);assert.equal(hp-e.hp,175);
  e.exposed=0;g.damage(e,100,true);assert.equal(hp-e.hp,275);
});
test('the Herald reverses its five-part strike pattern and a jump evades the shock',()=>{
  const g=field(),s=g.s,p=s.player,e=g.spawn('herald');e.age=4;command(g,e,STEP);
  assert.equal(s.strikes.length,5);assert.equal(new Set(s.strikes.map(o=>o.z)).size,1);
  s.strikes[2].life=STEP;p.h=1.1;checkStrikes(g,STEP);
  assert.equal(p.hp,p.maxHp);p.h=0;checkStrikes(g,STEP);assert.ok(p.hp<p.maxHp);
  s.strikes=[];e.roar=0;command(g,e,STEP);
  assert.equal(new Set(s.strikes.map(o=>o.x)).size,1);
  g.damage(e,e.maxHp*2,true);assert.equal(s.strikes.length,0);
});
test('absorbing a core persists through an upgrade, reload, and gun change',()=>{
  const g=field(),s=g.s,b=g.spawn('queen');b.x=2.3;b.z=0;
  g.damage(b,b.hp+5,true);g.collect(STEP);
  assert.equal(s.organ,'queen');assert.equal(s.player.organs.queen,1);
  const fresh=restore(g);assert.ok(fresh.reroll());assert.ok(fresh.choose(0));
  const enemy=fresh.spawn('titan');Object.assign(enemy,{x:0,z:4,h:0,hp:1e4});
  fresh.s.player.cd=1;fresh.updatePlayer(STEP,{...freshInput(),trigger:true});
  assert.equal(fresh.s.shots.filter(q=>q.kind==='hive').length,2);
  fresh.updatePlayer(STEP,{...freshInput(),trigger:true});
  assert.equal(fresh.s.shots.length,2);
});
test('an echo only clears hostile projectiles within range; a spare heart is spent once',()=>{
  const g=field(),s=g.s,p=s.player;
  p.organs.herald=1;p.organs.boss=1;
  s.shots=[{x:0,z:3,kind:'venom'},{x:1,z:0,kind:'acid'},{x:4.7,z:0,kind:'venom'},{x:1,z:1,kind:'cannon'}];
  g.updatePlayer(STEP,{...freshInput(),jump:true});assert.equal(s.shots.length,2);
  assert.deepEqual(s.shots.map(o=>o.kind),['venom','cannon']);
  p.h=0;g.hurt(p,1000);assert.equal(s.phase,'fight');assert.equal(p.organs.boss,0);
  assert.equal(p.hp,66);p.invul=0;g.hurt(p,1000);assert.equal(s.phase,'dead');
});
test('forward deployment applies real pressure and earlier evolution access',()=>{
  const runs=[37,0,-118].map(z=>{
    const g=field(),s=g.s;s.player.z=z;s.front.best=Math.max(0,-z);g.nextWave(2);
    const enemy=g.spawn('beetle',{x:0,z:z-3,lane:0,uid:'pressure-test'});
    return [s.total,enemy.maxHp,enemy.speed,unlockWave(s)];
  });
  for(let j of [0,1,2])assert.ok(runs[2][j]>runs[1][j]&&runs[1][j]>runs[0][j]);
  assert.equal(runs[2][3],4);
  assert.equal(unlockWave({wave:2,front:{best:648}}),7);
  assert.equal(unlockWave({wave:7,front:{best:0}}),7);
});
test('a legacy run resumes on the new battlefield while keeping level, gun and score',()=>{
  const s=field().s;delete s.front;delete s.player.organs;
  s.score=7200;s.level=7;s.player.form='flame';s.forms.push('flame');
  const g=new Battle(s);
  assert.equal(s.front.rev,2);assert.equal(s.score,7200);assert.equal(s.level,7);
  assert.equal(s.player.form,'flame');assert.equal(s.player.organs.queen,0);
  assert.ok(s.allies.find(a=>a.key));advance(g,33,{trigger:true});assert.ok(s.player.shots>0);
});
test('distant survivors sleep at their exact position and wake once, even on browser reload',()=>{
  const g=field(),p=g.s.player,rand=randomSource(12546);
  for(let j=0;j<20;j++){
    const e=g.spawn('beetle');e.x=25*rand();e.z=31;e.hp-=j;
  }
  const identify=e=>[e.id,e.x,e.z,e.hp,e.source];
  const snapshot=g.s.foes.map(identify);
  p.z=-398;streamEnemies(g.s);assert.equal(g.s.foes.length,0);
  const other=restore(g);other.s.player.z=31;streamEnemies(other.s);
  assert.deepEqual(other.s.foes.map(identify),snapshot);
  streamEnemies(other.s);assert.equal(other.s.foes.length,20);
});
test('a guardian intercepts a fleeing soldier, telegraphs a fixed landing and can be dodged',()=>{
  for(const kind of chiefs.slice(0,4)){
    const g=field(),s=g.s,p=s.player;s.allies=[];
    const e=g.spawn(kind);
    Object.assign(e,{z:16.8,x:0,age:4,hp:1e5,maxHp:1e5});
    advance(g,1);
    const t=s.strikes.find(o=>o.owner===e.id);
    assert.ok(t&&e.vault&&t.life>1,kind);
    const still=restore(g);
    const ticks=Math.ceil(t.life/STEP);
    advance(g,ticks,{x:1});
    assert.equal(p.hp,p.maxHp);assert.equal(e.vault,null);
    assert.ok(e.exposed>0);
    assert.ok(Math.hypot(e.x-t.x,e.z-t.z)<.25);
    advance(still,ticks-25);
    const again=restore(still);
    advance(still,26);advance(again,26,{jump:true});
    assert.ok(still.s.player.hp<p.maxHp);
    assert.equal(again.s.player.hp,p.maxHp);
    const killed=field(),u=killed.spawn(kind);
    Object.assign(u,{x:0,z:16.8,age:3});advance(killed,1);
    assert.ok(u.vault);
    killed.damage(u,u.hp+1,true);
    advance(killed,110);
    assert.equal(killed.s.player.hp,killed.s.player.maxHp);
    assert.ok(!killed.s.strikes.some(v=>v.owner===u.id));
  }
});
