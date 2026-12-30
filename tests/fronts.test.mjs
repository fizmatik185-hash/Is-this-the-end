import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Battle,STEP,freshInput} from '../src/game.js';
import {WIDTH,EDGE,REAR,getBand,laneAt,zoneKey} from '../src/front.js';
import {sites,sectorClear,waveStep} from '../src/hives.js';
import {connected,gateClamp,viaCut,fenceContext,progressFor,section,gap,hardDistance,rectDistance} from '../src/boundaries.js';
import {civilianTick,nearNPC,fortTick,fortAt,wakeForts,crack} from '../src/outposts.js';
import {wildTick,shielded,habitat,footing,inLine,nativeKinds} from '../src/wildlife.js';
import {accept,abandon,claim,contractTick,offer,payouts,taskGoal} from '../src/contracts.js';
import {mount} from '../src/armor.js';
import {profile,earned} from '../src/career.js';
import {resolve,sight,coverDistance} from '../src/field.js';
import {squadHit,reinforce} from '../src/squad.js';
import {savedRun} from '../src/records.js';
import {practice} from '../src/range.js';
import {tools} from '../src/boundaries.js';
import {placeWaymark} from '../src/intel.js';

const openProfile=()=>profile({stats:{copper:300,iron:500}});
function restore(g){
  g.account();const state=savedRun(JSON.parse(JSON.stringify(g.s)));
  assert.ok(state);
  return new Battle(state,0,profile(structuredClone(g.career)));
}
function move(g,x,z){
  Object.assign(g.s.player,{x,z});wakeForts(g);
}
function place(g,l,i){
  const post=fortAt(l,i);
  move(g,post.x,post.z);return g.s.world.posts[zoneKey(g.s.world,l,i)];
}
function hold(g,frames=41,i={}){
  for(let k=0;k<frames;k++){g.s.time+=STEP;g.updatePlayer(STEP,{...freshInput(),...i})}
}

test('lasting tools count the originating front, squad and player once, not guard fire, turrets or practice',()=>{
  const g=new Battle(null,300),s=g.s;
  for(const l of [0,-1]){
    const target=l===0?-1:1,k=tools[target],h=sites(s,l,0)[0];
    assert.equal(k.need,l===0?300:500);
    const kill=(credit)=>{
      const e=g.spawn('beetle',h);e.x=-l*44;
      if(credit==='squad')squadHit(g,e,10000,'medic');else g.damage(e,10000,credit==='hero',false,true,credit);
      g.damage(e,10000,true);
    };
    kill('turret');kill('allied');assert.equal(progressFor(s,target).n,0);
    for(let i=0;i<k.need-1;i++)kill(i%2?'squad':'hero');
    assert.equal(progressFor(s,target).ready,false);
    assert.equal(progressFor(s,target).remaining,1);
    kill('hero');assert.equal(progressFor(s,target).ready,true);assert.equal(g.career.stats[k.stat],k.need);
  }
  g.account();g.account();const copy=restore(g);copy.account();
  const fresh=new Battle(null,631,copy.career);assert.deepEqual(fresh.s.world.cuts,{});
  assert.ok(progressFor(fresh.s,1).ready&&progressFor(fresh.s,-1).ready);
  const before=structuredClone(fresh.career);practice(fresh);
  for(const e of [...fresh.s.foes])fresh.damage(e,1e7,true);
  fresh.account();assert.deepEqual(fresh.career,before);
});

test('unfinished kill counts survive both saving and a fresh run, including the last kill',()=>{
  let g=new Battle(null,13,profile({stats:{copper:298,iron:498}}));
  const kill=lane=>{
    const e=g.spawn('beetle',sites(g.s,lane,0)[0]);
    g.damage(e,10000,true);
  };
  kill(0);kill(-1);
  g=restore(g);g.account();
  g=new Battle(null,24,g.career);
  for(const sign of [-1,1]){
    assert.equal(progressFor(g.s,sign).remaining,1);
    assert.equal(progressFor(g.s,sign).ready,false);
    kill(sign===-1?0:-1);
    assert.equal(progressFor(g.s,sign).ready,true);
    assert.equal(g.career.stats[tools[sign].stat],tools[sign].need);
    g=restore(g);
    assert.equal(progressFor(g.s,sign).remaining,0);
  }
});

