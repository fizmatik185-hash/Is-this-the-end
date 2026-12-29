export const TAU = Math.PI * 2;
export const bound = (v, a, b) => Math.min(b, Math.max(a,v));
export const mix = (a,b,r) => a + (b-a)*r;
export const sq = (x,z) => x*x + z*z;
export const dist2 = (a,b) => sq(a.x-b.x,a.z-b.z);
export const angle = (x,z) => Math.atan2(x,z);
export const aimTo = (a,b) => angle(b.x-a.x,b.z-a.z);
export const delta = (a,b) => Math.atan2(Math.sin(b-a),Math.cos(b-a));
export const smooth = (a,b,t) => { t = bound((t-a)/(b-a),0,1); return t*t*(3-2*t); };
export function randomSource(seed) {
  return () => ((seed = Math.imul(1664525,seed)+1013904223>>>0) / 4294967296);
}
export const LIMIT=30.5;
export const trenches = [
  [-24,-16,-18,-16,-14,-12,-8,-12,-4,-8,3,-8,6,-11,16,-11,20,-15,27,-15],
  [-28,8,-21,8,-17,4,-9,4,-6,7,2,7,6,11,14,11,18,7,25,7],
  [-14,22,-7,22,-3,18,6,18,12,24,26,24],
  [-27,-23,-17,-23,-14,-26,1,-26,6,-21,15,-21,19,-25,26,-25],
  [16,-11,16,-4,19,-1,19,6],
  [-18,-16,-18,-10,-21,-7,-21,7]
];
export const segments=[];
for (const path of trenches) for(let i=0;i<path.length-2;i+=2){
  let x=path[i],z=path[i+1],dx=path[i+2]-x,dz=path[i+3]-z,len=Math.hypot(dx,dz);
  segments.push({x,z,dx:dx/len,dz:dz/len,len,yaw:angle(dx,dz)});
}
export function ditch(x,z) {
  let best=9;
  for(let i=0;i<segments.length;i++){
    const s=segments[i],u=x-s.x,v=z-s.z;
    if(Math.abs(u)>s.len+3||Math.abs(v)>s.len+3)continue;
    const t=bound(u*s.dx+v*s.dz,0,s.len);
    best=Math.min(best,sq(u-s.dx*t,v-s.dz*t));
  }
  return Math.sqrt(best);
}
export const craters=[
  [-4.3,-2.1,2.15],[7.4,4,2.35],[11,-5,1.65],[-11,-7,2.8],[0,-16,2.8],
  [-15,11,1.8],[-4,13,1.9],[8,15,1.3],[19,16,2.85],[-25,18,2.9],
  [-21,26,1.6],[3,27,3.5],[25,-21,2.95],[26,-6,3.35],[-28,-11,2.2],
  [-7,-21,2.6],[9,-16,1.5],[-14,-19,1.9],[-25,-1,1.85],[14,1.6,1.5]
];
export const rubble = [
  // Kind, center, yaw in radians, collision radius, clearance for jumps.
  ['wreck',6,-4.2,-1.03,2,1.65],['wreck',-12,8.8,1.1,1.92,1.7],
  ['wreck',-22.9,-20.3,0.55,1.9,1.85],['wreck',22,20,-2,1.93,1.72],
  ['wreck',-4.6,26.7,-.8,1.9,1.72],['wreck',23,-9.9,2.75,1.97,1.69],
  ['bunker',-9.3,-1.8,1.2,2.15,2.55],['bunker',11.6,-25,.34,2.2,2.55],
  ['bunker',13.45,6.4,-2.36,2.24,2.55],['bunker',-14.8,18,-3.05,2.17,2.55],
  ['bunker',-26.3,-7,2.0,2.27,2.55],['bunker',27.6,2,-1.32,2.28,2.55],
  ['wall',-3.9,-12.95,1.48,1.42,2],['wall',18,-18,-.69,1.62,2],
  ['wall',27,12,0,1.55,2],['wall',-21.9,15,.3,1.6,2],
  ['wall',-10.2,-26.9,-.6,1.5,2],['wall',8.3,22.9,1,1.3,2],
  ['wall',-2.6,16.6,.7,1.2,2],
  ['hedgehog',-5.4,2.55,-.2,.77,.96],['hedgehog',8.6,-8.35,1,.78,1],
  ['hedgehog',-14.6,-6,2,.8,1],['hedgehog',-1,-22.7,.3,.74,.96],
  ['hedgehog',4.8,14.7,2.2,.77,.96],['hedgehog',21.62,3,.65,.8,1],
  ['hedgehog',-19,11,2.5,.8,.96],['hedgehog',-5.2,9.8,1.2,.75,.96],
  ['hedgehog',9.8,2,.8,.82,1],['hedgehog',-14,25,.6,.76,.95],
  ['hedgehog',18,26,1.5,.76,.95],['hedgehog',-27,2,1,.75,.97],
  ['sacks',-2.6,4.8,1.58,1.04,.67],['sacks',-2,-6,1.57,1.08,.67],
  ['sacks',1,-6,1.57,1.05,.67],['sacks',-11.2,2,1.58,1.1,.67],
  ['sacks',-13.9,2,1.58,1.1,.67],['sacks',10.6,9.1,1.65,1.08,.67],
  ['sacks',14,-7.6,0,1,.67],['sacks',4.6,-15,2.27,1.1,.65],
  ['sacks',-22.7,-11.7,.29,1.1,.67],['sacks',-12,14.2,1.29,1,.67],
  ['sacks',19.6,-12.1,2.41,1,.67],['sacks',-6,-17,1.32,1,.67],
  ['sacks',-24,21.6,.5,1,.67],['sacks',-1,21,1.5,1.1,.67]
].map(([kind,x,z,yaw,r,h])=>({kind,x,z,yaw,r,h}));

