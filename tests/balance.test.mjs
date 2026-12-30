import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Battle,STEP} from '../src/game.js';
import {sites} from '../src/hives.js';
import {beginSortie} from '../src/sorties.js';

const guns=s=>s.loot.filter(l=>l.kind==='gun');
test('the first wave has 18 enemies, with the original two-beetle warning and no extra spawns',()=>{
  const g=new Battle(null,1234),s=g.s,h=sites(s,0,0)[0],times=[];
  assert.equal(s.total,18);
  for(let i=0;i<45/STEP&&s.phase==='fight';i++){
    s.time+=STEP;g.updateWave(STEP);
    for(const e of s.foes){
      assert.equal(e.source,h.uid);times.push(s.time);
    }
    s.foes.length=0;
  }
  assert.equal(h.released,18);assert.equal(times.length,18);
  assert.ok(times[0]>.9&&times[1]-times[0]>.23);
  assert.ok(times[2]-times[1]>4&&times[2]-times[1]<4.5);
  assert.equal(s.phase,'rest');
});

test('four starter weapons, a guaranteed first core and a stable lower chance at subsequent sites',()=>{
  let drops=0;
  for(let seed=0;seed<100;seed++){
    const g=new Battle(null,seed),s=g.s;
    assert.equal(guns(s).length,4);
    g.damage(sites(s,0,0)[0],1e6,true);
    assert.equal(guns(s).length,5);
    const restored=new Battle(structuredClone(s));
    for(let i=0;i<7;i++)restored.rng();
    for(const b of [g,restored]){
      const h=sites(b.s,0,1)[1];
      b.damage(h,1e6,true);b.damage(h,1e6,true);
      assert.ok(h.dead&&b.s.loot.some(l=>l.kind==='bio'));
    }
    const count=guns(s).length-5;
    assert.ok(count===0||count===1);
    assert.equal(guns(restored.s).length,guns(s).length);
    drops+=count;
  }
  assert.ok(drops>=36&&drops<=54,'weapon caches per 100 sites: '+drops);
});

test('shortened waves cannot flood the ground with guns and boss trophies remain guaranteed',()=>{
  const g=new Battle(null,990),s=g.s;
  s.loot=[];s.total=2;
  for(let i=1;i<=32;i++){
    const e=g.spawn('beetle');
    g.damage(e,1e6,true);
    assert.equal(guns(s).length,i===32?1:0);
  }
  g.damage(g.spawn('boss'),1e6,true);
  assert.ok(guns(s).some(l=>l.organ==='boss'));
});

test('field supply is less frequent and siege keeps its separate assault budget',()=>{
  const g=new Battle(null,1990);
  g.s.loot=[];g.nextWave(2);assert.equal(guns(g.s).length,0);
  g.nextWave(3);assert.equal(guns(g.s).length,1);
  g.nextWave(6);assert.equal(guns(g.s).length,1);
  const siege=new Battle(null,1990);
  assert.ok(beginSortie(siege,'siege'));
  assert.equal(siege.s.total,20);assert.equal(guns(siege.s).length,4);
  siege.nextWave(2);assert.equal(guns(siege.s).length,5);
});