test('foot, jump and tank respect copper and iron, including rays, short holds, multiple cuts and return',()=>{
  for(const sign of [-1,1]){
    let g=new Battle(null,44,openProfile());const x=WIDTH*sign;
    move(g,x-1.3*sign,0);
    hold(g,90,{x:sign,jump:true});assert.equal(laneAt(g.s.player.x),0);
    g.s.player.jumpCD=0;mount(g,70);hold(g,77,{x:sign,jump:true});
    assert.equal(laneAt(g.s.player.x),0);
    const a={x:x-4*sign,z:0},b={x:x+4*sign,z:0};
    assert.equal(connected(g.s.world,a,b),false);assert.ok(coverDistance(a.x,0,15,sign,0,8,15,g.s.world)<4.2);
    hold(g,36,{cut:true});hold(g,3);
    assert.equal(gap(g.s.world,sign,0),false);
    hold(g,41,{cut:true});assert.equal(gap(g.s.world,sign,0,1.12),true);
    assert.equal(gap(g.s.world,sign,3.42,1.12),false);
    assert.ok(connected(g.s.world,a,b));
    hold(g,48,{x:sign});assert.equal(laneAt(g.s.player.x),sign);
    hold(g,48,{x:-sign});assert.equal(laneAt(g.s.player.x),0);
    move(g,x-1.45*sign,16);hold(g,41,{cut:true});
    assert.equal(Object.keys(g.s.world.cuts).length,2);g=restore(g);
    assert.ok(gap(g.s.world,sign,16.8));assert.ok(gap(g.s.world,sign,0));
    assert.equal(viaCut(g.s.world,{x:a.x,z:10,r:.46},{x:b.x,z:13}).z,16);
    const seg=section(g.s.world,sign,16);assert.equal(g.s.world.cuts[seg.id].id,seg.id);
    assert.ok(progressFor(g.s,sign).ready);
  }
});

test('cutters alone open both fences at depth and return never pushes the player backwards',()=>{
  for(const sign of [-1,1]){
    let g=new Battle(null,432,openProfile());
    g.s.front.gate=1;
    move(g,sign*(WIDTH-1.31),-80);
    assert.ok(fenceContext(g.s).ready);
    hold(g,41,{cut:true});
    assert.ok(gap(g.s.world,sign,-80,.41));
    hold(g,39,{x:sign});assert.equal(laneAt(g.s.player.x),sign);
    assert.ok(Math.abs(g.s.player.z+80)<.2);
    assert.equal(g.s.world.victories[sign],0);
    for(let i=0;i<20;i++)g.step(STEP,freshInput());
    assert.equal(g.s.world.gates[sign],0,'no remote boss on entry');
    assert.equal(g.s.world.block[sign],undefined);
    g=restore(g);hold(g,45,{x:-sign});
    assert.equal(laneAt(g.s.player.x),0);
    assert.ok(Math.abs(g.s.player.z+80)<.2);
  }
  const g=new Battle(null,432,openProfile()),s=g.s;
  s.world.gates[-1]=1;move(g,-31.6,-80);
  assert.ok(fenceContext(s).returning);hold(g,41,{cut:true});hold(g,39,{x:1});
  assert.equal(laneAt(s.player.x),0);assert.ok(Math.abs(s.player.z+80)<.2);
});

