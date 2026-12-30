import {confine,hardDistance,passable,nearbyWalls,rectDistance,viaCut} from './boundaries.js';
import {getBand,randomSource,indexAt,WIDTH,EDGE,REAR,SPAN,HALF,railZ} from './front.js';
export {randomSource};
export const TAU = Math.PI * 2;
export const bound = (v, a, b) => Math.min(b, Math.max(a,v));
export const mix = (a,b,r) => a + (b-a)*r;
export const sq = (x,z) => x*x + z*z;
export const dist2 = (a,b) => sq(a.x-b.x,a.z-b.z);
export const angle = (x,z) => Math.atan2(x,z);
export const aimTo = (a,b) => angle(b.x-a.x,b.z-a.z);
export const delta = (a,b) => Math.atan2(Math.sin(b-a),Math.cos(b-a));
export const smooth = (a,b,t) => { t = bound((t-a)/(b-a),0,1); return t*t*(3-2*t); };
export const LIMIT=EDGE,SIZE=100,CELLS=SIZE*4;
export const rubble=getBand(0).obstacles;
const around=new Map();
function surroundings(z){
  const i=indexAt(z);
  let d=around.get(i);
  if(!d){
    const obstacles=[];
    for(let j=Math.max(-1,i-1);j<=i+1;j++)obstacles.push(...getBand(j).obstacles);
    d={obstacles,solid:obstacles.filter(o=>o.h>=1.54)};
    if(around.size>6)around.delete(around.keys().next().value);
    around.set(i,d);
  }
  return d;
}
const nearRubble=z=>surroundings(z).obstacles;
export function ditch(x,z,band=getBand(indexAt(z))){
  let best=9;
  for(let s of band.segments){
    const u=x-s.x,v=z-s.z;
    if(Math.abs(u)>s.len+3||Math.abs(v)>s.len+3)continue;
    const t=bound(u*s.dx+v*s.dz,0,s.len);
    best=Math.min(best,sq(u-s.dx*t,v-s.dz*t));
  }
  return Math.sqrt(best);
}
function heights(x,z,d,band){
  let h=.13*Math.sin(x*.24+z*.19)+.09*Math.cos(z*.38-x*.13)+.05*Math.sin(x*.73)*Math.cos(z*.75);
  h+=smooth(53,173,-z)*(.23*Math.sin(x*.41+z*.41)+.33*Math.cos(z*.26-x*.23));
  h+=-.96*(1-smooth(.72,1.39,d))+.21*(1-smooth(.03,.67,Math.abs(1.57-d)));
  for(const [cx,cz,r] of band.craters){
    const dx=cx-x,dz=cz-z;
    if(Math.abs(dx)>r*1.35||Math.abs(dz)>r*1.35)continue;
    const q=Math.sqrt(dx*dx+dz*dz)/r;
    h+=r*(.09*(1-smooth(0,.35,Math.abs(q-.91)))-.26*(1-smooth(.15,.88,q)));
  }
  if(Math.abs(x)>WIDTH){
    const trail=x-Math.sign(x)*(47.5+Math.sin(z*.153)*1.45);
    h*=.68;
    h+=smooth(.75,4.25,Math.abs(trail))*(.36+.32*Math.sin(.37*x+.12*z));
    for(const q of band.pools)h-=.23*(1-smooth(.5,1,Math.hypot(x-q.x,z-q.z)/q.r));
  }
  const rail=Math.abs(z-railZ(x));
  if(band.i===1&&Math.abs(x)<WIDTH)h=mix(.09,h,smooth(1.66,3.43,rail));
  if(band.i===-1)h=mix(h,.058,smooth(39,45,z));
  return h;
}
// Half-meter height samples are shared by physics, boardwalks and ground tiles.
// Store only the bands around the player, even in an hours-long run.
const floors=new Map(),stride=CELLS+1,rows=SPAN*2;
function samples(i){
  if(floors.has(i))return floors.get(i);
  const d={band:getBand(i),values:new Float32Array((rows+1)*stride).fill(NaN)};
  if(floors.size>7)floors.delete(floors.keys().next().value);
  floors.set(i,d);
  return d;
}
function point(layer,k){
  const cached=layer.values[k];
  if(cached===cached)return cached;
  const x=(k%stride)*.5-SIZE,z=layer.band.start+Math.floor(k/stride)*.5;
  const b=getBand(indexAt(z));
  layer.values[k]=heights(x,z,ditch(x,z,b),b);
  return layer.values[k];
}
export function elevation(x,z){
  const layer=samples(indexAt(z));
  const xx=bound((x+SIZE)*2,0,CELLS-.0001),zz=bound((z-layer.band.start)*2,0,rows-.0001);
  const i=(zz|0)*stride+(xx|0);
  if(xx%1===0&&zz%1===0)return point(layer,i);
  return mix(mix(point(layer,i),point(layer,i+1),xx%1),mix(point(layer,i+stride),point(layer,i+stride+1),xx%1),zz%1);
}
export function clearSpot(x,z,r=0.4,w=null) {
  if(w&&(!passable(w,x,z,r)||Math.abs(x)>EDGE-r||nearbyWalls(w,z).some(o=>rectDistance(x,z,o)<r)))return false;
  return !nearRubble(z).some(o=>sq(x-o.x,z-o.z)<(o.r+r)**2);
}
export function resolve(e,flight=false,w=null,oldX=e.x){
  if(!flight)for(let j=0;j<2;j++)for(const o of nearRubble(e.z)) {
    let dx=e.x-o.x,dz=e.z-o.z,rr=e.r+o.r;
    if(Math.abs(dx)>rr||Math.abs(dz)>rr||e.h>o.h) continue;
    const d2=dx*dx+dz*dz;
    if(d2<rr*rr){
      const q=rr/Math.sqrt(d2||1);
      e.x=o.x+(d2?dx*q:rr);e.z=o.z+dz*q;
    }
  }
  confine(e,w,flight,oldX);e.z=Math.min(e.z,REAR);
}
// Hulls are capsules. Use the same ends and radius for separation, formation
// slots and pathfinding. Patrol plans include the tank's whole travel range.
export function tankGap(x,z,tank,patrol=false,body=null){
  const u=x-(patrol?tank.homeX:tank.x),v=z-(patrol?tank.homeZ:tank.z);
  const a=patrol?tank.baseAngle??tank.a:tank.a;
  const nx=Math.sin(a),nz=Math.cos(a),half=.88+(patrol?tank.travel??.82:0);
  const along=bound(nx*u+nz*v,-half,half);
  const dx=u-nx*along,dz=v-nz*along,d=Math.sqrt(sq(dx,dz)),gap=d-1.38;
  if(body&&gap<body.r){
    body.x+=(d?dx/d:nz)*(body.r-gap);
    body.z+=(d?dz/d:-nx)*(body.r-gap);
  }
  return gap;
}
export function guide(e,a,tx,tz){
  // Hold one tangent while circling cover. Release it once line of travel is clear.
  let dx=Math.sin(a),dz=Math.cos(a),best=4,hit=null;
  for(const o of nearRubble(e.z)) {
    let vx=o.x-e.x,vz=o.z-e.z;
    if(Math.abs(vx)>6 || Math.abs(vz)>6)continue;
    let r=o.r+e.r+.09,t=vx*dx+vz*dz;
    if(t<0||t>best||Math.abs(dx*vz-dz*vx)>r||t>Math.hypot(tx-e.x,tz-e.z))continue;
    hit=o;best=t;
  }
  if(!hit){e.steering=0;return a}
  const side=Math.sin(a-aimTo(e,hit))>0?1:-1;
  if (!e.steering || e.avoidingX!==hit.x || e.avoidingZ!==hit.z) {
    e.steering=side;e.avoidingX=hit.x;e.avoidingZ=hit.z;
  }
  const r=hit.r+e.r+.18;
  return aimTo(e,hit)+e.steering*Math.asin(Math.min(1,r/Math.sqrt(dist2(e,hit))));
}
// Distance to the first fragment of solid cover along a shot. Low cover can be fired over.

