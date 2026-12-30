import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Battle,STEP} from '../src/game.js';
import {fortTick} from '../src/outposts.js';
import {clearSpot,dist2,routeAround,tankGap} from '../src/field.js';
import {section} from '../src/boundaries.js';
import {laneAt} from '../src/front.js';
import {downed,reinforce,revive} from '../src/squad.js';
import {formation} from '../src/infantry.js';

function advance(g,t,check=()=>{}){
  for(let i=0;i<t/STEP;i++){
    g.s.time+=STEP;g.updateAllies(STEP);check();
  }
}
function pair(){
  const g=new Battle(null,1234);g.s.allies=[];
  const a=reinforce(g,'medic',true);
  return {g,s:g.s,a,p:g.s.player};
}
test('every garrison patrol moves on short circuits and keeps its feet in sync',()=>{
  const radii=new Set();
  for(const depth of [39,0,-40,-80,-120,-160]){
    const g=new Battle(null,1234),s=g.s;s.player.z=depth;
    g.nextWave(2);fortTick(g,STEP);
    const samples=s.allies.filter(a=>a.key&&a.kind==='soldier').map(a=>({a,x:a.x,z:a.z,meters:0,idle:0}));
    advance(g,5,()=>{
      for(const b of samples){
        const a=b.a,d=Math.sqrt(dist2(a,b));
        radii.add(a.travel);
        assert.ok(d<.06,a.key+' jumped '+d);
        if(d<.0001)assert.equal(a.motion,0);
        b.x=a.x;b.z=a.z;b.meters+=d;b.idle=d<.0001?b.idle+1:0;
        assert.ok(b.idle<30,a.key+' stopped');
      }
    });
    for(const b of samples)assert.ok(b.meters>.6,b.a.key+' barely moved');
  }
  for(const r of [.32,.46,.66,1.1])assert.ok(radii.has(r));
});

test('a following medic can go around the full tank hull without leaving phantom cover',()=>{
  const {g,s,a,p}=pair();
  Object.assign(a,{x:-4.5,z:0});Object.assign(p,{x:6.13,z:-1.04});
  const dest=formation(s,a),before=routeAround(a,dest,s.world);
  const tank=Object.assign(g.ally('tank',0,0),{travel:0,baseAngle:0,a:0});
  const detour=routeAround(a,dest,s.world,s.allies);
  assert.notDeepEqual(detour,before);
  assert.deepEqual(routeAround(a,dest,s.world),before);
  let side=0;
  advance(g,4,()=>{
    side=Math.max(Math.abs(a.z),side);
    assert.ok(tankGap(a.x,a.z,tank)>=a.r-.001);
  });
  assert.ok(side>2.5&&dist2(a,dest)<.1**2);
  assert.equal(a.motion,0);
  s.unit.anchor={x:1.63,z:-1.04};
  const alternative=formation(s,a);
  assert.ok(tankGap(alternative.x,alternative.z,tank)>=a.r);
  advance(g,3);
  assert.ok(dist2(a,alternative)<.1**2);
  assert.deepEqual(s.unit.anchor,{x:1.63,z:-1.04});
});

test('a soldier waits for a real cut, then follows through it and back',()=>{
  const {g,s,a,p}=pair();
  Object.assign(a,{x:-27,z:6});Object.assign(p,{x:-37,z:1});
  advance(g,1);assert.equal(laneAt(a.x),0);assert.equal(a.motion,0);
  const hole=section(s.world,-1,0);
  s.world.cuts[hole.id]=hole;s.world.nav++;
  let last=a.x;
  const check=()=>{
    if(laneAt(a.x)!==laneAt(last))assert.ok(Math.abs(a.z)<3.5);
    assert.ok(Math.hypot(a.x-last)<.23);last=a.x;
  };
  advance(g,4,check);assert.equal(laneAt(a.x),-1);
  p.x=-23;advance(g,4,check);assert.equal(laneAt(a.x),0);
  assert.ok(dist2(a,formation(s,a))<.1**2);
});

test('hold and wounded states stop intentionally and following resumes on release',()=>{
  const {g,s,a,p}=pair();
  assert.ok(g.order('hold'));advance(g,1);
  const at={x:a.x,z:a.z};
  p.x=6;advance(g,1);assert.equal(dist2(a,at),0);assert.equal(a.motion,0);
  assert.ok(g.order('hold'));downed(g,a);advance(g,1);
  assert.equal(dist2(a,at),0);
  revive(g,a);advance(g,3);
  assert.ok(dist2(a,formation(s,a))<.1**2&&clearSpot(a.x,a.z,a.r,s.world));
});
