import {weapons,order,calculate,rangeOf} from './catalog.js';
import {has,reaction,reach,feed} from './reactions.js';
import {connected,hardDistance} from './boundaries.js';
import {isChief} from './front.js';
import {delta,dist2,angle,aimTo,sight,bound,resolve} from './field.js';

// Little, independent firing mechanisms share one aim. No inherited attack
// can trigger the whole set again. All acquired forms stay attached.
export const grafts={
  rifle:'Каждый пятый выстрел пробивает строй',
  triple:'Два боковых выстрела в каждом залпе',
  bite:'Челюсти кусают вблизи и лечат',
  saw:'Возвратная пила режет дважды',
  flame:'Огненный конус и поджог',
  laser:'Лучи пробивают три цели',
  frost:'Холод замедляет и замораживает',
  beam:'Сквозной луч крепнет от долгого огня',
  cannon:'Разрывное ядро с большим радиусом',
  harpoon:'Крюк подтягивает добычу',
  arc:'Электрическая цепь на пять целей',
  bile:'Едкие лужи ослабляют броню',
  hive:'Две личинки преследуют цель',
  mortar:'Шипы бьют сверху через укрытия',
  watch:'Второй глаз прикрывает фланг',
  rift:'Воронка стягивает всю стаю'
};
export function hybridName(base,forms){
  if(forms.length===order.length)return 'Полный симбиоз';
  return reaction(base,forms)?.name||weapons[base].name;
}
export const eyePosition=(p,t)=>({x:p.x+Math.sin(t*2.354)*1.45,z:p.z+Math.cos(t*2.354)*1.45,h:1.69+.23*Math.sin(t*4.524)+p.h});
const cd={bite:.442,saw:1.45,flame:.187,laser:.28,frost:.684,beam:.127,cannon:1.467,harpoon:1.46,arc:1.138,bile:2.34,hive:1.392,mortar:2.45,watch:.411,rift:2.845};

