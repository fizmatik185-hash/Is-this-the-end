import * as T from 'three';
import {matrix,child,lit} from './geometry.js';
import {poseNest} from './emplacements.js';
import {poseSoldier} from './soldier.js';
import {hiveLocked,gatePit,nearHives} from './hives.js';
import {visiblePosts} from './outposts.js';
import {section,SECTION,CUT_TIME,depthLimit} from './boundaries.js';
import {WIDTH,SIDE,EDGE,indexAt,zoneKey,laneAt,getBand} from './front.js';
import {elevation,TAU,dist2} from './field.js';

const V=T.Vector3;
const spot=(x,z,y=0)=>new V(x,elevation(x,z)+y,z);
const point=(obj,h=0)=>spot(obj.x,obj.z,h);

function brood(v,s,t){
  const kit=v.libs.kit,fx=v.fx;
  function draw(h){
    if(!v.near(h.x,h.z,4))return;
    const big=h.variant==='gate',y=elevation(h.x,h.z),size=big?1.33:1;
    const color=h.flash>.035?lit(0xffd3c0,2.07):0xffffff;
    // Fold the mouth down under the emerging guardian, keeping its silhouette
    // and the lines of its first attack visible against the ground.
    const tall=big&&h.breached?.19+.81*Math.min(1,(h.emission||0)/1.25):1;
    poseNest((g,m)=>v.batch.put(g,m,color),kit,h,t,matrix(h.x,y,h.z,0,0,0,size,size*tall,size));
    fx.shadow(h.x,h.z,2.182*size,2.035*size,0,0x32151b);
    if(h.dead)return;
    const ready=h.warn>0||h.emission>0;
    if(ready){
      const f=1-(h.warn||0)/(h.span||1);
      fx.ground('hoop',h.x,h.z,1.87+f*.71,0xff6427,.13);
      fx.glow(point(h,1.36),3.32+Math.sin(t*16),0xfb3814);
      for(let j=0;j<6;j++){
        const a=j*TAU/6+t;
        fx.put('speck',matrix(h.x+Math.sin(a)*.73,y+.57+(t*2+j*.39)%1.48,h.z+Math.cos(a)*.67,0,0,0,.053,.16,.053),0xffb546);
      }
    }else if(h.structure&&!hiveLocked(h))fx.glow(point(h,1.69),1.84+Math.sin(t*4)*.41,0xff7336);
    if(h.nodes)for(const n of h.nodes)node(n,h);
  }
  function node(n,h){
    if(n.dead||!v.near(n.x,n.z,6))return;
    const a=point(n,.93),b=point(h,1.35);
    poseNest((g,m)=>v.batch.put(g,m,n.flash>0?lit(0xffffff,1.9):0xffffff),kit,n,t,matrix(n.x,elevation(n.x,n.z),n.z));
    fx.ground('hoop',n.x,n.z,.98,0xeeff62,.147);
    fx.shadow(n.x,n.z,.85,.85,0);
    fx.line(a,b,.093,0xa6ee64);
    fx.glow(a.clone().lerp(b,(t*1.35)%1),.89,0xd7ff82);
  }
  for(const h of nearHives(s))draw(h);
  for(const e of s.foes)if(e.roots)for(const r of e.roots)node(r,e);
  if(s.range||s.sortie?.id==='siege')return;
  const l=laneAt(s.player.x);
  const gate=gatePit(s,l);
  const coming=s.foes.find(e=>e.guardian!=null&&e.lane===l);
  draw({...gate,variant:'gate',breached:s.world.block[l]!=null,emission:coming?.rise||0});
  for(let i=Math.max(0,indexAt(s.player.z)-1);i<=indexAt(s.player.z)+1;i++){
    const old=s.world.scars[zoneKey(s.world,l,i)];
    if(old)draw({...old,dead:true});
  }
}
function barriers(v,s,t){
  const w=s.world,kit=v.libs.kit,fx=v.fx;
  const zMin=v.cz-v.radiusZ-8,zMax=Math.min(48,v.cz+v.radiusZ+8);
  for(const l of [-1,1]){
    const x=l*WIDTH;
    if(!v.near(x,v.cz,4))continue;
    for(let z=Math.floor(zMin/SECTION)*SECTION;z<=zMax;z+=SECTION){
      const seg=section(w,l,z);
      if(w.cuts[seg.id]){
        for(const k of [-1,1]){
          const p=z+k*3.873,y=elevation(x,p);
          v.batch.put(kit.wreck,matrix(x,y,p,Math.PI/2,0,0,.34,.86,1));
          fx.glow(spot(x,p,.43),.671,0x69ffbc);
        }
        continue;
      }
      const f=w.cut?.id===seg.id?w.cut.t/CUT_TIME:0;
      for(let j=-3;j<=3;j+=2){
        const u=z+j,y1=elevation(x,u-1),y2=elevation(x,u+1);
        const angle=Math.atan2(y1-y2,2);
        const fall=f*Math.sign(j)*1.36;
        v.batch.put(l<0?kit.cu:kit.fe,matrix(x+f*.61,(y1+y2)*.5-f*.572,u+fall*.81,fall,angle,fall*.47,1,1,Math.hypot(y2-y1,2)/2));
      }
      if(f){
        const a=spot(x,s.player.z,1.17);
        fx.glow(a,1.64,0xffc94b);
        for(let j=0;j<7;j++){
          const u=(t*3+j*.348)%1;
          fx.put('speck',matrix(x+u*Math.sin(j*4.91),a.y+u*(1-u)*3-u,s.player.z+u*Math.cos(j*2.76),0,0,j,.043,.12,.043),0xffbd42);
        }
      }
    }
  }
  if(s.range||s.sortie?.id==='siege')return;
  const lane=laneAt(s.player.x),z=depthLimit(s,lane);
  if(!v.near(v.cx,z,3))return;
  const x0=lane?lane*SIDE-17:-WIDTH,x1=lane?lane*SIDE+17:WIDTH;
  for(let x=x0;x<x1;x+=2){
    if(!v.near(x,z,4))continue;
    const a=spot(x,z,.146),b=spot(x+2,z,.146);
    fx.line(a,b,.163,0xf04b30);fx.line(a,spot(x,z,.761+.29*Math.sin(t*3+x)),.073,0xffc452);
  }
}
function forts(v,s){
  const m=v.libs.kit,fx=v.fx;
  for(const u of visiblePosts(s)){
    if(!v.near(u.x,u.z,7))continue;
    for(const b of u.walls){
      const sideways=b.rz>b.rx,d=sideways?b.rz:b.rx;
      const yaw=sideways?Math.PI/2:0;
      const shade=b.hp<b.maxHp*.51?0xc79587:0xffffff;
      const y=elevation(b.x,b.z);
      if(!b.hp){
        v.batch.put(m.wreck,matrix(b.x,y,b.z,yaw,0,0,d,1,1));continue;
      }
      if(b.gate){
        for(const dir of [-1,1]){
          const x=b.x+dir*d*(.5+b.slide);
          v.batch.put(m.door,matrix(x,y,b.z,0,0,0,d*.5,1,1),shade);
        }
      }else{
        const count=sideways?3:1;
        for(let j=0;j<count;j++){
          const z=b.z+(j-(count-1)*.5)*d*2/count;
          v.batch.put(m.panel,matrix(b.x,elevation(b.x,z),z,yaw,0,0,d/count,1,1),shade);
        }
      }
    }
    if(u.secured||u.base){
      const x=u.x+1.4,z=u.z-.83;
      v.batch.put(m.post,matrix(x,elevation(x,z),z,-.5));
      if(u.secured)fx.ground('hoop',u.x,u.z,2.093,0x85febe,.132);
    }
  }
  for(const a of s.allies)if(a.npc&&!a.dead&&v.near(a.x,a.z)){
    const ready=s.world.activeQuest?.ready;
    fx.ground('hoop',a.x,a.z,.77,ready?0x94ff7b:0x75edff,.174);
    fx.glow(point(a,2.15),.744,ready?0xcaff64:0x72faff);
  }
}
function patient(v,s,t){
  const q=s.world.activeQuest;if(!q||q.kind!=='rescue')return;
  const p=s.player,carry=q.carry,x=carry?p.x:q.x,z=carry?p.z:q.z;
  if(!v.near(x,z,2))return;
  const y=elevation(x,z),a=carry?p.dir:1.24;
  const root=carry?child(matrix(x,y+p.h+(p.ride?1.9:.58),z,a),-.69,.34,-.394,0,0,-1.46,.81):
    matrix(x,y+.214,z,a,1.51,.34);
  poseSoldier((g,m)=>v.batch.put(g,m),v.libs,{x,z,a,dir:a,id:29,motion:0,walk:0,h:0,kind:'soldier'},t,root,false,true);
  if(!carry){
    v.fx.ground('hoop',x,z,1.89,0xffd568);
    v.fx.put('kit',matrix(x,y+.93+.11*Math.sin(t*4),z,.23,0,0,1.36));
  }
}
function signals(v,s,t){
  const fx=v.fx;
  for(const u of s.ops.queued||[]){
    if(!v.near(u.x,u.z,3))continue;
    fx.ground('hoop',u.x,u.z,.46+1.21*(1-u.wait/.68),0xff9266,.22);
    fx.glow(point(u,.55),1.26+.41*Math.sin(23*t),0xff5332);
  }
  for(const e of s.foes){
    if(e.kind==='burrow'&&e.motion>0){
      for(let j=1;j<6;j++){
        const x=e.x-Math.sin(e.a)*j*.37,z=e.z-Math.cos(e.a)*j*.37;
        fx.put('shard',matrix(x,elevation(x,z)+.13,z,e.a,.638,0,.136,.682-j*.091,.175),j%2?0x43cfef:0xe9ffff);
      }
    }
    const k=e.plan;
    if(k)for(const c of k.circles){
      fx.ground('hoop',c.x,c.z,c.r,0xff391d,.153);
      fx.ground('disk',c.x,c.z,c.r,0xff3a1e,.149);
      fx.ground('hoop',c.x,c.z,c.r*(1-k.t/k.span),0xffdf78,.18);
    }
    const lines=k?.lines||e.crackLeft>0&&e.fractures||e.lash&&[e.lash]||[];
    for(const b of lines){
      const color=e.lash?0xa6ef44:e.kind==='breaker'?0x42e9ff:0xff4f1e;
      const h=e.lash?.84:.181;
      const d=Math.hypot(b.u-b.x,b.v-b.z)||1,x=(b.v-b.z)/d,z=(b.x-b.u)/d;
      for(const dir of k&&b.r>.27?[-1,1]:[0]){
        const dx=x*b.r*dir,dz=z*b.r*dir;
        let a=spot(b.x+dx,b.z+dz,h);
        for(let j=1;j<=7;j++){
          const p=spot(b.x+dx+(b.u-b.x)*j/7,b.z+dz+(b.v-b.z)*j/7,h);
          fx.line(a,p,!k?.18:.069,color);a=p;
        }
      }
      if(k)fx.glow(spot(b.u,b.v,.16),.84+.32*Math.sin(18*t),color);
    }
  }
  if(s.player.tether){
    const e=s.foes.find(e=>e.id===s.player.tether.id);
    if(e)fx.line(point(s.player,.87),point(e,1.02),.161,0x91d62a);
  }
  for(const q of s.ops?.queued||[]){
    fx.ground('hoop',q.x,q.z,.91,0xff5b22);
    fx.glow(point(q,.3),1.19,0xff8321);
  }
  for(const q of s.world.gas||[]){
    fx.ground('disk',q.x,q.z,q.r,0x87c327);
    for(let j=0;j<5;j++){
      const a=j*TAU/5+t;
      fx.glow(spot(q.x+Math.sin(a)*1.13,q.z+Math.cos(a)*1.13,.52+(t+j*.27)%.92),1.813,0xbaff32,true);
    }
  }
  if(s.range)return;
  const band=indexAt(s.player.z);
  for(let i=Math.max(-1,band-1);i<=band+1;i++)for(const pool of getBand(i).pools){
    if(!v.near(pool.x,pool.z,pool.r)||pool.kind!=='poison')continue;
    fx.ground('hoop',pool.x,pool.z,pool.r,0xcaff38,.269);
    for(let j=0;j<7;j++){
      const a=t+j*2.49;
      fx.glow(spot(pool.x+Math.sin(a)*1.31,pool.z+Math.cos(a)*1.31,(t*.53+j*.38)%1.04),1.04,0xadec25,true);
    }
  }
}
export function drawFront(v,s){
  const t=s.time;
  brood(v,s,t);barriers(v,s,t);signals(v,s,t);
  if(!s.range){forts(v,s);patient(v,s,t)}
}