export function heights(x,z,d=ditch(x,z)){
  let h = .13*Math.sin(x*.24+z*.19)+.09*Math.cos(z*.38-x*.13)+.05*Math.sin(x*.73)*Math.cos(z*.75);
  h+= -.94*(1-smooth(.76,1.42,d))+.24*(1-smooth(.04,.65,Math.abs(1.58-d)));
  for (const [cx,cz,r] of craters) {
    if (Math.abs(cx-x)>r*1.35 || Math.abs(cz-z)>r*1.35) continue;
    let q=Math.hypot(cx-x,cz-z)/r;
    h+=r*(.09*(1-smooth(.0,.35,Math.abs(q-.91))) - .26*(1-smooth(.15,.88,q)));
  }
  return h;
}
// Same height samples for physics and the terrain triangles.
export const SIZE=44, CELLS=SIZE*4;
const ground=new Float32Array((CELLS+1)**2);
export const trenchMap=new Float32Array(ground.length);
for(let i=0;i<ground.length;i++) {
  const x=i%(CELLS+1)*.5-SIZE,z=Math.floor(i/(CELLS+1))*.5-SIZE;
  const d=ditch(x,z);
  ground[i]=heights(x,z,d);trenchMap[i]=d;
}
export function elevation(x,z,map=ground) {
  x=bound((x+SIZE)*2,0,CELLS-.001);z=bound((z+SIZE)*2,0,CELLS-.001);
  const i=(z|0)*(CELLS+1)+(x|0);
  return mix(mix(map[i],map[i+1],x%1),mix(map[i+CELLS+1],map[i+CELLS+2],x%1),z%1);
}
export function clearSpot(x,z,r=0.4) {
  return !rubble.some(o=>sq(x-o.x,z-o.z)<(o.r+r)**2);
}
export function resolve(e,flight=false){
  if(!flight)for(let j=0;j<2;j++)for(const o of rubble) {
    let dx=e.x-o.x,dz=e.z-o.z,rr=e.r+o.r;
    if(Math.abs(dx)>rr||Math.abs(dz)>rr||e.h>o.h) continue;
    const d2=dx*dx+dz*dz;
    if(d2<rr*rr){
      const q=rr/Math.sqrt(d2||1);
      e.x=o.x+(d2?dx*q:rr);e.z=o.z+dz*q;
    }
  }
  e.x=bound(e.x,-LIMIT,LIMIT);e.z=bound(e.z,-LIMIT,LIMIT);
}
export function guide(e,a,tx,tz){
  // Hold one tangent while circling cover. Release it once line of travel is clear.
  let dx=Math.sin(a),dz=Math.cos(a),best=4,hit=null;
  for(const o of rubble) {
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
const solid=rubble.filter(o=>o.h>=1.55);
export function coverDistance(x,z,h,dx,dz,dist,endH=h){
  const start=elevation(x,z)+h,finish=elevation(x+dx*dist,z+dz*dist)+endH;
  let best=dist;
  for(const o of solid){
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
export function sight(b,t,h){
  const dx=t.x-b.x,dz=t.z-b.z,d=Math.hypot(dx,dz)||.001;
  return coverDistance(b.x,b.z,b.h+h,dx/d,dz/d,d,t.h+t.r)>=d-.11;
}
// Local steering handles open ground. A short route over a clearance grid resolves pockets
// between two adjacent obstacles without making every creature search a grid on every frame.
const pitch=.75,side=81,mid=40,clearance=new Float32Array(side**2);
let ready=false;
const cellPos=i=>[(i%side-mid)*pitch,(Math.floor(i/side)-mid)*pitch];
const cellId=(x,z)=>bound(Math.round(x/pitch)+mid,0,side-1)+side*bound(Math.round(z/pitch)+mid,0,side-1);
const parents=new Int16Array(side*side),queue=new Int16Array(side*side);
export function routeAround(e,t){
  if(!ready){
    for(let i=0;i<side**2;i++){
      const [x,z]=cellPos(i);
      let dist=5;
      for(let r of rubble){
        const dx=x-r.x,dz=z-r.z;
        if(Math.abs(dx)>5||Math.abs(dz)>5)continue;
        dist=Math.min(dist,Math.sqrt(dx*dx+dz*dz)-r.r);
      }
      clearance[i]=dist;
    }
    ready=true;
  }
  const start=cellId(e.x,e.z),target=cellId(t.x,t.z);
  let best=start,bestD=Infinity,head=0,tail=1;
  queue[0]=start;parents.fill(-1);parents[start]=start;
  while(head<tail){
    let c=queue[head++],x=c%side,z=Math.floor(c/side);
    const dx=(x-mid)*pitch-t.x,dz=(z-mid)*pitch-t.z,d=dx*dx+dz*dz;
    if(d<bestD){bestD=d;best=c}
    if(c===target||bestD<.81)break;
    for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++){
      if(x+j<0||x+j>=side||z+k<0||z+k>=side)continue;
      let next=c+j+side*k;
      if(parents[next]>=0||clearance[next]<e.r+.079)continue;
      if(c!==start&&j&&k&&Math.min(clearance[c+j],clearance[c+side*k])<e.r-.106)continue;
      parents[next]=c;queue[tail++]=next;
    }
  }
  const result=[];
  for(let cell=best;cell!==start;cell=parents[cell])result.push(cellPos(cell));
  result.reverse();return result.slice(0,14);
}
export function chase(e,t,a,d){
  if(!e.checkAt||e.age>=e.checkAt){
    if(e.checkAt&&e.movingSince>=.63&&e.lastDistance-d<.29&&d>2.07)e.route=routeAround(e,t);
    e.checkAt=e.age+1.18;e.movingSince=0;e.lastDistance=d;
  }
  if(e.route?.length){
    while(e.route.length&&sq(e.x-e.route[0][0],e.z-e.route[0][1])<.111)e.route.shift();
    if(e.route.length)return angle(e.route[0][0]-e.x,e.route[0][1]-e.z);
  }
  return guide(e,a,t.x,t.z);
}