// Changing the dominant form changes the full-rate trigger and barrel. The
// grafts retain their clocks, so swapping a gun never resets its cooldowns.
export function install(s){
  const p=s.player;
  p.clocks??={};p.stats.fusion??=0;p.levels.fusion??=0;
  s.forms=[...new Set(['rifle',...s.forms.filter(k=>order.includes(k)),p.form])];
  return calculate(p,s.forms);
}
export function chill(g,e){
  if(e.dead)return;
  if(!(e.chill>0))e.coldHits=0;
  e.chill=1.52;e.coldHits=(e.coldHits||0)+1;
  if(e.coldHits>=3){
    e.coldHits=0;
    if(!e.structure&&!isChief(e.kind))e.stun=Math.max(.638,e.stun);
    g.event('spark',{x:e.x,z:e.z,h:e.h+.62,color:0x97efff});
  }
}
function chainLightning(g,t,d,crit,count){
  const from=[];
  while(t&&from.length<count){
    from.push(t);t.stun=Math.max(t.stun,.25);
    const n=g.nearest(t,5.5,from);
    if(n){
      g.event('ray',{x:t.x,z:t.z,h:t.h+.7,x2:n.x,z2:n.z,h2:n.h+.7,style:'arc',hit:true});
      g.damage(n,d*.84**from.length,true,crit);
    }
    t=n;
  }
}
function primary(g,k,a,d,range,crit,target,extra){
  const s=g.s,p=s.player,h=p.h+1.24;
  const beam=(dir,width,count,amt=d,style=k,fork=false)=>g.ray(dir,p.x,p.z,range,width,count,amt,true,style,h,crit,fork);
  switch(k){
    case 'rifle':beam(a,.13,p.shots%5===0?5:1);break;
    case 'triple':for(let v=-1;v<=1;v++)beam(a+.20*v,.16,has(s,'laser')?3:1,d,has(s,'laser')?'laser':'triple',v!==0);break;
    case 'bite':{
      let fed=false,seared=false;
      for(const e of g.targets())if(!e.dead&&dist2(p,e)<(reach(s)+e.r)**2&&
          (Math.abs(delta(a,aimTo(p,e)))<1.24||dist2(p,e)<1)&&sight(p,e,1.24,s.world)){
        if(e.burn>0)seared=true;
        g.damage(e,d*1.52,true,crit);fed=true;
      }
      if(fed){
        feed(p,(extra?1:1.25)+(seared?1:0));p.biting=.18;
        g.event('bite',{x:p.x,z:p.z,a});
      }else if(!extra)beam(a,.28,2);
      break;
    }
    case 'flame':{
      const laser=has(s,'laser'),arc=has(s,'triple')?.628:.49;
      for(const e of g.targets())if(!e.dead&&dist2(p,e)<(range+e.r)**2&&(Math.abs(delta(a,aimTo(p,e)))<arc||dist2(p,e)<1)&&sight(p,e,1.14,s.world)){
        g.damage(e,d,true,crit);e.burn=2.5;e.firePower=Math.max(e.firePower||0,d*.78);
      }
      if(laser){
        // A plasma jet still ignites its cone, with three distinct piercing
        // laser cores through the centre of the flame in either fusion order.
        for(let i=-1;i<=1;i++){
          const dir=a+i*.257;
          const hit=beam(dir,.168,3,d*.421,'laser');
          if(hit&&!hit.dead){hit.burn=2.5;hit.firePower=Math.max(hit.firePower||0,d*.78)}
        }
      }
      g.event('flame',{x:p.x,z:p.z,h,a,range,laser,arc});break;
    }
    case 'laser':
      beam(a,.16,3);
      if(extra&&has(s,'triple')&&['cannon','rift','saw','bile'].includes(p.form)){
        for(const v of [-1,1])beam(a+v*.21,.16,3,d*.32,'laser',true);
      }
      break;
    case 'frost':beam(a,.266,2);break;
    case 'beam':
      beam(a,.29,99,d*(1+Math.min(1.2,p.focus*.6)));
      if(extra&&has(s,'triple'))for(const v of [-1,1])beam(a+v*.21,.142,99,d*.29,'beam',true);
      break;
    case 'cannon':case 'rift':case 'saw':case 'bile':{
      const speed=k==='cannon'?27:k==='saw'?16:k==='bile'?14:18;
      g.projectile(p,a,d,speed,range,k,target,h-p.h);
      if(extra&&k==='cannon'&&has(s,'triple')){
        for(const v of [-1,1])g.projectile(p,a+v*.21,d*.33,speed,range,k,null,h-p.h,true);
      }
      break;
    }
    case 'harpoon':{
      let e=beam(a,.29,1);
      if(e&&!e.dead&&!e.structure&&!isChief(e.kind)){
        e.pull=.357;e.stun=Math.max(e.stun,.421);e.charge=0;
        if(has(s,'bite'))feed(p,1);
      }
      if(e&&has(s,'arc'))chainLightning(g,e,d*.42,false,2);
      break;
    }
    case 'arc':{
      chainLightning(g,beam(a,.44,1),d,crit,4);
      break;
    }
    case 'hive':
      for(let v of [-1,1])g.projectile(p,a+v*.34,d,12,range,'hive',target);
      break;
    case 'mortar':{
      const dist=target?Math.sqrt(dist2(p,target)):Math.min(8,range);
      const x=p.x+Math.sin(a)*dist,z=p.z+Math.cos(a)*dist;
      for(let i=-1;i<=1;i++){
        const span=.423+(i+1)*.107;
        const loc={x:x+i*1.59*Math.cos(a),z:z-i*1.59*Math.sin(a)};
        if(connected(s.world,p,loc,false))s.strikes.push({...loc,r:1.917,life:span,span,source:-4,precise:!!(p.precise&&target?.structure),damage:d*.55});
      }
      break;
    }
    case 'watch':beam(a,.185,2);break;
  }
}
function secondaryPower(p){return (1+.01*(p.stats.force+p.stats.fusion))}
export function firePrimary(g,p){
  const s=g.s,form=p.form,a=p.a,crit=g.rng()<g.stats.crit;
  const {range,rate}=g.stats;
  const d=g.stats.damage*(crit?2:1),h=p.h+1.24;
  const target=g.targets().find(e=>e.id===p.target&&!e.dead);
  p.shots++;p.recoil=.12;p.cd+=1/rate;
  g.event('fire',{kind:form,x:p.x,z:p.z,h,a});
  primary(g,form,a,d,range,crit,target,false);
  if(p.organs.bastion&&p.shots%4===0)
    g.ray(a,p.x,p.z,Math.max(16,range),.24,9,(35+20*p.organs.bastion)*secondaryPower(p),true,'laser',h);
  if(p.organs.breaker&&!(p.clocks.shard>s.time)){
    p.clocks.shard=s.time+2.2-.31*p.organs.breaker;
    const hit=g.ray(a,p.x,p.z,Math.max(15,range),.29,3,51*secondaryPower(p),true,'frost',h);
    if(hit&&!isChief(hit.kind)&&!hit.structure)hit.stun=Math.max(1.22,hit.stun);
  }
  if(s.forms.length<2)return;
  const power=secondaryPower(p);
  if(form!=='rifle'&&s.forms.includes('rifle')&&p.shots%5===0)
    g.ray(a,p.x,p.z,Math.max(range,rangeOf('rifle',p,s.forms)),.211,5,18*power,true,'rifle',h);
  if(form!=='triple'&&s.forms.includes('triple')){
    for(let v of [-1,1]){
      const dir=a+v*.21;
      if(form==='cannon'||form==='rift'||form==='bile'||form==='saw'){
        g.projectile(p,dir,d*.341,form==='cannon'?27:17,range,form,null,1.24,true);
      }else {
        const style=form==='beam'?'beam':has(s,'laser')?'laser':form==='frost'?'frost':'triple';
        g.ray(dir,p.x,p.z,range,.157,style==='beam'?99:style==='laser'?3:1,d*.32,true,style,h,crit,true);
      }
    }
  }
}
export function fireGrafts(g,p,dt,target){
  const s=g.s,forms=s.forms,clock=p.clocks;
  p.biting=Math.max(0,(p.biting||0)-dt);
  if(has(s,'watch')&&(clock.watch||0)<=s.time){
    const from=eyePosition(p,s.time);
    const other=connected(s.world,p,from)?g.nearest(from,12,target?[target]:null)||g.nearest(from,12):null;
    if(other){
      clock.watch=s.time+cd.watch;
      const aim=aimTo(from,other);
      g.ray(aim,from.x,from.z,12,.217,has(s,'beam')?99:2,23*secondaryPower(p),true,'watch',from.h);
    }
  }
  if(forms.length<2)return;
  // At most two extra attacks per tick. Finish the volley of a very short
  // tap over the next few ticks using its original heading and readiness.
  if(!p.trigger){
    if(p.volley==null||s.time-p.volley>.119)return;
    target=g.targets().find(e=>e.id===p.volleyTarget&&!e.dead);
  }
  const ready=p.trigger?s.time:p.volley,a=p.trigger?p.a:p.volleyYaw;
  let sent=0;
  for(const k of forms){
    if(k===p.form||k==='rifle'||k==='triple'||k==='watch'||clock[k]>ready)continue;
    if(k==='bite'&&!g.targets().some(e=>!e.dead&&dist2(e,p)<(reach(s)+e.r)**2))continue;
    const w=weapons[k],power=secondaryPower(p);
    const range=rangeOf(k,p,forms);
    const u=target&&!target.dead&&dist2(p,target)<range*range?target:null;
    clock[k]=s.time+cd[k]/(1+.003*p.stats.speed);
    const d=w.damage*power*(k==='flame'?.641:k==='beam'?.527:.58);
    primary(g,k,a,d,range,false,u,true);
    if(++sent>=2)break;
  }
  if(sent<2)p.volley=null;
  else if(p.trigger){
    p.volley=s.time;p.volleyYaw=a;p.volleyTarget=target?.id??-1;
  }
}
export function flyingSaw(g,b,dt){
  const s=g.s,p=s.player;
  b.contacts??=[];
  if(b.returning){
    b.a=angle(p.x-b.x,p.z-b.z);b.dx=Math.sin(b.a);b.dz=Math.cos(b.a);
    b.h+=(p.h+.82-b.h)*Math.min(1,dt*7);
  }
  const d=b.speed*dt*(b.returning?1.29:1);
  const moved=hardDistance(s.world,b.x,b.z,b.dx,b.dz,d);
  if(moved<d){if(b.returning)return true;b.cap=b.travel+moved}
  b.x+=b.dx*moved;b.z+=b.dz*moved;b.life-=dt;b.travel+=moved;
  for(const e of g.targets(b.precise)){
    if(e.dead||b.contacts.includes(e.id)||dist2(e,b)>(e.r+.51)**2||!connected(s.world,e,b))continue;
    b.contacts.push(e.id);b.bloody=true;
    if(has(s,'bile'))e.corrosion=1.1;
    if(has(s,'frost'))chill(g,e);
    if((b.fork&&has(s,'arc'))||b.returning&&has(s,'harpoon')&&!e.structure&&!isChief(e.kind)){
      e.stun=Math.max(e.stun,.182);
      if(b.returning&&has(s,'harpoon')&&!e.structure&&!isChief(e.kind))e.pull=.174;
    }
    g.damage(e,b.damage,true);
    g.event('spark',{x:b.x,z:b.z,h:b.h,color:0xffd69c});
  }
  if(b.returning){
    const caught=dist2(b,p)<.43**2;
    if(caught&&b.bloody&&has(s,'bite'))feed(p,1);
    return b.life<=0||caught;
  }
  if(b.travel>=Math.min(b.cap,b.range)||Math.abs(b.x)>66){
    b.returning=true;b.contacts=[];b.life=2.41;
    if(has(s,'cannon'))g.blast(b.x,b.z,2.26,b.damage*.69,true,'blade',true,b.precise);
  }
  return false;
}
export function dragTarget(g,e,dt){
  const p=g.s.player,t=aimTo(e,p),length=Math.sqrt(dist2(e,p));
  const step=bound(length-1.26,0,dt*19);
  e.x+=Math.sin(t)*step;e.z+=Math.cos(t)*step;e.pull-=dt;
  resolve(e,!!e.fly,g.s.world);
}
