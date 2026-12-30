import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {Battle,freshInput,STEP} from '../src/game.js';
import {account,earned,profile} from '../src/career.js';
import {aimTo,clearSpot,dist2} from '../src/field.js';
import {laneAt,indexAt,zoneKey} from '../src/front.js';
import {sites,sectorClear,nearHives,sources,hiveGoal,hiveLocked,gatePit,streamEnemies,waveStep} from '../src/hives.js';
import {savedRun} from '../src/records.js';
import {streamStores} from '../src/supplies.js';
import {order} from '../src/catalog.js';
import {operations} from '../src/operations.js';
import {beginSortie} from '../src/sorties.js';
import {practice} from '../src/range.js';

function tick(g,frames,input={}){
  const i={...freshInput(),...input};
  for(let j=0;j<frames;j++){
    g.step(STEP,i);if(g.s.offering)g.chooseAuto();
  }
}
function reload(g){
  account(g,true);
  const s=savedRun(JSON.parse(JSON.stringify(g.s)));
  assert.ok(s);return new Battle(s,0,profile(structuredClone(g.career)));
}
const home=g=>sites(g.s,0,0)[0];

test('a snapshot produced by the actual 3.1.0 engine resumes without changing equipment, survivors or career',()=>{
  const old=JSON.parse(readFileSync(new URL('./fixtures/3.1.0.json',import.meta.url)));
  assert.equal(old.commit,'0f4f59b');assert.equal(old.run.world,undefined);
  const s=savedRun(structuredClone(old.run)),c=profile(old.career);
  assert.ok(s);const before=earned(c),g=new Battle(s,0,c);
  assert.deepEqual(s.forms,old.run.forms);assert.equal(s.player.form,'saw');
  assert.equal(s.player.skin,'swarm');assert.equal(c.skin,'swarm');
  assert.deepEqual(s.tour.ranks,old.run.tour.ranks);
  assert.deepEqual(s.foes.map(e=>[e.id,e.hp,e.x,e.z]),old.run.foes.map(e=>[e.id,e.hp,e.x,e.z]));
  assert.ok(s.foes.every(e=>e.source.endsWith(':legacy')));
  assert.equal(g.s.tour.base.iron,0);assert.equal(g.s.tour.base.copper,0);
  const again=reload(g);
  for(const [k,n] of Object.entries(old.career.stats))assert.equal(again.career.stats[k],n,k);
  assert.equal(earned(again.career),before);
  tick(again,120,{trigger:true});assert.ok(savedRun(again.s));
});

test('stable mouths, nodes and guardian entrances stay on free ground after streaming and consume no combat RNG',()=>{
  const g=new Battle(null,1703),s=g.s,seed=s.seed,ids=new Set();
  for(const l of [-1,0,1]){
    const gate=gatePit(s,l);assert.equal(laneAt(gate.x),l);assert.ok(clearSpot(gate.x,gate.z,1.73));
    for(let i=0;i<72;i++){
      const list=sites(s,l,i,false);
      if(!i&&!l)assert.equal(list.length,1);else assert.ok(list.length>=2);
      for(const h of list.flatMap(h=>[h,...h.nodes])){
        assert.equal(ids.has(h.uid),false);ids.add(h.uid);
        assert.ok(h.uid.startsWith('1703:'+l+':'+i+':'));
        assert.ok(clearSpot(h.x,h.z,h.r),h.uid);
        assert.equal(laneAt(h.x),l);assert.equal(indexAt(h.z),i);
      }
      assert.deepEqual(sites(s,l,i,false),list);
    }
  }
  assert.equal(seed,s.seed);assert.ok(Object.keys(s.world.sites).length<=3);
});

