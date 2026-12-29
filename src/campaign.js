import {getBand,indexAt,recordFor,recordOf,postAt,survivors,guardians as chiefs,isChief,medic,bossDepth,region,frontState} from './front.js';
import {bound,dist2,resolve,clearSpot} from './field.js';

import {station,underFire} from './sorties.js';
import {dispatchArk,arkVolley} from './ark.js';
import {reinforce,squadPower,squadHit} from './squad.js';

// The rear is resupplied once per wave. The men left beyond the line have no
// replacements. Sleep remote garrisons without resetting casualties or health.
export function garrison(s,create,resupply=false){
  const f=s.front,p=s.player,j=indexAt(p.z);
  if(resupply){
    for(let b of [-1,0]){
      const r=recordOf(s,b);
      for(let key of Object.keys(r))if(key.startsWith('p')&&r[key]===0)delete r[key];
    }
    if(p.z>-55){
      const count=s.allies.filter(a=>a.kind==='plane'&&!a.dead).length;
      if(count<1)create(s,'plane',-26,p.z-5.6);
      if(count<2&&p.z>=-15)create(s,'plane',34,p.z+6.9);
    }
  }
  const active=new Set();
  for(let i=s.allies.length-1;i>=0;i--){
    const a=s.allies[i];
    if(!a.key)continue;
    if(Math.abs(a.homeZ-p.z)>28||Math.abs(a.homeX-p.x)>33){
      recordFor(s,a.band)[a.key]=Math.max(0,a.hp);s.allies.splice(i,1);
    }else active.add(a.key);
  }
  for(let k=Math.max(-1,j-1);k<=j+1;k++){
    const r=recordOf(s,k);
    for(let a of getBand(k).guards){
      if(Math.abs(a.z-p.z)>23||Math.abs(a.x-p.x)>28||active.has(a.key)||r[a.key]===0)continue;
      let u=create(s,a.kind,a.x,a.z);
      u.key=a.key;u.band=k;u.travel=a.travel;u.baseAngle=u.a=u.turret=a.dir;
      u.dir=a.dir;
      if(r[a.key]>0)u.hp=Math.min(r[a.key],u.maxHp);
    }
  }
  f.wakeZ=p.z;f.wakeX=p.x;
}
export function restoreStation(s,create){
  if(s.front?.rev===2)return;
  s.front=frontState();
  s.front.best=Math.max(0,-s.player.z);
  s.allies=s.allies.filter(a=>a.kind==='plane');
  for(let e of s.foes){e.route=null;resolve(e,e.fly)}
  for(let l of s.loot)resolve(l);
  resolve(s.player);garrison(s,create,true);
}
export function usePost(g,post){
  const s=g.s,p=s.player,f=s.front,r=recordFor(s,post.i);
  if(r.used)return;
  const alive=survivors(s,post.i);
  r.used=true;f.posts++;
  s.score+=alive?750:525;
  s.rerolls=Math.min(3,s.rerolls+1);
  const text='Пост '+post.number;
  if(alive){
    f.rescued++;reinforce(g);s.unit.ready=s.time;
    const amount=Math.min(Math.ceil(p.maxHp*.32),p.maxHp-p.hp);
    p.hp+=amount;
    if(amount>0)g.event('number',{x:p.x,z:p.z,amount,heal:true});
    // The flare calls in two low-flying attack aircraft. Bombs land on the
    // ground positions marked at the time of the run and can miss moving foes.
    f.air={x:post.x,z:post.z,age:0,pass:0};
    g.notice(text+' · Авиация в пути','radio');
    g.event('radio');
    g.drop('gun',post.x,post.z+2.38,1,Math.min(3,g.grade()+1));
  }else{
    f.cache++;g.notice(text+' · Связь потеряна','danger');
    p.invul=Math.max(1.65,p.invul);
    g.open(Math.min(3,g.grade()+1),'Пост '+post.number+' · Оружие погибших');
  }
}
function airRaid(g,dt){
  const s=g.s,f=s.front,a=f.air,p=s.player;
  if(!a)return;
  a.age+=dt;
  if(a.age>6.4){f.air=null;return}
  if(a.pass>=2||a.age<.25+a.pass*2.9)return;
  const v=a.pass?-1:1;
  const targets=s.foes.filter(e=>!e.dead&&dist2(p,e)<26**2).sort((a,b)=>dist2(p,a)-dist2(p,b));
  a.from=p.x;a.line=p.z-3.6;a.pass++;
  g.event('plane',{dir:v});
  for(let j=0;j<5;j++){
    const target=targets[j],x=target?.x??p.x+v*(j-2)*3.66,z=target?.z??p.z-(a.pass===1?5.2:2.5);
    const life=1.06+.061*v*bound(x-p.x,-7,7);
    s.strikes.push({x,z,r:2.94,life,span:life,source:-2});
  }
}
export function progress(g,dt,create){
  const s=g.s,p=s.player,f=s.front;
  if(Math.abs(f.wakeZ-p.z)>2.75||Math.abs(f.wakeX-p.x)>2.75)garrison(s,create);
  const depth=-p.z,old=f.best,sector=indexAt(p.z);
  f.best=Math.max(old,depth);
  if(depth>old)s.score+=(Math.floor(depth)-Math.floor(old))*12;
  if(region(p.z)!==f.place){
    if(f.place&&s.time>1)g.event('sector',{title:region(p.z),n:sector});
    f.place=region(p.z);
  }
  if(sector>f.highWater){
    f.highWater=sector;
    // Pressure changes immediately at the front, even within a long wave.
    if(s.phase==='fight'&&!s.reinforced){
      s.reinforced=true;s.total+=Math.min(8,3+sector);s.spawnCD=Math.min(.32,s.spawnCD);
    }
  }
  if(p.z>27&&f.medWave!==s.wave&&p.hp<p.maxHp&&dist2(p,medic)<2.12**2){
    f.medWave=s.wave;
    const amount=p.maxHp-p.hp;p.hp=p.maxHp;
    g.event('pickup',{kind:'aid'});g.event('number',{x:p.x,z:p.z,amount,heal:true});
    g.notice('Медпункт · Здоровье восстановлено','radio');
  }
  if(sector>0){
    const post=postAt(sector);
    if(dist2(p,post)<2.05**2&&!recordOf(s,sector).used)usePost(g,post);
  }
  if(!station(s))dispatchArk(g);
  if(depth>=bossDepth(f.gate)&&!s.foes.some(e=>isChief(e.kind))&&s.foes.length<42){
    // A crossing ends a lull, but never resurrects a wave already cleared.
    if(s.phase==='rest')g.nextWave(s.wave+1);
    const id=f.gate++,escort=Math.min(6,2+Math.floor(id*.75));
    s.total+=1+escort;s.spawnCD=Math.min(.72,s.spawnCD);
    const chief=g.spawn(chiefs[id%chiefs.length]);
    chief.guardian=id;chief.roar=1.32;
    s.artillery=Math.max(5,s.artillery);
  }
  airRaid(g,dt);
}
export function checkStrikes(g,dt,enemyDt=dt){
  const s=g.s;
  for(let z of s.strikes){
    if(z.life>(z.source===-3?enemyDt:dt))continue;
    if(z.source===-5){
      g.event('blast',{x:z.x,z:z.z,r:z.r,style:'enemy'});
      for(const u of underFire(s))if(u.kind!=='plane'&&dist2(u,z)<z.r**2)g.hurt(u,z.damage);
    }
    if(z.source===-4)g.blast(z.x,z.z,z.r,z.damage,true,'mortar');
    if(z.source===-2&&z.sapper){
      g.event('blast',{x:z.x,z:z.z,r:z.r,style:'air'});
      for(const e of s.foes)if(dist2(z,e)<(z.r+e.r)**2)squadHit(g,e,135*squadPower(s)*(1+.1*s.tour.ranks.veteran),'sapper');
    }else if(z.source===-2){
      g.blast(z.x,z.z,z.r,105+s.wave*23+Math.min(160,s.front.best*.82),false,'air');
    }
    if(z.source===-3&&s.foes.some(e=>e.id===z.owner&&!e.dead)){
      g.event('blast',{x:z.x,z:z.z,r:z.r,style:'sonic'});
      for(let u of underFire(s))if(u.kind!=='plane'&&dist2(z,u)<(z.r+u.r*.3)**2)g.hurt(u,z.damage);
    }
  }
}
// Frontline positions are persistent. Escapees return to the front from a
// flank with a fresh arrival tell so dragging an enemy out of sight cannot
// leave the wave in limbo.
export function regroup(g,e){
  const p=g.s.player;
  const ahead=p.z>30?-1:Math.abs(p.dz||0)>.4?Math.sign(p.dz):(p.z<e.z?-1:1);
  let x,z;
  for(let i=0;i<18;i++){
    x=bound(p.x+(g.rng()-.5)*21,-29,29);z=Math.min(44,p.z+ahead*(11+g.rng()*4));
    if(clearSpot(x,z,e.r)&&dist2(p,{x,z})>84)break;
  }
  e.x=x;e.z=z;e.wind=e.charge=0;e.vault=null;e.h=e.fly||0;e.route=null;e.checkAt=null;e.steering=0;e.age=0;
  e.cd=.65;e.roar=Math.max(1.4,e.roar);e.chargeCD=3.1;e.hunter=true;
  resolve(e,e.fly);
  g.s.strikes=g.s.strikes.filter(u=>u.source!==e.id&&u.owner!==e.id);
  g.event('spawn',{x,z,giant:false});
}
// If the player runs past a guardian, it can cut across the trench. Target
// coordinates lock at wind-up, so the landing can be dodged in any direction.
export function intercept(g,e,dt){
  const s=g.s,p=s.player;
  if(!e.vault){
    if(e.wind>0||e.age<1.62||e.leapAfter>s.time||e.charge>0)return false;
    const d=dist2(p,e);
    if(d<11.4**2||d<16**2&&(p.dx||0)*(p.x-e.x)+(p.dz||0)*(p.z-e.z)<2)return false;
    const goal={x:p.x+bound((p.dx||0)*1.13,-7,7),z:p.z+bound((p.dz||0)*1.13,-7,7),r:e.r,h:0};
    resolve(goal,!!e.fly);
    const span=e.fly?1.16:e.kind==='queen'?1.28:1.47;
    const r=e.fly?2.47:e.kind==='queen'?2.85:3.57;
    e.a=Math.atan2(goal.x-e.x,goal.z-e.z);
    e.vault={x:e.x,z:e.z,u:goal.x,v:goal.z,t:0,span,r};
    e.route=null;e.motion=0;e.exposed=0;
    s.strikes.push({x:goal.x,z:goal.z,source:e.id,owner:e.id,r,life:span,span});
    g.event('warning');
  }
  const v=e.vault;
  v.t+=dt;
  const phase=bound((v.t/v.span-.279)/.721,0,1);
  e.x=v.x+(v.u-v.x)*phase;e.z=v.z+(v.v-v.z)*phase;
  e.h=(e.fly||0)+(e.fly?1.41:3.64)*4*phase*(1-phase);
  if(v.t+1e-7>=v.span){
    e.vault=null;e.x=v.u;e.z=v.v;e.h=e.fly||0;
    e.leapAfter=s.time+(e.fly?3.7:4.95);e.cd=.99;e.roar=1.27;e.exposed=1.28;
    e.chargeCD=1.74;e.route=null;e.recoil=.32;
    g.event('blast',{x:e.x,z:e.z,r:v.r,style:e.fly?'sonic':'enemy'});
    for(const u of underFire(s)){
      if(u.kind!=='plane'&&dist2(u,e)<(v.r+u.r*.26)**2)g.hurt(u,Math.ceil(e.damage*.91));
    }
  }
  return true;
}
export function command(g,e,dt){
  if(e.wind>0||e.age<1||e.roar>0||e.vault)return;
  const hp=e.hp/e.maxHp,p=g.s.player,a=Math.atan2(p.x-e.x,p.z-e.z);
  g.event('warning');
  if(e.kind==='ark'){arkVolley(g,e);return}
  if(e.kind==='queen'){
    if(g.s.foes.length<=38&&e.age<24){
      for(let side of [-1,1]){
        const c=g.spawn('skitter');g.s.total++;
        c.x=e.x+side*1.8;c.z=e.z+.4;resolve(c);
      }
    }
    for(let i=-3;i<=3;i++)g.projectile(e,a+i*.294,e.damage*.54,5.9,13,'acid',null,.95);
    e.roar=hp>.48?5.46:3.84;e.exposed=1.48;
  }else if(e.kind==='herald'){
    const cross=!e.pattern;
    e.pattern=cross;
    for(let i=-2;i<=2;i++){
      const life=1.05+Math.abs(i)*.25;
      const dx=cross?i*2.47:0,dz=cross?0:i*2.47;
      g.s.strikes.push({x:p.x+dx+(p.dx||0)*.82,z:p.z+dz+(p.dz||0)*.82,r:1.99,life,span:life,source:-3,owner:e.id,damage:e.damage});
    }
    e.roar=hp>.45?5.3:3.98;e.exposed=1.58;
  }else{
    for(let j=0;j<13;j++)g.projectile(e,j*Math.PI*2/13+e.age,Math.ceil(e.damage*.64),5.22,15,'acid',null,.75);
    e.roar=4.8;e.exposed=1.43;
  }
}
