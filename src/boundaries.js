import {WIDTH,EDGE,REAR,worldID,indexAt,laneAt,zoneKey,lineDepth,laneGate} from './front.js';

export const SECTION=8,CUT_TIME=.66;
export const tools={
  '-1':{name:'Медные кусачки',label:'Медь',where:'в центре',target:'В джунгли',stat:'copper',need:300,color:'#ffb06f'},
  1:{name:'Железные кусачки',label:'Железо',where:'в джунглях',target:'На ледник',stat:'iron',need:500,color:'#9de6ff'}
};
const nearest=n=>Math.floor(n/SECTION+.5);
export function section(w,l,z){
  const slot=nearest(z),center=slot*SECTION;
  return {id:worldID(w,l,indexAt(center),'wire'+slot),l,x:l*WIDTH,z:center};
}
export function gap(w,l,z,r=0){
  const seg=section(w,l,z);
  return !!w.cuts[seg.id]&&Math.abs(z-seg.z)+r<=SECTION/2-.13;
}
export function passable(w,x,z,r){
  const l=Math.sign(x);
  return Math.abs(Math.abs(x)-WIDTH)>r+.12||gap(w,l,z,r);
}
export function progressFor(s,l){
  const tool=tools[l],k=tool.stat;
  const n=Math.min(tool.need,(s.tour.base[k]||0)+(s.tour[k]||0));
  return {...tool,n,remaining:tool.need-n,ready:n>=tool.need};
}
export function tally(g,e,credit){
  if(g.s.range||!(credit==='hero'||credit==='squad')||(e.lane!==0&&e.lane!==-1))return;
  const l=e.lane===-1?1:-1,t=g.s.tour,tool=tools[l],k=tool.stat;
  t[k]=(t[k]||0)+1;
  if(t.base[k]+t[k]===tool.need){
    g.account();g.s.world.dirty=true;g.event('radio');
    g.notice(tool.name+' получены · '+tool.target,'evolve');
  }
}
// Advancing past a boss line opens that depth across the map. Crossing a
// fence never requires beating the same line again in a different biome.
export function depthLimit(s){
  const cleared=l=>s.world.block[l]??laneGate(s,l);
  return -lineDepth(Math.max(cleared(-1),cleared(0),cleared(1)));
}
export function fenceContext(s){
  if(s.range||s.sortie)return null;
  const p=s.player,w=s.world,l=Math.sign(p.x);
  if(Math.abs(Math.abs(p.x)-WIDTH)>2.72)return null;
  const seg=section(w,l,p.z);
  if(w.cuts[seg.id])return null;
  return {...seg,...progressFor(s,l),returning:laneAt(p.x)!==0};
}
export function cutTick(g,dt,held){
  const s=g.s,w=s.world,b=fenceContext(s);
  if(!b?.ready||!held||s.player.h>.05){w.cut=null;return}
  if(w.cut?.id!==b.id){
    w.cut={...section(w,b.l,b.z),t:0};
    g.event('snip',{x:b.x,z:b.z});
  }
  w.cut.t+=dt;
  if(w.cut.t<CUT_TIME)return;
  w.cuts[b.id]=section(w,b.l,b.z);w.nav++;w.dirty=true;w.cut=null;
  g.event('snip',{x:b.x,z:b.z,done:true});
  g.notice('Проход открыт в обе стороны','radio');
}
export function gateClamp(s,fromX){
  if(s.range)return;
  const p=s.player;
  if(s.sortie&&laneAt(p.x)!==laneAt(fromX))p.x=fromX;
  // The limit is identical on both sides of a cut. Enforce it even when
  // knockback or a restored position puts the player beyond the front.
  p.z=Math.max(p.z,depthLimit(s));
}
export function viaCut(w,a,to){
  if(!w||laneAt(a.x)===laneAt(to.x))return to;
  const l=laneAt(a.x)||laneAt(to.x);
  const sign=laneAt(a.x)?-l:l;
  let best=null,d=Infinity;
  for(const hole of Object.values(w.cuts)){
    if(hole.l!==l)continue;
    const q=Math.abs(hole.z-a.z)+Math.abs(hole.z-to.z)*.72;
    if(q<d){best=hole;d=q}
  }
  if(!best)return a;
  const lined=Math.abs(best.z-a.z)<SECTION/2-a.r-.61;
  return {x:best.x+sign*(lined?2.35:-1.52),z:best.z};
}