test('last active mouth destroyed mid-wave, live brood, two idle minutes, unload, reload and return',()=>{
  let g=new Battle(null,1234);
  g.s.training={active:true};
  const original=g.s.total;
  for(let i=0;i<200&&!home(g).dead;i++)tick(g,1,{trigger:true});
  assert.equal(home(g).dead,true);
  assert.ok(g.fx.findIndex(e=>e.t==='hatch')<g.fx.findIndex(e=>e.t==='spawn'));
  assert.equal(g.s.phase,'fight');assert.equal(g.s.foes.length,2);
  assert.ok(g.s.foes.every(e=>e.source===home(g).uid&&e.rise>0&&dist2(e,home(g))<1.6));
  assert.equal(g.s.total,g.s.spawned);assert.ok(g.s.total<original);
  assert.equal(sectorClear(g.s,0,0),false);
  const ids=g.s.foes.map(e=>e.id);g=reload(g);
  assert.deepEqual(g.s.foes.map(e=>e.id),ids);
  tick(g,210,{trigger:true});
  assert.equal(g.s.phase,'rest');assert.equal(sectorClear(g.s,0,0),true);
  assert.equal(g.fx.filter(e=>e.t==='clear').length,1);
  const totals=()=>[g.s.score,g.s.wave,g.s.spawned,g.s.tour.cleared,g.s.world.destroyed,earned(g.career)];
  const cleared=totals();g.fx.length=0;
  tick(g,7200);assert.deepEqual(totals(),cleared);
  assert.equal(g.fx.some(e=>['clear','wave','spawn','hatch','warning'].includes(e.t)),false);
  assert.equal(g.s.foes.length+g.s.strikes.length,0);assert.equal(g.s.rest,0);
  Object.assign(g.s.player,{x:0,z:44});tick(g,70);
  assert.equal(sources(g.s).length,0);g=reload(g);
  Object.assign(g.s.player,{x:0,z:0});tick(g,80);
  assert.equal(home(g).dead,true);assert.deepEqual(totals(),cleared);
  assert.equal(g.s.world.paid,1);
  assert.equal(hiveGoal(g.s).i,1);
  Object.assign(g.s.player,{x:0,z:-24});tick(g,150);
  assert.equal(g.s.wave,2);assert.ok(g.s.foes.every(e=>e.source!==home(g).uid));
});

test('a partially damaged hive and its surviving brood retain exact identities on unload',()=>{
  let g=new Battle(null,373);const h=home(g);
  g.damage(h,63,true);assert.equal(h.hp,h.maxHp-63);
  const e=g.spawn('beetle',h,true);g.damage(e,3,true);
  const pos=[e.id,e.x,e.z,e.hp,e.source];
  g.s.player.z=43;streamEnemies(g.s);assert.equal(g.s.foes.length,0);
  const hp=h.hp;g=reload(g);g.s.player.z=0;streamEnemies(g.s);
  const t=g.s.foes[0];
  assert.deepEqual([t.id,t.x,t.z,t.hp,t.source],pos);
  assert.equal(hp,home(g).hp);assert.equal(home(g).uid,h.uid);
  g.damage(home(g),1e5,true);assert.equal(g.spawn('wing',home(g),true),null);
  assert.equal(sectorClear(g.s,0,0),false);g.damage(t,1e5,true);assert.ok(sectorClear(g.s,0,0));
});

test('manual fire can pick a core in a crowd. Defensive automatic fire only takes mobile threats',()=>{
  const g=new Battle(null,634),p=g.s.player,h=home(g);
  const e=g.spawn('titan',h);Object.assign(e,{x:0,z:-3.9});
  assert.equal(g.nearest(p,13),e);
  g.order('hold');g.updatePlayer(STEP,{...freshInput(),trigger:true});
  assert.equal(p.target,e.id);assert.equal(h.hp,h.maxHp);
  const hp=e.hp;
  p.cd=0;g.updatePlayer(STEP,{...freshInput(),trigger:true,manual:true,yaw:aimTo(p,h)});
  assert.equal(p.target,h.id);assert.ok(h.hp<h.maxHp);assert.equal(e.hp,hp);
  g.damage(e,1e6,true);p.cd=0;g.updatePlayer(STEP,{...freshInput(),trigger:true});
  assert.equal(p.target,-1);g.order('hold');assert.equal(g.nearest(p,13),h);
});

