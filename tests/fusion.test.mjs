import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Battle,STEP,freshInput} from '../src/game.js';
import {weapons,order,calculate,pickOffers,boosts} from '../src/catalog.js';
import {hybridName,grafts,install} from '../src/fusion.js';
import {recipes,reaction} from '../src/reactions.js';
import {rubble} from '../src/field.js';

function lab(base='rifle',forms=[]){
  const g=new Battle(null,819),s=g.s;
  s.allies=[];s.foes=[];s.loot=[];s.total=555;s.spawnCD=1000;s.artillery=1000;
  s.forms=forms.slice();s.player.form=base;g.stats=install(s);
  g.fx=[];
  return g;
}
function dummy(g,z=2,x=0,kind='beetle'){
  const e=g.spawn(kind);
  Object.assign(e,{x,z,hp:1e6,maxHp:1e6,age:1,cd:999,speed:0,chargeCD:999,roar:999});
  return e;
}
function run(g,ticks=1,trigger=true,input={}){
  const i={...freshInput(),trigger,...input};
  for(let j=0;j<ticks;j++)g.step(STEP,i);
}
test('every attainable set of forms offers exactly three valid, distinct choices',()=>{
  const g=lab(),s=g.s,p=s.player;s.wave=10;s.level=50;p.hp=1;
  for(const [k,v] of Object.entries(boosts))p.levels[k]=v.cap||10;
  assert.equal(order[0],'rifle');
  assert.equal(order.length,16);
  for(let mask=0;mask<2**(order.length-1);mask++){
    s.forms=order.filter((k,i)=>i===0||mask&(1<<(i-1)));
    p.form=s.forms.at(-1);
    assert.ok(hybridName(p.form,s.forms));
    const stats=calculate(p,s.forms);
    assert.ok(stats.range>0&&stats.aimRange>=stats.range);
    const cards=pickOffers(s,mask%4,g.rng);
    assert.equal(new Set(cards.map(c=>c.key)).size,3);
    assert.ok(cards.some(o=>o.key==='hp'));
    for(const c of cards)assert.ok(c.form?!s.forms.includes(c.key)&&!!weapons[c.key]:Number.isFinite(c.bonus));
  }
});
test('both leads of all 120 pairs can fire and stack in either acquisition order',()=>{
  let cases=0;
  for(const k of order)for(const other of order){
    if(k===other)continue;
    const g=lab(k,[other]),s=g.s,p=s.player;
    assert.ok(grafts[other]);
    const e=dummy(g,2);
    run(g,55);
    assert.ok(e.hp<e.maxHp&&Number.isFinite(e.hp),k+' '+other);
    if(other!=='triple'&&other!=='rifle')assert.ok(p.clocks[other]>0,k+' '+other);
    const acquired=s.forms.slice(),cooldown=p.cd;
    assert.ok(g.setBase(other));
    assert.equal(p.cd,cooldown);assert.deepEqual(s.forms,acquired);
    run(g,65);
    assert.ok(g.fx.some(v=>v.t==='fire'&&v.kind===other));
    assert.equal(s.forms.length,k==='rifle'||other==='rifle'?2:3);
    cases++;
  }
  assert.equal(cases,240);
});
test('ordinary choices can assemble all 16, then change the barrel without losing upgrades or time',()=>{
  const g=lab();g.nextWave(7);
  const s=g.s,p=s.player;assert.equal(g.setBase('rift'),false);
  for(let n=1;n<order.length;n++){
    g.open(3,'Пост');
    const i=s.offering.findIndex(c=>c.form);
    assert.ok(i>=0);
    assert.equal(g.setBase('rifle'),false);
    assert.ok(g.choose(i));
    assert.equal(s.forms.length,n+1);
    assert.equal(new Set(s.forms).size,n+1);
  }
  assert.equal(hybridName(p.form,s.forms),'Полный симбиоз');
  g.open(2,'Оружие');assert.ok(s.offering.every(c=>!c.form));assert.ok(g.choose(0));
  const before=structuredClone(p.stats);
  for(const k of order)assert.ok(g.setBase(k));
  assert.deepEqual(p.stats,before);assert.equal(s.time,0);
  assert.equal(s.level,17);
  assert.ok(g.setBase('cannon'));s.allies=[];s.loot=[];s.spawnCD=900;
  dummy(g);
  run(g,30);
  const saved=JSON.parse(JSON.stringify(g.s)),copy=new Battle(structuredClone(saved));
  assert.deepEqual(copy.s.forms,s.forms);
  assert.equal(copy.s.player.form,'cannon');
  assert.deepEqual(copy.s.player.clocks,p.clocks);
  run(copy,77);run(g,77);
  assert.deepEqual(JSON.parse(JSON.stringify(copy.s)),JSON.parse(JSON.stringify(s)));
});
test('both directions of the laser and flame mix have piercing rays and a longer incendiary cone',()=>{
  for(const [a,b] of [['flame','laser'],['laser','flame']]){
    const g=lab(a,[b]);
    assert.equal(hybridName(a,g.s.forms),'Лазерный огнемёт');
    const targets=[8.2,9.36,10.59].map(z=>dummy(g,z));
    run(g);
    assert.ok(g.fx.some(e=>e.t==='flame'&&e.laser&&e.range>11));
    assert.ok(g.fx.filter(e=>e.t==='ray'&&e.style==='laser').length>=3);
    assert.ok(targets.every(t=>t.hp<t.maxHp&&t.burn>2));
    const before=targets.map(e=>e.hp);run(g,30,false);
    assert.ok(targets.every((t,i)=>t.hp<before[i]));
  }
});
test('the jaw and laser cannon heal on contact and hit a group with a shell in both orders',()=>{
  for(const [a,b] of [['bite','cannon'],['cannon','bite']]){
    const g=lab(a,[b]),p=g.s.player;p.hp=57;
    assert.equal(hybridName(a,g.s.forms),'Лазерная кусака');
    dummy(g,1.57);const other=dummy(g,2.2,2.4);
    run(g,7);
    assert.ok(g.fx.some(e=>e.t==='bite')&&p.hp>57);
    assert.ok(g.fx.some(e=>e.t==='blast'&&e.style==='cannon'));
    assert.ok(other.hp<other.maxHp);
  }
});
test('an auxiliary beam can aim past a short barrel. A drag keeps its direction',()=>{
  const g=lab('bite',['beam']),p=g.s.player,t=dummy(g,15.76);
  run(g);
  assert.equal(p.target,t.id);assert.ok(t.hp<t.maxHp);
  run(g,15,true,{manual:true,yaw:Math.PI*.5});assert.equal(p.target,-1);assert.equal(p.a,Math.PI*.5);
});
test('the returning saw hits once per pass, including on the way home',()=>{
  const g=lab('saw'),e=dummy(g,4.1);
  run(g);run(g,30,false);
  const first=e.maxHp-e.hp;assert.ok(first>0);
  run(g,68,false);
  assert.equal(e.maxHp-e.hp,first*2);
  assert.equal(g.s.shots.length,0);
});
test('frost slows on hit and freezes on three, harpoon pulls non-bosses only',()=>{
  const g=lab('frost'),e=dummy(g,4);
  run(g);assert.ok(e.chill>0);assert.ok(e.stun<=0);
  run(g,24);assert.ok(e.stun>0);
  for(const kind of ['beetle','queen']){
    const g=lab('harpoon'),e=dummy(g,7,0,kind);run(g,20);
    assert.ok(kind==='queen'?e.z===7:e.z<2);
  }
});
test('acid marks increase incoming damage. The orbiting eye works without holding the trigger',()=>{
  const g=lab('bile'),e=dummy(g,3);
  run(g);run(g,22,false);
  assert.ok(e.corrosion>0&&g.s.zones.some(z=>z.kind==='bile'));
  const hp=e.hp;g.damage(e,100,true);
  assert.ok(hp-e.hp>=123);
  const a=lab('rifle',['watch']),b=dummy(a,3.6,1);
  run(a,10,false);assert.ok(b.hp<b.maxHp);
  assert.equal(a.s.player.shots,0);
});
test('bone rain aims beyond a bunker and hits with a delay. The rifle cannot do this alone',()=>{
  const o=rubble.find(u=>u.kind==='bunker');
  for(const forms of [[],['mortar']]){
    const g=lab('rifle',forms),p=g.s.player;
    p.x=o.x;p.z=o.z-3.2;
    // The teleport must not wake the garrison in this single-weapon test.
    g.s.front.wakeX=p.x;g.s.front.wakeZ=p.z;
    const e=dummy(g,o.z+3.2,o.x);
    run(g);
    if(forms.length)assert.equal(p.target,e.id);
    else assert.ok(g.targets().some(h=>h.structure&&h.id===p.target),'visible nest beats a hidden creature');
    assert.equal(e.hp,e.maxHp);
    run(g,48,false);assert.equal(e.hp<e.maxHp,!!forms.length);
  }
});
test('the full hybrid uses every secondary clock and cannot recursively multiply projectiles',()=>{
  for(const base of ['saw','rift','bile','beam','hive']){
    const g=lab(base,order),s=g.s,p=s.player;
    p.stats.speed=130;p.stats.range=120;g.stats=install(s);
    for(let j=0;j<19;j++)dummy(g,1.42+1.54*Math.floor(j/4),(j%4-2)*1.5);
    run(g,420);
    for(const k of order)if(k!==base&&!['rifle','triple'].includes(k))assert.ok(p.clocks[k]>0,k);
    assert.ok(s.shots.length<95&&s.zones.length<65&&s.strikes.length<18);
    assert.ok(s.foes.every(e=>Number.isFinite(e.hp)&&e.hp<e.maxHp));
    assert.ok(g.fx.length<=420);
    run(g,360,false);
    assert.equal(s.shots.length+s.strikes.length+s.zones.length,0);
  }
});
test('every recipe has an unambiguous matching pair, model and reverse lookup',()=>{
  const keys=new Set();
  for(const r of recipes){
    const key=[r.a,r.b].sort().join(' ');
    assert.ok(r.a!==r.b&&weapons[r.a]&&weapons[r.b]&&[r.a,r.b].includes(r.base));
    assert.ok(!keys.has(key));
    keys.add(key);
    assert.equal(reaction(r.a,[r.b]),r);assert.equal(reaction(r.b,[r.a]),r);
    assert.equal(hybridName(r.a,['rifle',r.b,r.a]),r.name);
    assert.equal(hybridName(r.b,['rifle',r.a,r.b]),r.name);
  }
  assert.equal(keys.size,24);
});
test('a heavy round restores health beyond jaw range and the hook heals at a distance',()=>{
  for(const w of ['harpoon','cannon']){
    const g=lab(w,['bite']),p=g.s.player;p.hp=39;
    dummy(g,8);run(g);run(g,20,false);
    assert.equal(p.hp,40);
    assert.equal(g.fx.filter(e=>e.t==='bite').length,0);
  }
});
test('the special saw simultaneously carries frost, corrosion, teeth, explosives and a return hook',()=>{
  const g=lab('saw',['frost','bile','bite','cannon','harpoon']),s=g.s,p=s.player;p.hp=56;
  const e=dummy(g,5);
  p.clocks={frost:100,bile:100,cannon:100,harpoon:100};
  run(g);run(g,20,false);assert.ok(e.chill>0&&e.corrosion>0);
  run(g,65,false);assert.ok(e.z<4&&p.hp===57);
  assert.equal(g.fx.filter(e=>e.t==='blast'&&e.style==='blade').length,1);
});
test('thermal shock cannot recur in a single burst, then becomes available again',()=>{
  const g=lab('flame',['frost']);dummy(g,2);
  const count=()=>g.fx.filter(e=>e.t==='blast'&&e.style==='shock').length;
  run(g,90);assert.equal(count(),1);
  run(g,49);assert.equal(count(),2);
});
test('with a hive, a closing well releases only two homing larvae within a second',()=>{
  const g=lab('rift',['hive']),s=g.s;
  dummy(g,6);s.player.clocks.hive=100;
  for(let i=0;i<7;i++)s.zones.push({x:0,z:1,life:STEP*.9,r:3.68,tick:0,damage:12});
  run(g,1,false);
  assert.equal(s.zones.length,0);assert.equal(s.shots.filter(b=>b.kind==='hive').length,2);
});
test('a triple shot works even when the cannon is a graft and a different trigger leads',()=>{
  const g=lab('rifle',['cannon','triple']),s=g.s;
  dummy(g,8);run(g);
  assert.equal(s.shots.filter(b=>b.kind==='cannon').length,3);
  assert.equal(s.shots.filter(b=>b.fork).length,2);
});
test('a one-tick tap completes the full ready volley with the original aim',()=>{
  const g=lab('rifle',order),s=g.s,p=s.player;
  dummy(g,2);run(g,1,true,{manual:true,yaw:0});
  assert.ok(p.volley!=null);assert.equal(p.shots,1);
  run(g,8,false,{x:1});
  assert.equal(p.shots,1);assert.equal(p.volley,null);
  for(const k of order.filter(k=>!['triple','rifle'].includes(k)))assert.ok(p.clocks[k]>0,k);
  const ext=g.fx.filter(e=>e.t==='ray'&&e.style==='harpoon');
  assert.equal(ext.length,1);assert.equal(ext[0].a,0);
});
test('optional auto-pick prioritises a critical wound, completes pairs and keeps a hand-picked trigger',()=>{
  const g=lab('cannon',['rifle']),s=g.s,p=s.player;
  const grant=()=>{s.offering=[{key:'hp',bonus:19},{form:true,key:'laser'},{form:true,key:'bite'}]};
  p.hp=6;grant();g.chooseAuto();assert.equal(p.maxHp,129);assert.equal(p.hp,50);
  assert.ok(g.setBase('cannon',true));
  grant();g.chooseAuto();
  assert.equal(s.forms.at(-1),'bite');assert.equal(p.form,'cannon');
  assert.equal(s.rerolls,1);assert.equal(s.offering,null);
  assert.equal(g.chooseAuto(),false);
  g.nextWave(7);p.hp=p.maxHp;
  for(let i=0;i<13;i++){g.open(3,'Пост');assert.ok(g.chooseAuto())}
  assert.equal(s.forms.length,16);assert.equal(p.form,'cannon');
});
