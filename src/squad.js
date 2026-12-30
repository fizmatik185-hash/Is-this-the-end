import {breakShield} from './ark.js';
import {partners} from './career.js';
import {angle,aimTo,bound,chase,dist2,resolve,sight,TAU} from './field.js';
import {connected} from './boundaries.js';
import {medic,isChief,laneAt} from './front.js';

export const roles=Object.keys(partners);
export const active=a=>!!a.role&&!a.dead&&!a.down;
export const available=(s,role)=>s.allies.find(a=>a.role===role&&active(a));
export const radioDelay=s=>24-2*s.tour.ranks.radio-(s.player.organs.ark||0);
export const radioTime=s=>Math.max(0,Math.ceil(s.unit.ready-s.time));
export const squadPower=s=>1+.095*(s.wave-1)+.016*(s.wave-1)**2+Math.min(12,s.front.best/52);
const beam=(g,a,b,style='watch')=>g.event('ray',{x:a.x,z:a.z,h:1.19,x2:b.x,z2:b.z,h2:(b.h||0)+.96,style,hit:true});
function message(g,role,text){
  g.event('comms',{role,text});
}
function heal(g,a,p,amount){
  const n=Math.min(p.maxHp-p.hp,Math.ceil(amount));
  if(n<=0)return;
  p.hp+=n;
  if(p===g.s.player)g.s.unit.healed+=n;
  beam(g,a,p,'heal');
  g.event('number',{x:p.x,z:p.z,amount:Math.ceil(n),heal:true});
  g.event('pulse',{x:p.x,z:p.z,r:1.38,color:0x92ffbe});
}
export function issue(g,id){
  const s=g.s,u=s.unit,p=s.player;
  if(!u||s.range||s.offering||s.phase==='dead')return false;
  if(id==='hold'){
    u.anchor=u.anchor?null:{x:p.x,z:p.z};
    g.notice(u.anchor?'Оборона · По ульям только вручную':'Отряд следует за тобой','radio');
    return true;
  }
  if(radioTime(s))return false;
  const a=available(s,id);
  if(id==='sos'){
    if(s.allies.some(active))return false;
    const fallen=s.allies.find(b=>b.role&&b.down&&!b.dead);
    if(fallen)revive(g,fallen);
    else reinforce(g,s.tour.partner);
  }else if(!a)return false;
  else if(id==='medic'){
    heal(g,a,p,p.maxHp*.42);p.invul=Math.max(2.3,p.invul);
    for(const b of s.allies)if(b.role&&!b.dead){
      if(b.down)revive(g,b);else heal(g,a,b,b.maxHp*.5);
    }
    message(g,id,'Перевязала. Две секунды прикрываю!');
  }else if(id==='gunner'){
    u.barrage=s.time+9;a.cd=0;
    for(const e of s.foes)if(!isChief(e.kind))e.stun=Math.max(.93,e.stun);
    message(g,id,'Ложись! Девять секунд веду огонь.');
  }else if(id==='sapper'){
    const targets=s.foes.filter(e=>!e.dead).sort((b,c)=>dist2(p,b)-dist2(p,c));
    if(!targets.length)return false;
    for(let i=0;i<5;i++){
      const t=targets[i%targets.length],life=.55+i*.14;
      s.strikes.push({x:t.x,z:t.z,r:3.2,life,span:life,source:-2,sapper:true});
    }
    message(g,id,'Заряды под ними! Отходим.');
  }else return false;
  const ark=s.foes.find(e=>e.kind==='ark'&&e.screen&&!e.dead);
  if(ark)breakShield(g,ark);
  s.tour.orders++;u.ready=s.time+radioDelay(s);
  g.event('radio');g.event('pulse',{x:p.x,z:p.z,r:3,color:0x7cf4ee});
  return true;
}
function postOffset(s,a){
  const p=s.unit.anchor||s.player;
  const dx=a.role==='medic'?-1.63:a.role==='gunner'?1.94:-.22;
  const d=s.unit.anchor?.75:1;
  const x=p.x+dx*d;
  return {x:laneAt(x)===laneAt(p.x)?x:p.x,z:p.z+(a.role==='medic'?1.04:a.role==='gunner'?-.54:2.4)*d};
}
export function reinforce(g,preferred=null,quiet=false){
  const s=g.s;
  const role=[preferred,...roles].find(k=>k&&roles.includes(k)&&!s.allies.some(a=>a.role===k&&!a.dead));
  if(!role){
    const down=s.allies.find(a=>a.role&&a.down&&!a.dead);
    if(down)revive(g,down);
    else for(const a of s.allies)if(active(a))a.hp=a.maxHp;
    return null;
  }
  const {x,z}=postOffset(s,{role});
  const a=g.ally('soldier',x,z);
  const maxHp=Math.round((role==='gunner'?134:108)*(1+.15*s.tour.ranks.veteran));
  Object.assign(a,{role,hp:maxHp,maxHp,age:0,down:0,burst:0,help:s.time+5,shield:s.time+2,kills:0,dir:Math.PI});
  resolve(a,false,s.world,s.player.x);
  if(!quiet){
    message(g,role,'Я в строю. Приказ получен.');
    g.event('pulse',{x:a.x,z:a.z,r:1.9,color:0x78f1fe});
  }
  return a;
}
export function prepareSquad(g){
  const s=g.s;
  if(s.unit)return;
  s.unit={ready:0,mines:[],anchor:null,barrage:0,healed:0,aidWave:0,briefed:false};
  reinforce(g,s.tour.partner,true);
}
export function downed(g,a){
  a.down=18;a.hp=0;a.motion=0;a.recoil=0;a.route=null;a.burst=0;
  message(g,a.role,'Ранен! Подойди, пока ещё есть время.');
  g.event('pulse',{x:a.x,z:a.z,r:2,color:0xff6953});
}
export function revive(g,a){
  if(!a.down||a.dead)return;
  a.down=0;a.hp=Math.ceil(a.maxHp*.68);a.shield=g.s.time+3.8;a.age=0;a.checkAt=0;
  g.s.tour.rescues++;g.s.score+=280;
  g.event('pulse',{x:a.x,z:a.z,r:2.34,color:0x92ffac});
  message(g,a.role,'Спасибо! Снова прикрываю.');
}
export function squadHit(g,e,d,role){
  if(e.dead)return;
  g.damage(e,d,false,false,true,'squad');
  if(!e.dead||e.structure)return;
  const s=g.s,a=available(s,role);
  if(a)a.kills++;
  s.tour.team++;
  g.event('assist',{x:e.x,z:e.z,h:e.h,role});
}
export function tickUnit(g,dt){
  const s=g.s,p=s.player,u=s.unit;
  if(!u.briefed&&s.time>4.6){
    u.briefed=true;
    const a=s.allies.find(active);
    if(a)message(g,a.role,({medic:'Ранят — перевяжу. Приказы над огнём.',gunner:'Нужен залп? Жми «Отряд» над огнём.',sapper:'Заминирую дорогу. Жми «Отряд» для подрыва.'})[a.role]);
  }
  if(u.anchor&&dist2(p,u.anchor)>15**2){u.anchor=null;g.notice('Отряд догоняет тебя','radio')}
  if(p.z>30&&dist2(p,medic)<2.34**2&&u.aidWave!==s.wave&&s.allies.filter(active).length<3){
    u.aidWave=s.wave;reinforce(g);
  }
  for(let j=u.mines.length-1;j>=0;j--){
    const m=u.mines[j];
    if(m.until<s.time||dist2(m,p)>36**2){u.mines.splice(j,1);continue}
    if(!s.foes.some(e=>!e.dead&&!e.fly&&dist2(m,e)<(1.64+e.r)**2))continue;
    u.mines.splice(j,1);
    g.event('blast',{x:m.x,z:m.z,r:3.5,style:'air'});
    for(const e of s.foes)if(!e.dead&&dist2(m,e)<(3.5+e.r)**2&&connected(s.world,m,e))squadHit(g,e,96*squadPower(s)*(1+.1*s.tour.ranks.veteran),'sapper');
  }
}
export function tickPartner(g,a,dt){
  const s=g.s,p=s.player,t=s.time,u=s.unit,role=a.role;
  if(a.down){
    if(dist2(p,a)<1.74**2&&!p.dead&&connected(s.world,p,a)){revive(g,a);return}
    a.down=Math.max(0,a.down-dt);
    if(!a.down){
      a.dead=true;message(g,role,'Связь потеряна. Нужна замена.');
      s.corpses.push({x:a.x,z:a.z,a:a.a,kind:'soldier',size:1,life:23});
    }
    return;
  }
  const gun=role==='gunner',barrage=gun&&u.barrage>t,med=role==='medic';
  const dest=postOffset(s,a),distance=Math.sqrt(dist2(dest,a));
  a.age+=dt;a.motion=0;
  if(distance>.59){
    const turn=chase(a,dest,aimTo(a,dest),distance,s.world);
    const stride=dt*Math.min(4.2+distance*1.39+p.stats.rush*.059,13);
    a.dir=turn;a.walk+=stride*2.56;a.motion=.9;a.movingSince=(a.movingSince||0)+dt;
    const oldX=a.x;a.x+=stride*Math.sin(turn);a.z+=stride*Math.cos(turn);g.avoidTanks(a);resolve(a,false,s.world,oldX);
  }else {a.movingSince=0;a.route=null}
  if(med&&a.help<=t){
    let victim=dist2(p,a)<7**2&&p.hp<p.maxHp-3?p:null;
    if(!victim)victim=s.allies.find(b=>active(b)&&b.hp<b.maxHp*.7&&dist2(a,b)<49);
    if(victim&&connected(s.world,a,victim)){
      heal(g,a,victim,victim.maxHp*.106);
      a.help=t+8;
      if(victim===p&&t>(a.spoke||0)){message(g,role,'Держись рядом, я тебя подлатаю.');a.spoke=t+35}
    }
  }else if(role==='sapper'&&a.help<=t){
    a.help=t+5.65;
    u.mines.push({x:a.x,z:a.z,until:t+29});if(u.mines.length>5)u.mines.shift();
  }
  const range=gun?14:10.5;
  const target=s.foes.find(e=>!e.dead&&e.id===p.target&&dist2(e,a)<range**2&&sight(a,e,1.2,s.world));
  let enemy=target||s.foes.find(e=>e.id===a.target&&!e.dead&&dist2(e,a)<range**2);
  if(!target&&(a.scan||0)<=t){
    enemy=g.nearest(a,range);
    a.scan=t+.16;a.target=enemy?.id??null;
  }
  a.a=enemy?aimTo(a,enemy):a.motion?a.dir:p.a;
  a.pitch=g.aimPitch(a,enemy);
  if(!enemy||a.cd>0||!sight(a,enemy,1.2,s.world))return;
  a.recoil=.125;
  const power=squadPower(s)*(1+.1*s.tour.ranks.veteran)*(u.anchor?1.36:1);
  const hit=(e,scale=1)=>{
    beam(g,a,e,barrage?'laser':'squad');
    if(gun&&!isChief(e.kind))e.stun=Math.max(e.stun,barrage?.37:.079);
    squadHit(g,e,(gun?9:med?8:11)*scale*power,role);
  };
  hit(enemy);
  if(barrage){
    a.cd=.117;
    const second=g.nearest(a,range,[enemy]);
    if(second)hit(second,.76);
  }else if(gun){
    a.burst=(a.burst+1)%3;a.cd=a.burst?.13:.91;
  }else a.cd=med?.81:.74;
}
