// The same player stays in the world, visible through the hatch. The tracks
// and the turret turn independently, so touch aiming needs no extra controls.
import {bound,dist2,angle,delta,resolve} from './field.js';
import {connected} from './boundaries.js';
import {isChief} from './front.js';
import {squadPower} from './squad.js';

export const dashDelay=3.6;
export function mount(g,duration=35){
  const s=g.s,p=s.player;
  if(p.ride||p.dead)return false;
  p.ride={until:s.time+duration,dir:p.dir,gun:0,kick:0,boost:0,ram:0};
  p.r=1.12;p.h=p.vy=p.jumpCD=0;p.invul=Math.max(1.35,p.invul);
  if(s.tour.ability.hole)delete s.tour.ability.hole;
  resolve(p,false,s.world);
  if(!s.range){
    g.event('radio');g.event('pulse',{x:p.x,z:p.z,r:3.4,color:0xfdda81});
    g.notice('Т-34 · Вместо прыжка — таран','radio');
  }
  return true;
}
export function dismount(g,exit=true){
  const s=g.s,p=s.player,m=p.ride;
  if(!m)return;
  p.ride=null;p.r=.41;p.jumpCD=0;
  if(!exit||s.range)return;
  // An experienced crew stays behind to cover the infantry.
  const a=g.ally('tank',p.x,p.z);
  a.a=a.baseAngle=m.dir;a.turret=p.a;a.depart=s.time+14;
  a.hp=a.maxHp=510+40*s.wave;
  p.invul=Math.max(p.invul,2);g.avoidTanks(p);resolve(p,false,s.world);
  g.notice('Экипаж прикроет отход','radio');
}
export function steer(g,i,dt){
  const s=g.s,p=s.player,m=p.ride;
  if(!s.range&&m.until<=s.time){dismount(g);return 1}
  m.gun-=dt;m.kick=Math.max(0,m.kick-dt);m.ram-=dt;
  if(m.boost<=s.time&&Math.hypot(i.x,i.z)>.07){
    m.dir+=bound(delta(m.dir,angle(i.x,i.z)),-dt*6.3,dt*6.3);
  }
  if(i.jump&&p.jumpCD<=0){
    m.boost=s.time+.39;p.jumpCD=dashDelay;
    g.event('pulse',{x:p.x,z:p.z,r:2.78,color:0xffbf62});
    g.event('tank',{x:p.x,z:p.z});
  }
  return m.boost>s.time?2.6:.91;
}
export function cannon(g,target){
  const s=g.s,p=s.player,m=p.ride;
  if(!m)return;
  const power=squadPower(s)*(1+.1*s.tour.ranks.veteran);
  const boost=m.boost>s.time;
  if(p.trigger&&m.gun<=0){
    m.gun=1.63;m.kick=.21;
    g.projectile(p,p.a,194*power,23,18,'shell',target,1.62);
    s.shots.at(-1).crew=true;
    g.event('tank',{x:p.x,z:p.z});
  }
  if(p.motion>.18&&m.ram<=0){
    m.ram=.14;
    for(const e of s.foes){
      if(e.dead||e.fly||dist2(p,e)>(e.r+(boost?2.49:1.73))**2||!connected(s.world,p,e))continue;
      if(!isChief(e.kind))e.stun=Math.max(e.stun,.23);
      g.damage(e,(boost?108:34)*power,true);
    }
  }
}
