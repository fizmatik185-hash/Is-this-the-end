import {bindRoots} from './wildlife.js';
import {mount,dismount} from './armor.js';
import {order} from './catalog.js';
import {install} from './fusion.js';
import {resetGenes} from './mutations.js';
import {launch} from './ark.js';
import {chiefs} from './front.js';

// The range shares weapons, enemies, physics and telegraphs with the campaign.
// Its state is created on demand and is never sent to a save or a high score.
export const lanes=['Мишени','Стая','Царица','Звонарь','Владыка','Ковчег','Осадник','Матка корней','Ледокол'];
export function rangeLoadout(g,forms,base){
  const s=g.s;
  if(!s.range||!Array.isArray(forms)||!forms.every(k=>order.includes(k))||!order.includes(base))return false;
  s.forms=[...new Set(['rifle',...forms])];
  s.player.form=s.forms.includes(base)?base:'rifle';
  s.level=s.forms.length;
  g.stats=install(s);
  resetLane(g,s.range.lane);
  return true;
}
export function practice(g,base=null){
  g.s.range={lane:0};
  return base&&order.includes(base)?rangeLoadout(g,[base],base):rangeLoadout(g,['laser','flame'],'flame');
}
export function togglePart(g,k,remove=false){
  const s=g.s;
  if(!s.range||!order.includes(k)||remove&&k==='rifle')return false;
  if(remove){
    const set=s.forms.filter(id=>id!==k);
    return rangeLoadout(g,set,s.player.form===k?set.at(-1):s.player.form);
  }
  return rangeLoadout(g,[...s.forms,k],k);
}
export function resetLane(g,lane){
  const s=g.s,p=s.player;
  if(!s.range)return false;
  lane=(lane+lanes.length)%lanes.length;
  s.range={lane,total:0,history:new Float32Array(120),frame:0,damage:0,last:0,dps:0};
  s.world.gas=[];s.loot=[];s.shots=[];s.allies=[];s.foes=[];s.corpses=[];s.strikes=[];s.zones=[];
  s.score=s.kills=s.combo=s.comboTime=s.bosses=s.peak=s.spawned=0;
  s.total=8;s.spawnCD=0;
  s.phase='fight';s.offering=null;s.source='';s.organ=null;s.front.air=null;
  Object.assign(p,{x:0,z:0,a:Math.PI,dir:Math.PI,h:0,vy:0,hp:p.maxHp,
    invul:0,flash:0,motion:0,dead:false,cd:0,jumpCD:0,focus:0,trigger:false,target:-1,
    clocks:{},shots:0,biting:0,volley:null,recoil:0,pitch:0});
  dismount(g,false);
  if(s.practiceTank)mount(g);
  resetGenes(s);fill(g);
  g.fx.length=0;
  return true;
}
const spots=[
  ['beetle',0,-2.4],['demon',-.2,-4.32],['demon',.32,-6.4],
  ['titan',0,-9.21],['wing',-3.33,-4.37],['demon',3.11,-4.61],
  ['beetle',-2.91,2.67],['beetle',3.56,2.9]
];
const pack=['skitter','beetle','wing','demon','horror','beetle','spitter','titan','skitter','demon','beetle','wing'];
function fill(g){
  const s=g.s,lane=s.range.lane;
  s.spawned=0;
  if(lane===0){
    for(const [kind,x,z] of spots){
      const e=g.spawn(kind);
      Object.assign(e,{x:x+s.player.x,z:z+s.player.z,a:0,cd:1e6,age:1,still:true,speed:0,hp:7000,maxHp:7000,chargeCD:1e6});
    }
  }else if(lane===1){
    for(const k of pack)g.spawn(k);
  }else{
    const e=g.spawn(chiefs[lane-2]);
    Object.assign(e,{roar:1.3,hp:e.maxHp*4,maxHp:e.maxHp*4});
    if(!s.player.x&&!s.player.z)Object.assign(e,{x:0,z:-9.78,a:0});
    if(e.kind==='ark')launch(g,e,3);
    if(e.kind==='matron')bindRoots(g,e);
  }
  s.spawnCD=1.45;s.total=s.foes.length;
}
export function rangeTick(g,dt){
  const s=g.s,r=s.range;
  // A rolling two-second window, with one bucket per physics tick.
  const next=r.frame%r.history.length;
  r.last+=r.damage-r.history[next];r.history[next]=r.damage;r.damage=0;
  r.frame++;r.dps=Math.round(r.last*.5);
  if(s.foes.length===0||r.lane>1&&!s.foes.some(e=>chiefs.includes(e.kind))){
    s.spawnCD-=dt;
    if(s.spawnCD<=0){
      s.foes=[];
      fill(g);
    }
  }
  if(s.player.hp<s.player.maxHp&&s.player.invul<=0)s.player.hp=Math.min(s.player.maxHp,s.player.hp+dt*4.7);
}
