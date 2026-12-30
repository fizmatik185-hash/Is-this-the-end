import {TAU,dist2,aimTo,resolve,clearSpot,LIMIT,bound} from './field.js';
import {birthPoint} from './hives.js';
import {REAR,isChief,laneAt} from './front.js';

// Every five real minutes of simulation, independent of a fast or slow route.
// There is only one guardian at once, even at a distance threshold or on a
// fifth wave. Waiting in menus cannot advance the timer.
export function dispatchArk(g){
  const s=g.s,d=s.ops;
  if(s.range||s.time<(d.nextArk??300)||s.foes.length>=42||s.foes.some(e=>isChief(e.kind)&&!e.dead))return;
  const mouth=birthPoint(s);
  if(!mouth||s.phase==='rest')return;
  g.event('hatch',{x:mouth.x,z:mouth.z});
  const e=g.spawn('ark',mouth,true);s.total++;
  d.nextArk=(Math.floor(s.time/300)+1)*300;
  launch(g,e,Math.min(3,Math.floor(s.time/300)));
}
export function launch(g,e,stage){
  const s=g.s;
  e.stage=stage;e.phase=0;e.volley=0;e.roar=1.75;
  e.hp=e.maxHp=Math.ceil(e.maxHp*(s.range?.396:1+.25*(stage-1)));
  shield(g,e);
}
function shield(g,e){
  const s=g.s,p=s.player;
  let pos={x:p.x,z:p.z,r:.43,h:0};
  for(let i=0;i<18;i++){
    const theta=aimTo(p,e)-.86+2.4*i;
    pos.x=bound(p.x+Math.sin(theta)*5.72,-LIMIT+1,LIMIT-1);
    pos.z=Math.min(REAR-1,p.z+Math.cos(theta)*5.72);
    if(dist2(p,pos)>12&&laneAt(pos.x)===laneAt(p.x)&&clearSpot(pos.x,pos.z,1.03,s.world)&&!s.allies.some(a=>a.kind==='tank'&&dist2(a,pos)<9))break;
  }
  resolve(pos,false,s.world);
  e.phase++;e.screen={...pos,left:16,charge:0};e.exposed=0;
  if(!s.range)s.unit.ready=Math.min(s.time,s.unit.ready);
  g.event('pulse',{...pos,r:2.7,color:0x93fcff});
  g.notice('Ковчег · К голубому маяку','radio');
}
export function beacon(s){
  return s.foes.find(e=>e.kind==='ark'&&!e.dead&&e.screen)?.screen;
}
export function breakShield(g,e){
  if(!e.screen)return;
  const s=g.s,p=s.player;
  g.event('blast',{x:e.x,z:e.z,r:3.8,style:'air'});
  g.notice('Пробоина! Огонь по сердцу','evolve');
  e.screen=null;e.exposed=4.1;e.roar=Math.max(e.roar,2);e.stun=1;
  const a=s.allies.find(b=>b.role&&!b.down&&!b.dead)||p;
  g.event('ray',{x:a.x,z:a.z,h:1.4,x2:e.x,z2:e.z,h2:e.h,style:'arc',hit:true});
  p.invul=Math.max(.54,p.invul);
}
export function arkTick(g,e,dt){
  const s=g.s,p=s.player;
  if(e.screen){
    const b=e.screen;
    const crew=s.allies.some(a=>a.role&&!a.dead&&!a.down&&dist2(b,a)<3.23**2);
    if(dist2(b,p)<2.87**2)b.charge+=dt*(crew?2.36:1);
    b.left-=dt;
    if(b.charge>=1.82||b.left<=0)breakShield(g,e);
  }else if(e.phase<e.stage&&e.hp/e.maxHp<=1-e.phase/e.stage){
    shield(g,e);
  }
}
export function arkVolley(g,e){
  const s=g.s,p=s.player,round=e.volley++%3,stage=e.stage||1;
  const here=aimTo(e,p);
  e.roar=stage===1?4.18:stage===2?3.69:3.26;
  if(round===0){
    // A rotating wall of shells with a gap alternating between both flanks.
    const gap=e.volley%2?2:-2;
    for(let j=-5;j<=5;j++){
      if(j===gap)continue;
      const span=1.19+.082*Math.abs(j);
      s.strikes.push({x:p.x+Math.cos(here)*2.48*j,z:p.z-Math.sin(here)*2.48*j,r:1.72,life:span,span,source:-3,owner:e.id,damage:e.damage*.89});
    }
  }else if(round===1){
    const n=9+stage*4;
    for(let i=0;i<n;i++)g.projectile(e,i*TAU/n+here,e.damage*.53,5.37,17,'venom',p,.14);
  }else{
    g.event('hatch',{x:e.x,z:e.z});
    for(let i=0;i<2+stage&&s.foes.length<42;i++){
      g.spawn(i%2?'wing':'skitter',e,true);s.total++;
    }
  }
  if(stage>=2&&round!==1){
    for(const side of [-1,1])g.projectile(e,here+side*.21,e.damage*.53,6.45,20,'acid',p,.29);
  }
  if(stage===3&&round!==0){
    for(let i=-2;i<=2;i++){
      const span=1.31+.17*(i+2);
      s.strikes.push({x:p.x+Math.sin(here)*i*2.71,z:p.z+Math.cos(here)*i*2.71,r:1.75,life:span,span,source:-3,owner:e.id,damage:e.damage*.84});
    }
  }
  if(!e.screen)e.exposed=Math.max(e.exposed,1.6);
}