test('the next forward line, rear and outer bounds still apply across the whole map',()=>{
  const g=new Battle(null,432,openProfile()),s=g.s,p=s.player,w=s.world;
  p.x=-85;p.z=80;resolve(p,false,w);assert.ok(p.x>=-EDGE+p.r&&p.z<=REAR);
  w.gates[-1]=1;w.block[-1]=0;
  p.x=31.55;p.z=-165;gateClamp(s,p.x);assert.equal(p.z,-66);
  p.z=-170;hold(g,1);assert.equal(p.z,-66);
  delete w.block[-1];
  for(const x of [-32,1,32]){
    p.x=x;p.z=-165;gateClamp(s,p.x);assert.equal(p.z,-146);
  }
});

test('previous kill totals carry forward, without unlocking a tool at the old thresholds',()=>{
  let g=new Battle(null,3,profile({stats:{copper:25,iron:40}}));
  for(const side of [-1,1]){
    const oldCut=section(g.s.world,side,0);
    g.s.world.cuts[oldCut.id]=oldCut;
    move(g,side*29,-8);const c=fenceContext(g.s);
    assert.ok(!c.ready);assert.equal(c.remaining,side<0?275:460);
    hold(g,65,{cut:true});assert.equal(gap(g.s.world,side,-8),false);
  }
  g=restore(g);
  assert.equal(progressFor(g.s,-1).n,25);assert.equal(progressFor(g.s,1).n,40);
  for(const sign of [-1,1]){
    move(g,sign*(WIDTH+1.2),0);assert.ok(gap(g.s.world,sign,0));
    hold(g,36,{x:-sign});assert.equal(laneAt(g.s.player.x),0);
  }
});

test('fort panels block both shot directions and movement including hovering attackers, and holes persist',()=>{
  let g=new Battle(null,762),post=place(g,0,1);
  const wall=post.walls[1],w=g.s.world;
  const a={x:wall.x-2,z:wall.z,h:0,r:.45},b={...a,x:wall.x+2};
  assert.ok(!sight(a,b,2.2,w)&&!sight(b,a,2.2,w));
  assert.ok(hardDistance(w,a.x,a.z,1,0,4)<2);
  const wing={...a,x:wall.x,h:2.6};
  resolve(wing,true,w);assert.ok(rectDistance(wing.x,wing.z,wall)>.449);
  crack(g,wall,999);assert.ok(connected(w,a,b));
  const gate=post.walls.at(-1);
  assert.equal(gate.open,false);move(g,gate.x,gate.z+.94);
  for(let j=0;j<39;j++)fortTick(g,STEP);
  assert.ok(gate.open);g=restore(g);
  assert.equal(g.s.world.posts[post.id].walls[1].hp,0);
  move(g,0,40);move(g,post.x,post.z);assert.equal(g.s.world.posts[post.id].walls[1].hp,0);
});

test('a turret fires a four-round burst at a visible enemy and preserves battle damage on reload',()=>{
  let g=new Battle(null,973),post=place(g,-1,0);
  const s=g.s,t=s.allies.find(a=>a.post===post.id&&a.kind==='turret');
  assert.ok(t);const e=g.spawn('titan',sites(s,-1,0)[0]);
  e.x=t.x;e.z=t.z-2;e.hp=1000;t.cd=0;t.a=0;
  civilianTick(g,t,STEP);assert.equal(e.hp,1000);assert.ok(Math.abs(t.a)>0);
  let shots=0;
  for(let j=0;j<160;j++){
    t.cd-=STEP;const hp=e.hp;civilianTick(g,t,STEP);
    if(e.hp<hp&&++shots===4)break;
  }
  assert.equal(shots,4);assert.ok(t.cd>1);
  g.hurt(t,71);move(g,26,35);assert.equal(post.turret,t.maxHp-71);
  g=restore(g);move(g,post.x,post.z);
  const u=g.s.allies.find(a=>a.post===post.id&&a.kind==='turret');
  assert.equal(u.hp,t.maxHp-71);g.hurt(u,999);assert.equal(g.s.world.posts[post.id].turret,0);
});

