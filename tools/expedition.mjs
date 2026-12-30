import assert from 'node:assert/strict';
import {Driver,distance} from './patrol.mjs';
import {progressFor} from '../src/boundaries.js';
import {sites,gatePit,sources,sectorClear} from '../src/hives.js';
import {nearNPC} from '../src/outposts.js';
import {laneAt,postFor,SIDE,SPAN} from '../src/front.js';
import {beginSortie} from '../src/sorties.js';
import {claim} from '../src/contracts.js';
import {active} from '../src/squad.js';
import {earned} from '../src/career.js';
const seed=Number(process.env.SEED)||1234;
const pilot=()=>new Driver(seed,!!process.env.VERBOSE),fire={fire:true};

function silence(){
  const d=pilot(),mouth=sites(d.s,0,0)[0],budget=d.s.total;
  d.s.training={active:true,skip:false}; // First-launch state supplied by main.js.
  d.run(5,{trigger:true},()=>mouth.dead);
  assert.ok(mouth.dead&&d.s.foes.length&&d.s.spawned<budget,d.show());
  d.snapshot('last-brood');d.reload();
  d.run(6,{trigger:true},()=>d.s.phase==='rest');
  assert.ok(sectorClear(d.s,0,0));
  const counters=()=>[d.events.clear,d.events.spawn,d.s.wave,d.s.score,earned(d.g.career)];
  const before=counters();d.run(120);assert.deepEqual(counters(),before);
  d.walk(2.5,42,{timeout:20});d.reload();d.walk(0,0,{timeout:20});d.run(5);
  assert.equal(d.events.clear,1);assert.equal(d.s.wave,1);assert.equal(d.s.foes.length,0);
  assert.equal(d.s.strikes.length,0);assert.ok(sites(d.s,0,0)[0].dead);
  assert.deepEqual(counters(),before);
  d.snapshot('cleared');
  console.log('Last mouth, survivors, two quiet minutes and return after reload',before);
}
function copperAtNextHive(d){
  d.walk(.2,-9,fire);d.walk(13,-17,fire);d.walk(-4.6,-12,fire);d.walk(0,-19.2);
  d.defend(-1);
  assert.ok(d.g.career.stats.copper>=300);
}
function early(){
  const d=pilot(),h=sites(d.s,0,0)[0];
  d.s.training={active:true,skip:false};
  assert.ok(d.run(5,{trigger:true},()=>h.dead));
  assert.ok(d.run(10,{trigger:true},()=>d.s.phase==='rest'));
  assert.ok(!progressFor(d.s,-1).ready);
  d.walk(-2.7,.55,fire);copperAtNextHive(d);const at=d.s.time;
  d.reload();d.passage(-1,-16);
  assert.equal(laneAt(d.p.x),-1);
  assert.ok(sites(d.s,0,0)[0].dead);
  console.log('Copper after destroying the first hive early, next sector',Math.round(at));
}
function checkContracts(d,kinds){
  // A patrol can also finish one of the earlier radio orders en route.
  // Check the NPC receipts individually and reconcile both reward sources.
  const receipts=Object.values(d.s.world.contracts);
  assert.deepEqual(receipts.map(q=>q.kind).sort(),[...kinds].sort());
  assert.equal(d.s.tour.missions,receipts.length+(d.events.success||0));
  assert.equal(d.g.career.stats.missions,d.s.tour.missions);
}
function contracts(){
  const d=pilot();
  d.meet();d.order('guard');d.reload();
  assert.ok(d.run(40,{},()=>d.s.world.activeQuest.ready));
  d.collect('force');
  d.order('nests');d.walk(0,-3);
  assert.ok(d.run(22,{trigger:true},()=>d.s.world.activeQuest.ready));
  d.meet();const gun=d.p.form;
  d.collect('form');assert.equal(d.p.form,gun);assert.ok(d.s.forms.includes('laser'));
  d.order('rescue');d.approach(d.s.world.activeQuest,{tol:1.24});
  d.run(1);d.snapshot('wounded');d.reload();
  assert.ok(d.s.world.activeQuest.carry);
  d.walk(2.5,38,{until:()=>nearNPC(d.s)?.npc==='Врач Левина',timeout:19});
  const q=d.s.world.activeQuest;
  assert.notEqual(nearNPC(d.s).post,q.post);d.snapshot('turn-in');
  d.collect('recruit');d.reload();assert.equal(claim(d.g,'recruit'),false);
  checkContracts(d,['guard','nests','rescue']);
  d.walk(0,-21.4,{timeout:30});
  const recruit=d.s.allies.find(a=>a.callsign);
  d.run(39,()=>({jump:d.danger()}),()=>recruit?.kills>0);
  assert.ok(recruit?.kills>0,d.show('no support'));
  console.log('Perimeter, marked hives, rescue, second liaison and recruit',recruit.callsign,recruit.kills);
}
function cross(){
  const d=pilot();
  assert.equal(d.g.career.stats.copper+d.g.career.stats.iron,0);
  d.meet();d.order('fangs');d.walk(-2.7,.55);d.walk(0,-4);
  d.defend(-1,()=>d.s.world.activeQuest.ready);
  assert.equal(d.s.world.activeQuest.n,20);
  d.meet();d.collect('force');d.reload();
  if(d.s.unit.anchor)assert.ok(d.g.order('hold'));
  const h=sites(d.s,0,0)[0];
  assert.ok(d.run(20,{trigger:true},()=>h.dead));
  d.run(10,{trigger:true},()=>d.s.phase==='rest');
  copperAtNextHive(d);const copper=d.s.time;d.reload();
  d.walk(-24,0,fire);d.passage(-1,0);d.walk(-36,2,fire);
  d.defend(1);assert.ok(d.g.career.stats.iron>=500);
  const iron=d.s.time;d.reload();
  const outbound=d.s.allies.filter(a=>a.role&&laneAt(a.x)===-1).map(a=>a.id);
  assert.ok(outbound.length);
  if(d.s.unit.anchor)assert.ok(d.g.order('hold')); // «За мной»
  // Cover the retreat and help an injured member through the actual opening.
  const cover=d.p.hp<.7*d.p.maxHp||d.s.allies.some(a=>a.role&&(a.down||a.hp<a.maxHp*.4));
  if(cover)d.g.order('medic')||d.g.order('sos');
  d.walk(-35,0,fire);d.walk(-27,0,fire);
  if(!d.s.allies.some(active))d.g.order('sos');
  d.run(3,()=>({trigger:true,jump:d.danger()}));
  assert.ok(d.s.allies.some(a=>outbound.includes(a.id)&&active(a)&&laneAt(a.x)===0),d.show('escort'));
  d.passage(1,0);d.walk(26,0,fire);
  d.walk(3.65,4.06,{until:()=>!!nearNPC(d.s),...fire});d.reload();
  assert.equal(laneAt(d.p.x),0);assert.equal(Object.keys(d.s.world.cuts).length,2);
  checkContracts(d,['fangs']);
  assert.equal(Object.values(d.s.world.contracts)[0].reward,'force');
  console.log('NPC orders',Object.keys(d.s.world.contracts).length,'radio orders',d.events.success||0,'squad crossed back');
  console.log('Clean profile, 20 fangs, copper, iron, return in seconds',Math.round(copper),Math.round(iron),Math.round(d.s.time));
  return d;
}
function fight(d,need,timeout=25){
  return d.run(timeout,()=>{
    if(d.p.hp<.63*d.p.maxHp||d.s.foes.some(e=>e.screen))d.g.order('medic');
    return {trigger:true,jump:d.danger()};
  },need);
}
function clear(d,h){
  if(!h.dead){
    d.approach(h,{tol:6,fire:true});
    if(!fight(d,()=>h.dead,5)){
      d.approach(h,{tol:1.18,fire:true});
      if(!fight(d,()=>h.dead,6)){
        for(const e of [...d.s.foes])if(!e.dead&&distance(e,d.p)<19){
          d.approach(e,{...fire,until:()=>e.dead||distance(d.p,e)<2.75});
          fight(d,()=>e.dead,2);
        }
        d.approach(h,{tol:2.58,...fire});
        assert.ok(fight(d,()=>h.dead,17),d.show('mouth '+h.uid));
      }
    }
  }
  d.walk(h.x+.18,h.z+.59,fire);
}
function stage(d,l,i){
  const x=SIDE*l,post=postFor(l,i);
  d.walk(x,-SPAN*i+17,fire);
  if(!l)d.approach(post,{tol:1.79,...fire});
  for(const h of sites(d.s,l,i))clear(d,h);
  const pit=gatePit(d.s,l);
  d.walk(x,-SPAN*i-16.8,fire);d.run(.5,{trigger:true});
  const e=d.s.foes.find(e=>e.guardian===pit.gate&&e.lane===l);
  assert.ok(e,d.show('missing guardian '+pit.kind));
  assert.equal(e.source,pit.uid);assert.equal(e.kind,pit.kind);
  d.snapshot(pit.kind);
  if(!fight(d,()=>e.dead,11)){
    d.approach(e,{...fire,until:()=>e.dead||distance(d.p,e)<2.3});
    assert.ok(fight(d,()=>e.dead,26),d.show('boss'));
  }
  const gem=d.s.loot.find(a=>a.organ===pit.kind);
  if(gem)d.walk(gem.x,gem.z,fire);
  assert.ok(d.p.organs[pit.kind]>0,d.show('core '+pit.kind));
  console.log('Defeated and absorbed',pit.kind,Math.round(d.s.time));
}
function equip(d){
  d.walk(-2.7,.55,fire);clear(d,sites(d.s,0,0)[0]);d.walk(-4.6,-12,fire);
}
function flanks(d){
  for(const l of [-1,1]){
    d.restart(seed);assert.deepEqual(d.s.world.cuts,{});
    assert.ok(progressFor(d.s,l).ready);equip(d);
    d.passage(l,0);d.run(2.5,fire);
    assert.ok(d.s.allies.some(a=>a.role&&laneAt(a.x)===l));
    d.snapshot(l<0?'jungle':'glacier');
    for(const h of sites(d.s,l,0))clear(d,h);
    stage(d,l,1);d.reload();
    assert.equal(d.s.world.victories[l],1);
  }
  d.restart(seed);equip(d);stage(d,0,1);
}
function raid(){
  const d=pilot();assert.ok(beginSortie(d.g,'raid'));
  equip(d);stage(d,0,1);
  for(const i of [2,4]){d.walk(0,-SPAN*i,fire);stage(d,0,i+1)}
  d.approach(d.s.sortie,{...fire,tol:2});d.run(5,{trigger:true},()=>d.s.phase==='dead');
  assert.ok(d.s.sortie.win);console.log('Raid won',Math.round(d.s.time));
}
function siege(){
  const d=pilot();assert.ok(beginSortie(d.g,'siege'));
  const s=d.s,p=d.p;
  for(const [x,z] of [[-2,27.2],[4,29],[2.7,22.1],[-4,32]])d.walk(x,z,{fire:true,timeout:6});
  d.walk(0,27.42,fire);
  d.run(400,i=>{
    if(!(i%18)){
      if(s.foes.some(e=>e.screen)||p.hp<.66*p.maxHp)d.g.order('medic');
      else if(s.foes.length>6)d.g.order('gunner');
    }
    const item=s.loot.find(l=>(l.kind==='gun'||l.organ)&&distance(l,s.sortie)<8);
    const t=item||{x:Math.sin(s.time*.93)*2.2,z:27.74};
    const a=Math.atan2(t.x-p.x,t.z-p.z);
    return {trigger:true,jump:d.danger(),x:Math.sin(a),z:Math.cos(a)};
  },()=>s.phase==='dead');
  assert.ok(s.sortie.win);assert.ok(d.kinds.has('ark')&&d.kinds.has('boss'));assert.equal(s.wave,8);
  console.log('Siege won',Math.round(s.time),'relay',Math.round(s.sortie.hp));
}
function defence(){
  const d=pilot();
  for(const [x,z] of [[-2.7,.55],[.2,-9],[9.5,-2.6],[13,-17],[-4.6,-12]])d.walk(x,z,fire);
  d.walk(0,-19.2);assert.ok(d.g.order('hold'));
  const h=sources(d.s)[0];assert.ok(h);
  let next=157;
  d.run(1260,i=>{
    const s=d.s,p=d.p;
    if(i%12===0){
      if(s.forms.includes('mortar'))d.g.setBase('mortar',true);
      if(s.foes.some(e=>e.screen)||p.hp<.56*p.maxHp)d.g.order('medic')||d.g.order('gunner')||d.g.order('sos');
      if(s.allies.every(a=>!a.role||a.down))d.g.order('sos');
      if(s.time>next){d.reload();next+=157}
    }
    return {trigger:true,jump:d.danger()};
  },()=>d.s.phase==='dead'||!sources(d.s).length&&!d.s.foes.length);
  console.log(d.show('long defence'),{maxActive:d.peak,arks:d.s.tour.arks,loads:d.loads,bytes:Buffer.byteLength(JSON.stringify(d.s))});
  assert.ok(d.s.time>900&&d.s.tour.arks>=2&&d.s.tour.cleared>=15,d.show('early end'));
  assert.ok(sources(d.s).some(m=>m.uid===h.uid));assert.ok(d.loads>=5);
}
const runs={silence,early,contracts,route:()=>flanks(cross()),siege,raid,defence};
if(process.env.CHECK==='cross')runs.cross=cross;
if(process.env.CHECK)assert.ok(Object.hasOwn(runs,process.env.CHECK),'Unknown scenario');
for(const [k,run] of Object.entries(runs))if(!process.env.CHECK||process.env.CHECK===k)run();