export function coverDistance(x,z,h,dx,dz,dist,endH=h,w=null){
  const start=elevation(x,z)+h,finish=elevation(x+dx*dist,z+dz*dist)+endH;
  let best=hardDistance(w,x,z,dx,dz,dist);
  for(const o of surroundings(z).solid){
    const ux=o.x-x,uz=o.z-z,t=ux*dx+uz*dz;
    if(t<.1||t>best+o.r)continue;
    const radius=o.kind==='wall'?o.r*.78:o.r;
    const along=radius*radius-(ux*dz-uz*dx)**2;
    if(along<=0)continue;
    const entry=t-Math.sqrt(along);
    if(entry>=best||entry<0)continue;
    const h0=mix(start,finish,Math.min(1,t/Math.max(.01,dist)));
    if(elevation(o.x,o.z)+o.h>h0+.01)best=entry;
  }
  return best;
}
export function sight(b,t,h,w=null){
  const dx=t.x-b.x,dz=t.z-b.z,d=Math.hypot(dx,dz)||.001;
  return coverDistance(b.x,b.z,(b.h||0)+h,dx/d,dz/d,d,(t.h||0)+(t.r||0),w)>=d-.065;
}
// Local steering handles open ground. A short route over a clearance grid resolves pockets
// between two adjacent obstacles without making every creature search a grid on every frame.
const pitch=.75,side=81,mid=40;
const parents=new Int16Array(side*side),queue=new Int16Array(side*side);
const grids=new WeakMap(),defaultWorld={};
function grid(origin,center,w){
  const owner=w||defaultWorld;
  let cache=grids.get(owner);
  if(!cache||cache.rev!==w?.nav)grids.set(owner,cache={rev:w?.nav,grids:new Map()});
  const navigation=cache.grids,key=center+':'+origin;
  if(navigation.has(key))return navigation.get(key);
  const clearance=new Float32Array(side*side).fill(6);
  for(const r of nearRubble(origin)){
    const cx=mid+(r.x-center)/pitch,cz=mid+(r.z-origin)/pitch,reach=(r.r+2.6)/pitch;
    for(let j=Math.max(0,Math.ceil(cz-reach));j<=Math.min(side-1,cz+reach);j++)
      for(let k=Math.max(0,Math.ceil(cx-reach));k<=Math.min(side-1,cx+reach);k++){
        const q=j*side+k;
        clearance[q]=Math.min(clearance[q],Math.sqrt(sq(k-cx,j-cz))*pitch-r.r);
      }
  }
  if(w){
    for(const o of nearbyWalls(w,origin)){
      const cx=mid+(o.x-center)/pitch,cz=mid+(o.z-origin)/pitch;
      for(let j=Math.max(0,Math.floor(cz-(o.rz+2)/pitch));j<side&&j<=cz+(o.rz+2)/pitch;j++)
        for(let k=Math.max(0,Math.floor(cx-(o.rx+2)/pitch));k<side&&k<=cx+(o.rx+2)/pitch;k++){
          const n=j*side+k;
          clearance[n]=Math.min(clearance[n],rectDistance(center+(k-mid)*pitch,origin+(j-mid)*pitch,o));
        }
    }
    for(let x=0;x<side;x++){
      const u=(x-mid)*pitch+center,d=Math.abs(Math.abs(u)-WIDTH);
      if(d>2.4&&Math.abs(u)<EDGE-2)continue;
      for(let z=0;z<side;z++){
        const v=(z-mid)*pitch+origin,k=z*side+x;
        clearance[k]=Math.min(clearance[k],EDGE-Math.abs(u));
        if(d<=2.4&&!passable(w,u,v,.5)&&!passable(w,u,v,1.6))clearance[k]=Math.min(clearance[k],d-.13);
      }
    }
  }
  for(let j=side-1;j>=0&&origin+(j-mid)*pitch>REAR;j--)clearance.fill(0,j*side,(j+1)*side);
  if(navigation.size>6)navigation.delete(navigation.keys().next().value);
  navigation.set(key,clearance);
  return clearance;
}
// Temporary clearance belongs to this search only. Moving vehicles must
// never leave a blocked tile in the shared terrain cache.
const traffic=new Float32Array(side*side);
function withTanks(clearance,origin,center,allies){
  for(const a of allies){
    if(a.kind!=='tank'||a.dead)continue;
    const cx=mid+(a.x-center)/pitch,cz=mid+(a.z-origin)/pitch;
    if(cx< -5||cz< -5||cx>side+4||cz>side+4)continue;
    if(clearance!==traffic){traffic.set(clearance);clearance=traffic}
    for(let j=Math.max(0,Math.ceil(cz-5));j<side&&j<=cz+5;j++)
      for(let k=Math.max(0,Math.ceil(cx-5));k<side&&k<=cx+5;k++){
        const n=j*side+k;
        clearance[n]=Math.min(clearance[n],tankGap(center+(k-mid)*pitch,origin+(j-mid)*pitch,a));
      }
  }
  return clearance;
}
export function routeAround(e,t,w=null,allies=null){
  const center=bound(Math.round((e.x+t.x)/20)*10,-40,40);
  const origin=Math.min(30,Math.round((e.z+t.z)/20)*10);
  let clearance=grid(origin,center,w);
  if(allies)clearance=withTanks(clearance,origin,center,allies);
  const cellPos=i=>[center+(i%side-mid)*pitch,origin+(Math.floor(i/side)-mid)*pitch];
  const cellId=(x,z)=>bound(Math.round((x-center)/pitch)+mid,0,side-1)+side*bound(Math.round((z-origin)/pitch)+mid,0,side-1);
  const target=cellId(t.x,t.z),initial=cellId(e.x,e.z);
  let start=initial;
  // Project onto a *reachable* clear cell. Rounding alone can choose the other
  // side of a pair of obstacles, across a gap narrower than the creature.
  if(clearance[start]<e.r+.079){
    let nearest=Infinity,ix=initial%side,iz=(initial/side)|0;
    for(let k=Math.max(0,iz-3);k<=Math.min(side-1,iz+3);k++)
      for(let j=Math.max(0,ix-3);j<=Math.min(side-1,ix+3);j++){
        const c=j+k*side;
        if(clearance[c]<e.r+.079)continue;
        const [x,z]=cellPos(c),dx=x-e.x,dz=z-e.z,q=dx*dx+dz*dz;
        if(q>=nearest)continue;
        let clear=true;
        for(let t=.2;t<1;t+=.2)if(!clearSpot(e.x+dx*t,e.z+dz*t,e.r-.048,w)){clear=false;break}
        if(clear){nearest=q;start=c}
      }
  }
  let best=start,bestD=Infinity,head=0,tail=1;
  queue[0]=start;parents.fill(-1);parents[start]=start;
  while(head<tail){
    let c=queue[head++],x=c%side,z=Math.floor(c/side);
    const dx=center+(x-mid)*pitch-t.x,dz=origin+(z-mid)*pitch-t.z,d=dx*dx+dz*dz;
    if(d<bestD){bestD=d;best=c}
    if(c===target||bestD<.81)break;
    for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++){
      if(x+j<0||x+j>=side||z+k<0||z+k>=side)continue;
      let next=c+j+side*k;
      if(parents[next]>=0)continue;
      // A rounded start cell can fall inside the rim of a bunker. A creature
      // may leave the rim via any step that strictly increases its clearance.
      const leaving=clearance[c]<e.r+.079&&clearance[next]>clearance[c]+.008;
      if(!leaving&&clearance[next]<e.r+.079)continue;
      if(!leaving&&c!==start&&j&&k&&Math.min(clearance[c+j],clearance[c+side*k])<e.r-.106)continue;
      parents[next]=c;queue[tail++]=next;
    }
  }
  const result=[];
  for(let cell=best;cell!==start;cell=parents[cell])result.push(cellPos(cell));
  if(start!==initial)result.push(cellPos(start));
  result.reverse();return result.slice(0,14);
}
export function chase(e,t,a,d,w=null){
  if(w){
    const goal=viaCut(w,e,t);
    if(goal!==t){a=aimTo(e,goal);t=goal;d=Math.sqrt(dist2(e,t))}
    if(e.nav!==w.nav){e.nav=w.nav;e.route=null;e.checkAt=0}
  }
  if(!e.checkAt||e.age>=e.checkAt){
    if((e.checkAt&&e.movingSince>=.5&&e.lastDistance-d<.29&&d>1.2)||
      (w&&d>1&&hardDistance(w,e.x,e.z,Math.sin(a),Math.cos(a),d)<d-.08)){
      e.route=routeAround(e,t,w);
    }
    e.checkAt=e.age+1.18;e.movingSince=0;e.lastDistance=d;
  }
  if(e.route?.length){
    while(e.route.length&&sq(e.x-e.route[0][0],e.z-e.route[0][1])<.111)e.route.shift();
    if(e.route.length)return angle(e.route[0][0]-e.x,e.route[0][1]-e.z);
  }
  return guide(e,a,t.x,t.z);
}
