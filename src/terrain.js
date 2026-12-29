import * as T from 'three';
import {packSector,mountSector} from './sectors.js';
import {prepareTiles,prepared,takeTile,streaming} from './stream.js';
import {Shape,matrix,tint,lit} from './geometry.js';
import {makeScenery} from './props.js';
import {landmarks} from './landmarks.js';
import {poseSoldier} from './soldier.js';
import {randomSource,elevation,ditch,TAU,sq,clearSpot} from './field.js';
import {getBand,indexAt,WIDTH,railZ,road,REAR} from './front.js';
import {TILE,groundTile,mountFloor,makeGroundMaterial,printShader} from './surface.js';

const wood=0x806350,iron=0x414451,coal=0x232331,snow=0xdae1db;
const V=T.Vector3;
const tileX=x=>Math.floor(x/TILE+.5),tileZ=z=>Math.floor(z/TILE);
const markLight=lit(0xff7310,1.54);
function populate(tx,tz,geo,libs){
  const rng=randomSource((Math.imul(tx,19349663)^Math.imul(tz,83492791)^727301)>>>0);
  const loX=(tx-.5)*TILE,loZ=tz*TILE,hiX=loX+TILE,hiZ=loZ+TILE;
  const rnd=(a,b)=>a+rng()*(b-a);
  const groups=new Map(),fires=[],shadows=[],beacons=[];
  const cell=(x,z)=>{
    const k=Math.floor((x-loX)*.2)*100+Math.floor((z-loZ)*.2);
    if(!groups.has(k))groups.set(k,new Shape(22,.064));
    return groups.get(k);
  };
  const here=(x,z)=>x>=loX&&x<hiX&&z>=loZ&&z<hiZ;
  const mark=(x,z,yaw,w,d)=>shadows.push([x,z,yaw,w,d]);
  const transform=(x,z,a=0,scale=1,pitch=0,roll=0,h=0)=>matrix(x,elevation(x,z)+h,z,a,pitch,roll,scale);
  function place(type,x,z,...args){
    const m=transform(x,z,...args);
    cell(x,z).add(geo[type],m);
    return m;
  }
  const band=getBand(indexAt(loZ+TILE/2));
  for(let o of band.obstacles){
    const {kind,x,z,yaw:a,r}=o;
    if(!here(x,z))continue;
    if(kind==='wreck'){
      place(kind,x,z,a,.99,rnd(-.086,.087),rnd(-.136,.124),-.218);
      fires.push({x:x-Math.sin(a),z:z-Math.cos(a),h:1.39,r:1.14});
      fires.push({x:x+.36,z:z+.125,h:1.9,r:.61});
    }else{
      place(kind,x,z,a);
      if(kind==='bunker'&&x<0&&z>-40)place('flag',x+.31,z-.85,-.26,.846,0,0,2.24);
      if(kind==='stove'||kind==='spine')fires.push({x:x+.33,z:z+.61,h:kind==='stove'?.24:.99,r:kind==='stove'?.717:.553});
      if(kind==='wagon'&&x<0&&x>-18)fires.push({x:x+.723,z:z-.4,h:2.6,r:1.16});
      if(kind==='truck')for(let side of [-1,1]){
        let b=new V(side*.816,1.35,2.284).applyMatrix4(transform(x,z,a));
        beacons.push({x:b.x,z:b.z,y:b.y,a,r:1.54,beam:true});
      }
      if(kind==='nest'||kind==='spire'){
        const eye=kind==='spire';
        const b=new V(0,eye?1.91:2.02,eye?.86:0).applyMatrix4(transform(x,z,a));
        beacons.push({x:b.x,z:b.z,y:b.y,a,r:eye?1.87:2.74,kind});
      }
      if(kind==='tower'){
        place('flag',x+.91,z-.88,-.211,1.13,0,0,5.96);
        beacons.push({x:x+.3,z:z-.26,y:5.18,a:Math.PI+(x<0?.281:-.281),r:2.89,beam:true});
      }
    }
    mark(x,z,a,kind==='sacks'?.58:r*1.15,r*1.33);
    for(let j=0;j<(r>1.5?14:3);j++){
      let g=rnd(0,TAU),dist=r*rnd(1,1.61),X=x+Math.sin(g)*dist,Z=z+Math.cos(g)*dist;
      cell(X,Z).box(kind==='wall'?0x86533a:j%2?0x544b48:0x3b3e42,X,elevation(X,Z)+.047,Z,rnd(.08,.42),rnd(.09,.26),rnd(.09,.282),g,rnd(-.42,.33),rnd(-.21,.56));
    }
  }
  for(let [name,x,z,a] of band.extras){
    if(!here(x,z))continue;
    place(name,x,z,a,name==='engine'?.75:name==='crate'?.858:1);
    mark(x,z,a,.841,.79);
    if(name==='engine'&&rng()<.38)fires.push({x,z,h:.42,r:.43});
  }
  for(let [x,z,a] of band.fallen){
    if(!here(x,z))continue;
    const m=transform(x,z,a,1,Math.PI*.508,rnd(-.29,.25),.198);
    const g=cell(x,z);
    poseSoldier((part,b)=>g.add(part,b,null,.689),libs,{kind:'soldier',dir:a,a,h:0,motion:0,walk:2,id:1},0,m,false,true);
    g.add(libs.guns.ally.core,transform(x-.695,z-.281,a+.91,1,0,1.57,.114),null,.86);
    mark(x+.9*Math.sin(a),z+.9*Math.cos(a),a,.679,1.52);
    const pooled=0x52252b;
    for(let j=0;j<6;j++){
      const u=x+Math.sin(a)*.915+rnd(-.47,.47),v=z+Math.cos(a)*.915+rnd(-.37,.34);
      g.oval(pooled,u,elevation(u,v)+.019,v,rnd(.057,.372),.029,rnd(.049,.372),a,0,0,0);
    }
  }
  // Broken planks and parallel timber revetments. Piece limits are global
  // (not tile-local) so a bend can continue through a streaming boundary.
  for(let {x,z,dx,dz,len,yaw} of band.segments){
    const count=Math.ceil(len/.684),d=len/count;
    for(let i=0;i<count;i++){
      const px=x+dx*(i+.5)*d,pz=z+dz*(i+.5)*d;
      if(!here(px,pz))continue;
      let h=elevation(px,pz),g=cell(px,pz);
      if(rng()<.93)g.box(tint(wood,rnd(.7,1.18)),px,h+.058,pz,rnd(1.12,1.57),.103,d*.951,yaw+rnd(-.04,.04),rnd(-.056,.056));
      for(let v of [-1,1]){
        const cx=px+v*dz*.883,cz=pz-v*dx*.883;
        if(ditch(cx,cz)<.673)continue;
        if(i%4===1)g.rod(0x342e2a,[cx-v*dz*.074,h-.04,cz+v*dx*.074],[cx,h+1.317,cz],.096,.076,5);
        g.box(0x503b32,cx,h+.539,cz,.125,1.021,d+.05,yaw,0,rnd(-.082,.071));
        if(i%2===0)for(let j=0;j<2;j++){
          const X=cx+v*dz*.143+dx*d*.42,Z=cz-v*dx*.143+dz*d*.42;
          g.box(j?0x87644c:0x69503e,X,h+.668+j*.256,Z,.232,.22,d*1.98,yaw,rnd(-.056,.061));
          if(j&&band.i<3&&rng()<.57)g.box(0xb4bab0,X,h+1.056,Z,.253,.079,d*1.418,yaw);
        }
      }
    }
  }
  for(let line of band.lines){
    let prev;
    for(let [x,z] of line){
      const m=transform(x,z,.312,.955,.059*Math.sin(x),.165*Math.cos(z));
      if(here(x,z))cell(x,z).add(geo.pole,m);
      if(prev)for(let v of [-1,1]){
        const a=new V(.652*v,3.493,0).applyMatrix4(prev),b=new V(.652*v,3.493,0).applyMatrix4(m);
        let l=a;
        for(let k=1;k<=7;k++){
          const next=a.clone().lerp(b,k/7);next.y-=.816*Math.sin(k*Math.PI/7);
          if(here(l.x,l.z))cell(l.x,l.z).rod(coal,l.toArray(),next.toArray(),.018,.018,3,true);
          l=next;
        }
      }
      prev=m;
    }
  }
  // Sunken train tracks, a damaged crossover and a timber pedestrian path.
  if(band.i===1){
    const a=Math.atan2(1,.32);
    for(let j=-61;j<=61;j++){
      let x=j*.689,z=railZ(x);
      if(!here(x,z))continue;
      const g=cell(x,z);
      if(Math.abs(x)<3.3||rng()<.92)g.box(wood,x,.127,z,2.48,.111,.277,a+rnd(-.041,.041));
      for(let side of [-1,1]){
        const u=x+side*.247,v=z-side*.769;
        g.box(coal,u,.19,v,.136,.116,.748,a);
        g.box(iron,u,.263,v,.144,.044,.741,a);
      }
      if(Math.abs(x)<2.47)g.box(0x90826b,x,.233,z,1.456,.091,.646,a);
    }
  }
  if(band.i===-1){
    if(here(0,46.28))place('barrier',0,46.28,0);
    for(let i=-10;i<=10;i++)if(Math.abs(i)>1){
      const x=i*3,z=46.5;if(!here(x,z))continue;
      const g=cell(x,z);
      for(let j=0;j<6;j++){
        g.box(j%2?0x4d4d47:0x58574b,x-1.254+j*.5,1,z,.478,2.12+rnd(-.046,.17),.136);
      }
      for(let y of [.427,1.722])g.box(wood,x,y,z-.089,3,.149,.155);
      g.box(snow,x,2.139,z,3,.113,.245);
      if(i%3===0)place('hedgehog',x,44.58,.27);
    }
    for(let x of [-15,-9,1,6,11,23])if(here(x,53)){
      place(x===6?'tent':'truck',x,53,3.079+(x%2)*.18);
    }
  }
  for(let j=0;j<48;j++){
    const z=loZ+j*TILE/48,cx=road(z),a=Math.atan((road(z+.1)-road(z-.1))/.2);
    if(z>46||z< -141)continue;
    for(let v of [-1,1]){
      const x=cx+v*.97;
      if(!here(x,z)||ditch(x,z)<1.35||rng()<(z<0?Math.min(.94,.245-z*.0061):.147))continue;
      cell(x,z).box(0x454951,x,elevation(x,z)+.019,z,rnd(.31,.468),.033,.114,a+rnd(-.07,.08));
    }
  }
  for(let [x,z,r] of band.craters){
    if(!here(x,z))continue;
    let g=cell(x,z);
    for(let j=0;j<18;j++){
      const a=TAU*j/18,d=r*rnd(.791,1.101),cx=x+d*Math.sin(a),cz=z+d*Math.cos(a);
      g.oval(j%3===0?0x45454a:0x585252,cx,elevation(cx,cz)+.023,cz,r*rnd(.054,.197),r*rnd(.03,.081),r*rnd(.064,.141),a,0,0,0);
    }
    const y=elevation(x,z)+.077;
    g.rod(band.i>3?0x381621:0x445463,[x,y-.16,z],[x,y,z],r*.354,r*.43,11);
    g.rod(band.i>3?markLight:0x71858c,[x+.04,y,z-.081],[x+.04,y+.017,z-.081],r*.317,r*.315,11);
  }
  return {groups,cell,shadows,fires,beacons,rng,rnd,band,place,mark,here,loX,loZ,hiX,hiZ};
}
function scatter(t){
  const {band,rng,rnd,cell,loX,loZ,hiX,hiZ,place,mark,here}=t;
  const near=Math.abs(loX+TILE/2)<=35;
  // The road ends at a real fence in the south. To the north the wire follows
  // the sides of the embankment only, leaving the front open indefinitely.
  for(let side of [-1,1]){
    const x=side*(WIDTH+.79);
    if(!(x>=loX&&x<hiX))continue;
    for(let j=0;j<8;j++){
      const z=loZ+j*TILE/8;if(z>REAR+1)continue;
      const h=elevation(x,z),g=cell(x,z);
      g.rod(wood,[x,h-.288,z],[x+.068,h+1.571,z],.106,.077,5);
      if(j%2===0)g.box(0xc43828,x+.049,h+1.211,z,.148,.177,.393,.182,.136);
      for(let y of [.539,1.103])g.rod(coal,[x,h+y,z],[x,elevation(x,z+TILE/8)+y,z+TILE/8],.033,.033,4);
      for(let k=0;k<3;k++)g.rod(iron,[x,h+.832,z+k*.831],[x,h+1.25,z+k*.831+.222],.039,0,4);
    }
  }
  const forest=band.i===2||band.zone==='grove';
  for(let j=0;j<(forest?29:near?14:8);j++){
    let x=rnd(loX,hiX),z=rnd(loZ,hiZ);
    if(Math.abs(x)<(forest?3.48:12.54)||!clearSpot(x,z,1.2)||ditch(x,z)<1.67||Math.abs(x)<23&&!forest&&rng()<.62)continue;
    let kind=band.i<=0?'pine':band.zone==='grove'?'birch':band.i<=2&&rng()<.32?'birch':band.i>3&&rng()<.42?'spine':rng()<.5?'stub':'tree';
    let h=forest&&Math.abs(x)<25?rnd(.36,.71):rnd(.697,1.31);
    place(kind,x,z,rnd(0,TAU),h,rnd(-.168,.177),rnd(-.16,.17));
    mark(x,z,0,.522,.918);
  }
  // Jagged overpainted ice floes and chopped planks rather than small noisy
  // tufts everywhere. Leave the centre lane clear for targets and loot.
  for(let j=0;j<(near?138:33);j++){
    const x=rnd(loX,hiX),z=rnd(loZ,hiZ),y=elevation(x,z),g=cell(x,z),k=rng();
    if(ditch(x,z)<1.43||j%3!==1&&Math.abs(x-road(z))<1.64)continue;
    if(k<.19){
      const hue=band.i>3?0x692333:rng()>.5?0x6d604a:0x8d8171;
      for(let i=0;i<5;i++){
        const a=x+rnd(-.218,.248),b=z+rnd(-.187,.176);
        g.tri([a-.055,y-.033,b],[a+.041,y-.039,b+.054],[a-rnd(.042,.233),y+rnd(.167,.489),b+.078],hue,true);
      }
    }else if(k<.84){
      let r=rnd(.047,.176),w=rnd(.76,1.87);
      const c=band.i<=2&&j%3===0?snow:j%3?0x4d4c50:0x756054;
      const a=[x+r*w,y+.002,z+r*.381],b=[x-r*w*.61,y-.018,z+r],u=[x-r*w,y-.022,z-r*.51],v=[x+r*w*.577,y-.029,z-r],q=[x,y+.84*r,z];
      g.tri(a,q,b,c);g.tri(b,q,u,c);g.tri(u,q,v,c);g.tri(v,q,a,c);
    }else if(k<.97)g.box(j%2?0x765539:0x443934,x,y+.046,z,rnd(.082,.238),.096,rnd(.223,1.114),rng()*TAU,rnd(-.154,.169),rng()*.42);
    else g.oval(0x564d4b,x,y,z,.284,.222,.251,rng()*TAU,0,0,0);
  }
  if(band.i>2){
    // Lava channels grow into the landscape from hairline cracks.
    const wide=band.i>3,ice=band.zone==='grove'||band.zone==='gate';
    for(let j=0;j<(wide?8:3);j++){
      let x=rnd(loX,hiX),z=rnd(loZ,hiZ),a=rnd(0,TAU);
      if(!clearSpot(x,z,1))continue;
      let g=cell(x,z);
      for(let q=0;q<11;q++){
        a+=rnd(-.768,.696);
        const u=x+Math.sin(a)*.628,w=z+Math.cos(a)*.628;
        if(!here(u,w))break;
        const r=(wide?.132:.069)*(1-q*.066),h=elevation(x,z)+.023,h2=elevation(u,w)+.024;
        g.rod(0x2a1420,[x,h,z],[u,h2,w],r*1.832,r*1.612,4);
        g.rod(ice?j%3===0?0xadfbff:0x05abc3:j%3===0?0xffad34:0xff3313,[x,h+r*1.469,z],[u,h2+r*1.46,w],r*.73,r*.616,4);
        x=u;z=w;
      }
    }
  }
}
export function prepareGeometry(){
  return {...makeScenery(),...landmarks()};
}
export function buildTile(x,z,geo,libs){
  const floor=groundTile(x,z);
  const detail=populate(x,z,geo,libs);
  scatter(detail);
  const {fires,shadows,beacons}=detail;
  return {floor,fires,shadows,beacons,sector:packSector(detail.groups)};
}
export function makeTerrain(scene,libs,look){
  let geo=null;
  const ground=makeGroundMaterial(look);
  const scenery=printShader(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),look);
  const low=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide});
  const tiles=new Map(),fires=[],shadows=[],beacons=[],parts=[];
  const last=new V(999,999,999),box=new T.Box3();
  let prev='',mode='',aspect=0,queue=[],created=0;
  let background=0;
  function mount(x,z){
    let data=takeTile(x,z);
    if(data)background++;
    else data=buildTile(x,z,geo??=prepareGeometry(),libs);
    const floor=mountFloor(x,z,data.floor,ground);
    scene.add(floor);
    const {fires,shadows,beacons}=data;
    const parts=mountSector(scene,data.sector,scenery,low);
    tiles.set(x+'_'+z,{x,z,floor,fires,shadows,beacons,parts});
    created++;
  }
  function sync(){
    for(let a of [parts,fires,shadows,beacons])a.length=0;
    for(let t of tiles.values()){
      parts.push(...t.parts);fires.push(...t.fires);shadows.push(...t.shadows);beacons.push(...t.beacons);
    }
  }
  function update(v){
    const {cx:x,cz:z,radiusX:rx,radiusZ:rz,camera,frustum,level}=v;
    const x1=tileX(x-rx*1.35-11),x2=tileX(x+rx*1.35+11),z1=tileZ(z-rz*1.45-12),z2=Math.min(3,tileZ(z+rz+12));
    const token=x1+'_'+x2+'_'+z1+'_'+z2;
    let changed=false;
    if(prev!==token){
      prev=token;queue=[];
      for(const [k,t] of tiles){
        if(t.x<x1||t.x>x2||t.z<z1||t.z>z2){
          t.floor.geometry.dispose();scene.remove(t.floor);for(let part of t.parts)part.dispose();
          tiles.delete(k);changed=true;
        }
      }
      for(let ix=x1;ix<=x2;ix++)for(let iz=z1;iz<=z2;iz++){
        if(!tiles.has(ix+'_'+iz))queue.push([ix,iz]);
      }
      const d=([a,b])=>sq(a*TILE-x,(b+.5)*TILE-z);
      queue.sort((a,b)=>d(a)-d(b));prepareTiles(queue);
    }
    // The first frame and a load at a distant checkpoint need all visible
    // tiles immediately. Normal travel only prewarms a single tile per frame.
    if(queue.length){
      let count=0;
      for(let j=0;j<queue.length;){
        let [tx,tz]=queue[j];
        box.min.set((tx-.5)*TILE-3,-1.6,tz*TILE-3);
        box.max.set((tx+.5)*TILE+3,6.72,(tz+1)*TILE+3);
        const urgent=frustum.intersectsBox(box);
        if(urgent||count<1&&(!streaming()||prepared(tx,tz))){
          mount(tx,tz);queue.splice(j,1);changed=true;count++;
        }else j++;
      }
    }
    if(changed)sync();
    if(!changed&&last.distanceToSquared(camera.position)<1.98&&mode===level&&aspect===camera.aspect)return;
    last.copy(camera.position);mode=level;aspect=camera.aspect;
    for(let t of tiles.values())t.floor.cover(frustum);
    for(let part of parts)part.update(camera.position,frustum,level==='eco');
  }
  return {update,groups3D:{parts},fires,shadows,beacons,tiles,ground,scenery,get created(){return created},get async(){return background}};
}
