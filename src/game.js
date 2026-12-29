import {TAU,bound,dist2,sq,angle,aimTo,delta,clearSpot,resolve,guide,ditch,LIMIT,sight,coverDistance,elevation,chase} from './field.js';
import {weapons,foes,boosts,calculate,pickOffers} from './catalog.js';

export const STEP=1/60;
const L=LIMIT;
const emptyStats=()=>Object.fromEntries(Object.keys(boosts).map(k=>[k,0]));
export const freshInput=()=>({x:0,z:0,trigger:false,manual:false,yaw:0,jump:false});
const base=(x,z,r)=>({x,z,r,h:0,vy:0,a:Math.PI,walk:0,motion:0,flash:0,recoil:0,cd:0,dead:false});
function spawnAlly(s,kind,x,z){
  const tank=kind==='tank',air=kind==='plane';
  const hp=tank?315:air?94:85;
  const a={...base(x,z,tank?1.48:air?.85:.38),id:s.serial++,kind,hp,maxHp:hp,cd:.4+(s.serial%3)*.25,homeX:x,homeZ:z,dir:x<0?1:-1,turret:Math.PI,attack:0,h:air?5:0};
  s.allies.push(a);
  return a;
}
function reinforce(s){
  const line=[[-4,4],[6,-.6],[-6,-5],[1,-10],[9,8],[-12,-10],[-14,4],[3,11],[13,-10]];
  const alive=k=>s.allies.filter(a=>a.kind===k&&!a.dead);
  function send(k,n,places){
    let count=alive(k).length;
    for(let [x,z] of places){
      if(count>=n)break;
      if(!alive(k).some(e=>e.homeX===x&&e.homeZ===z)){
        spawnAlly(s,k,x,z);count++;
      }
    }
  }
  send('soldier',Math.min(6+Math.floor(s.wave/3),9),line);
  send('tank',2,[[12.4,-1.21],[-10.7,-8.91]]);
  send('plane',2,[[-24,-6],[32,6]]);
}
const gearPlaces=[[-2.7,.55],[9.5,-2.6],[-4.6,-12],[-17,7.7],[16.5,12],[-6,21],[13,-17],[26,2.9]];
export class Battle {
  constructor(saved=null,seed=Date.now()>>>0){
    this.fx=[];
    this.s=saved||{
      seed,time:0,serial:1,phase:'fight',wave:1,waveTime:0,rest:0,total:0,spawned:0,spawnCD:0,
      score:0,kills:0,alliedKills:0,bosses:0,level:1,xp:0,need:13,rerolls:1,firstOfWave:true,combo:0,comboTime:0,peak:0,
      forms:['rifle'],offering:null,source:'',player:{
        ...base(0,0,.41),id:0,kind:'player',hp:110,maxHp:110,invul:0,dir:-2.196,a:-2.196,
        shots:0,form:'rifle',stats:emptyStats(),levels:emptyStats(),focus:0,jumpCD:0,target:-1,trigger:false
      },
      foes:[],loot:[],allies:[],corpses:[],shots:[],zones:[],strikes:[],artillery:8,dropCounter:0
    };
    this.rng=()=>((this.s.seed=Math.imul(1664525,this.s.seed)+1013904223>>>0)/4294967296);
    this.stats=calculate(this.s.player);
    if(!saved) {
      this.nextWave(1);
      for (let [x,z] of gearPlaces)this.drop('gun',x,z,1,0,true);
      for (let [x,z] of [[5,2.6],[-9,-9],[0,12.7],[-17,12],[22,-7]])this.drop('aid',x,z,32,0,true);
      for(let i=0;i<4;i++)this.spawn();
    }
  }
  event(t,detail={}){if(this.fx.length<420)this.fx.push({t,...detail})}
  notice(text,k='info'){this.event('notice',{text,k})}
  nextWave(n){
    const s=this.s;
    s.wave=n;s.artillery=n===1?6.4:3.8+s.wave%3;s.phase='fight';s.waveTime=0;s.rest=0;s.firstOfWave=true;s.spawnCD=.45;
    s.total=12+n*4+Math.floor(n**1.3*.7);s.spawned=0;s.rerolls=1;
    reinforce(s);
    if(n>1){
      for(const a of s.allies)a.hp=Math.min(a.hp+a.maxHp*.28,a.maxHp);
      // Existing crates keep pace with the new front.
      for(const l of s.loot)if(l.kind==='gun')l.grade=Math.max(l.grade,Math.min(3,Math.floor(n/4)));
      if(n%2===0&&!s.loot.some(l=>l.kind==='gun'&&dist2(l,s.player)<202))this.dropNearby('gun',6+this.rng()*3,1,this.grade());
      this.event('wave',{n,boss:n%5===0});
    }
  }
  grade(){
    return bound(Math.floor((this.s.wave-1)/3+this.rng()*.97),0,3);
  }
  drop(kind,x,z,value,grade=0,permanent=false){
    const s=this.s;
    if(kind==='bio'&&s.loot.length>=115){
      let candidate=s.loot.find(l=>l.kind==='bio');
      if(candidate){candidate.value+=value;candidate.life=40;return}
    }
    let item={id:s.serial++,kind,x,z,r:.12,h:0,value,grade,life:permanent?-1:kind==='gun'?50:36};
    resolve(item);s.loot.push(item);
  }
  dropNearby(kind,d,val,grade){
    const p=this.s.player;let x,z;
    for(let i=0;i<14;i++){
      let a=this.rng()*TAU;x=p.x+d*Math.sin(a);z=p.z+d*Math.cos(a);
      if(Math.max(Math.abs(x),Math.abs(z))<L-.8&&clearSpot(x,z,.65))break;
    }
    this.drop(kind,x,z,val,grade);
  }
  open(grade,source){
    const s=this.s;
    s.source=source;s.offering=pickOffers(s,grade,this.rng);
    s.player.trigger=false;s.player.focus=0;
    this.event('pickup',{kind:'gun'});
  }
  reroll(){
    const s=this.s;
    if(!s.offering||s.rerolls<1)return false;
    let old=s.offering.map(o=>o.key);
    for(let i=0;i<8;i++){
      let next=pickOffers(s,s.offering[0].grade,this.rng);
      s.offering=next;
      if(!next.every(o=>old.includes(o.key)))break;
    }
    s.rerolls--;return true;
  }
  choose(index){
    const s=this.s,c=s.offering?.[index],p=s.player;
    if(!c)return false;
    if(c.form){
      p.form=c.key;
      if(!s.forms.includes(c.key))s.forms.push(c.key);
      p.cd=0;p.focus=0;p.shots=0;
      this.notice(weapons[c.key].name,'evolve');
    }else{
      p.levels[c.key]++;p.stats[c.key]+=c.bonus;
      if(c.key==='hp'){p.maxHp+=c.bonus;p.hp=Math.min(p.maxHp,p.hp+c.bonus+25)}
      this.notice(boosts[c.key].name,'evolve');
    }
    s.level++;s.offering=null;s.firstOfWave=false;p.invul=Math.max(.69,p.invul);
    this.stats=calculate(p);this.event('evolve',{x:p.x,z:p.z,form:p.form});
    return true;
  }
  collect(dt){
    const s=this.s,p=s.player;
    for(let i=s.loot.length-1;i>=0;i--){
      const l=s.loot[i],bio=l.kind==='bio',aid=l.kind==='aid';
      if(l.life>=0&&(l.life-=dt)<=0){s.loot.splice(i,1);continue}
      if(aid&&p.hp>=p.maxHp)continue;
      const d=Math.sqrt(dist2(l,p)),reach=bio?2.9+p.stats.pull:aid?1.1:1.08;
      if(d>reach)continue;
      if(bio&&d>.6){
        let v=Math.min(1,dt*(6+9/d));l.x+=(p.x-l.x)*v;l.z+=(p.z-l.z)*v;continue;
      }
      s.loot.splice(i,1);
      if(aid){
        let n=Math.min(p.maxHp-p.hp,l.value);p.hp+=n;
        this.event('pickup',{kind:'aid'});this.event('number',{x:p.x,z:p.z,amount:Math.ceil(n),heal:true});
      }else if(bio) {
        s.xp+=l.value;this.event('pickup',{kind:'bio'});
      }else {this.open(l.grade,'Оружие найдено');return}
    }
    if(s.xp>=s.need){
      s.xp-=s.need;s.need=Math.min(15+Math.floor(s.total*(2+s.wave/6)*.86),Math.ceil(s.need*1.38+5));this.open(this.grade(),'Биомасса собрана');
    }
  }
  spawn(){
    const s=this.s,p=s.player,n=s.wave,i=s.spawned,rand=this.rng;
    let type='beetle',roll=rand();
    if(n%5===0&&i===2)type='boss';
    else if(n>=3&&(i===6||roll<.058))type='titan';
    else if(n>=3&&roll<.16)type='horror';
    else if(n>=2&&roll<.28)type='spitter';
    else if(i===5||i===s.total-1||n>=2&&roll<.44)type='demon';
    else if(i===3||roll<.61&&i>4)type='wing';
    else if(i>2&&roll<.77)type='skitter';
    const k=foes[type],fly=k.fly||0;
    const giant=type==='boss',elite=!giant&&n>=4&&rand()<Math.min(.25,n*.012);
    let size=elite?1.24:.92+rand()*.16,x,z;
    if(n===1&&i<4){
      [x,z]=[[-2.8,-4.4],[4,3.3],[3.1,-6],[-7.2,-4.8]][i];
    }else {
      const pivot=(i%7===6)?s.allies.find(a=>a.kind!=='plane'&&dist2(a,p)<220)||p:p;
      for(let j=0;j<25;j++){
        let a=rand()*TAU,d=(giant?10:8.74)+rand()*5;
        x=bound(pivot.x+d*Math.sin(a),-L,L);z=bound(pivot.z+d*Math.cos(a),-L,L);
        if(sq(x-p.x,z-p.z)>74 && clearSpot(x,z,k.r*size+.12))break;
      }
    }
    const factor=1.08+.195*(n-1)+.028*(n-1)**2;
    const hp=Math.ceil(k.hp*factor*(elite?1.85:1));
    const e={...base(x,z,k.r*size),kind:type,id:s.serial++,elite,size,hp,maxHp:hp,
      speed:k.speed*(1+Math.min(.86,(n-1)*.047))*(elite?1.13:1),
      damage:Math.round(k.damage*(1+(n-1)*.085)*(elite?1.35:1)),
      hunter:!(i===3||i%5===2||i%5===4||i%7===6),fly,h:fly,cd:.4+rand()*.7,walk:rand()*6,wind:0,stun:0,burn:0,ember:0,age:0,
      a:angle(p.x-x,p.z-z),victim:0,charge:0,chargeCD:giant?4:7+rand()*5,roar:0
    };
    resolve(e,!!fly);s.foes.push(e);s.spawned++;
    this.event('spawn',{x:e.x,z:e.z,giant});
    if(giant)this.notice(foes.boss.name,'danger');
    return e;
  }
  damage(e,amount,mine=false,crit=false,chain=true){
    if(e.dead)return;
    const s=this.s,p=s.player;
    amount=Math.max(1,Math.round(amount));
    e.hp-=amount;e.flash=.105;
    if(mine)this.event('number',{x:e.x,z:e.z,h:e.h,amount,crit});
    if(e.hp>0)return;
    e.dead=true;
    const boss=e.kind==='boss',heavy=e.kind==='titan'||e.kind==='horror',value=boss?16:e.elite?6:heavy?4:e.kind==='demon'?2:1;
    this.event('kill',{x:e.x,z:e.z,h:e.h,kind:e.kind,size:e.r,color:foes[e.kind].color});
    if(mine){
      s.kills++;s.combo=s.comboTime>0?s.combo+1:1;s.comboTime=2.6;s.peak=Math.max(s.combo,s.peak);
      s.score+=value*(100+s.wave*5+Math.min(10,s.combo-1)*10);
      p.hp=Math.min(p.maxHp,p.hp+p.stats.heal);
    }else {s.alliedKills++;s.score+=value*20}
    s.corpses.push({x:e.x,z:e.z,a:e.a,kind:e.kind,size:e.size,life:9});
    if(s.corpses.length>18)s.corpses.shift();
    if(boss)s.bosses++;
    this.drop('bio',e.x,e.z,value+Math.floor((s.wave-1)/6),this.grade());
    s.dropCounter++;
    if(boss||s.dropCounter>=s.total+3){
      this.drop('gun',e.x+.22,e.z-.28,1,boss?3:this.grade());s.dropCounter=0;
    }else if(this.rng()<(p.hp<p.maxHp*.4?.085:.03)){
      this.drop('aid',e.x-.28,e.z,20+Math.min(20,s.wave*2));
    }
    if(mine&&chain&&p.stats.splash>0){
      this.blast(e.x,e.z,2.65,e.maxHp*p.stats.splash*.01,true,'spore',false);
    }
  }
  hurt(t,amount,ignoreHeight=false){
    if(t.dead)return;
    const s=this.s,p=s.player;
    if(t===p){
      if(p.invul>0||p.h>.53&&!ignoreHeight)return;
      p.invul=.52;
      amount=Math.max(1,Math.round(amount*(1-Math.min(.72,p.stats.shell*.01))*(ditch(p.x,p.z)<1?.78:1)));
      this.event('hurt',{amount});
    }
    t.hp-=amount;t.flash=.18;
    if(t.hp>0)return;
    t.dead=true;t.hp=0;
    if(t===p){s.phase='dead';this.event('end');return}
    const soldier=t.kind==='soldier';
    this.event('kill',{x:t.x,z:t.z,h:t.h,kind:t.kind,size:t.r,color:soldier?0xab2b22:0xff9d3a});
    s.corpses.push({x:t.x,z:t.z,a:t.a,kind:t.kind,size:1,life:24});
    if(soldier&&this.rng()<.074)this.drop('gun',t.x,t.z,1,this.grade());
    else this.drop('bio',t.x,t.z,2,this.grade());
  }
  blast(x,z,r,damage,mine,style='blast',chain=true){
    this.event('blast',{x,z,r,style});
    for(const e of this.s.foes){
      const d=Math.sqrt(sq(e.x-x,e.z-z));
      if(!e.dead&&d<r+e.r)this.damage(e,damage*(1-.4*Math.min(1,d/r)),mine,false,chain);
    }
  }
  nearest(b,range,exclude=null){
    let d=range*range,t=null;
    for(let e of this.s.foes){
      if(e.dead||exclude?.includes(e))continue;
      let q=dist2(b,e);
      if(q<d&&(exclude||sight(b,e,b.kind==='tank'?1.69:b.kind==='plane'?1:1.24))){d=q;t=e}
    }
    return t;
  }
  ray(a,x,z,range,width,limit,damage,mine,style,fromH,crit=false) {
    const dx=Math.sin(a),dz=Math.cos(a);
    let toH=fromH,far=range;
    const hits=[];
    for(const e of this.s.foes){
      if(e.dead)continue;
      const u=e.x-x,v=e.z-z,d=dx*u+dz*v;
      if(d<-.05||d>range+e.r||Math.abs(dz*u-dx*v)>e.r+width)continue;
      hits.push({e,d});
    }
    hits.sort((a,b)=>a.d-b.d);
    const end=hits[0]?.e;
    let firstDist=end?Math.max(.08,hits[0].d):range;
    let firstH=end?end.h+end.r*1.15:fromH;
    const cover=coverDistance(x,z,fromH,dx,dz,firstDist,firstH);
    if(cover<firstDist-.06){
      hits.length=0;far=cover;
      this.event('spark',{x:x+dx*far,z:z+dz*far,h:fromH,color:0xffc976});
    }else if(limit>1 && firstDist<range){
      far=coverDistance(x,z,fromH,dx,dz,range,Math.max(firstH,fromH));
      for(let i=1;i<hits.length;i++)if(hits[i].d>far){hits.length=i;break}
      far=Math.max(far,firstDist);
    }
    for(let i=0;i<Math.min(hits.length,limit);i++){
      const {e,d}=hits[i];
      toH=e.h+e.r*1.15;
      if(i===limit-1)far=d;
      this.damage(e,damage,mine,crit);
    }
    this.event('ray',{x,z,h:fromH,x2:x+dx*far,z2:z+dz*far,h2:toH,style,hit:hits.length>0,a});
    return hits[0]?.e;
  }
  projectile(source,a,damage,speed,range,kind,target=null,high=1.1){
    const u=Math.sin(a),v=Math.cos(a);
    const d=target?Math.sqrt(dist2(source,target)):range;
    const cap=coverDistance(source.x,source.z,source.h+high,u,v,range,target?target.h+target.r:1);
    this.s.shots.push({cap,x:source.x,z:source.z,h:source.h+high,dx:u,dz:v,a,kind,
      endH:target?target.h+target.r:1,startH:source.h+high,target:target?.id??-1,
      dist:d,travel:0,speed,range,damage,life:range/speed+1});
  }
fire(p){
    const s=this.s,form=p.form,a=p.a,crit=this.rng()<this.stats.crit;
    const {range,rate}=this.stats;
    let d=this.stats.damage*(crit?2:1),h=p.h+1.24;
    p.shots++;p.recoil=.12;p.cd+=1/rate;
    this.event('fire',{kind:form,x:p.x,z:p.z,h,a});
    const beam=(dir,width,count,amt=d,style=form)=>this.ray(dir,p.x,p.z,range,width,count,amt,true,style,h,crit);
    switch(form) {
      case 'rifle':beam(a,.13,p.shots%5===0?5:1);break;
      case 'triple':for(let v=-1;v<=1;v++)beam(a+.20*v,.16,1);break;
      case 'bite':{
        let fed=false;
        for(const e of s.foes)if(!e.dead&&dist2(p,e)<(3+e.r)**2&&(Math.abs(delta(a,aimTo(p,e)))<1.24||dist2(p,e)<1)){
          this.damage(e,d*1.52,true,crit);fed=true;
        }
        if(fed){p.hp=Math.min(p.maxHp,p.hp+1.25);this.event('bite',{x:p.x,z:p.z,a})}
        else beam(a,.28,2);
        break;
      }
      case 'flame':
        for(const e of s.foes)if(!e.dead&&dist2(p,e)<(range+e.r)**2&&(Math.abs(delta(a,aimTo(p,e)))<.49||dist2(p,e)<1)&&sight(p,e,1.14)){
          this.damage(e,d,true,crit);e.burn=2.5;e.firePower=this.stats.damage*.78;
        }
        this.event('flame',{x:p.x,z:p.z,h,a,range});break;
      case 'laser':beam(a,.16,3);break;
      case 'beam':beam(a,.29,99,d*(1+Math.min(1.2,p.focus*.6)));break;
      case 'rift':case 'cannon':
        this.projectile(p,a,d,form==='rift'?18:27,range,form,s.foes.find(e=>e.id===p.target),1.24);
        break;
      case 'arc':{
        let t=beam(a,.44,1),from=[];
        while(t&&from.length<4){
          from.push(t);t.stun=.25;
          let n=this.nearest(t,5.5,from);
          if(n){
            this.event('ray',{x:t.x,z:t.z,h:t.h+.7,x2:n.x,z2:n.z,h2:n.h+.7,style:'arc',hit:true});
            this.damage(n,d*.84**from.length,true,crit);
          }
          t=n;
        }
        break;
      }
      case 'hive':
        for(let v of [-1,1])this.projectile(p,a+v*.34,d,12,range,'hive',s.foes.find(e=>e.id===p.target));
        break;
    }
  }
  avoidTanks(e){
    for(const a of this.s.allies){
      if(a.kind!=='tank'||a.dead||dist2(a,e)>18)continue;
      const u=e.x-a.x,v=e.z-a.z;
      const dx=u-bound(u,-.88,.88),dz=v;
      const d=Math.sqrt(sq(dx,dz)),radius=e.r+1.38;
      if(d<radius){
        e.x+=dx*(radius-d)/(d||1);
        e.z+=(d?dz/d:1)*(radius-d);
      }
    }
  }
  updatePlayer(dt,i){
    const s=this.s,p=s.player;
    p.cd=Math.max(-dt,p.cd-dt);p.recoil=Math.max(0,p.recoil-dt);p.flash=Math.max(0,p.flash-dt);
    p.invul=Math.max(0,p.invul-dt);p.jumpCD=Math.max(0,p.jumpCD-dt);
    if(i.jump&&p.jumpCD<=0&&p.h<=0){
      p.vy=9.4;p.jumpCD=1.12;
      this.event('jump',{x:p.x,z:p.z});
    }
    if(p.vy>0||p.h>0){
      p.vy-=24*dt;p.h+=p.vy*dt;
      if(p.h<=0){p.h=0;p.vy=0;this.event('land',{x:p.x,z:p.z})}
    }
    const move=Math.hypot(i.x,i.z),v=5.25*(1+p.stats.rush*.01)*(p.h>0?1.12:1);
    const speed=v*dt/Math.max(1,move);
    p.x+=i.x*speed;p.z+=i.z*speed;
    this.avoidTanks(p);resolve(p);
    p.motion=Math.min(1,move);
    if(move>.04){p.dir=angle(i.x,i.z);p.walk+=Math.min(1,move)*dt*v*2.73}
    p.trigger=i.trigger;
    let target=null;
    if(i.trigger){
      if(i.manual){
        p.a=i.yaw;
        let nearest=this.stats.range**2;
        for(const e of s.foes){
          const d=dist2(p,e);
          if(!e.dead&&d<nearest&&sight(p,e,1.24)&&Math.abs(delta(p.a,aimTo(p,e)))<Math.atan2(e.r+.15,Math.sqrt(d))){
            target=e;nearest=d;
          }
        }
      }else{
        target=this.nearest(p,this.stats.range);
        if(target)p.a=aimTo(p,target);
      }
      p.target=target?.id??-1;
      p.focus+=dt;
      if(p.cd<=0)this.fire(p);
    }else{
      p.focus=0;p.target=-1;
      if(move>.04)p.a+=delta(p.a,p.dir)*Math.min(1,dt*12);
    }
    p.pitch=(p.pitch||0)+(this.aimPitch(p,target)-(p.pitch||0))*Math.min(1,dt*20);
  }
  aimPitch(origin,target){
    if(!target)return 0;
    const dh=elevation(target.x,target.z)+target.h+target.r-elevation(origin.x,origin.z)-origin.h-1.21;
    return bound(-Math.atan2(dh,Math.max(1.1,Math.sqrt(dist2(origin,target)))),-.45,.276);
  }
  updateAllies(dt){
    const s=this.s,p=s.player;
    for(let a of s.allies){
      if(a.dead)continue;
      const tank=a.kind==='tank',plane=a.kind==='plane';
      a.cd-=dt;a.flash=Math.max(0,a.flash-dt);a.recoil=Math.max(0,a.recoil-dt);
      a.attack=Math.max(0,a.attack-dt);
      let target=this.nearest(a,plane?12:tank?16:9.2);
      a.motion=0;
      if(plane){
        a.h=5.9+Math.sin(a.walk)*.65;
        a.x+=a.dir*dt*9.2;a.z+=Math.sin(a.walk*.4)*.6*dt;
        a.a=a.dir*Math.PI/2;a.walk+=dt;
        if(Math.abs(a.x)>44){
          a.x=-a.dir*43;a.z=bound(p.z+(this.rng()-.5)*18,-30,30);
          if(a.dir===1)this.event('plane');
        }
      }else if(tank){
        a.x=a.homeX+Math.sin(s.time*.29+a.homeX)*1.73;
        a.z=a.homeZ+.25*Math.cos(s.time*.29);
        a.a=1.57;a.motion=.12;
        if(target)a.turret+=delta(a.turret,aimTo(a,target))*Math.min(1,dt*2.7);
      }else {
        let tx=a.homeX+Math.cos(s.time*.49+a.id)*1.4,tz=a.homeZ+Math.sin(a.id+s.time*.49)*1.25;
        if(dist2(p,a)>196){tx=p.x+Math.cos(a.id*2)*5;tz=p.z+Math.sin(a.id*2)*5}
        if(target&&dist2(a,target)<4.9){tx=a.x+(a.x-target.x)*2;tz=a.z+(a.z-target.z)*2}
        if(sq(tx-a.x,tz-a.z)>.24){
          let dir=guide(a,angle(tx-a.x,tz-a.z),tx,tz),v=dt*(target?1.6:2.6);
          a.x+=Math.sin(dir)*v;a.z+=Math.cos(dir)*v;this.avoidTanks(a);resolve(a);
          a.walk+=v*3;a.motion=.73;a.dir=dir;
        }
        a.a=target?aimTo(a,target):a.dir||0;
        a.pitch=this.aimPitch(a,target);
      }
      if(!target||a.cd>0)continue;
      if(tank&&Math.abs(delta(a.turret,aimTo(a,target)))>.19)continue;
      a.recoil=.14;a.attack=.23;
      let power=1+.062*(s.wave-1);
      if(tank){
        this.projectile(a,aimTo(a,target),60*power,16,16,'shell',target,1.58);a.cd=4.1;
        this.event('tank',{x:a.x,z:a.z});
      }else{
        const dir=aimTo(a,target)+(this.rng()-.5)*(plane?.075:.19);
        this.ray(dir,a.x,a.z,plane?13:10,.07,1,(plane?10:5)*power,false,plane?'strafe':'ally',a.h+1.17);
        a.cd=plane?.36:.79+this.rng()*.68;
      }
    }
  }
  targetFor(e){
    const s=this.s;
    if(e.hunter||e.kind==='boss')return s.player;
    let victim=s.player,best=dist2(e,victim)*1.06;
    for(const a of s.allies){
      if(a.dead||a.kind==='plane'&&!e.fly&&e.kind!=='spitter'||e.kind==='boss')continue;
      let d=dist2(e,a)*(a.kind==='plane'?.32:1);
      if(d<best){best=d;victim=a}
    }
    return victim;
  }
  windUp(e,t){
    let boss=e.kind==='boss',titan=e.kind==='titan',horror=e.kind==='horror';
    e.wind=boss?1.12:titan?.85:horror?.78:e.kind==='demon'?.47:e.kind==='spitter'?.61:.32;
    e.maxWind=e.wind;e.victim=t.id;e.tx=t.x;e.tz=t.z;
    e.a=aimTo(e,t);
    if(boss||titan||horror){
      let radius=boss?4.2:titan?2.65:2.16;
      this.s.strikes.push({x:e.tx,z:e.tz,r:radius,life:e.wind,span:e.wind,source:e.id});
    }
  }
  swing(e,t){
    const k=foes[e.kind],boss=e.kind==='boss';
    e.cd=k.cd;e.recoil=.26;
    if(e.kind==='wing'||e.kind==='spitter'){
      if(t&&!t.dead){
        const air=t.kind==='plane';
        const dir=air?angle(t.x-e.x+t.dir*9.2*Math.sqrt(dist2(e,t))/15,t.z-e.z):aimTo(e,t);
        this.projectile(e,dir,e.damage,air?15:e.fly?6.3:7.5,14,e.fly?'venom':'acid',t,e.fly?.06:.76);
      }
    }else if(boss||e.kind==='titan'||e.kind==='horror'){
      const r=boss?4.2:e.kind==='titan'?2.65:2.16;
      this.event('blast',{x:e.tx,z:e.tz,r,style:'enemy'});
      for(let u of [this.s.player,...this.s.allies]){
        if(sq(u.x-e.tx,u.z-e.tz)<(r+u.r*.35)**2&&u.kind!=='plane')this.hurt(u,e.damage);
      }
      if(boss){
        for(let j=0;j<12;j++)this.projectile(e,TAU*j/12+e.a,Math.ceil(e.damage*.52),5,13,'acid',null,.6);
      }
    }else if(t&&!t.dead&&dist2(e,t)<(e.r+t.r+k.reach+(t.kind==='tank'?1.19:.38))**2){
      this.hurt(t,e.damage);
    }
  }
  updateFoes(dt){
    const s=this.s;
    for(let n=0;n<s.foes.length;n++){
      let e=s.foes[n];
      if(e.dead)continue;
      const k=foes[e.kind],boss=e.kind==='boss';
      e.age+=dt;e.cd-=dt;
      if(boss&&e.age>1.3&&e.roar<=0){
        for(let j=0;j<13;j++)this.projectile(e,j*TAU/13+e.age,Math.ceil(e.damage*.64),5.22,15,'acid',null,.75);
        e.roar=4.8;this.event('warning');
      }
      e.roar-=dt;e.chargeCD-=dt;e.motion=0;e.stun-=dt;
      e.flash=Math.max(0,e.flash-dt);e.recoil=Math.max(0,e.recoil-dt);
      if(e.fly)e.h=e.fly+Math.sin(e.age*3+e.id)*.28;
      if(e.burn>0){
        e.burn-=dt;e.ember-=dt;
        if(e.ember<=0){e.ember=.25;this.damage(e,e.firePower,true);if(e.dead)continue}
      }
      if(e.wind>0){
        e.wind-=dt;
        if(e.wind<=0)this.swing(e,e.victim===0?s.player:s.allies.find(a=>a.id===e.victim));
        continue;
      }
      if(e.stun>0&&!boss||e.age<.25)continue;
      let t=this.targetFor(e),d=Math.sqrt(dist2(e,t)),a=aimTo(e,t);
      let reach=e.r+t.r+k.reach+(t.kind==='tank'?.72:0);
      if((k.fly||e.kind==='spitter')&&d<reach+1&&!sight(e,t,.83))reach=1.62;
      if((e.kind==='demon'||boss)&&e.chargeCD<0&&d>4.8&&d<12){
        e.charge=.62;e.chargeCD=boss?6:9;e.chargeA=a;
      }
      if(e.charge>0){
        e.charge-=dt;a=e.chargeA;
        if(d<reach)e.charge=0;
      }
      if(d<=reach&&e.cd<=0){
        e.route=null;e.movingSince=0;this.windUp(e,t);
      }else if(d>reach*.9){
        const turn=e.fly||e.charge>0?a:chase(e,t,a,d);
        e.movingSince=(e.movingSince||0)+dt;
        e.a+=delta(e.a,turn)*Math.min(1,dt*14);
        const stride=e.speed*dt*(e.charge>0?3.3:1);
        e.x+=Math.sin(turn)*stride;e.z+=Math.cos(turn)*stride;
        e.walk+=stride*3/e.size;e.motion=1;
      }else e.a=a;
      for(let j=0;j<n;j++){
        let b=s.foes[j];
        if(b.dead||!!b.fly!==!!e.fly)continue;
        let dx=e.x-b.x,dz=e.z-b.z,rad=.92*(e.r+b.r);
        if(Math.abs(dx)>rad||Math.abs(dz)>rad)continue;
        let dist=Math.sqrt(dx*dx+dz*dz)||.001;
        if(dist<rad){
          const push=(rad-dist)*.48/dist;
          if(!boss){e.x+=dx*push;e.z+=dz*push}
          if(b.kind!=='boss'&&!b.wind){b.x-=dx*push;b.z-=dz*push}
        }
      }
      if(!e.fly)this.avoidTanks(e);
      resolve(e,!!e.fly);
    }
  }
  updateShots(dt){
    const s=this.s;
    for(let i=s.shots.length-1;i>=0;i--){
      const b=s.shots[i],enemy=b.kind==='venom'||b.kind==='acid',hive=b.kind==='hive';
      const step=dt*b.speed;
      if(hive){
        const target=s.foes.find(e=>!e.dead&&e.id===b.target)||this.nearest(b,6.5);
        if(target){b.a+=delta(b.a,aimTo(b,target))*Math.min(1,dt*11);b.dx=Math.sin(b.a);b.dz=Math.cos(b.a);b.endH=target.h+.5}
      }
      b.x+=b.dx*step;b.z+=b.dz*step;b.travel+=step;b.life-=dt;
      const frac=Math.min(1,b.travel/Math.max(.1,b.dist));
      b.h=b.startH+(b.endH-b.startH)*frac+((b.kind==='shell'||b.kind==='acid')?1.26*Math.sin(Math.PI*frac):0);
      let kill=b.travel>=Math.min(b.range,b.cap??b.range)||b.life<=0||Math.abs(b.x)>40||Math.abs(b.z)>40;
      if(enemy){
        for(const t of [s.player,...s.allies]){
          if(t.dead||t.kind==='plane'&&t.id!==b.target||dist2(t,b)>(t.r+.2)**2)continue;
          if(t===s.player&&t.h>.53||Math.abs(b.h-t.h)>(t.kind==='tank'?2:1.65))continue;
          this.hurt(t,b.damage);kill=true;
          this.event('spark',{x:b.x,z:b.z,h:b.h,color:0xdda8ff});break;
        }
      }else{
        let hit=null;
        for(const e of s.foes)if(!e.dead&&dist2(b,e)<(e.r+.32)**2){kill=true;hit=e;break}
        if(b.kind==='shell'&&b.travel>=b.dist)kill=true;
        if(kill){
          if(hive){
            if(hit){
              this.damage(hit,b.damage,true);
              s.player.hp=Math.min(s.player.maxHp,s.player.hp+.38);
              this.event('spark',{x:b.x,z:b.z,h:b.h,color:0xbcfc4d});
            }
          }else if(b.kind==='rift'){
            s.zones.push({x:b.x,z:b.z,life:1.76,r:3.68,tick:0,damage:b.damage*.151});
            this.blast(b.x,b.z,3.31,b.damage,true,'rift');
          }else this.blast(b.x,b.z,b.kind==='shell'?2.65:3.8,b.damage,b.kind!=='shell',b.kind);
        }
      }
      if(kill)s.shots.splice(i,1);
    }
    for(const z of s.zones){
      z.life-=dt;z.tick-=dt;
      for(let e of s.foes){
        if(e.dead||dist2(e,z)>z.r**2)continue;
        if(e.kind!=='boss'&&!e.wind){e.x+=(z.x-e.x)*dt*2;e.z+=(z.z-e.z)*dt*2}
        if(z.tick<=0)this.damage(e,z.damage,true);
      }
      if(z.tick<=0)z.tick=.36;
    }
    s.zones=s.zones.filter(z=>z.life>0);
  }
  shelling(dt){
    const s=this.s,n=s.wave;
    if(s.phase!=='fight'||s.waveTime<1)return;
    s.artillery-=dt;
    if(s.artillery<=0&&s.spawned<s.total){
      let radius=Math.min(3.16,1.75+n*.144);
      const life=Math.max(1.1,1.81-n*.047),a=this.rng()*TAU;
      let count=n>3?3:n>1?2:1;
      for(let i=0;i<count;i++){
        let d=i===0?0:radius*1.731,dir=a+Math.PI*i;
        let x=s.player.x+Math.sin(dir)*d,z=s.player.z+Math.cos(dir)*d;
        s.strikes.push({x,z,r:radius,life:life+i*.17,span:life+i*.17,source:-1});
      }
      s.artillery=Math.max(5.61,10.84-n*.49)+this.rng()*2;
      if(n===1||s.waveTime<9)this.notice('Обстрел! Выйди из круга','danger');
      this.event('warning');
    }
    for(let zone of s.strikes){
      if(zone.source!==-1||zone.life>dt)continue;
      this.event('blast',{x:zone.x,z:zone.z,r:zone.r,style:'enemy'});
      for(let u of [s.player,...s.allies])if(u.kind!=='plane'&&dist2(zone,u)<zone.r**2)this.hurt(u,15+Math.round(n*1.6));
      for(let f of s.foes)if(!f.fly&&!f.dead&&dist2(zone,f)<zone.r**2)this.damage(f,40+n*6);
    }
  }
  updateWave(dt){
    const s=this.s,n=s.wave;
    if(s.phase==='rest'){
      s.rest-=dt;
      if(s.rest<=0)this.nextWave(n+1);
      return;
    }
    s.spawnCD-=dt;
    if(s.spawned<s.total&&s.spawnCD<=0&&s.foes.length<Math.min(42,10+n*2)){
      const pack=(s.spawned===4||s.spawned%9===0)?2+Math.floor(n/4):0;
      const count=Math.min(42-s.foes.length,s.total-s.spawned,1+Math.min(5,Math.floor(n*.193))+(this.rng()<.34?1:0)+pack);
      for(let i=0;i<count;i++)this.spawn();
      s.spawnCD=Math.max(.411,1.26-.046*n)*(.83+this.rng()*.36);
    }
    if(s.spawned===s.total&&!s.foes.length){
      s.strikes.length=0;s.phase='rest';s.rest=5;s.score+=400*n;
      s.player.hp=Math.min(s.player.maxHp,s.player.hp+Math.ceil(.2*s.player.maxHp));
      this.event('clear',{n});
    }
  }
  step(dt,i){
    const s=this.s;
    if(s.offering||s.phase==='dead')return;
    s.time+=dt;s.waveTime+=dt;s.comboTime-=dt;
    if(s.comboTime<=0)s.combo=0;
    this.updatePlayer(dt,i);
    this.updateAllies(dt);
    this.updateFoes(dt);
    this.updateShots(dt);
    this.shelling(dt);
    s.foes=s.foes.filter(e=>!e.dead);s.allies=s.allies.filter(a=>!a.dead);
    s.corpses=s.corpses.filter(c=>(c.life-=dt)>0);
    s.strikes=s.strikes.filter(z=>(z.life-=dt)>0&&(z.source===-1||s.foes.some(e=>e.id===z.source)));
    if(!s.player.dead){this.updateWave(dt);this.collect(dt)}
  }
}
