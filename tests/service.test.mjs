import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Battle,freshInput,STEP} from '../src/game.js';
import {order,autoIndex,ordinary} from '../src/catalog.js';
import {profile,skills,skins,anomalies,medals,buy,wallet,earned,account,allowed,rareChance,medalsWon,rareCard} from '../src/career.js';
import {active,available,reinforce,tickPartner,tickUnit,radioTime,radioDelay,squadHit} from '../src/squad.js';
import {savedRun} from '../src/records.js';
import {practice,rangeLoadout,lanes,resetLane} from '../src/range.js';
import {toggleGene,holdTime,mutate,blade,jumpHole,landBrood,mutationKill,slowed} from '../src/mutations.js';
import {checkStrikes} from '../src/campaign.js';

const copy=x=>JSON.parse(JSON.stringify(x));
const resume=g=>{
  const snapshot=savedRun(copy(g.s));assert.ok(snapshot);
  return new Battle(snapshot,0,profile(copy(g.career)));
};
function careerWithEverything(){
  const c=profile();
  for(const m of medals)c.stats[m.stat]=Math.max(c.stats[m.stat],m.n);
  return c;
}
test('career rewards cover every new skin and every gene exactly once',()=>{
  assert.equal(medals.length,31);
  assert.equal(Object.keys(skins).length,24);
  assert.equal(new Set(medals.map(m=>m.id)).size,medals.length);
  const fresh=profile(),veteran=careerWithEverything();
  assert.equal(medalsWon(veteran).length,medals.length);
  for(const [category,set] of [['skin',skins],['mutation',anomalies]]){
    for(const k of Object.keys(set)){
      const free=category==='skin'&&['field','tanker','scout'].includes(k);
      assert.equal(allowed(fresh,category,k),free);
      assert.ok(allowed(veteran,category,k));
      assert.equal(medals.filter(m=>m[category]===k).length,free?0:1);
    }
  }
  assert.equal(profile({partner:'__proto__',skin:'swarm'}).skin,'field');
  assert.equal(profile({partner:'__proto__'}).partner,'medic');
  assert.equal(profile({stats:{kills:18},skin:null}).skin,'field');
});
test('career totals survive either order of local saves without duplicate rewards',()=>{
  const g=new Battle(null,84),s=g.s;
  s.kills=50;s.front.rescued=1;s.front.best=212.7;s.peak=9;s.tour.cleared=1;s.tour.missions=1;
  account(g);const c=copy(g.career);
  assert.equal(earned(c),2+2+2+6+4*3);
  assert.equal(s.tour.paid,earned(c));
  for(let n=0;n<4;n++)account(g);
  assert.deepEqual(g.career,c);
  const stale=new Battle(copy(s),0,profile());
  account(stale);assert.deepEqual(stale.career,c);
  const next=resume(g);next.s.kills+=27;next.s.phase='dead';
  account(next);account(next);
  assert.equal(next.career.stats.kills,77);
  assert.equal(next.career.stats.runs,1);
  const other=new Battle(null,88,next.career);
  other.s.kills=24;account(other);
  assert.equal(other.career.stats.kills,101);
  assert.equal(other.s.tour.paid,1);
  assert.equal(other.career.stats.best,212);
});
test('tuition never overdraws and ranks are frozen for an existing run',()=>{
  const c=profile();assert.equal(buy(c,'body'),false);
  c.stats.clears=1;
  assert.equal(wallet(c),5);assert.ok(buy(c,'body'));assert.equal(wallet(c),0);
  assert.equal(buy(c,'__proto__'),false);assert.equal(buy(c,'body'),false);
  const g=new Battle(null,7,c);
  c.stats.kills=60000;
  for(const k in skills){
    while(buy(c,k)){}
    assert.equal(c.ranks[k],skills[k].max);assert.equal(buy(c,k),false);
  }
  c.partner='gunner';c.skin='snow';
  const old=resume(g);
  assert.equal(old.s.player.maxHp,118);assert.equal(old.s.tour.ranks.body,1);
  assert.ok(available(old.s,'medic'));
  const h=new Battle(null,7,c),p=h.s.player;
  assert.equal(p.hp,150);assert.equal(p.stats.force,25);assert.equal(p.stats.pull,1.6);
  assert.equal(p.skin,'snow');assert.equal(radioDelay(h.s),16);
  assert.equal(available(h.s,'gunner').maxHp,235);
  assert.ok(Math.abs(rareChance(h.s,3)-.082)<1e-8);
});
test('legacy V2 saves retain HP, weapon, loot choice and achievements from the previous best',()=>{
  const g=new Battle(null,95),s=g.s;
  g.open(2,'Оружие');s.player.hp=38;s.peak=7;s.wave=4;
  const old=copy(s);
  for(const key of ['ops','unit','tour'])delete old[key];
  old.allies=old.allies.filter(a=>!a.role);delete old.player.skin;
  const c=profile({ranks:{body:5},partner:'sapper'},{wave:6,distance:245});
  const h=new Battle(savedRun(old),0,c);
  assert.ok(available(h.s,'sapper'));assert.equal(h.s.player.hp,38);
  assert.equal(h.s.player.maxHp,110);assert.deepEqual(h.s.offering,s.offering);
  assert.ok(h.s.tour.medals.includes('depth'));assert.equal(h.s.tour.ranks.body,0);
  assert.ok(h.choose(0));assert.ok(savedRun(copy(h.s)));
});
test('bad squad, mission, ride, medal or mutation data cannot break startup',()=>{
  const g=new Battle(null,19);
  const bad=[s=>s.unit.mines.push(null),s=>s.ops.intercept='toString',s=>s.tour.ability.ghosts=[{}],
    s=>s.tour.news.push('unknown'),s=>s.tour.ranks.radio=-1,s=>s.ops.job={id:'towers',x:0,z:2},
    s=>s.player.ride={},s=>s.tour.genes.push('fake'),s=>delete s.tour.base.kills,
    s=>s.sortie={id:'raid',x:0,z:2,goal:4},s=>s.allies.find(a=>a.role).role='constructor'];
  for(const change of bad){const s=copy(g.s);change(s);assert.equal(savedRun(s),null,change.toString())}
});
test('a locked gene cannot drop, bad luck has a ceiling, and refreshing never loses a rare card',()=>{
  const g=new Battle(null,69),s=g.s;s.level=3;s.rerolls=3;
  for(let i=0;i<24;i++){g.open(1,'Оружие');assert.ok(!s.offering.some(c=>c.rare));s.offering=null}
  s.kills=12;account(g);
  const unlucky={s,rng:()=>.99999};
  for(let i=0;i<19;i++){
    const cards=[];
    rareCard(unlucky,cards,0,null);
    assert.equal(cards.length,0);
  }
  assert.equal(s.tour.pity,19);
  g.open(3,'Трофей');
  assert.equal(s.offering[2].key,'orbit');assert.equal(autoIndex(s),2);
  for(let j=0;j<3;j++){assert.ok(g.reroll());assert.equal(s.offering[2].key,'orbit')}
  const h=resume(g);assert.equal(ordinary(h.s),false);
  assert.ok(h.choose(2));assert.deepEqual(h.s.tour.genes,['orbit']);
  h.s.tour.guarantee=true;h.open(3,'Оружие');
  assert.ok(!h.s.offering.some(c=>c.rare));
  assert.equal(ordinary({offering:[{key:'force'}]}),true);
  assert.equal(ordinary({offering:[{key:'force'}],organ:'boss'}),false);
});
test('orders use one radio, field medicine revives, and SOS can recall an empty squad',()=>{
  let g=new Battle(null,70);
  const u=reinforce(g,'gunner');reinforce(g,'sapper');reinforce(g);
  assert.equal(g.s.allies.filter(active).length,3);
  assert.ok(g.order('hold'));assert.ok(g.s.unit.anchor);assert.ok(g.order('hold'));
  assert.equal(g.s.tour.orders,0);
  u.shield=0;g.hurt(u,1e6);assert.equal(u.down,18);
  assert.ok(!g.order('gunner'));g.s.player.hp=15;
  assert.ok(g.order('medic'));assert.ok(g.s.player.hp>=61);assert.equal(u.down,0);
  assert.equal(g.s.tour.rescues,1);assert.equal(radioTime(g.s),24);
  assert.ok(!g.order('sapper'));g=resume(g);assert.equal(radioTime(g.s),24);
  g.spawn('beetle');
  g.s.time=25;assert.ok(g.order('gunner'));assert.equal(g.s.unit.barrage,34);
  assert.ok(g.s.foes.every(e=>e.stun>0));
  g.s.time=50;assert.ok(g.order('sapper'));
  const shots=g.s.strikes.filter(z=>z.sapper);assert.equal(shots.length,5);
  checkStrikes(g,2);assert.ok(g.s.tour.team>0);
  g.s.time=80;g.s.allies=[];assert.ok(g.order('sos'));assert.equal(g.s.allies.filter(active).length,1);
});
test('the player can save a wounded partner by contact, or lose one after 18 seconds',()=>{
  const g=new Battle(null,4),s=g.s,a=available(s,'medic');s.time=4;
  g.hurt(a,9999);a.x=0;a.z=0;tickPartner(g,a,STEP);
  assert.equal(s.tour.rescues,1);assert.ok(a.hp>0);
  s.time+=5;a.x=6;g.hurt(a,9999);tickPartner(g,a,18.1);
  assert.ok(a.dead);assert.equal(s.tour.rescues,1);
  const b=reinforce(g,'sapper');s.time+=8;tickPartner(g,b,STEP);
  assert.equal(s.unit.mines.length,1);
  const e=g.spawn('beetle');Object.assign(e,{x:b.x,z:b.z});
  tickUnit(g,STEP);assert.ok(e.dead);assert.equal(b.kills,1);
  squadHit(g,e,999,'sapper');assert.equal(b.kills,1);
});
test('sun, ghosts, a delayed jaw, time release and a jump brood affect the actual fight',()=>{
  const g=new Battle(null,2),s=g.s,p=s.player,a=s.tour.ability;
  s.tour.genes=['ghosts','sun','maw','time','spring','orbit','mirror'];
  const e=g.spawn('beetle');s.kills=60;mutationKill(g,e);
  assert.ok(a.sun>0&&a.ghosts.length&&a.mouths.length);
  jumpHole(g,p);assert.equal(s.zones.length,1);landBrood(g);assert.equal(s.shots.length,8);
  p.focus=2;holdTime(g,p);assert.equal(slowed(s),false);
  p.focus=3;holdTime(g,p);assert.equal(slowed(s),true);
  s.time=3;assert.equal(slowed(s),false);holdTime(g,p);assert.equal(slowed(s),false);
  Object.assign(e,blade(p,s.time,0));
  const hp=e.hp;g.projectile(p,0,1,4,5,'venom',p);
  mutate(g);
  assert.ok(e.hp<hp);assert.equal(a.mouths.length,0);
  assert.ok(!s.shots.some(b=>b.kind==='venom'));
  assert.ok(s.shots.some(b=>b.kind==='hive'));
});
test('all ten mutations and all sixteen forms can coexist in every range lane, without paying rewards',()=>{
  const g=new Battle(null,929),s=g.s,pristine=copy(g.career);
  assert.equal(toggleGene(g,'time'),false);
  practice(g);rangeLoadout(g,order,'rift');
  for(const k in anomalies)assert.ok(toggleGene(g,k));
  assert.equal(s.tour.genes.length,10);assert.equal(s.forms.length,16);
  for(let lane=0;lane<lanes.length;lane++){
    resetLane(g,lane);
    for(let n=0;n<280;n++){
      g.step(STEP,{...freshInput(),trigger:n<213,jump:n===0});
      g.fx.length=0;
    }
    assert.ok(Number.isFinite(s.range.total)&&s.range.total>0);
    assert.ok(s.shots.every(b=>Number.isFinite(b.damage)));
    assert.ok(s.tour.ability.slow>0);
    account(g);assert.deepEqual(g.career,pristine);assert.equal(savedRun(s),null);
  }
});