test('armour only opens after releasing a group. Linked cores need both nodes. Air nests launch flyers',()=>{
  const g=new Battle(null,217),s=g.s;
  const shell=sites(s,0,1)[0];assert.equal(shell.variant,'shell');
  Object.assign(s.player,{x:shell.x,z:shell.z+3});
  g.damage(shell,46,true);assert.equal(shell.hp,shell.maxHp);
  for(let j=0;j<92;j++)waveStep(g,STEP);
  assert.ok(shell.released&&shell.open>0);g.damage(shell,46,true);
  assert.equal(shell.hp,shell.maxHp-46);
  const link=sites(s,0,2)[0];assert.equal(link.variant,'link');
  assert.equal(link.nodes.length,2);g.damage(link.nodes[0],1e5,true);g.damage(link,9999,true);
  assert.equal(link.hp,link.maxHp);assert.ok(hiveLocked(link));
  g.damage(link.nodes[1],1e5,true);assert.ok(!hiveLocked(link));g.damage(link,9999,true);assert.ok(link.dead);
  const sky=sites(s,1,0)[1];Object.assign(s.player,{x:sky.x,z:sky.z});
  for(let j=0;j<180;j++)waveStep(g,STEP);
  const air=s.foes.filter(e=>e.source===sky.uid);
  assert.ok(air.length>0);assert.ok(air.every(e=>e.fly>0&&e.h===0&&e.rise>0));
  assert.ok(air.every(e=>e.x===sky.x&&e.z===sky.z));
});

test('death brood leaves the body after its cue, even if the parent mouth has already died',()=>{
  let g=new Battle(null,455),e=g.spawn('demon',home(g));
  e.nest=true;g.damage(home(g),1e4,true);g.damage(e,1e4,true);
  assert.equal(g.s.ops.queued.length,1);
  g=reload(g);tick(g,25);assert.equal(g.s.foes.length,0);assert.equal(g.s.phase,'fight');
  tick(g,17);const larva=g.s.foes[0];assert.equal(larva.kind,'skitter');
  assert.equal(larva.source,e.source);assert.equal(larva.home,e.home);assert.ok(dist2(e,larva)<.01);
  tick(g,300,{trigger:true});assert.equal(g.s.phase,'rest');assert.equal(g.s.world.paid,1);
});

test('neither inactivity nor returning through cleared sectors prints time medals or paid waves',()=>{
  const g=new Battle(null,17),s=g.s;
  g.damage(home(g),1e6,true);waveStep(g,STEP);
  assert.equal(s.phase,'rest');const cash=earned(g.career);
  s.time=479;s.tour.quiet=477;g.account();
  assert.ok(g.career.stats.seconds<4);assert.equal(earned(g.career),cash);
  operations(g,STEP);assert.equal(s.ops.job,null);
  for(let i=0;i<6;i++)for(const h of sites(s,0,i)){
    for(const n of h.nodes)g.damage(n,1e6,true);
    h.open=2;g.damage(h,1e6,true);assert.ok(h.dead);
  }
  s.front.gate=4;s.front.cleared=4;
  assert.equal(hiveGoal(s).i,6);
  assert.equal(g.spawn(),null);
});

test('static radio vents and controlled practice replace field hives in those two modes',()=>{
  const g=new Battle(null,398),s=g.s;
  beginSortie(g,'siege');assert.equal(nearHives(s).length,3);
  for(const h of nearHives(s)){assert.ok(clearSpot(h.x,h.z,.44),h.uid);assert.equal(h.variant,'vent')}
  assert.equal(g.structures().length,0);
  const other=new Battle(null,999);practice(other);
  assert.deepEqual(nearHives(other.s),[]);assert.deepEqual(sources(other.s),[]);
  assert.equal(savedRun(other.s),null);
});