test('guard and fang orders accept turret support without paying cutter or contract progress twice',()=>{
  let g=new Battle(null,974);place(g,0,0);assert.ok(accept(g,'guard'));
  assert.equal(accept(g,'fangs'),false);
  const h=sites(g.s,0,0)[0];
  for(let j=0;j<7;j++){
    const e=g.spawn('beetle',h);
    if(!j)e.z=-37;
    g.damage(e,1e4,false,false,true,'turret');g.damage(e,1e4,true);
    assert.equal(g.s.world.activeQuest.n,j);
  }
  contractTick(g,STEP);assert.equal(progressFor(g.s,-1).n,0);
  assert.ok(claim(g,'hp'));assert.equal(g.s.player.maxHp,134);
  const cash=earned(g.career);g=restore(g);
  assert.equal(claim(g,'hp'),false);assert.equal(accept(g,'guard'),false);assert.equal(earned(g.career),cash);
  assert.ok(accept(g,'fangs'));
  for(let j=0;j<20;j++){
    const e=g.spawn('wing',sites(g.s,0,0)[0]);
    if(j%2)g.damage(e,1000,false,false,true,'turret');else squadHit(g,e,1e3,'gunner');
  }
  contractTick(g,STEP);assert.equal(g.s.world.activeQuest.n,20);
  const before=g.s.player.form;assert.ok(claim(g,'form'));assert.equal(g.s.forms.length,2);assert.equal(g.s.player.form,before);
  assert.ok(g.s.forms.includes('laser'));assert.equal(g.s.tour.missions,2);
});

test('a dead issuer can be replaced. Carry, full squad choice and a new member survive saving',()=>{
  let g=new Battle(null,976);place(g,0,0);reinforce(g,'gunner');reinforce(g,'sapper');
  assert.ok(accept(g,'rescue'));
  const a=nearNPC(g.s),q=g.s.world.activeQuest;
  assert.ok(payouts(g.s,q).find(o=>o.key==='recruit').sub.includes('Заменить'));
  assert.ok(payouts(g.s,q).some(o=>o.key==='hp'));
  move(g,q.x,q.z);g.hurt(a,1e5);assert.equal(g.s.world.posts[a.post].npc,0);
  for(let i=0;i<32;i++)contractTick(g,STEP);
  assert.ok(q.carry);assert.equal(abandon(g),false);g=restore(g);
  assert.ok(g.s.world.activeQuest.carry);const target=taskGoal(g.s);assert.notEqual(target.id,a.post);
  place(g,0,-1);contractTick(g,STEP);assert.ok(claim(g,'recruit'));
  const team=g.s.allies.filter(u=>u.role);
  assert.equal(team.length,3);assert.equal(new Set(team.map(a=>a.role)).size,3);
  assert.ok(team.some(u=>u.callsign));assert.equal(g.s.tour.rescues,1);
  g=restore(g);assert.equal(claim(g,'recruit'),false);
  assert.equal(g.s.tour.missions,1);assert.ok(g.s.world.contracts[q.id]);
});

test('marked nests keep their identities, and an empty post does not require another wave',()=>{
  const g=new Battle(null,3004);place(g,0,0);const s=g.s;
  const h=sites(s,0,0)[0];assert.ok(accept(g,'nests'));
  assert.equal(s.world.activeQuest.marks[0].uid,h.uid);
  g.damage(h,1e6,true);contractTick(g,STEP);
  assert.ok(claim(g,'force'));assert.ok(sectorClear(s,0,0));
  assert.ok(accept(g,'guard'));contractTick(g,STEP);
  assert.ok(s.world.activeQuest.ready);assert.equal(s.foes.length,0);
  assert.ok(claim(g,'hp'));assert.equal(s.spawned,0);
  assert.equal(offer(s,nearNPC(s),'nests'),null);
});

