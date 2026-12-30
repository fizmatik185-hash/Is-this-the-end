import {weapons,foes,boosts,order} from './catalog.js';

import {anomalies,partners,skins,skills,profile,medals} from './career.js';
import {chiefs,zoneKey} from './front.js';
import {jobs,perils} from './operations.js';

const number=Number.isFinite;
const safeLabel=v=>typeof v==='string'&&v.length<=96&&!/[<>&]/.test(v);
const lane=k=>k===0||k===-1||k===1;
const known=(table,key)=>typeof key==='string'&&Object.prototype.hasOwnProperty.call(table,key);
const coordinate=o=>number(o?.x)&&number(o?.z);
const validCount=n=>Number.isSafeInteger(n)&&n>=0;
const count=n=>validCount(n)?n:0;
const group=x=>!!x&&typeof x==='object'&&!Array.isArray(x);
const positions=arr=>Array.isArray(arr)&&arr.every(coordinate);
const list=(xs,table)=>Array.isArray(xs)&&xs.every(k=>known(table,k));
const awarded=xs=>Array.isArray(xs)&&xs.every(k=>medals.some(m=>m.id===k));
function validEquipment(s){
  const t=s.tour,u=s.unit,d=s.ops,p=s.player,a=t.ability;
  if(!known(skins,p.skin)||!known(partners,t.partner)||!group(a)||
    !Object.keys(profile().stats).every(k=>validCount(t.base?.[k])||['copper','iron'].includes(k)&&t.base?.[k]===undefined)||
    !Object.keys(skills).every(k=>validCount(t.ranks?.[k])&&t.ranks[k]<=skills[k].max)||
    !['team','orders','missions','rescues','arks','paid','cleared','pity'].every(k=>validCount(t[k]))||
    !list(t.genes,anomalies)||!awarded(t.news)||!awarded(t.medals))return false;
  if(a.ghosts&&(!positions(a.ghosts)||a.ghosts.some(e=>!known(foes,e.kind)))||
    a.mouths&&!positions(a.mouths)||a.hole&&!coordinate(a.hole)||a.plane&&!coordinate(a.plane))return false;
  if(p.ride&&!['dir','gun','kick','boost','ram','until'].every(k=>number(p.ride[k])))return false;
  if(!u||!positions(u.mines)||u.anchor&&!coordinate(u.anchor)||
    !['ready','barrage','healed'].every(k=>number(u[k]))||
    !s.allies.every(b=>!b.role||known(partners,b.role)&&number(b.down)&&number(b.kills)))return false;
  if(!d||!list(d.bag,jobs)||!list(d.mix,perils)||!list(d.threats,perils)||
    d.queued&&!positions(d.queued)||d.intercept&&!known(jobs,d.intercept))return false;
  const j=d.job;
  if(!j)return true;
  if(!known(jobs,j.id)||!coordinate(j)||!['n','need','hold','r','until'].every(k=>number(j[k])))return false;
  if((j.id==='towers'||j.id==='eggs')&&(!positions(j.points)||j.points.length!==j.need))return false;
  return j.id!=='flag'||coordinate(j.finish);
}
export function personalBest(data){
  const forms=Array.isArray(data?.forms)?data.forms.filter(k=>order.includes(k)):[];
  return {score:count(data?.score),wave:count(data?.wave),distance:count(data?.distance),
    forms:[...new Set(['rifle',...forms])]};
}
// Accept both field layouts, including a V1 save in the middle of a choice.
// A corrupt snapshot must never prevent the title or a fresh run from loading.
export function savedRun(s){
  const p=s?.player;
  if(!coordinate(p)||!known(weapons,p.form)||!(p.hp>0)||!number(p.maxHp)||
    !list(s.forms,weapons)||s.range||!['fight','rest'].includes(s.phase))return null;
  if(!['seed','wave','time','serial','level','total','spawned','xp','need'].every(k=>number(s[k])))return null;
  if(!Object.keys(boosts).every(k=>k==='fusion'||number(p.stats?.[k])&&number(p.levels?.[k])))return null;
  if(!['foes','allies','shots','loot','corpses','zones','strikes'].every(k=>
    Array.isArray(s[k])&&s[k].every(coordinate)))return null;
  if(!s.foes.every(validEnemy)||!s.allies.every(e=>['soldier','plane','tank','turret'].includes(e.kind)&&
    (e.callsign==null||safeLabel(e.callsign))&&(e.npc==null||safeLabel(e.npc))))return null;
  if(s.front?.rev===2&&(!number(s.front.best)||!group(s.front.records)||
    !['gate','posts','rescued','cleared'].every(k=>validCount(s.front[k]))))return null;
  if(!s.loot.every(validLoot)||s.organ&&!chiefs.includes(s.organ))return null;
  if(s.offering&&(!Array.isArray(s.offering)||s.offering.length!==3||
      !s.offering.every(c=>c&&known(c.rare?anomalies:c.form?weapons:boosts,c.key)&&(c.form||c.rare||number(c.bonus)))))return null;
  if(s.sortie&&(!['siege','raid'].includes(s.sortie.id)||!coordinate(s.sortie)||!number(s.sortie.goal)))return null;
  if(s.sortie?.id==='siege'&&!(number(s.sortie.hp)&&number(s.sortie.maxHp)&&number(s.sortie.repair)))return null;
  if(s.sortie?.id==='raid'&&!(number(s.sortie.until)&&number(s.sortie.count)))return null;
  if(s.tour&&(!validEquipment(s)||!['kills','bosses','peak'].every(k=>validCount(s[k]))))return null;
  if(s.world&&(!validWorld(s.world)||s.allies.some(a=>a.post&&(!known(s.world.posts,a.post)||!['npc','turret'].includes(a.duty)))||
    ['iron','copper'].some(k=>s.tour?.[k]!=null&&!validCount(s.tour[k]))))return null;
  if(s.training!=null&&!group(s.training))return null;
  if(typeof s.source!=='string'||/[<>&]/.test(s.source))return null;
  return s;
}

