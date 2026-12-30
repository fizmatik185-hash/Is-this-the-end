import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Battle,freshInput,STEP} from '../src/game.js';
import {profile,account,allowed} from '../src/career.js';
import {available,radioTime} from '../src/squad.js';
import {operation,jobs,perils,operations,drawWave,landJob} from '../src/operations.js';
import {beginSortie,sortieTick} from '../src/sorties.js';
import {mount,dismount} from '../src/armor.js';
import {dispatchArk,beacon,arkTick,arkVolley} from '../src/ark.js';
import {savedRun} from '../src/records.js';
import {practice} from '../src/range.js';
const clone=x=>JSON.parse(JSON.stringify(x));
function create(){
  const g=new Battle(null,73);
  Object.assign(g.s,{foes:[],loot:[],spawnCD:1e5,artillery:1e5});
  return g;
}
function resume(g){
  const old=savedRun(clone(g.s));assert.ok(old);
  return new Battle(old,0,profile(clone(g.career)));
}
const approach=(p,b)=>{p.x=b.x;p.z=b.z};
test('wave decks rotate ten threats, then use distinct compatible pairs',()=>{
  const g=create(),s=g.s,set=new Set();
  let prev=[];
  for(let n=2;n<122;n++){
    s.wave=n;s.total=35;drawWave(g);
    const group=s.ops.threats;
    assert.equal(group.length,n<12?1:2);
    assert.equal(new Set(group).size,group.length);
    assert.ok(!prev.some(k=>group.includes(k)));
    assert.ok(group.filter(k=>['sky','rush','swarm','irons'].includes(k)).length<=1);
    if(n<12)group.forEach(k=>set.add(k));
    prev=group;
  }
  assert.deepEqual(set,new Set(Object.keys(perils)));
});
test('mutating swarms hatch between frames, live bombs warn, and cover near comrades blocks a pulse',()=>{
  const g=create(),s=g.s,p=s.player;
  s.ops.threats=['venom','hatch'];s.spawned=6;
  const a=g.spawn();assert.ok(a.nest);g.damage(a,1e5,true);
  const n=s.foes.length;operations(g,STEP);assert.equal(s.foes.length,n);
  assert.ok(g.fx.some(f=>f.t==='hatch'));
  operations(g,.7);assert.equal(s.foes.length,n+1);
  assert.equal(s.foes.at(-1).source,a.source);assert.ok(s.foes.at(-1).rise>0);
  s.ops.threats=['venom'];s.spawned=1;
  const b=g.spawn();b.x=p.x;b.z=p.z;assert.ok(b.bomb);
  g.damage(b,1e5,true);assert.ok(s.strikes.some(z=>z.source===-5));
  const hp=p.hp;s.ops.shock=.01;
  const friend=available(s,'medic');approach(friend,p);
  operations(g,STEP);assert.equal(p.hp,hp);
  s.allies=[];s.ops.shock=.01;operations(g,STEP);assert.ok(p.hp<hp);
});
for(const [id,desc] of Object.entries(jobs))test('field order, save in progress and collect once — '+desc.name,()=>{
  let g=create();assert.ok(operation(g,id));assert.ok(!operation(g,id));
  g=resume(g);const s=g.s,j=s.ops.job,p=s.player;
  if(id==='prey'){
    operations(g,STEP);const e=s.foes.find(a=>a.id===j.target);
    assert.ok(e?.armor&&e.marked);g.damage(e,1e9,true);operations(g,STEP);
  }else if(id==='arena'){
    approach(p,j);
    for(let n=0;n<j.need;n++)g.damage(g.spawn('beetle'),1e8,n%2===1);
    operations(g,STEP);
  }else{
    if(id==='recon'||id==='breakthrough'){
      approach(p,j);p.trigger=true;operations(g,2.2);assert.equal(j.hold,0);
      p.trigger=false;operations(g,1.1);assert.ok(j.hold>0);
      p.x+=5;operations(g,.01);assert.equal(j.hold,0);
    }
    for(let i=0;i<190&&s.ops.job;i++){
      approach(p,j);
      if(id==='eggs')landJob(g);
      operations(g,.1);
    }
  }
  assert.equal(s.ops.job,null);
  assert.equal(s.tour.missions,1);assert.equal(s.tour.cleared,0);
  assert.equal(radioTime(s),0);assert.ok(s.tour.paid>=9);
  assert.ok(s.offering[2].rare);
  if(id==='recon'||id==='breakthrough')assert.ok(s.front.air);
  if(id==='armor'||id==='breakthrough')assert.ok(p.ride);
  if(id==='help')assert.equal(s.tour.rescues,1);
  const after=resume(g);assert.equal(after.s.tour.missions,1);
  assert.ok(after.choose(2));operations(after,STEP);
  assert.equal(after.career.stats.missions,1);assert.equal(after.s.tour.genes.length,1);
});
test('unanswered calls expire, the next call differs, and Ark attacks suspend the mission clock',()=>{
  const g=create(),s=g.s;
  s.time=15;operations(g,STEP);
  const j=s.ops.job;assert.equal(j.id,'help');
  const deadline=j.until,e=g.spawn('ark');
  operations(g,1);assert.equal(j.until,deadline+1);e.dead=true;
  s.time=j.until;operations(g,STEP);
  assert.equal(s.tour.missions,0);assert.equal(s.ops.job,null);
  s.foes=[];s.time=s.ops.next+1;operations(g,STEP);
  assert.ok(s.ops.job&&s.ops.job.id!=='help');
});
test('Ark prefers a clear field, requires its stages, and passes on three different orders at 5/10/15 minutes',()=>{
  const g=create(),s=g.s;
  s.time=299;dispatchArk(g);assert.equal(beacon(s),undefined);
  s.time=300;g.spawn('queen');dispatchArk(g);
  assert.equal(s.foes.length,1);
  const radio=['armor','recon','breakthrough'];
  for(let stage=1;stage<=3;stage++){
    s.foes=[];s.time=stage*300;s.unit.ready=s.time+500;
    dispatchArk(g);dispatchArk(g);
    assert.equal(s.foes.length,1);
    const e=s.foes[0];assert.equal(e.kind,'ark');assert.equal(e.stage,stage);
    assert.equal(radioTime(s),0);
    for(let pass=1;pass<=stage;pass++){
      const b=beacon(s);assert.ok(b);assert.equal(e.phase,pass);
      if(pass===1)assert.ok(g.order('medic'));
      else {approach(s.player,b);arkTick(g,e,1.89)}
      assert.ok(!e.screen);g.damage(e,1e9,true);
      if(pass<stage){assert.ok(!e.dead);arkTick(g,e,STEP)}
    }
    assert.ok(e.dead);assert.equal(s.ops.intercept,radio[stage-1]);
    assert.equal(s.tour.arks,stage);assert.ok(s.loot.some(l=>l.organ==='ark'));
  }
  account(g);assert.ok(allowed(g.career,'mutation','air'));
});
test('Ark volleys have a gap, circle projectiles and a capped swarm',()=>{
  const g=create(),s=g.s;
  s.time=300;dispatchArk(g);const e=s.foes[0];
  arkVolley(g,e);assert.equal(s.strikes.length,10);
  arkVolley(g,e);assert.equal(s.shots.length,13);
  arkVolley(g,e);assert.equal(s.foes.length,4);
  for(let j=0;j<50;j++)arkVolley(g,e);
  assert.ok(s.foes.length<=42);
});
test('T-34 dash, shell, impact damage, fuel and dismount work after reload',()=>{
  let g=create();
  assert.ok(mount(g));assert.equal(mount(g),false);
  g=resume(g);const s=g.s,p=s.player;
  const victim=g.spawn('titan');Object.assign(victim,{x:0,z:-1.7});
  const hp=victim.hp;
  g.step(STEP,{...freshInput(),jump:true,z:-1,trigger:true});
  assert.ok(p.ride.boost>s.time&&p.jumpCD>3&&p.h===0);
  assert.ok(s.shots.some(b=>b.crew)||p.ride.gun>0);assert.ok(victim.hp<hp);
  p.ride.until=s.time;g.step(STEP,freshInput());
  assert.equal(p.ride,null);assert.equal(p.r,.41);
  assert.ok(s.allies.find(a=>a.kind==='tank'&&a.depart>s.time));
  dismount(g);assert.ok(savedRun(clone(s)));
});
test('special operations are exclusive and cannot replace a live session from inside the simulation',()=>{
  let g=create();assert.ok(!beginSortie(g,'invalid'));
  g.step(STEP,freshInput());assert.ok(!beginSortie(g,'siege'));
  g=create();practice(g);assert.ok(!beginSortie(g,'siege'));
  assert.ok(!operation(g,'armor'));
});
test('siege victory pays once, a destroyed radio cannot be repaired, and the final wave has an Ark',()=>{
  for(const defend of [true,false]){
    let g=create();assert.ok(beginSortie(g,'siege'));assert.ok(!beginSortie(g,'raid'));
    g=resume(g);
    const s=g.s,r=s.sortie;
    assert.ok(!operation(g,'towers'));
    g.hurt(r,50);const damaged=r.hp;sortieTick(g,.2);
    assert.equal(r.hp,damaged);sortieTick(g,1);assert.ok(r.hp>damaged);
    g.nextWave(8);s.foes=[];s.spawned=2;assert.equal(g.spawn().kind,'ark');
    if(defend)s.tour.cleared=8;else g.hurt(r,500);
    sortieTick(g,STEP);assert.equal(s.phase,'dead');assert.equal(r.win,defend);
    account(g);account(g);assert.equal(g.career.stats.siege,Number(defend));
    assert.equal(allowed(g.career,'skin','sailor'),defend);
  }
});
test('raid needs three guardians and four uninterrupted seconds before timeout',()=>{
  for(const win of [true,false]){
    let g=create();assert.ok(beginSortie(g,'raid'));g=resume(g);
    const s=g.s,p=s.player,r=s.sortie;
    approach(p,r);sortieTick(g,8);assert.equal(r.count,0);
    s.front.cleared=3;sortieTick(g,3);p.x+=7;sortieTick(g,.2);
    assert.equal(r.count,0);approach(p,r);s.time=win?223:240;
    sortieTick(g,4.1);account(g);
    assert.equal(s.sortie.win,win);assert.equal(s.phase,'dead');
    assert.equal(allowed(g.career,'skin','pilot'),win);
  }
});
