import {zoneKey,postFor,indexAt,laneAt,survivors,medic} from './front.js';
import {dist2,aimTo,delta,sight,bound} from './field.js';
import {connected,nearbyWalls,rectDistance,wallHit} from './boundaries.js';
import {sectorClear} from './hives.js';

const names=['Старшина Белов','Инженер Рудина','Сержант Исаков','Капитан Соколов','Связистка Юдина','Ефрейтор Ким','Лейтенант Орлов','Радист Волков'];
export function fortAt(l,i){
  if(!l&&i===-1)return {...medic,number:'05',count:1,i,base:true};
  if(!l&&i===0)return {x:3.65,z:3.94,number:'06',count:1,i,base:true};
  return postFor(l,i);
}
export function postName(l,i){
  return i===-1?'Врач Левина':names[(i+8+3*l)%names.length];
}
function createFort(w,l,i){
  const site=fortAt(l,i);if(!site)return null;
  const id=zoneKey(w,l,i),{x,z,count}=site;
  const post=w.posts[id]={...site,l,id,secured:false,walls:[],npc:count?132:0,turret:!site.base&&count?238:0};
  if(site.base)return post;
  const wall=(ux,uz,rx,rz,gate=false)=>{
    const slot=post.walls.length,health=gate?140:235;
    const alive=count || !gate&&(i+slot)%3===0;
    post.walls.push({id:id+':wall'+slot,post:id,x:x+ux,z:z+uz,rx,rz,gate,hp:alive?health:0,maxHp:health,open:false,slide:0});
  };
  // A wide, permanently open supply entrance faces the rear. Shutters on
  // the north side retract for friendlies and remain open after securing it.
  for(const v of [-1,1]){
    wall(v*3.06,-3.26,1.29,.26);wall(v*4.14,0,.22,3.18);
    wall(v*3.09,3.16,1.27,.22);
  }
  wall(0,-3.26,1.78,.2,true);
  w.nav++;
  return post;
}
export function visiblePosts(s){
  if(s.range||s.sortie?.id==='siege')return [];
  const w=s.world,p=s.player,i=indexAt(p.z),list=[];
  for(let j=Math.max(-1,i-1);j<=i+1;j++)for(let l of [-1,0,1]){
    const a=w.posts[zoneKey(w,l,j)];
    if(a&&dist2(p,a)<50**2)list.push(a);
  }
  return list;
}
function deploy(g,post,job){
  const tower=job==='turret',side=post.l||Math.sign(post.x);
  const x=post.x+(tower?-2.79*side:post.base?0:-1.86*side),z=post.z+(tower?-3.99:post.base?.12:1.46);
  const a=g.ally(tower?'turret':'soldier',x,z);
  a.post=post.id;a.duty=job;a.hp=post[job];a.maxHp=tower?238:132;
  a.r=tower?.55:.4;a.a=a.turret=Math.PI;a.travel=0;a.dir=Math.PI;
  if(!tower)a.npc=postName(post.l,post.i);
}
export function postLoss(s,a){
  if(!a.post)return;
  const post=s.world.posts[a.post];
  post[a.duty]=0;s.world.dirty=true;
}
export function wakeForts(g){
  const s=g.s,p=s.player,w=s.world;
  if(s.range||s.sortie?.id==='siege')return;
  const i=indexAt(p.z),active=new Set();
  for(let k=s.allies.length-1;k>=0;k--){
    const a=s.allies[k];if(!a.post)continue;
    const post=w.posts[a.post];
    post[a.duty]=Math.max(0,a.hp);
    if(dist2(p,post)>43**2)s.allies.splice(k,1);
    else active.add(a.post+a.duty);
  }
  for(let j=Math.max(-1,i-1);j<=i+1;j++)for(const l of [-1,0,1]){
    const site=fortAt(l,j);
    if(!site||dist2(site,p)>40**2)continue;
    const known=w.posts[zoneKey(w,l,j)];
    const u=known||createFort(w,l,j);
    if(!known&&!l&&j>0&&!survivors(s,j))u.npc=0;
    for(const job of ['npc','turret'])if(u[job]>0&&!active.has(u.id+job))deploy(g,u,job);
  }
  w.postWake={x:p.x,z:p.z};
}
export function fortTick(g,dt){
  const s=g.s,w=s.world,p=s.player;
  if(s.sortie?.id==='siege')return;
  if(!w.postWake||dist2(w.postWake,p)>2.4**2)wakeForts(g);
  for(const u of visiblePosts(s)){
    if(!u.secured&&u.i>=0&&sectorClear(s,u.l,u.i)){
      u.secured=true;w.dirty=true;
      if(!u.base){
        if(!u.turret){u.turret=238;deploy(g,u,'turret')}
        for(const a of s.allies)if(a.post===u.id)a.hp=a.maxHp;
        g.drop('aid',u.x,u.z+1.8,48,0,true,'fort-aid');
        g.drop('gun',u.x+1.14,u.z+.67,1,Math.min(3,g.grade()+1),true,'fort-crate');
        g.notice('Опорный пункт '+u.number+' · Припасы у ворот','radio');
      }
    }
    const door=u.walls.at(-1);if(!door?.hp||dist2(u,p)>30**2)continue;
    const open=u.secured||dist2(p,door)<4.3**2||s.allies.some(a=>(a.role||a.convoy)&&!a.dead&&dist2(a,door)<3.5**2);
    door.slide=bound(door.slide+(open?1:-1)*dt*4,0,1);
    const through=door.slide>.76||door.open&&s.foes.some(e=>!e.dead&&!e.fly&&rectDistance(e.x,e.z,door)<e.r+.08);
    if(door.open!==through){door.open=through;w.nav++}
  }
}
export function crack(g,o,damage){
  if(!o?.hp)return;
  const w=g.s.world;
  o.hp=Math.max(0,o.hp-damage);
  g.event('spark',{x:o.x,z:o.z,h:1.4,color:0xffb541});
  if(!o.hp){
    w.nav++;w.dirty=true;
    g.event('blast',{x:o.x,z:o.z,r:1.58,style:'enemy'});
  }
}
export function siegeWall(g,e,t){
  if(e.fly||e.wind||e.charge||e.stun>0||e.cd>0)return false;
  const s=g.s,w=s.world;
  if(connected(w,e,t))return false;
  const x=t.x-e.x,z=t.z-e.z,d=Math.hypot(x,z);
  const hit=wallHit(w,e.x,e.z,x/d,z/d,d);
  if(!hit||hit.d>e.r+.86)return false;
  e.a=aimTo(e,t);e.recoil=.32;e.cd=1.21;
  crack(g,hit.wall,e.kind==='bastion'?340:e.damage*2.36);
  return true;
}
export function civilianTick(g,a,dt){
  const s=g.s,p=s.player,tower=a.kind==='turret';
  if(!tower){
    a.a=dist2(p,a)<16?aimTo(a,p):Math.PI;
    return;
  }
  a.scan=(a.scan||0)-dt;
  if(a.scan<=0){
    const e=g.nearest(a,15.3);
    a.target=e?.id??null;a.scan=.17;
  }
  const e=s.foes.find(e=>!e.dead&&e.id===a.target);
  const desired=e?aimTo(a,e):Math.PI+.57*Math.sin(s.time*.78+a.id);
  a.a+=bound(delta(a.a,desired),-dt*4.6,dt*4.6);
  if(!e||a.cd>0||dist2(e,a)>15.4**2||Math.abs(delta(a.a,desired))>.1||!sight(a,e,1.24,s.world))return;
  a.recoil=.13;a.burst=((a.burst||0)+1)%4;a.cd=a.burst?.143:1.24;
  g.event('ray',{x:a.x,z:a.z,h:1.47,x2:e.x,z2:e.z,h2:e.h+e.r,style:'squad',hit:true});
  g.damage(e,16*(1+.18*(s.wave-1)),false,false,true,'turret');
}
export function nearNPC(s){
  if(s.range||s.sortie)return null;
  let best=null,d=2.61**2;
  for(const a of s.allies)if(a.npc&&!a.dead&&dist2(a,s.player)<d&&connected(s.world,a,s.player)){
    best=a;d=dist2(a,s.player);
  }
  return best;
}