test('bad saved world data is refused and cannot prevent a new campaign',()=>{
  const g=new Battle(null,1);
  const key=zoneKey(g.s.world,0,0);
  for(const corrupt of [w=>w.sites[key][0].hp=null,w=>w.sites[key][0].nodes=[{}],
    w=>w.cuts.a={l:4,x:42,z:2},w=>w.sleep.a=[{x:1,z:0,kind:'missing'}],w=>w.activeQuest={kind:'guard'}]){
    const s=structuredClone(g.s);corrupt(s.world);assert.equal(savedRun(s),null);
  }
  assert.ok(savedRun(g.s));
});

test('one aimed tap still lands after release with every form in a defensive formation',()=>{
  for(const gun of order){
    const g=new Battle(null,97),s=g.s,p=s.player,h=home(g);
    p.z=-7.6;g.order('hold');
    if(!s.forms.includes(gun))s.forms.push(gun);
    g.setBase(gun);
    tick(g,1,{trigger:true,manual:true,yaw:aimTo(p,h)});
    tick(g,70);
    assert.equal(p.shots,1,gun);
    assert.ok(h.hp<h.maxHp,gun);
  }
});

test('distant supplies leave the pickup loop, keep their stable IDs, and cannot be collected twice',()=>{
  let g=new Battle(null,811);
  const crate=g.s.loot[0],id=crate.uid;
  assert.equal(new Battle(null,811).s.loot[0].uid,id);
  g.s.player.z=-155;streamStores(g.s);
  assert.equal(g.s.loot.length,0);
  assert.ok(g.s.world.stores[0].find(a=>a.uid===id));
  g=reload(g);
  Object.assign(g.s.player,{x:crate.x,z:crate.z});
  streamStores(g.s);streamStores(g.s);
  assert.equal(g.s.loot.filter(a=>a.uid===id).length,1);
  g.collect(STEP);assert.ok(g.s.world.taken[id]);assert.ok(g.s.offering);
  g=reload(g);assert.ok(g.chooseAuto());
  for(const z of [-135,crate.z]){
    g.s.player.z=z;streamStores(g.s);
    assert.equal(g.s.loot.filter(a=>a.uid===id).length,0);
  }
  assert.equal(g.drop('gun',crate.x,crate.z,1,0,true,'crate0'),undefined);
  assert.equal(g.s.level,2);
});

test('a sleeping survivor marks its original and current sectors until it is killed',()=>{
  let g=new Battle(null,112);
  const e=g.spawn('beetle',home(g));
  for(const i of [0,1])for(const h of sites(g.s,0,i)){h.open=3;g.damage(h,10000,true)}
  e.z=-24;g.s.player.z=32;streamEnemies(g.s);g=reload(g);
  for(const i of [0,1])assert.ok(!sectorClear(g.s,0,i));
  g.s.player.z=-26;streamEnemies(g.s);
  assert.deepEqual(g.s.world.asleep,{});assert.equal(g.s.foes[0].id,e.id);
  g.damage(g.s.foes[0],1000,true);
  for(const i of [0,1])assert.ok(sectorClear(g.s,0,i));
});

test('a sleeping guardian keeps its lock and marker at the actual retreat position on reload',()=>{
  let g=new Battle(null,192);
  const pit=gatePit(g.s,0),e=g.spawn('bastion',pit,true);
  e.guardian=0;e.x=7;e.z=-34;g.s.front.gate=1;g.s.world.block[0]=0;
  g.s.player.z=20;streamEnemies(g.s);g=reload(g);
  const goal=hiveGoal(g.s);
  assert.deepEqual([goal.id,goal.x,goal.z,goal.kind],[e.id,e.x,e.z,'chief']);
  assert.equal(gatePit(g.s,0).uid,pit.uid);
  g.s.player.z=-23;streamEnemies(g.s);
  assert.deepEqual(g.s.world.dormant,{});assert.equal(g.s.foes[0].id,e.id);
  g.damage(g.s.foes[0],1e5,true);g=reload(g);
  assert.equal(g.s.world.block[0],undefined);assert.equal(gatePit(g.s,0).gate,1);
  assert.equal(g.s.front.cleared,1);
});