test('terrain effects have a readable grace period, drag, sliding and a tank exception',()=>{
  const g=new Battle(null,48),p=g.s.player;
  for(const kind of ['mud','ice','poison']){
    const pool=[0,1,2,3,4,5].flatMap(i=>getBand(i).pools).find(a=>a.kind===kind);
    Object.assign(p,{x:pool.x,z:pool.z,h:0});assert.equal(habitat(p),kind);
    const i={...freshInput(),x:1};let input=footing(g,p,i,STEP);
    if(kind==='mud')assert.ok(input.x<1);
    if(kind==='ice'){input=footing(g,p,freshInput(),STEP);assert.ok(input.x>0)}
    if(kind==='poison'){
      for(let k=0;k<55;k++)footing(g,p,i,STEP);assert.equal(p.hp,p.maxHp);
      for(let k=0;k<12;k++)footing(g,p,i,STEP);assert.ok(p.hp<p.maxHp);
      mount(g);assert.equal(habitat(p),null);
    }
  }
});

test('all nine new enemies lock a visible attack before damage. Moving aside evades the ice fractures',()=>{
  for(const kind of nativeKinds){
    const g=new Battle(null,853),s=g.s,p=s.player,h=sites(s,0,0)[0];
    const e=g.spawn(kind,h);Object.assign(e,{x:0,z:-2.1,age:2,cd:0,hunter:true});
    assert.ok(wildTick(g,e,STEP),kind);const tell=e.plan;
    assert.ok(tell&&tell.span>.65,kind);assert.equal(p.hp,p.maxHp);
    assert.ok(g.fx.some(m=>m.t==='tell'&&m.kind===kind));
    const first=JSON.stringify([tell.lines,tell.circles]);
    p.x=2.04;wildTick(g,e,STEP);assert.equal(JSON.stringify([tell.lines,tell.circles]),first);
    if(kind==='breaker'){
      assert.equal(tell.lines.length,3);assert.ok(!tell.lines.some(l=>inLine(p,l)));
      wildTick(g,e,tell.span);assert.equal(p.hp,p.maxHp);assert.ok(e.exposed>0);
    }
    if(kind==='matron'){
      assert.ok(shielded(e));for(const n of e.roots)g.damage(n,1e6,true);
      assert.ok(!shielded(e));g.damage(e,1e6,true);g.damage(e,1e6,true);
      assert.equal(e.hp,Math.floor(e.maxHp/2));assert.ok(!e.dead);
      wildTick(g,e,STEP);assert.ok(e.enraged&&shielded(e));
      for(const n of e.roots)g.damage(n,1e6,true);
      g.damage(e,1e6,true);assert.ok(e.dead);
      assert.ok(s.loot.some(a=>a.organ==='matron'));
    }
  }
});

test('an out-of-reach straggler stays alive and does not indefinitely lock the wave',()=>{
  const g=new Battle(null,116),s=g.s,h=sites(s,0,0)[0];
  const e=g.spawn('skitter',h);
  e.x=24;e.z=0;g.damage(h,1e6,true);
  for(let j=0;j<750;j++)waveStep(g,STEP);
  assert.ok(e.stranded);assert.equal(s.phase,'rest');assert.ok(s.foes.includes(e));
  assert.equal(sectorClear(s,0,0),false);g.damage(e,1e6,true);assert.ok(sectorClear(s,0,0));
});

test('the whole waypoint clears the status and weapon panels on a landscape phone',()=>{
  const boxes=[
    {left:12,right:215,top:12,bottom:83},{left:350,right:494,top:12,bottom:80},
    {left:626,right:832,top:12,bottom:64},{left:650,right:832,top:87,bottom:135},
    {left:665,right:720,top:192,bottom:254}
  ];
  for(const [x,y,tx] of [[292,76,100],[490,69,108],[720,110,111],[684,216,47],[28,110,82]]){
    const p=placeWaymark(x,y,844,390,11,tx,boxes);
    assert.ok(p.left>=0&&p.right<=844&&p.top>=0&&p.bottom<=390);
    for(const b of boxes)assert.ok(p.left>b.right||p.right<b.left||p.top>b.bottom||p.bottom<b.top);
  }
});
