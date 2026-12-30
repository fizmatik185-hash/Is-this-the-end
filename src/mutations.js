import {connected} from './boundaries.js';
import {anomalies} from './career.js';
import {angle,aimTo,bound,dist2,sq,TAU} from './field.js';
import {isChief} from './front.js';
import {active} from './squad.js';

export const mutated=(s,key)=>s.tour.genes.includes(key);
const power=s=>1+.009*(s.player.stats.force+s.player.stats.fusion)+.087*(s.wave-1);
export function resetGenes(s){
  s.tour.ability={};
}
export function toggleGene(g,id){
  if(!g.s.range||!Object.prototype.hasOwnProperty.call(anomalies,id))return false;
  const t=g.s.tour;
  if(t.genes.includes(id))t.genes=t.genes.filter(k=>k!==id);else t.genes.push(id);
  resetGenes(g.s);
  return true;
}
export function blade(p,t,i){
  const a=t*3.07+i*TAU/3;
  return {x:p.x+Math.sin(a)*2.56,z:p.z+Math.cos(a)*2.56,h:.87+Math.sin(a*2)*.22};
}
export function twin(p,t){
  return {x:p.x+2.27*Math.cos(t*1.84),z:p.z+2.27*Math.sin(t*1.84),h:1.31+.23*Math.cos(t*4)+p.h*.6};
}
export const slowed=s=>s.tour.ability.slow>s.time;
export function mutationKill(g,e){
  const s=g.s,a=s.tour.ability,t=s.time;
  if(mutated(s,'ghosts')&&s.kills%4===0){
    a.ghosts??=[];
    if(a.ghosts.length<3)a.ghosts.push({x:e.x,z:e.z,kind:isChief(e.kind)?'demon':e.kind,until:t+3.7,a:e.a,h:0});
  }
  if(mutated(s,'maw')&&s.kills%6===0){
    a.mouths??=[];
    if(a.mouths.length<3)a.mouths.push({x:e.x,z:e.z,until:t+.89});
  }
  if(mutated(s,'sun')&&s.kills%10===0&&!(a.sun>t)){
    a.sun=t+3.35;
    g.event('pulse',{x:s.player.x,z:s.player.z,r:5.5,color:0xffb542});
  }
}
export function jumpHole(g,p){
  const s=g.s;
  if(!mutated(s,'spring'))return;
  s.tour.ability.hole={x:p.x,z:p.z,h:0};
  s.zones.push({x:p.x,z:p.z,life:1.85,r:4.35,tick:0,damage:11*power(s)});
  g.event('pulse',{x:p.x,z:p.z,r:4.3,color:0xff65c8});
}
export function landBrood(g){
  const s=g.s,a=s.tour.ability;
  if(!a.hole)return;
  for(let j=0;j<8;j++)g.projectile(a.hole,j*TAU/8,32*power(s),11,16,'hive',null,.68);
  g.event('burst');a.hole=null;
}
export function holdTime(g,p){
  const s=g.s,a=s.tour.ability;
  if(!mutated(s,'time')||p.focus<3||a.recover>s.time)return;
  a.slow=s.time+2;a.recover=s.time+9;
  g.event('pulse',{x:p.x,z:p.z,r:11,color:0x8afffb});
  g.notice('Мёртвый час','radio');
}
export function cables(s){
  const p=s.player,units=s.allies.filter(active);
  // On the range two phantom conductors stand in for the actual squad.
  if(s.range)units.push({x:p.x-4,z:p.z-4,h:0},{x:p.x+4,z:p.z-4,h:0});
  const links=[];
  let prev=p;
  for(const b of units){
    if(dist2(prev,b)<19**2)links.push([prev,b]);
    prev=b;
  }
  if(units.length>1&&dist2(prev,p)<19**2)links.push([prev,p]);
  return links;
}
function reflected(g,p,a,mul){
  const s=g.s;
  if(a.mirror>s.time)return;
  let count=0;
  for(let i=s.shots.length-1;i>=0;i--){
    const b=s.shots[i];
    if(!['acid','venom'].includes(b.kind)||dist2(b,p)>16)continue;
    s.shots.splice(i,1);count++;
    if(count>12)continue;
    const target=g.nearest(b,19,null,true);
    g.projectile({...b,h:0},target?aimTo(b,target):b.a+Math.PI,48*mul,16,20,'hive',target,.9);
  }
  if(count){a.mirror=s.time+4;g.event('pulse',{x:p.x,z:p.z,r:4,color:0x8edfff})}
}
export function flightPath(a,t){
  const dt=t-a.launched;
  return {x:a.x+Math.sin(a.dir)*(dt-1.13)*13,z:a.z+Math.cos(a.dir)*(dt-1.13)*13,h:3.24+Math.abs(dt-1.1),a:a.dir};
}
export function mutate(g){
  const s=g.s,t=s.time,p=s.player,a=s.tour.ability;
  if(!s.tour.genes.length)return;
  const mul=power(s);
  if(mutated(s,'air')&&p.trigger&&!(a.flight>s.time)){
    const target=g.nearest(p,21,null,true);
    if(target){
      const dir=aimTo(p,target);
      a.flight=t+14;
      a.plane={dir,x:target.x,z:target.z,launched:t};
      for(let i=-3;i<=3;i++){
        const span=1.33+i*.167;
        s.strikes.push({x:target.x+i*Math.sin(dir)*2.1,z:target.z+i*Math.cos(dir)*2.1,r:2.76,life:span,span,source:-4,damage:122*mul});
      }
      g.event('plane');
    }
  }
  if(a.ghosts)for(let j=a.ghosts.length-1;j>=0;j--){
    const b=a.ghosts[j],e=g.nearest(b,25,null,true);
    if(e){
      b.a=aimTo(b,e);b.x+=Math.sin(b.a)*.181;b.z+=Math.cos(b.a)*.181;
      b.h+=(e.h-b.h)*.09;
    }
    if(b.until<t||e&&dist2(b,e)<(e.r+.61)**2){
      a.ghosts.splice(j,1);
      g.blast(b.x,b.z,3.04,131*mul,true,'air');
    }
  }
  if(mutated(s,'mirror'))reflected(g,p,a,mul);
  if(mutated(s,'orbit')&&!(a.orbit>t)){
    a.orbit=t+.116;
    for(let i=0;i<3;i++){
      const pos=blade(p,t,i);
      for(const e of s.foes){
        if(e.dead||dist2(pos,e)>(.78+e.r)**2||!connected(s.world,p,e))continue;
        g.damage(e,25*mul,true);
        g.event('spark',{...pos,color:0xffcc6e});
      }
    }
  }
  if(mutated(s,'echo')&&p.trigger&&!(a.echo>t)){
    const from=twin(p,t),target=g.nearest(from,16);
    a.twinAim=target?aimTo(from,target):p.a;
    if(connected(s.world,p,from))g.ray(a.twinAim,from.x,from.z,16,.22,4,28*mul,true,'laser',from.h);
    a.echo=t+.287;
  }
  if(mutated(s,'storm')&&!(a.storm>t)){
    a.storm=t+.274;
    for(const [u,v] of cables(s)){
      if(!connected(s.world,u,v))continue;
      const x=v.x-u.x,z=v.z-u.z,d=sq(x,z)||1;
      for(const e of s.foes){
        if(e.dead)continue;
        const k=bound(((e.x-u.x)*x+(e.z-u.z)*z)/d,0,1);
        if(sq(e.x-u.x-k*x,e.z-u.z-k*z)>(e.r+1.26)**2)continue;
        if(!isChief(e.kind))e.stun=Math.max(.17,e.stun);
        g.damage(e,mul*39,true);
        g.event('ray',{x:u.x,z:u.z,h:1.1,x2:e.x,z2:e.z,h2:e.h+.6,style:'arc',hit:true});
      }
    }
  }
  if(a.mouths)for(let j=a.mouths.length-1;j>=0;j--){
    const m=a.mouths[j];
    if(t>=m.until){
      a.mouths.splice(j,1);g.blast(m.x,m.z,4.48,260*mul,true,'rift');
    }else for(const e of s.foes)if(!e.dead&&!isChief(e.kind)&&!e.wind&&dist2(m,e)<5**2&&connected(s.world,e,m)){
      e.x+=(m.x-e.x)*.053;e.z+=(m.z-e.z)*.053;
    }
  }
  if(a.sun>t&&!(a.beam>t)){
    a.beam=t+.101;
    for(const e of s.foes){
      const d=dist2(e,p);
      if(e.dead||d>111||!connected(s.world,p,e))continue;
      if(Math.abs(Math.sin((angle(e.x-p.x,e.z-p.z)-t*2.91)*1.5))*Math.sqrt(d)<e.r+1.75)
        g.damage(e,57*mul,true);
    }
  }
}
