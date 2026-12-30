import {frontierBosses,laneAt,getBand,indexAt,worldID} from './front.js';
import {resolve,dist2,sq,bound,aimTo,delta,sight} from './field.js';
import {connected,hardDistance,wallHit} from './boundaries.js';
import {underFire} from './sorties.js';
import {crack} from './outposts.js';
import {foes} from './catalog.js';
import {siteAt} from './hives.js';

export const nativeKinds=['stalker','vine','spore','burrow','ram','kite',...frontierBosses];
export const isNative=kind=>nativeKinds.includes(kind);
export const shielded=e=>e.kind==='matron'&&e.roots?.some(n=>!n.dead);
export const attackInfo={
  stalker:'Листья сжимаются перед прыжком. Уйди с полосы вбок.',
  vine:'Колючий хлыст притягивает. Перепрыгни его или разорви линию укрытием.',
  spore:'В круге вырастает ядовитое облако. Обойди его, пока не рассеется.',
  burrow:'Под снегом идёт волна льда. Уйди из круга до удара снизу.',
  kite:'Расправляет крылья перед тремя иглами. Пройди между снарядами.',
  ram:'Броня гасит урон до разбега. Уйди вбок, бей по открытому панцирю.',
  bastion:'Пробивает стену на разбеге. Уйди с линии и стреляй в открытый шов. Во второй фазе бьёт дважды.',
  matron:'Разорви обе связи с питающими узлами, затем бей в цветок. При половине здоровья укореняется вновь.',
  breaker:'Ломает лёд вдоль синих линий. Встань между ними или прыгни. Во второй фазе разломов становится больше.'
};
const hand=e=>e.kind==='bastion'||e.kind==='ram'||e.kind==='stalker';
export function habitat(p){
  if(!laneAt(p.x)||p.h>.24||p.ride)return null;
  return getBand(indexAt(p.z)).pools.find(h=>sq(p.x-h.x,p.z-h.z)<h.r*h.r)?.kind??null;
}
export function footing(g,p,i,dt){
  const surface=g.s.range?null:habitat(p);
  if(surface==='poison'){
    if(!p.fumes)g.notice('Ядовитая топь · Выйди из зелёного круга','danger');
    p.fumes=(p.fumes||0)+dt;
    if(p.fumes>1.06){p.fumes=.16;g.hurt(p,6)}
  }else p.fumes=0;
  if(surface==='ice'){
    p.glideX=(p.glideX||0)*.942+i.x*.058;
    p.glideZ=(p.glideZ||0)*.942+i.z*.058;
    return {...i,x:p.glideX,z:p.glideZ};
  }
  p.glideX=i.x;p.glideZ=i.z;
  if(surface==='mud')return {...i,x:i.x*.69,z:i.z*.69};
  return i;
}
export function snared(g,p,dt){
  const t=p.tether;
  if(!t)return;
  const e=g.s.foes.find(e=>e.id===t.id&&!e.dead);
  if(!e||(t.time-=dt)<0||p.h>.47||!connected(g.s.world,p,e)){p.tether=null;return}
  const d=Math.sqrt(dist2(p,e)),v=bound(d-1.59,0,dt*8.3)/(d||1);
  p.x+=(e.x-p.x)*v;p.z+=(e.z-p.z)*v;
}
export function bindRoots(g,e){
  if(e.kind!=='matron')return;
  const s=g.s,i=indexAt(e.z),l=e.lane??laneAt(e.x);
  e.roots=[];
  for(const v of [-1,1]){
    const pos=siteAt(l,i,e.x+v*3.62,e.z+3,.82,[e,...e.roots],6);
    const hp=Math.ceil(e.maxHp*.1);
    e.roots.push({...pos,uid:worldID(s.world,l,i,'root'+e.id+':'+v+':'+(e.enraged?2:1)),
      id:s.serial++,parent:e.id,structure:'node',variant:'node',r:.7,h:.29,hp,maxHp:hp,dead:false,flash:0,stun:0});
  }
  e.heal=1;e.exposed=0;
  g.notice('Матка корней · Разбей два зелёных узла','danger');
}
export function armorScale(e){
  if(e.kind==='bastion'&&!(e.exposed>0))return .32;
  if(e.kind==='ram'&&!(e.exposed>0))return .54;
  if(shielded(e))return .075;
  return 1;
}
const line=(x,z,a,d,r)=>({x,z,u:x+Math.sin(a)*d,v:z+Math.cos(a)*d,r});
export function inLine(t,b){
  const x=b.u-b.x,z=b.v-b.z,d=x*x+z*z||1;
  const f=bound(((t.x-b.x)*x+(t.z-b.z)*z)/d,0,1);
  return sq(t.x-b.x-f*x,t.z-b.z-f*z)<(b.r+t.r*.45)**2;
}
const spans={stalker:.79,spore:1.19,vine:.91,burrow:1.1,kite:.9,ram:1.01,bastion:1.32,matron:1.45,breaker:1.63};
function signal(g,e,t,d){
  const k=e.kind,strong=e.enraged,span=spans[k]*(strong?.83:1);
  const a=aimTo(e,t),x=t.x,z=t.z,lines=[],circles=[];
  const plan=e.plan={kind:k,t:span,span,a,lines,circles,id:t.id};
  if(k==='spore'||k==='burrow'||k==='matron'){
    const r=k==='spore'?2.19:k==='matron'?2.41:1.84;
    circles.push({x,z,r});
    if(k==='matron'){
      for(const v of [-1,1])circles.push({x:x+Math.cos(a)*v*4.42,z:z-Math.sin(a)*v*4.42,r:1.84});
      if(strong)circles.push({x:x-Math.sin(a)*4,z:z-Math.cos(a)*4,r:1.73});
    }
  }else if(k==='breaker'){
    const count=strong?2:1;
    for(let j=-count;j<=count;j++){
      const ox=x+Math.cos(a)*j*3.84,oz=z-Math.sin(a)*j*3.84;
      lines.push(line(ox-Math.sin(a)*7.5,oz-Math.cos(a)*7.5,a,15,strong?.92:.77));
    }
  }else if(k==='kite'){
    for(let j=-1;j<=1;j++)lines.push(line(e.x,e.z,a+.27*j,12,.15));
  }else{
    const r=k==='vine'?.38:k==='stalker'?.56:k==='ram'?.85:1.26;
    plan.length=k==='vine'?8.8:Math.min(k==='bastion'?12.3:8.5,d+2.3);
    lines.push(line(e.x,e.z,a,plan.length,r));
  }
  e.a=a;e.motion=0;
  g.event('tell',{kind:k,x:e.x,z:e.z});
}
function burst(g,e,plan){
  const s=g.s,k=e.kind;
  if(hand(e)){
    e.run={a:plan.a,left:plan.length,hits:[]};return;
  }
  if(k==='kite'){
    for(const v of [-1,0,1])g.projectile(e,plan.a+v*.27,e.damage,8.25,13,'venom',null,.1);
  }else if(k==='vine'){
    for(const t of underFire(s))if(!t.dead&&t.kind!=='plane'&&t.h<.53&&inLine(t,plan.lines[0])&&connected(s.world,e,t)){
      g.hurt(t,e.damage);
      if(t===s.player&&!t.ride)t.tether={id:e.id,time:.5};
    }
    e.lash={...plan.lines[0],left:.22};
  }else if(k==='breaker'){
    for(const b of plan.lines){
      for(let j=0;j<=6;j++)g.event('spark',{x:b.x+(b.u-b.x)*j/6,z:b.z+(b.v-b.z)*j/6,h:.34,color:0x7bedff});
    }
    e.fractures=plan.lines;e.crackLeft=.68;e.exposed=1.82;
    for(const t of underFire(s))if(t.kind!=='plane'&&plan.lines.some(b=>inLine(t,b))&&connected(s.world,e,t))g.hurt(t,e.damage);
  }else{
    if(k==='burrow'){
      const target=plan.circles[0],dx=target.x-e.x,dz=target.z-e.z,d=Math.hypot(dx,dz)||1;
      const room=hardDistance(s.world,e.x,e.z,dx/d,dz/d,d);
      e.x+=dx/d*room;e.z+=dz/d*room;resolve(e,false,s.world);e.surface=1.25;
    }
    for(const area of plan.circles){
      if(!connected(s.world,e,area))continue;
      g.event('blast',{...area,style:k==='burrow'?'sonic':'bile'});
      if(k==='spore'){
        const gas=s.world.gas??=[];
        gas.push({...area,life:3.12,cd:.13,damage:Math.ceil(e.damage*.55)});
        if(gas.length>10)gas.shift();
      }
      for(const t of underFire(s))if(t.kind!=='plane'&&dist2(area,t)<(t.r*.3+area.r)**2&&connected(s.world,area,t))g.hurt(t,e.damage);
    }
  }
  e.cd=foes[k].cd*(e.enraged?.73:1);e.recoil=.3;
}
function dash(g,e,dt){
  const s=g.s,m=e.run,x=Math.sin(m.a),z=Math.cos(m.a);
  const d=Math.min(m.left,dt*(e.kind==='bastion'?15:12));
  const wall=wallHit(s.world,e.x,e.z,x,z,d+e.r+.12);
  if(wall&&e.kind==='bastion')crack(g,wall.wall,1e4);
  const oldX=e.x,oldZ=e.z;
  e.x+=x*d;e.z+=z*d;e.motion=1;e.walk+=d*3.6;e.a=m.a;
  resolve(e,false,s.world,oldX);
  m.left-=d;
  for(const t of underFire(s)){
    if(t.kind==='plane'||t.dead||m.hits.includes(t.id)||dist2(e,t)>(e.r+t.r+.27)**2||!connected(s.world,e,t))continue;
    g.hurt(t,e.damage);m.hits.push(t.id);
  }
  if(m.left<=0||sq(e.x-oldX,e.z-oldZ)<d*d*.14){
    e.run=null;e.recoil=.34;e.route=null;
    const combo=e.kind==='bastion'&&e.enraged&&!e.second;
    e.second=combo;e.exposed=combo?.54:e.kind==='bastion'?2.98:1.72;
    e.cd=combo?.51:foes[e.kind].cd;e.stun=combo?.31:1.12;
    g.event('blast',{x:e.x,z:e.z,r:e.r*1.34,style:'enemy'});
  }
}
export function wildTick(g,e,dt){
  const s=g.s,boss=frontierBosses.includes(e.kind);
  if(!boss)e.exposed=Math.max(0,(e.exposed||0)-dt);
  if(e.crackLeft>0)e.crackLeft-=dt;
  if(e.lash&&(e.lash.left-=dt)<=0)e.lash=null;
  if(e.surface>0)e.surface-=dt;
  if(boss&&!e.enraged&&e.hp<=e.maxHp*.5){
    e.enraged=true;
    if(e.kind==='matron')bindRoots(g,e);
    g.notice(foes[e.kind].name+' · Вторая фаза','danger');
  }
  if(e.roots){
    for(const n of e.roots)n.flash=Math.max(0,n.flash-dt);
    if(shielded(e)){
      e.heal-=dt;
      if(e.heal<=0){e.heal=1;e.hp=Math.min(e.maxHp,e.hp+Math.ceil(e.maxHp*.008))}
    }else if(!e.unbound||e.unbound!==e.roots[0].id){
      e.unbound=e.roots[0].id;e.exposed=3.2;
      g.notice('Связи разорваны · Бей по Матке','evolve');
    }
  }
  if(e.run){dash(g,e,dt);return true}
  if(e.plan){
    e.plan.t-=dt;e.a=e.plan.a;
    if(e.plan.t<=0){burst(g,e,e.plan);e.plan=null}
    return true;
  }
  if(e.stun>0||e.age<.62)return true;
  const t=g.targetFor(e),d=Math.sqrt(dist2(t,e));
  if(d<foes[e.kind].reach+e.r+t.r&&(e.kind==='bastion'?connected(s.world,e,t,false):sight(e,t,1.12,s.world))){
    e.a+=delta(e.a,aimTo(e,t))*Math.min(1,dt*9);
    if(e.cd<=0){signal(g,e,t,d);return true}
    return d<foes[e.kind].reach*.78;
  }
  return false;
}
export function gasTick(g,dt){
  const s=g.s,gas=s.world.gas;if(!gas)return;
  for(let j=gas.length-1;j>=0;j--){
    const cloud=gas[j];cloud.life-=dt;cloud.cd-=dt;
    if(cloud.life<=0){gas.splice(j,1);continue}
    if(cloud.cd<=0){
      for(const t of underFire(s))if(t.kind!=='plane'&&dist2(cloud,t)<cloud.r**2&&connected(s.world,cloud,t))g.hurt(t,cloud.damage);
      cloud.cd=.72;
    }
  }
}