const validLoot=l=>(!l.organ||chiefs.includes(l.organ))&&(l.uid==null||safeLabel(l.uid));
const vital=o=>number(o.hp)&&number(o.maxHp)&&o.maxHp>0;
const validNode=o=>vital(o)&&validCount(o.id)&&safeLabel(o.uid)&&o.structure==='node';
function validEnemy(e){
  if(!known(foes,e.kind)||e.lane!=null&&!lane(e.lane)||e.guardian!=null&&!validCount(e.guardian))return false;
  if(e.screen&&(!coordinate(e.screen)||!number(e.screen.left)||!number(e.screen.charge)))return false;
  if(e.kind==='matron'&&(!positions(e.roots)||e.roots.length!==2||!e.roots.every(validNode)))return false;
  if(e.run&&(!Array.isArray(e.run.hits)||!number(e.run.a)||!number(e.run.left)))return false;
  const p=e.plan;
  return !p||p.kind===e.kind&&number(p.a)&&number(p.t)&&p.span>0&&positions(p.lines)&&positions(p.circles)&&
    p.lines.every(o=>number(o.u)&&number(o.v)&&number(o.r))&&p.circles.every(o=>number(o.r))&&
    (['spore','matron','burrow'].includes(e.kind)?p.circles.length>0:p.lines.length>0);
}
function validWorld(w){
  if(w.version!==1||!validCount(w.seed)||!validCount(w.destroyed)||!validCount(w.paid)||
    !['sites','sleep','posts','cuts','contracts','block','gates','victories'].every(k=>group(w[k])))return false;
  for(const k of [-1,1])if(!validCount(w.gates[k])||!validCount(w.victories[k]))return false;
  for(const [k,list] of Object.entries(w.sites)){
    if(!positions(list)||!list.length||!list.every(h=>vital(h)&&validCount(h.id)&&safeLabel(h.uid)&&
      lane(h.lane)&&validCount(h.i)&&k===zoneKey(w,h.lane,h.i)&&h.structure==='core'&&
      ['soft','link','sky','shell'].includes(h.variant)&&positions(h.nodes)&&h.nodes.every(validNode)&&
      h.nodes.length===(h.variant==='link'?2:0)))return false;
  }
  if(!Object.values(w.sleep).every(a=>positions(a)&&a.every(validEnemy)))return false;
  if(!Object.entries(w.posts).every(([k,u])=>coordinate(u)&&u.id===k&&k===zoneKey(w,u.l,u.i)&&lane(u.l)&&
    safeLabel(u.number)&&number(u.npc)&&number(u.turret)&&positions(u.walls)&&u.walls.every(b=>number(b.hp)&&b.rx>0&&b.rz>0)))return false;
  if(!Object.entries(w.cuts).every(([k,h])=>coordinate(h)&&h.id===k&&Math.abs(h.l)===1))return false;
  if(w.stores&&(!group(w.stores)||!Object.values(w.stores).every(a=>positions(a)&&a.every(l=>validLoot(l)&&l.life<0&&safeLabel(l.uid)))))return false;
  if(w.taken&&!group(w.taken)||w.vents&&!positions(w.vents)||w.gas&&!positions(w.gas))return false;
  if(!Object.values(w.block).every(validCount))return false;
  for(const set of [w.scars,w.breached])if(set&&(!group(set)||!Object.values(set).every(v=>coordinate(v)&&chiefs.includes(v.kind))))return false;
  const q=w.activeQuest;
  if(!q)return true;
  if(!coordinate(q)||!lane(q.l)||!validCount(q.i)||!safeLabel(q.issuer)||!safeLabel(q.number)||!known(w.posts,q.post)||
    !['rescue','nests','fangs','guard'].includes(q.kind)||q.id!==q.post+':'+q.kind||
    !validCount(q.need)||q.need<1||!validCount(q.n)||q.n>q.need)return false;
  if(q.kind==='nests'&&(!positions(q.marks)||q.marks.length!==q.need||
    q.marks.some(m=>!w.sites[zoneKey(w,q.l,m.i)]?.some(h=>h.uid===m.uid))))return false;
  if(q.kind==='rescue'&&(!known(partners,q.role)||!number(q.hold)))return false;
  if(q.kind==='guard'&&(!number(q.r)||q.r<=0))return false;
  return true;
}
