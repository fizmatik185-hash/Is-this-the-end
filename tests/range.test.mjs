import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Battle,STEP,freshInput} from '../src/game.js';
import {lanes,practice,rangeLoadout,resetLane,togglePart} from '../src/range.js';
import {order,weapons,prioritize,wanted,autoIndex} from '../src/catalog.js';
import {arkTick,breakShield} from '../src/ark.js';
import {chiefs,unlockAt} from '../src/front.js';
import {recipes} from '../src/reactions.js';
import {personalBest,savedRun} from '../src/records.js';

function create(){
  const g=new Battle(null,313);
  practice(g);
  return g;
}
function simulate(g,n,fire=false){
  const input={...freshInput(),trigger:fire};
  for(let j=0;j<n;j++){
    g.step(STEP,input);g.fx.length=0;
  }
}
test('workbench does not edit a live campaign',()=>{
  const g=new Battle(null,821),s=g.s,before=structuredClone(s);
  assert.equal(rangeLoadout(g,order,'flame'),false);
  assert.equal(resetLane(g,3),false);
  assert.equal(togglePart(g,'laser',false),false);
  assert.deepEqual(s,before);
  const h=create();
  assert.equal(savedRun(h.s),null);
  assert.equal(prioritize(h.s,1),false);
});
test('range accepts every loadout, detaches the current lead and keeps the starter',()=>{
  const g=create(),s=g.s;
  assert.deepEqual(s.forms,['rifle','laser','flame']);
  assert.ok(g.stats.range>11);
  assert.equal(rangeLoadout(g,['fake'],'fake'),false);
  assert.equal(rangeLoadout(g,undefined,'rifle'),false);
  assert.equal(rangeLoadout(g,['rifle','constructor'],'rifle'),false);
  assert.ok(rangeLoadout(g,order,'cannon'));
  assert.deepEqual(s.forms,order);
  assert.equal(g.stats.damage,weapons.cannon.damage);
  assert.ok(togglePart(g,'cannon',true));assert.equal(s.player.form,'rift');
  assert.ok(togglePart(g,'cannon'));assert.ok(togglePart(g,'cannon'));
  assert.equal(s.forms.length,order.length);
  for(const k of order.slice(1))assert.ok(togglePart(g,k,true));
  assert.equal(togglePart(g,'rifle',true),false);
  assert.deepEqual(s.forms,['rifle']);assert.equal(s.player.form,'rifle');
  for(const k of order){
    assert.ok(practice(g,k));assert.equal(g.s.player.form,k);
    simulate(g,100,true);
    assert.ok(g.s.range.total>0,'can fire '+k);
    assert.ok(!g.s.offering);
  }
});
test('damage meter samples two seconds of real damage without overkill',()=>{
  const g=create(),s=g.s,r=s.range;
  g.damage(s.foes[0],223,true);simulate(g,1);
  assert.equal(r.dps,112);
  g.damage(s.foes[0],200,false);simulate(g,119);assert.equal(r.total,223);
  simulate(g,1);assert.equal(r.dps,0);
  g.damage(s.foes[0],90000,true);simulate(g,1);
  assert.equal(r.total,6800);assert.equal(r.dps,Math.round((6800-223)/2));
  assert.equal(s.loot.length,0);
  resetLane(g,1);assert.equal(s.range.total,0);assert.equal(s.range.dps,0);
});
test('swarm, all bosses and dummies respawn and cannot kill the tester or drop trophies',()=>{
  const g=create(),s=g.s;
  for(let n=1;n<=lanes.length;n++){
    const lane=n%lanes.length;
    assert.ok(resetLane(g,n));assert.equal(s.range.lane,lane);
    assert.equal(s.foes.length,lane===0?8:lane===1?12:1);
    if(lane>=2)assert.equal(s.foes[0].kind,chiefs[lane-2]);
    const lastId=s.foes.at(-1).id;
    g.hurt(s.player,1e6);assert.equal(s.phase,'fight');assert.equal(s.player.hp,s.player.maxHp);
    for(let e of s.foes){
      if(e.kind==='ark'){
        for(let i=1;i<=e.stage;i++){
          assert.equal(e.phase,i);assert.ok(e.screen);
          breakShield(g,e);g.damage(e,1e6,true);
          if(!e.dead)arkTick(g,e,STEP);
        }
      }else if(e.kind==='matron'){
        for(const node of e.roots)g.damage(node,1e6,true);
        g.damage(e,1e6,true);assert.ok(!e.dead);
        simulate(g,1);assert.ok(e.enraged);
        for(const node of e.roots)g.damage(node,1e6,true);
        g.damage(e,1e6,true);
      }else g.damage(e,1e6,true);
      assert.ok(e.dead);
    }
    assert.deepEqual(s.loot,[]);
    simulate(g,92);
    assert.ok(s.foes[0].id>lastId);
    assert.equal(s.wave,1);
    assert.equal(s.foes.length,s.total);assert.equal(s.spawned,s.total);
  }
});
test('all sixteen together in practice keep live damage, effects and counters finite',()=>{
  const g=create(),s=g.s;
  assert.ok(rangeLoadout(g,order,'flame'));
  for(let lane=0;lane<lanes.length;lane++){
    resetLane(g,lane);
    simulate(g,900,true);
    assert.ok(s.range.total>0&&Number.isFinite(s.range.dps));
    assert.equal(s.offering,null);assert.equal(s.phase,'fight');
    assert.equal(s.front.best,0);assert.equal(s.allies.length,0);assert.equal(s.loot.length,0);
    assert.ok(s.shots.length<50&&s.zones.length<15);
  }
});
test('each selected recipe can be assembled from two actual offers and is released on completion',()=>{
  for(const pair of recipes){
    const g=new Battle(null,119),s=g.s;
    assert.ok(prioritize(s,pair.id));
    const first=wanted(s);
    assert.ok([pair.a,pair.b].includes(first));
    for(let i=0;i<2;i++){
      const key=wanted(s),threshold=unlockAt[weapons[key].wave-1];
      s.front.best=threshold;
      g.open(1,'Пост');
      if(i===0)g.reroll();
      assert.equal(s.offering[0].key,key);
      assert.equal(s.offering[0].goal,true);
      assert.equal(autoIndex(s),0);assert.ok(g.chooseAuto());
    }
    assert.ok(s.forms.includes(pair.a)&&s.forms.includes(pair.b));
    assert.equal(s.prefer,null);assert.equal(wanted(s),null);
    assert.equal(prioritize(s,pair.id),false);
    assert.ok(g.fx.some(e=>e.t==='notice'&&e.text.startsWith(pair.name)));
  }
});
test('a selected recipe waits for its unlock, survives a save and allows urgent healing',()=>{
  const g=new Battle(null,220),s=g.s;
  assert.ok(prioritize(s,0));assert.equal(wanted(s),'flame');
  assert.equal(prioritize(s,999),false);
  g.open(3,'Оружие');
  assert.ok(!s.offering.some(c=>c.goal||['laser','flame'].includes(c.key)));
  assert.ok(g.chooseAuto());
  const resumed=new Battle(savedRun(JSON.parse(JSON.stringify(s))));
  assert.equal(resumed.s.prefer,0);
  resumed.s.wave=2;resumed.s.player.hp=1;
  resumed.open(2,'Оружие');
  assert.equal(resumed.s.offering[0].key,'flame');
  assert.equal(resumed.s.offering[autoIndex(resumed.s)].key,'hp');
  assert.ok(resumed.chooseAuto());
  assert.equal(wanted(resumed.s),'flame');
  assert.ok(prioritize(resumed.s,0));
  assert.equal(wanted(resumed.s),null);
});
test('invalid data cannot turn a broken save into a broken title screen',()=>{
  const g=new Battle(null,111);
  for(const invalid of [null,42,[],{player:{form:'triple'}},{...g.s,loot:{}},
    {...g.s,phase:'dead'},{...g.s,allies:[null]},{...g.s,offering:[{}]}])assert.equal(savedRun(invalid),null);
  g.s.player.form='__proto__';assert.equal(savedRun(g.s),null);
  assert.deepEqual(personalBest({wave:'four',score:540,forms:['rifle','laser','laser','fake']}),
    {score:540,wave:0,distance:0,forms:['rifle','laser']});
  assert.deepEqual(personalBest(null).forms,['rifle']);
});
test('legacy peak and a pre-front save can be restored at the upgrade screen',()=>{
  const g=new Battle(null,162);
  g.open(1,'Оружие найдено');
  const old=structuredClone(g.s);
  delete old.player.organs;delete old.front;delete old.player.stats.fusion;
  delete old.player.levels.fusion;delete old.player.clocks;
  const saved=savedRun(old);assert.ok(saved);
  const resumed=new Battle(saved);
  assert.equal(resumed.s.front.rev,2);
  assert.ok(resumed.choose(0));assert.equal(resumed.s.player.stats.fusion,0);
  simulate(resumed,100,true);assert.ok(savedRun(resumed.s));
  assert.deepEqual(personalBest({score:1420,wave:3,forms:['rifle','laser']}),
    {score:1420,wave:3,distance:0,forms:['rifle','laser']});
});
