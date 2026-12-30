import {angle,clearSpot,dist2,resolve,routeAround,sq,tankGap} from './field.js';
import {connected,viaCut} from './boundaries.js';
import {laneAt,REAR} from './front.js';

function free(s,x,z,r,patrol=false){
  if(z+r>REAR||!clearSpot(x,z,r,s.world))return false;
  for(const b of s.allies){
    if(b.kind==='tank'&&!b.dead&&tankGap(x,z,b,patrol)<r)return false;
  }
  return true;
}

// Fit the entire patrol circle on walkable ground. Reuse it until the walls
// change. This also works for sentries with only 32 cm of room to manoeuvre.
const circuits=new WeakMap();
function circuit(s,a){
  const saved=circuits.get(a);
  if(saved&&saved.nav===s.world.nav)return saved;
  const span=a.travel??1.16;
  for(const radius of [span,span*.68,span*.4,0]){
    for(let i=0;i<13;i++){
      const shift=i?(span-radius+.24):0;
      const x=a.homeX+Math.cos(i*Math.PI/6)*shift,z=a.homeZ+Math.sin(i*Math.PI/6)*shift;
      if(!free(s,x,z,a.r+radius+.035,true))continue;
      const path={x,z,radius,nav:s.world.nav};
      circuits.set(a,path);return path;
    }
  }
  return {x:a.homeX,z:a.homeZ,radius:span};
}

// Shorten a blocked slot towards the leader instead of aiming through a wall,
// into the side of a tank or outside the accessible part of the map.
export function formation(s,a){
  const p=s.unit.anchor||s.player;
  const dx=a.role==='medic'?-1.63:a.role==='gunner'?1.94:-.22;
  const dz=a.role==='medic'?1.04:a.role==='gunner'?-.54:2.4;
  for(let k=s.unit.anchor?.75:1;k>0;k-=.25){
    const t={x:p.x+dx*k,z:p.z+dz*k};
    if(laneAt(t.x)===laneAt(p.x)&&free(s,t.x,t.z,.41)&&connected(s.world,p,t))return t;
  }
  // A tank can drive over a previously clear hold point. Find a nearby
  // usable slot on this side without moving the anchor or teleporting anyone.
  if(!free(s,p.x,p.z,.38)){
    for(const radius of [1.3,2.7,3.5])for(let i=0;i<8;i++){
      const turn=Math.atan2(dx,dz)+i*Math.PI/4;
      const t={x:p.x+Math.sin(turn)*radius,z:p.z+Math.cos(turn)*radius};
      if(laneAt(t.x)===laneAt(p.x)&&free(s,t.x,t.z,.41)&&connected(s.world,p,t))return t;
    }
  }
  return {x:p.x,z:p.z};
}

function direct(s,a,t){
  const dx=t.x-a.x,dz=t.z-a.z,steps=Math.ceil(Math.hypot(dx,dz)/.34);
  for(let i=1;i<steps;i++){
    if(!free(s,a.x+dx*i/steps,a.z+dz*i/steps,a.r-.01))return false;
  }
  return true;
}

// Cache the short detour, not the moving destination. Re-evaluate on a turn,
// a new opening, or a blocked step. There is no path through an intact fence.
function waypoint(s,a,t,dt){
  const w=s.world;
  a.pathTime=(a.pathTime||0)-dt;
  if(a.pathTime<=0||a.nav!==w.nav||sq(t.x-a.goalX,t.z-a.goalZ)>4){
    a.nav=w.nav;a.goalX=t.x;a.goalZ=t.z;a.pathTime=.3;
    a.route=direct(s,a,t)?null:routeAround(a,t,w,s.allies);
  }
  const path=a.route;
  while(path?.length&&sq(a.x-path[0][0],a.z-path[0][1])<.23**2)path.shift();
  return path?.length?{x:path[0][0],z:path[0][1]}:t;
}

function step(g,a,t,speed,dt){
  const x=a.x,z=a.z,dx=t.x-x,dz=t.z-z;
  const scale=Math.min(1,dt*speed/(Math.hypot(dx,dz)||1));
  a.x+=dx*scale;a.z+=dz*scale;
  g.avoidTanks(a);resolve(a,false,g.s.world,x);
  const moved=Math.hypot(a.x-x,a.z-z);
  // Only actual displacement drives the feet, including when sliding along cover.
  if(moved<.0001){a.motion=0;return}
  a.dir=angle(a.x-x,a.z-z);
  a.walk+=moved*(a.role?2.56:3);
  a.motion=Math.min(a.role?.9:.73,moved/(dt*(a.role?4:1.3)));
}

export function follow(g,a,dt){
  const s=g.s,t=viaCut(s.world,a,formation(s,a)),d=Math.sqrt(dist2(a,t));
  if(d<.09){a.motion=0;a.route=null;a.pathTime=0;return}
  const goal=waypoint(s,a,t,dt);
  const speed=Math.min(13,4.2+d*1.39+s.player.stats.rush*.059,8*d);
  step(g,a,goal,speed,dt);
}

export function patrol(g,a,target,dt){
  const s=g.s,c=circuit(s,a),phase=s.time*.77/Math.max(.65,c.radius)+a.id;
  let t={x:c.x+Math.cos(phase)*c.radius,z:c.z+Math.sin(phase)*c.radius};
  if(target&&dist2(a,target)<4.9&&sq(a.x-a.homeX,a.z-a.homeZ)<8){
    t={x:a.x+(a.x-target.x)*2,z:a.z+(a.z-target.z)*2};
  }else if(dist2(a,c)>(c.radius+.12)**2)t=waypoint(s,a,t,dt);
  step(g,a,t,target?1.6:2.6,dt);
}