// A wall is a narrow rectangle; both shots and movement use its actual edges.
// The cache holds references only, never a second copy of destructible health.
const walls=new WeakMap();
export function nearbyWalls(w,z){
  if(!w)return [];
  const i=indexAt(z);
  let b=walls.get(w);
  if(!b||b.nav!==w.nav)walls.set(w,b={nav:w.nav,parts:new Map()});
  if(!b.parts.has(i)){
    const list=[];
    for(let j=Math.max(0,i-1);j<=i+1;j++)for(const l of [-1,0,1]){
      const post=w.posts[zoneKey(w,l,j)];
      if(post?.walls)for(const wall of post.walls)if(wall.hp>0&&!wall.open)list.push(wall);
    }
    if(b.parts.size>6)b.parts.delete(b.parts.keys().next().value);
    b.parts.set(i,list);
  }
  return b.parts.get(i);
}
export function rectDistance(x,z,o){
  return Math.hypot(Math.max(0,Math.abs(x-o.x)-o.rx),Math.max(0,Math.abs(z-o.z)-o.rz));
}
function outsideRect(e,o){
  const u=e.x-o.x,v=e.z-o.z,dx=Math.abs(u)-o.rx,dz=Math.abs(v)-o.rz;
  if(dx>=e.r||dz>=e.r)return;
  if(dx>0&&dz>0){
    const d=Math.hypot(dx,dz);
    if(d>=e.r)return;
    e.x+=Math.sign(u)*dx*(e.r/d-1);e.z+=Math.sign(v)*dz*(e.r/d-1);
  }else if(dx>dz)e.x=o.x+(u<0?-1:1)*(o.rx+e.r);
  else e.z=o.z+(v<0?-1:1)*(o.rz+e.r);
}
export function confine(e,w,flight=false,oldX=e.x){
  if(!w){e.x=Math.max(-WIDTH,Math.min(WIDTH,e.x));return}
  // Even hovering attackers need clear space. Hiding in a gun slit would
  // otherwise let them shoot out of a panel without being targetable.
  for(const o of nearbyWalls(w,e.z))outsideRect(e,o);
  const l=Math.sign(e.x),d=Math.abs(e.x)-WIDTH;
  if(Math.abs(d)<e.r+.13&&!gap(w,l,e.z,e.r)){
    const old=oldX*l>WIDTH?1:-1;
    // End posts have thickness. Do not eject onto the other side if pushed
    // by a tank or by a blast while stepping out of a gap.
    if(gap(w,l,e.z,0)&&Math.abs(d)<e.r+.12){
      const center=nearest(e.z)*SECTION;
      e.z=center+Math.sign(e.z-center)*(SECTION/2-e.r-.14);
    }else e.x=l*(WIDTH+old*(e.r+.13));
  }
  const limit=EDGE-e.r;
  e.x=Math.min(limit,Math.max(-limit,e.x));e.z=Math.min(REAR,e.z);
}
export function wallHit(w,x,z,dx,dz,d){
  if(!w)return null;
  let best=d,wall=null;
  for(const o of nearbyWalls(w,z)){
    if(Math.abs(o.x-x)>d+o.rx||Math.abs(o.z-z)>d+o.rz)continue;
    const u=o.x-x,v=o.z-z;
    if(Math.abs(dx)<1e-8&&Math.abs(u)>o.rx||Math.abs(dz)<1e-8&&Math.abs(v)>o.rz)continue;
    const x1=Math.abs(dx)<1e-8?-Infinity:(u-Math.sign(dx)*o.rx)/dx;
    const x2=Math.abs(dx)<1e-8?Infinity:(u+Math.sign(dx)*o.rx)/dx;
    const z1=Math.abs(dz)<1e-8?-Infinity:(v-Math.sign(dz)*o.rz)/dz;
    const z2=Math.abs(dz)<1e-8?Infinity:(v+Math.sign(dz)*o.rz)/dz;
    const entry=Math.max(x1,z1);
    if(entry>=-.01&&entry<best&&entry<=Math.min(x2,z2)){best=entry;wall=o}
  }
  return wall?{wall,d:best}:null;
}
export function wireDistance(w,x,z,dx,dz,d){
  if(!w||Math.abs(dx)<1e-8)return d;
  for(const l of [-1,1]){
    const t=(l*WIDTH-x)/dx;
    if(t>=0&&t<=d&&!gap(w,l,z+t*dz))d=Math.max(0,t-.075);
  }
  return d;
}
export function hardDistance(w,x,z,dx,dz,d){
  d=wireDistance(w,x,z,dx,dz,d);
  return wallHit(w,x,z,dx,dz,d)?.d??d;
}
export function connected(w,a,b,walls=true){
  const x=b.x-a.x,z=b.z-a.z,d=Math.hypot(x,z);
  return d<.01||(walls?hardDistance:wireDistance)(w,a.x,a.z,x/d,z/d,d)>=d-.015;
}
