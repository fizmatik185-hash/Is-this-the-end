import {TAU,bound,dist2,sq,angle,aimTo,delta,clearSpot,resolve,guide,ditch,LIMIT,sight,coverDistance,elevation,chase} from './field.js';
import {weapons,foes,boosts,calculate,pickOffers,autoIndex} from './catalog.js';
import {install,firePrimary,fireGrafts,hybridName,flyingSaw,dragTarget,chill} from './fusion.js';
import {station,underFire,sortieTick,defend,assaultSpawn} from './sorties.js';
import {steer,cannon} from './armor.js';
import {arkTick,launch} from './ark.js';
import {rangeTick} from './range.js';
import {has,feed,hatch,rupture,recipes} from './reactions.js';
import {symbiont,absorb,brood,echo,survive} from './symbiote.js';

import {isNative,wildTick,footing,snared,gasTick,armorScale,shielded,bindRoots} from './wildlife.js';
import {prepareStores,storeKey,streamStores} from './supplies.js';
import {fortTick,civilianTick,postLoss,siegeWall,crack} from './outposts.js';
import {contractTick,contractKill} from './contracts.js';
import {wallHit,cutTick,tally,gateClamp,connected,hardDistance} from './boundaries.js';
import {prepareWorld,structures,gatePit,sources,birthPoint,hitStructure,hitReady,waveStep,streamEnemies} from './hives.js';
import {REAR,laneAt,indexAt,zoneKey,pressure,isChief,recordFor,frontState} from './front.js';
import {garrison,restoreStation,progress,command,intercept,checkStrikes} from './campaign.js';

import {profile,beginTour,account,rareCard,anomalies} from './career.js';
import {prepareSquad,tickPartner,tickUnit,downed,squadPower,issue} from './squad.js';
import {drawWave,shapeSpawn,brand,onKill,landJob,operations} from './operations.js';
import {slowed,mutationKill,jumpHole,landBrood,holdTime,mutate} from './mutations.js';

export const STEP=1/60;
const L=LIMIT;
const emptyStats=()=>Object.fromEntries(Object.keys(boosts).map(k=>[k,0]));
export const freshInput=()=>({x:0,z:0,trigger:false,manual:false,yaw:0,jump:false,cut:false});
const base=(x,z,r)=>({x,z,r,h:0,vy:0,a:Math.PI,walk:0,motion:0,flash:0,recoil:0,cd:0,dead:false});
function spawnAlly(s,kind,x,z){
  const tank=kind==='tank',air=kind==='plane';
  const hp=tank?315:air?94:85;
  const a={...base(x,z,tank?1.48:air?.85:.38),id:s.serial++,kind,hp,maxHp:hp,cd:.4+(s.serial%3)*.25,homeX:x,homeZ:z,dir:x<0?1:-1,turret:Math.PI,attack:0,h:air?5:0};
  s.allies.push(a);
  return a;
}
const gearPlaces=[[-2.7,.55],[9.5,-2.6],[-4.6,-12],[-17,7.7],[16.5,12],[-6,21.1],[13,-17],[26,2.9]];
export class Battle {
  constructor(saved=null,seed=Date.now()>>>0,career=null){
    this.career=career??profile();
    this.fx=[];
    this.s=saved||{
      seed,front:frontState(),time:0,serial:1,phase:'fight',wave:1,waveTime:0,rest:0,total:0,spawned:0,spawnCD:0,
      score:0,kills:0,alliedKills:0,bosses:0,level:1,xp:0,need:13,rerolls:1,firstOfWave:true,combo:0,comboTime:0,peak:0,
      forms:['rifle'],offering:null,source:'',player:{
        ...base(0,0,.41),id:0,kind:'player',hp:110,maxHp:110,invul:0,dir:-2.196,a:-2.196,
        shots:0,form:'rifle',stats:emptyStats(),levels:emptyStats(),focus:0,jumpCD:0,target:-1,trigger:false
      },
      foes:[],loot:[],allies:[],corpses:[],shots:[],zones:[],strikes:[],artillery:8,dropCounter:0
    };
    this.rng=()=>((this.s.seed=Math.imul(1664525,this.s.seed)+1013904223>>>0)/4294967296);
    this.s.player.organs??=symbiont();
    beginTour(this.s,this.career,!!saved);
    this.stats=install(this.s);
    if(saved)restoreStation(this.s,spawnAlly);
    prepareWorld(this.s);prepareStores(this.s);
    if(!saved) {
      this.nextWave(1);
      for(const [i,[x,z]] of gearPlaces.entries())this.drop('gun',x,z,1,0,true,'crate'+i);
      for(const [i,[x,z]] of [[5,2.6],[-9,-9],[0,12.7],[-17,12],[22,-7]].entries())this.drop('aid',x,z,32,0,true,'med'+i);
    }
    if(!this.s.ops)drawWave(this);
    prepareSquad(this);
  }
  structures(aimed=false){
    const s=this.s,list=structures(s);
    // In a defensive formation, the player can sustain a live front. The
    // brood and shield nodes remain targets. Drag to deliberately hit a core.
    return s.unit?.anchor&&!aimed&&!s.player.precise?list.filter(h=>h.structure==='node'):list;
  }
  targets(aimed=false){return this.s.foes.concat(this.structures(aimed))}
  account(){account(this)}
  ally(kind,x,z){return spawnAlly(this.s,kind,x,z)}
  order(key){return issue(this,key)}
  event(t,detail={}){if(this.fx.length<420)this.fx.push({t,...detail})}
  notice(text,k='info'){this.event('notice',{text,k})}
  nextWave(n){
    const s=this.s;
    s.world.engaged=true;s.world.exhausted=false;s.world.gateOnly=false;
    s.wave=n;s.artillery=n===1?6.4:3.8+s.wave%3;s.phase='fight';s.waveTime=0;s.rest=0;s.firstOfWave=true;s.spawnCD=.45;
    if(n===1)s.spawnCD=0;
    s.total=Math.round((12+n*4+Math.floor(n**1.3*.7))*(1+.32*pressure(s.player.z)));s.spawned=0;s.reinforced=false;s.rerolls=Math.max(1,s.rerolls);s.waveBoss=n%5===0;
    garrison(s,spawnAlly,true);
    drawWave(this);
    if(n>1){
      defend(this,n);
      for(const a of s.allies)if(!a.down)a.hp=Math.min(a.hp+a.maxHp*.28,a.maxHp);
      // Existing crates keep pace with the new front.
      for(const l of s.loot)if(l.kind==='gun')l.grade=Math.max(l.grade,Math.min(3,Math.floor(n/4)));
      if(n%2===0&&!s.loot.some(l=>l.kind==='gun'&&dist2(l,s.player)<202))this.dropNearby('gun',6+this.rng()*3,1,this.grade());
      this.event('wave',{n,boss:n%5===0});
    }
  }
  grade(){
    return bound(Math.floor((this.s.wave-1)/3+this.rng()*.91+Math.min(2.23,this.s.front.best/128)),0,3);
  }
  drop(kind,x,z,value,grade=0,permanent=false,slot=null){
    const s=this.s;
    if(kind==='bio'&&s.loot.length>=115){
      let candidate=s.loot.find(l=>l.kind==='bio');
      if(candidate){candidate.value+=value;candidate.life=40;return}
    }
    let item={id:s.serial++,kind,x,z,r:.12,h:0,value,grade,life:permanent?-1:kind==='gun'?50:36};
    resolve(item,false,s.world);
    if(permanent){
      item.uid=storeKey(s.world,item,slot);
      if(s.world.taken[item.uid])return;
    }
    s.loot.push(item);return item;
  }
  dropNearby(kind,d,val,grade){
    const p=this.s.player;let x,z;
    for(let i=0;i<14;i++){
      let a=this.rng()*TAU;x=p.x+d*Math.sin(a);z=p.z+d*Math.cos(a);
      if(Math.abs(x)<L-.8&&z<REAR-.65&&laneAt(x)===laneAt(p.x)&&clearSpot(x,z,.65,this.s.world))break;
    }
    this.drop(kind,x,z,val,grade);
  }
  open(grade,source,organ=null){
    const s=this.s;
    account(this);
    s.organ=organ;s.source=source;s.offering=pickOffers(s,grade,this.rng);
    rareCard(this,s.offering,grade,organ);
    s.player.trigger=false;s.player.focus=0;s.player.volley=null;
    this.event('pickup',{kind:'gun'});
  }
  reroll(){
    const s=this.s;
    if(!s.offering||s.rerolls<1)return false;
    let old=s.offering.map(o=>o.key),keep=s.offering.find(o=>o.rare);
    for(let i=0;i<8;i++){
      let next=pickOffers(s,s.offering[0].grade,this.rng);
      s.offering=next;
      if(!next.every(o=>old.includes(o.key)))break;
    }
    if(keep)s.offering[2]=keep;
    s.rerolls--;return true;
  }
  chooseAuto(){return this.choose(autoIndex(this.s),true)}
  choose(index,automatic=false){
    const s=this.s,c=s.offering?.[index],p=s.player;
    if(!c)return false;
    if(c.rare){
      if(!s.tour.genes.includes(c.key))s.tour.genes.push(c.key);
      this.notice(anomalies[c.key].name,'rare');
      this.event('pulse',{x:p.x,z:p.z,r:4,color:anomalies[c.key].color});
    }else if(c.form){
      if(!automatic)p.fixed=null;
      if(!s.forms.includes(c.key))s.forms.push(c.key);
      if(!automatic||!p.fixed||!s.forms.includes(p.fixed)){
        p.form=c.key;p.cd=0;p.focus=0;p.shots=0;
      }
      const goal=recipes[s.prefer];
      const completed=goal&&s.forms.includes(goal.a)&&s.forms.includes(goal.b);
      if(completed){
        s.prefer=null;
        if(!p.fixed||!automatic)p.form=goal.base;
      }
      this.notice((completed?goal.name:hybridName(c.key,s.forms))+' · ×'+s.forms.length,'evolve');
    }else{
      p.levels[c.key]++;p.stats[c.key]+=c.bonus;
      if(c.key==='hp'){p.maxHp+=c.bonus;p.hp=Math.min(p.maxHp,p.hp+c.bonus+25)}
      this.notice(boosts[c.key].name,'evolve');
    }
    if(automatic&&s.organ)this.notice(s.source,'evolve');
    s.level++;s.offering=null;s.organ=null;s.firstOfWave=false;p.invul=Math.max(.69,p.invul);
    account(this);
    this.stats=calculate(p,s.forms);this.event('evolve',{x:p.x,z:p.z,form:p.form});
    return true;
  }
  collect(dt){
    const s=this.s,p=s.player;
    for(let i=s.loot.length-1;i>=0;i--){
      const l=s.loot[i],bio=l.kind==='bio',aid=l.kind==='aid';
      if(l.life>=0&&(l.life-=dt)<=0){s.loot.splice(i,1);continue}
      if(aid&&p.hp>=p.maxHp)continue;
      const d=Math.sqrt(dist2(l,p)),reach=l.organ?3.5:bio?2.9+p.stats.pull:aid?1.1:1.08;
      if(d>reach||!connected(s.world,p,l))continue;
      if(bio&&d>.6){
        let v=Math.min(1,dt*(6+9/d));l.x+=(p.x-l.x)*v;l.z+=(p.z-l.z)*v;continue;
      }
      s.loot.splice(i,1);
      if(l.uid){s.world.taken[l.uid]=true;s.world.dirty=true}
      if(aid){
        let n=Math.min(p.maxHp-p.hp,l.value);p.hp+=n;
        this.event('pickup',{kind:'aid'});this.event('number',{x:p.x,z:p.z,amount:Math.ceil(n),heal:true});
      }else if(bio) {
        s.xp+=l.value;this.event('pickup',{kind:'bio'});
      }else if(l.organ){absorb(this,l);return}
      else {this.open(l.grade,'Оружие найдено');return}
    }
    if(s.xp>=s.need){
      s.xp-=s.need;s.need=Math.min(15+Math.floor(s.total*(2+s.wave/6)*.95),Math.ceil(s.need*1.38+5));this.open(this.grade(),'Биомасса собрана');
    }
  }
  spawn(forced=null,source=birthPoint(this.s),emerge=false){
    const s=this.s,p=s.player,n=s.wave,i=s.spawned,rand=this.rng;
    if(!s.range&&(!source||source.dead&&source.structure))return null;
    let type='beetle',roll=rand();
    if(forced&&(!emerge||!source?.structure||isChief(forced)||!s.waveBoss||i<2||s.foes.some(e=>isChief(e.kind))))type=forced;
    else if((s.waveBoss??(n%5===0&&i===2))&&i>=2&&!s.foes.some(e=>isChief(e.kind))){type='boss';s.waveBoss=false}
    else if((n>=3||p.z<-87)&&(i===6||roll<.058))type='titan';
    else if((n>=3||p.z<-54)&&roll<.16)type='horror';
    else if((n>=2||p.z<-22)&&roll<.28)type='spitter';
    else if(i===5||i===s.total-1||n>=2&&roll<.44)type='demon';
    else if(i===3||roll<.61&&i>4)type='wing';
    else if(i>2&&roll<.77)type='skitter';
    if(type==='boss'&&station(s)&&n===s.sortie.goal)type='ark';
    type=shapeSpawn(this,type,i,forced);
    const k=foes[type],fly=k.fly||0;
    const front=pressure(p.z),level=n-1+Math.max(0,(-p.z-19)/73),giant=isChief(type),elite=!giant&&(n>=4||front>.63)&&rand()<Math.min(.29,n*.012+Math.max(0,front)*.053);
    let size=elite?1.24:.92+rand()*.16,x,z;
    if(s.range){
      // The training range has its own fixed, repeatable firing lines.
      const a=Math.PI+(i%6-2.5)*.41,d=8.2+(i%3);
      x=p.x+d*Math.sin(a);z=p.z+d*Math.cos(a);
    }else{x=source.x;z=source.z}
    const factor=(1.08+.19*level+.0245*level*level)*(1+front*.19)*(giant?1.22:1);
    const hp=Math.ceil(k.hp*factor*(elite?1.85:1));
    const e={...base(x,z,k.r*size),kind:type,id:s.serial++,elite,size,hp,maxHp:hp,
      speed:k.speed*(1+Math.min(.84,level*.057+.11*front))*(elite?1.13:1),
      damage:Math.round(k.damage*(1+level*.094+.15*front+Math.max(0,level-6)*.045+Math.max(0,level-18)**2*.00114)*(elite?1.35:1)),
      hunter:!(i===3||i%5===2||i%5===4||i%7===6),fly,h:fly,cd:.4+rand()*.7,walk:rand()*6,wind:0,stun:0,burn:0,ember:0,age:0,
      a:angle(p.x-x,p.z-z),victim:0,charge:0,chargeCD:giant?4:7+rand()*5,roar:0
    };
    if(!s.range){
      e.source=source.uid??source.source;
      e.lane=source.lane??laneAt(x);e.home=source.home??source.i??indexAt(z);
      e.bornWave=s.wave;
      if(emerge){
        e.rise=giant?1.25:(source.intro&&s.training?.active)?.86:fly?.72:.53;
        e.riseSpan=e.rise;e.h=0;
        if(!giant&&source.variant)e.climb=e.a+((i%2)*2-1)*.28;
        e.cd=Math.max(.85,e.cd);
      }
    }
    brand(this,e,i,forced);assaultSpawn(this,e,i);
    resolve(e,!!fly,s.world);x=e.x;z=e.z;s.foes.push(e);s.spawned++;
    this.event('spawn',{x:e.x,z:e.z,giant});
    if(giant){this.notice(k.name,'danger');this.event('chief',{title:k.name,kind:type,x,z})}
    if(type==='matron')bindRoots(this,e);
    if(type==='ark'){e.volley=0;if(station(s))launch(this,e,2)}
    return e;
  }
  damage(e,amount,mine=false,crit=false,chain=true,credit=''){
    if(e.dead)return;
    if(e.structure){if(mine||credit==='squad')hitStructure(this,e,amount,crit);return}
    const s=this.s,p=s.player;
    amount*=armorScale(e);
    if(e.screen)amount*=.055;
    if(e.armor&&dist2(p,e)>36)amount*=e.marked?.035:.21;
    amount=Math.max(1,Math.round(amount*(mine&&e.exposed>0?1.75:1)*(e.corrosion>0?1.232:1)));
    // No amount of burst damage can skip a later boarding signal. At the
    // threshold the next shield is raised on the next enemy simulation step.
    if(e.kind==='ark'&&e.phase<e.stage){
      const threshold=Math.floor(e.maxHp*(e.stage-e.phase)/e.stage);
      amount=Math.min(amount,Math.max(0,e.hp-threshold));
      if(!amount)return;
    }
    // A burst can contain dozens of simultaneous hits from grafted weapons.
    // The second set of roots must still appear before any lethal damage.
    if(e.kind==='matron'&&!e.enraged){
      amount=Math.min(amount,e.hp-Math.floor(e.maxHp*.5));
      if(amount<=0)return;
    }
    if(shielded(e))amount=Math.min(e.hp-1,amount);
    if(amount<=0)return;
    if(s.range&&mine){
      const applied=Math.min(amount,e.hp);
      s.range.damage+=applied;s.range.total+=applied;
    }
    e.hp-=amount;e.flash=.105;
    if(mine)this.event('number',{id:e.id,x:e.x,z:e.z,h:e.h,amount,crit});
    if(e.hp>0)return;
    e.dead=true;
    const boss=isChief(e.kind),heavy=e.kind==='titan'||e.kind==='horror',value=boss?16:e.elite?6:heavy?4:e.kind==='demon'?2:1;
    this.event('kill',{x:e.x,z:e.z,h:e.h,kind:e.kind,size:e.r,color:foes[e.kind].color});
    if(mine){
      s.kills++;mutationKill(this,e);s.combo=s.comboTime>0?s.combo+1:1;s.comboTime=2.6;s.peak=Math.max(s.combo,s.peak);
      s.score+=value*(100+s.wave*5+Math.min(10,s.combo-1)*10);
      if(!p.dead)p.hp=Math.min(p.maxHp,p.hp+p.stats.heal);
    }else {s.alliedKills++;s.score+=value*20}
    s.corpses.push({x:e.x,z:e.z,a:e.a,kind:e.kind,size:e.size,life:9});
    if(s.corpses.length>18)s.corpses.shift();
    if(s.range){
      s.strikes=s.strikes.filter(z=>z.owner!==e.id);
      return;
    }
    tally(this,e,mine?'hero':credit);
    contractKill(s,e,mine?'hero':credit);
    onKill(this,e);
    if(boss){
      s.bosses++;
      if(e.kind==='ark'){s.tour.arks++;s.tour.guarantee=true;s.unit.ready=s.time}
      if(e.guardian!=null){
        const l=e.lane||0;
        if(l)s.world.victories[l]++;else s.front.cleared++;
        const pit=gatePit(s,l);
        s.world.breached[l]=pit;s.world.scars[zoneKey(s.world,l,pit.i)]=pit;
        delete s.world.block[l];s.world.dirty=true;
      }
      if(!p.dead)p.hp=Math.min(p.maxHp,p.hp+Math.ceil(p.maxHp*.17));
      s.score+=1750;s.rerolls=Math.min(3,s.rerolls+1);
      this.notice(foes[e.kind].name+' повержен'+(e.kind==='queen'||e.kind==='matron'?'а':''),'evolve');
      s.strikes=s.strikes.filter(z=>z.owner!==e.id);
    }
    this.drop('bio',e.x,e.z,(boss?6:value)+Math.floor((s.wave-1)/6),this.grade());
    s.dropCounter++;
    if(boss||s.dropCounter>=s.total+3){
      const trophy=this.drop('gun',e.x+.22,e.z-.28,1,boss?3:this.grade(),boss,boss?'organ'+e.lane+'-'+(e.guardian??'foe'+e.id):null);
      if(boss&&trophy){trophy.organ=e.kind;s.world.dirty=true}
      s.dropCounter=0;
    }else if(this.rng()<(p.hp<p.maxHp*.4?.085:.03)){
      this.drop('aid',e.x-.28,e.z,20+Math.min(20,s.wave*2));
    }
    if(mine&&chain&&p.organs.matron){
      let previous=e;
      const seen=[e];
      for(let j=0;j<1+p.organs.matron;j++){
        const other=this.nearest(previous,6,seen);if(!other)break;
        this.event('ray',{x:previous.x,z:previous.z,h:1,x2:other.x,z2:other.z,h2:other.h+.7,style:'heal',hit:true});
        this.damage(other,26+6*s.wave,true,false,false);seen.push(other);previous=other;
      }
    }
    if(mine&&chain&&p.stats.splash>0){
      this.blast(e.x,e.z,2.65,e.maxHp*p.stats.splash*.01,true,'spore',false);
    }
  }
  hurt(t,amount,ignoreHeight=false){
    if(t.dead||t.down||t.npc&&t.z>34)return;
    const s=this.s,p=s.player;
    if(t.kind==='relay'){
      t.hp=Math.max(0,t.hp-Math.max(1,Math.round(amount)));t.flash=.69;
      if(t.hp<=0)t.dead=true;
      return;
    }
    if(t.role&&t.shield>s.time)return;
    if(t===p){
      if(p.invul>0||p.h>.53&&!ignoreHeight)return;
      p.invul=.52;
      if(p.ride)amount*=p.ride.boost>s.time?.12:.42;
      amount=Math.max(1,Math.round(amount*(1-Math.min(.72,p.stats.shell*.01))*(ditch(p.x,p.z)<1?.78:1)));
      this.event('hurt',{amount});
    }
    t.hp-=amount;t.flash=.18;
    if(t.hp>0)return;
    if(t===p&&s.range){
      p.hp=p.maxHp;p.invul=2;this.notice('Полигон · Здоровье восстановлено','radio');return;
    }
    if(t===p&&survive(this,p))return;
    if(t.role){downed(this,t);return}
    t.dead=true;t.hp=0;
    if(t===p){s.phase='dead';this.event('end');return}
    if(t.post)postLoss(s,t);
    if(t.key)recordFor(s,t.band)[t.key]=0;
    const soldier=t.kind==='soldier';
    this.event('kill',{x:t.x,z:t.z,h:t.h,kind:t.kind,size:t.r,color:soldier?0xab2b22:0xff9d3a});
    s.corpses.push({x:t.x,z:t.z,a:t.a,kind:t.kind,size:1,key:t.key,life:24});
    if(soldier&&this.rng()<.074)this.drop('gun',t.x,t.z,1,this.grade());
    else this.drop('bio',t.x,t.z,2,this.grade());
  }
  blast(x,z,r,damage,mine,style='blast',chain=true,aimed=false){
    this.event('blast',{x,z,r,style});
    const s=this.s,p=s.player;
    for(const e of mine?this.targets(aimed):s.foes){
      const d=Math.sqrt(sq(e.x-x,e.z-z));
      if(e.dead||d>=r+e.r||!connected(s.world,{x,z},e))continue;
      if(mine){
        if(style==='mortar'&&has(s,'frost'))chill(this,e);
        if(style==='cannon'){
          if(has(s,'arc'))e.stun=Math.max(e.stun,.332);
          if(has(s,'bite')&&!(p.clocks.fang>s.time)){
            feed(p,1);p.clocks.fang=s.time+.69;
            this.event('spark',{x:e.x,z:e.z,h:e.h+.647,color:0xd3ff5d});
          }
        }
      }
      this.damage(e,damage*(1-.4*Math.min(1,d/r)),mine,false,chain,mine?'hero':'allied');
    }
  }
  nearest(b,range,exclude=null,through=false,nests=true){
    let d=range*range,t=null;
    for(let e of this.s.foes){
      if(e.dead||e.rise>.24||shielded(e)||exclude?.includes(e))continue;
      let q=dist2(b,e);
      if(q<d&&(through?connected(this.s.world,b,e,false):sight(b,e,b.kind==='tank'?1.69:b.kind==='plane'?1:1.24,this.s.world))){d=q;t=e}
    }
    if(!t&&nests&&(!b.kind||b===this.s.player||b.structure||exclude&&b.source)){
      for(const e of this.structures()){
        if(!hitReady(e)||exclude?.includes(e))continue;
        const q=dist2(b,e);
        if(q<d&&(through?connected(this.s.world,b,e,false):sight(b,e,1.24,this.s.world))){d=q;t=e}
      }
    }
    return t;
  }
  ray(a,x,z,range,width,limit,damage,mine,style,fromH,crit=false,fork=false) {
    const dx=Math.sin(a),dz=Math.cos(a);
    let toH=fromH,far=range;
    const hits=[];
    for(const e of mine?this.targets():this.s.foes){
      if(e.dead||e.rise>.24)continue;
      const u=e.x-x,v=e.z-z,d=dx*u+dz*v;
      if(d<-.05||d>range+e.r||Math.abs(dz*u-dx*v)>e.r+width)continue;
      hits.push({e,d});
    }
    hits.sort((a,b)=>a.d-b.d);
    // Dragging directly over a weak point raises the barrel over the brood.
    const player=this.s.player;
    if(mine&&!player.precise&&player.target>0&&Math.abs(delta(a,player.a))<.07){
      // The core must not intercept a shot at a beetle climbing out of it.
      const aimed=hits.find(v=>v.e.id===player.target&&!v.e.structure);
      if(aimed)for(let i=hits.indexOf(aimed)-1;i>=0;i--)if(hits[i].e.structure)hits.splice(i,1);
    }
    if(mine&&player.precise&&Math.abs(delta(a,player.a))<.07){
      const index=hits.findIndex(v=>v.e.structure&&v.e.id===player.target);
      if(index>0)hits.splice(0,index);
    }
    const end=hits[0]?.e;
    let firstDist=end?Math.max(.08,hits[0].d):range;
    let firstH=end?end.h+end.r*1.15:fromH;
    const cover=coverDistance(x,z,fromH,dx,dz,firstDist,firstH,this.s.world);
    if(cover<firstDist-.06){
      hits.length=0;far=cover;
      this.event('spark',{x:x+dx*far,z:z+dz*far,h:fromH,color:0xffc976});
    }else if(limit>1 && firstDist<range){
      far=coverDistance(x,z,fromH,dx,dz,range,Math.max(firstH,fromH),this.s.world);
      for(let i=1;i<hits.length;i++)if(hits[i].d>far){hits.length=i;break}
      far=Math.max(far,firstDist);
    }
    for(let i=0;i<Math.min(hits.length,limit);i++){
      const {e,d}=hits[i];
      toH=e.h+e.r*1.15;
      if(i===limit-1)far=d;
      if(style==='frost')chill(this,e);
      if(fork&&has(this.s,'arc'))e.stun=Math.max(e.stun,.148);
      if((style==='laser'||style==='beam')&&has(this.s,'flame')){
        e.burn=2.5;e.firePower=Math.max(e.firePower||0,damage*.47);
      }
      this.damage(e,damage,mine,crit,true,mine?'hero':'allied');
    }
    this.event('ray',{x,z,h:fromH,x2:x+dx*far,z2:z+dz*far,h2:toH,style,hit:hits.length>0,a});
    return hits[0]?.e;
  }
  projectile(source,a,damage,speed,range,kind,target=null,high=1.1,fork=false){
    const u=Math.sin(a),v=Math.cos(a);
    const d=target?Math.sqrt(dist2(source,target)):range;
    const cap=coverDistance(source.x,source.z,source.h+high,u,v,range,target?target.h+target.r:1,this.s.world);
    this.s.shots.push({cap,fork,precise:!!(source.precise&&target?.structure),x:source.x,z:source.z,h:source.h+high,dx:u,dz:v,a,kind,
      endH:target?target.h+target.r:1,startH:source.h+high,target:target?.id??-1,
      dist:d,travel:0,speed,range,damage,life:range/speed+1});
  }
  fire(p){firePrimary(this,p)}
  setBase(key,fixed=false){
    const s=this.s,p=s.player;
    if(s.phase==='dead'||s.offering||!s.forms.includes(key)||!weapons[key])return false;
    if(fixed)p.fixed=key;
    if(p.form!==key){
      p.form=key;p.focus=0;p.volley=null;
      this.stats=calculate(p,s.forms);
    }
    return true;
  }
  avoidTanks(e){
    for(const a of this.s.allies){
      if(a.kind!=='tank'||a.dead||dist2(a,e)>18)continue;
      const u=e.x-a.x,v=e.z-a.z;
      const nx=Math.sin(a.a),nz=Math.cos(a.a),projection=bound(nx*u+nz*v,-.88,.88);
      const dx=u-nx*projection,dz=v-nz*projection;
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
    const fromX=p.x;
    i=footing(this,p,i,dt);snared(this,p,dt);
    const motor=p.ride?steer(this,i,dt):1;
    if(p.ride?.boost>s.time)i={...i,x:Math.sin(p.ride.dir),z:Math.cos(p.ride.dir)};
    if(!p.ride&&i.jump&&p.jumpCD<=0&&p.h<=0){
      p.vy=9.4;p.jumpCD=1.12;echo(this,p);jumpHole(this,p);
      this.event('jump',{x:p.x,z:p.z});
    }
    if(p.vy>0||p.h>0){
      p.vy-=24*dt;p.h+=p.vy*dt;
      if(p.h<=0){p.h=0;p.vy=0;landJob(this);landBrood(this);this.event('land',{x:p.x,z:p.z})}
    }
    const move=Math.hypot(i.x,i.z),v=5.25*(1+p.stats.rush*.01)*(p.h>0?1.12:1);
    const courier=!s.range&&(s.world.activeQuest?.carry||s.ops.job?.id==='flag'&&s.ops.job.n===1);
    const speed=v*dt*motor*(courier?.78:1)/Math.max(1,move);
    p.x+=i.x*speed;p.z+=i.z*speed;
    if(station(s)){
      const r=s.sortie;
      p.x=bound(p.x,-17,17);p.z=Math.max(13,p.z);
      const d=Math.sqrt(dist2(p,r));
      if(d<1.28&&p.h<1.21){
        p.x=r.x+(d?(p.x-r.x)/d:1)*1.28;p.z=r.z+(d?(p.z-r.z)/d:0)*1.28;
      }
    }
    this.avoidTanks(p);resolve(p,false,s.world,fromX);gateClamp(s,fromX);
    cutTick(this,dt,i.cut);
    p.dx=i.x*speed/dt;p.dz=i.z*speed/dt;
    p.motion=Math.min(1,move);
    if(move>.04){p.dir=angle(i.x,i.z);p.walk+=Math.min(1,move)*dt*v*2.73}
    p.trigger=i.trigger;
    let target=null;
    p.precise=!!(i.trigger&&i.manual);
    if(i.trigger){
      if(i.manual){
        p.a=i.yaw;
        let nearest=this.stats.aimRange**2;
        for(const e of s.foes){
          const d=dist2(p,e);
          if(!e.dead&&d<nearest&&(this.stats.indirect?connected(s.world,p,e,false):sight(p,e,1.24,s.world))&&Math.abs(delta(p.a,aimTo(p,e)))<Math.atan2(e.r+.15,Math.sqrt(d))){
            target=e;nearest=d;
          }
        }
        let cone=.24;
        for(const h of structures(s)){
          const d=Math.sqrt(dist2(p,h)),error=Math.abs(delta(p.a,aimTo(p,h)));
          if(!hitReady(h)||d>this.stats.aimRange||error>Math.min(cone,Math.atan2(h.r+.61,d)+.035))continue;
          if(this.stats.indirect?!connected(s.world,p,h,false):!sight(p,h,1.24,s.world))continue;
          target=h;cone=error;
        }
        if(target?.structure)p.a=aimTo(p,target);
      }else{
        target=this.nearest(p,this.stats.aimRange,null,p.form==='mortar',!this.stats.indirect||p.form==='mortar');
        if(!target&&this.stats.indirect)target=this.nearest(p,this.stats.aimRange,null,true);
        if(target)p.a=aimTo(p,target);
      }
      p.target=target?.id??-1;
      p.focus+=dt;
      if(p.cd<=0)this.fire(p);
    }else{
      if(p.focus>0)holdTime(this,p);
      p.focus=0;p.target=-1;
      if(move>.04)p.a+=delta(p.a,p.dir)*Math.min(1,dt*12);
    }
    if(p.ride)cannon(this,target);
    brood(this,p,dt,target);
    fireGrafts(this,p,dt,target);mutate(this);
    p.pitch=(p.pitch||0)+(this.aimPitch(p,target)-(p.pitch||0))*Math.min(1,dt*20);
  }
  aimPitch(origin,target){
    if(!target)return 0;
    const dh=elevation(target.x,target.z)+target.h+target.r-elevation(origin.x,origin.z)-origin.h-1.21;
    return bound(-Math.atan2(dh,Math.max(1.1,Math.sqrt(dist2(origin,target)))),-.45,.276);
  }
  updateAllies(dt){
    const s=this.s,p=s.player;
    tickUnit(this,dt);
    for(let a of s.allies){
      if(a.dead)continue;
      if(a.depart&&a.depart<=s.time){a.dead=true;continue}
      const tank=a.kind==='tank',plane=a.kind==='plane';
      a.cd-=dt;a.flash=Math.max(0,a.flash-dt);a.recoil=Math.max(0,a.recoil-dt);
      a.attack=Math.max(0,a.attack-dt);
      if(a.role){tickPartner(this,a,dt);continue}
      if(a.post){civilianTick(this,a,dt);continue}
      let target=null;
      const range=plane?12:tank?16:9.2;
      a.scan=(a.scan||0)-dt;
      if(a.target!=null)target=s.foes.find(e=>e.id===a.target&&!e.dead&&dist2(e,a)<=range*range);
      if(a.scan<=0||(!target&&a.target!=null)){
        target=this.nearest(a,range);a.target=target?.id??null;
        a.scan=(plane?.079:.187)+.013*(a.id%4);
      }
      a.motion=0;
      if(plane){
        a.h=5.9+Math.sin(a.walk)*.65;
        a.x+=a.dir*dt*9.2;a.z+=Math.sin(a.walk*.4)*.6*dt;
        a.a=a.dir*Math.PI/2;a.walk+=dt;
        if(Math.abs(a.x)>44){
          if(p.z< -63&&this.rng()<.84){a.dead=true;continue}
          a.x=-a.dir*43;a.z=Math.min(REAR,p.z+(this.rng()-.5)*19);
          if(a.dir===1)this.event('plane');
        }
      }else if(tank){
        const offset=Math.sin(s.time*.29+a.homeX)*(a.travel??.82);
        a.a=a.baseAngle??1.57;
        a.x=a.homeX+Math.sin(a.a)*offset;a.z=a.homeZ+Math.cos(a.a)*offset;
        a.motion=.12;resolve(a,false,s.world,a.homeX);
        if(target)a.turret+=delta(a.turret,aimTo(a,target))*Math.min(1,dt*2.7);
      }else {
        const patrol=a.travel??1.16;
        let tx=a.homeX+Math.cos(s.time*.49+a.id)*patrol,tz=a.homeZ+Math.sin(a.id+s.time*.49)*patrol;
        if(target&&dist2(a,target)<4.9&&sq(a.x-a.homeX,a.z-a.homeZ)<8){tx=a.x+(a.x-target.x)*2;tz=a.z+(a.z-target.z)*2}
        if(sq(tx-a.x,tz-a.z)>.24){
          let dir=guide(a,angle(tx-a.x,tz-a.z),tx,tz),v=dt*(target?1.6:2.6);
          a.x+=Math.sin(dir)*v;a.z+=Math.cos(dir)*v;this.avoidTanks(a);resolve(a,false,s.world);
          a.walk+=v*3;a.motion=.73;a.dir=dir;
        }
        a.a=target?aimTo(a,target):a.motion>.05?a.dir:(a.baseAngle??Math.PI);
        a.pitch=this.aimPitch(a,target);
      }
      if(!target||a.cd>0||!sight(a,target,plane?1:tank?1.68:1.23,s.world))continue;
      if(tank&&Math.abs(delta(a.turret,aimTo(a,target)))>.19)continue;
      a.recoil=.14;a.attack=.23;
      let power=1+.062*(s.wave-1);
      if(tank){
        this.projectile(a,aimTo(a,target),a.convoy?154*squadPower(s):60*power,16,16,'shell',target,1.58);a.cd=a.convoy?1.7:4.1;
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
    if(e.raider&&station(s)&&!s.sortie.dead)return s.sortie;
    if(e.hunter||isChief(e.kind)||dist2(s.player,e)>22**2)return s.player;
    let victim=s.player,best=dist2(e,victim)*1.06;
    for(const a of s.allies){
      if(a.dead||a.down||a.kind==='plane'&&!e.fly&&e.kind!=='spitter'||e.kind==='boss')continue;
      let d=dist2(e,a)*(a.kind==='plane'?.32:a.convoy?.19:1);
      if(d<best){best=d;victim=a}
    }
    return victim;
  }
  windUp(e,t){
    let boss=isChief(e.kind),titan=e.kind==='titan',horror=e.kind==='horror';
    e.wind=boss?1.12:titan?.85:horror?.78:e.kind==='demon'?.47:e.kind==='spitter'?.61:.32;
    e.maxWind=e.wind;e.victim=t.id;e.tx=t.x;e.tz=t.z;
    e.a=aimTo(e,t);
    if(boss||titan||horror){
      const anticipate=boss?.62:titan?.496:.39;
      e.tx+=bound((t.dx||0)*anticipate,-3.1,3.1);e.tz+=bound((t.dz||0)*anticipate,-3.1,3.1);
      let radius=boss?4.2:titan?2.65:2.16;
      this.s.strikes.push({x:e.tx,z:e.tz,r:radius,life:e.wind,span:e.wind,source:e.id});
    }
  }
  swing(e,t){
    const k=foes[e.kind],boss=isChief(e.kind);
    e.cd=k.cd;e.recoil=.26;
    if(e.kind==='wing'||e.kind==='spitter'){
      if(t&&!t.dead&&!t.down){
        const air=t.kind==='plane';
        const travel=Math.sqrt(dist2(e,t))/(air?15:e.fly?6.3:7.5);
        const lead=travel*(e.kind==='spitter'?.94:.66);
        const dir=air?angle(t.x-e.x+t.dir*9.2*travel,t.z-e.z):angle(t.x-e.x+(t.dx||0)*lead,t.z-e.z+(t.dz||0)*lead);
        this.projectile(e,dir,e.damage,air?15:e.fly?6.3:7.5,14,e.fly?'venom':'acid',t,e.fly?.06:.76);
        // The larger, amber-tinted variant closes the easy diagonal dodge.
        if(e.elite&&!air)for(const side of [-1,1]){
          this.projectile(e,dir+side*.303,e.damage*.73,e.fly?6.1:7.18,13,e.fly?'venom':'acid',t,e.fly?.06:.76);
        }
      }
    }else if(boss||e.kind==='titan'||e.kind==='horror'){
      const r=boss?4.2:e.kind==='titan'?2.65:2.16;
      this.event('blast',{x:e.tx,z:e.tz,r,style:'enemy'});
      for(let u of underFire(this.s)){
        if(sq(u.x-e.tx,u.z-e.tz)<(r+u.r*.35)**2&&u.kind!=='plane'&&connected(this.s.world,e,u))this.hurt(u,e.damage);
      }
      if(e.kind==='boss'){
        for(let j=0;j<12;j++)this.projectile(e,TAU*j/12+e.a,Math.ceil(e.damage*.52),5,13,'acid',null,.6);
      }
    }else if(t&&!t.dead&&connected(this.s.world,e,t)&&dist2(e,t)<(e.r+t.r+k.reach+(t.kind==='tank'?1.19:.38))**2){
      this.hurt(t,e.damage);
    }
  }
  updateFoes(dt){
    const s=this.s;
    for(let n=0;n<s.foes.length;n++){
      let e=s.foes[n];
      if(e.dead)continue;
      const k=foes[e.kind],boss=isChief(e.kind),oldX=e.x;
      if(boss&&!s.range&&laneAt(s.player.x)!==e.lane){e.motion=0;continue}
      e.age+=dt;e.cd-=dt;
      if(e.rise>0){
        e.rise=Math.max(0,e.rise-dt);e.h=(e.fly||0)*(1-e.rise/e.riseSpan);e.motion=.65;
        if(e.climb!=null){
          const length=2.48*dt*(1-e.rise/e.riseSpan)/e.riseSpan;
          e.x+=Math.sin(e.climb)*length;e.z+=Math.cos(e.climb)*length;
          resolve(e,!!e.fly,s.world,oldX);
        }
        e.flash=Math.max(0,e.flash-dt);e.walk+=dt*6;
        continue;
      }
      if(boss)e.exposed=Math.max(0,(e.exposed||0)-dt);
      e.roar-=dt;e.chargeCD-=dt;e.motion=0;e.stun-=dt;
      e.flash=Math.max(0,e.flash-dt);e.recoil=Math.max(0,e.recoil-dt);
      if(e.fly)e.h=e.fly+Math.sin(e.age*3+e.id)*.28;
      if(e.burn>0){
        rupture(this,e);if(e.dead)continue;
        e.burn-=dt;e.ember-=dt;
        if(e.ember<=0){e.ember=.25;this.damage(e,e.firePower,true);if(e.dead)continue}
      }
      if(e.chill>0)e.chill-=dt;
      if(e.corrosion>0)e.corrosion-=dt;
      if(e.kind==='ark')arkTick(this,e,dt);
      const native=isNative(e.kind);
      if(native&&wildTick(this,e,dt))continue;
      if(!native&&boss){if(intercept(this,e,dt))continue;command(this,e,dt)}
      if(e.pull>0)dragTarget(this,e,dt);
      if(e.still){resolve(e,!!e.fly,s.world,oldX);continue}
      if(e.wind>0){
        e.wind-=dt;
        if(e.wind<=0)this.swing(e,e.victim===0?s.player:e.victim==='siege'?s.sortie:s.allies.find(a=>a.id===e.victim));
        continue;
      }
      if(e.stun>0&&!boss||e.age<.25)continue;
      let t=this.targetFor(e),d=Math.sqrt(dist2(e,t)),a=aimTo(e,t);
      let reach=native?0:e.r+t.r+k.reach+(t.kind==='tank'?.72:0);
      if(!native&&(k.fly||e.kind==='spitter')&&d<reach+1&&!sight(e,t,.83,s.world))reach=1.62;
      if(!native&&(e.kind==='demon'||boss&&!e.fly)&&e.chargeCD<0&&d>4.8&&d<12){
        e.charge=.62;e.chargeCD=boss?6:9;e.chargeA=a;
      }
      if(e.charge>0){
        e.charge-=dt;a=e.chargeA;
        if(d<reach)e.charge=0;
      }
      if(!connected(s.world,e,t)){
        if(siegeWall(this,e,t))continue;
        reach=0;
      }
      if(!native&&d<=reach&&e.cd<=0){
        e.route=null;e.movingSince=0;this.windUp(e,t);
      }else if(d>reach*.9){
        const turn=e.fly&&connected(s.world,e,t)||e.charge>0?a:chase(e,t,a,d,s.world);
        e.movingSince=(e.movingSince||0)+dt;
        e.a+=delta(e.a,turn)*Math.min(1,dt*14);
        const stride=e.speed*dt*(e.fury&&e.hp<e.maxHp*.55?2:1)*(e.charge>0?3.3:1)*(e.chill>0?boss?.818:.52:1);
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
          if(!isChief(b.kind)&&!b.wind){
            const prev=b.x;b.x-=dx*push;b.z-=dz*push;resolve(b,!!b.fly,s.world,prev);
          }
        }
      }
      if(!e.fly)this.avoidTanks(e);
      resolve(e,!!e.fly,s.world,oldX);
    }
  }
  updateShots(dt){
    const s=this.s;
    for(let i=s.shots.length-1;i>=0;i--){
      const b=s.shots[i],enemy=b.kind==='venom'||b.kind==='acid',hive=b.kind==='hive';
      if(b.kind==='saw'){
        if(flyingSaw(this,b,dt))s.shots.splice(i,1);
        continue;
      }
      const deltaT=enemy&&slowed(s)?dt*.19:dt;
      const step=deltaT*b.speed;
      if(hive){
        const target=this.targets(b.precise).find(e=>!e.dead&&e.id===b.target)||this.nearest(b,6.5);
        if(target){b.a+=delta(b.a,aimTo(b,target))*Math.min(1,dt*11);b.dx=Math.sin(b.a);b.dz=Math.cos(b.a);b.endH=target.h+.5}
      }
      const travel=Math.min(step,Math.max(0,(b.cap??b.range)-b.travel));
      const room=hardDistance(s.world,b.x,b.z,b.dx,b.dz,travel+.0001);
      const blocked=room<travel||b.travel+step>=(b.cap??b.range)&&b.cap<b.range;
      const moved=Math.min(room,travel);
      b.x+=b.dx*moved;b.z+=b.dz*moved;b.travel+=moved;b.life-=deltaT;
      const frac=Math.min(1,b.travel/Math.max(.1,b.dist));
      b.h=b.startH+(b.endH-b.startH)*frac+((b.kind==='shell'||b.kind==='acid'||b.kind==='bile')?1.26*Math.sin(Math.PI*frac):0);
      let kill=blocked||b.travel>=Math.min(b.range,b.cap??b.range)||b.life<=0||Math.abs(b.x)>L+3||b.z>REAR+5||Math.abs(b.z-s.player.z)>54;
      if(enemy){
        if(blocked)crack(this,wallHit(s.world,b.x-b.dx*.04,b.z-b.dz*.04,b.dx,b.dz,.21)?.wall,b.damage);
        for(const t of underFire(s)){
          if(t.dead||t.down||t.kind==='plane'&&t.id!==b.target||dist2(t,b)>(t.r+.2)**2||!connected(s.world,t,b))continue;
          if(t===s.player&&t.h>.53||Math.abs(b.h-t.h)>(t.kind==='tank'?2:1.65))continue;
          this.hurt(t,b.damage);kill=true;
          this.event('spark',{x:b.x,z:b.z,h:b.h,color:0xdda8ff});break;
        }
      }else{
        let hit=null;
        for(const e of this.targets(b.precise))if(!e.dead&&(!b.precise||e.id===b.target)&&dist2(b,e)<(e.r+.32)**2&&connected(s.world,b,e)){kill=true;hit=e;break}
        if((b.kind==='shell'||b.kind==='bile')&&b.travel>=b.dist)kill=true;
        if(kill){
          if(hit&&b.fork&&has(s,'arc'))hit.stun=Math.max(hit.stun,.148);
          if(hive){
            if(hit){
              this.damage(hit,b.damage,true);
              feed(s.player,has(s,'bite')?.76:.38);
              this.event('spark',{x:b.x,z:b.z,h:b.h,color:0xbcfc4d});
            }
          }else if(b.kind==='bile'){
            s.zones.push({x:b.x,z:b.z,precise:b.precise,life:3,r:3.2,tick:0,damage:b.damage*.167,kind:'bile'});
            this.blast(b.x,b.z,2.37,b.damage,true,'bile',true,b.precise);
          }else if(b.kind==='rift'){
            s.zones.push({x:b.x,z:b.z,precise:b.precise,life:1.76,r:3.68,tick:0,damage:b.damage*.151});
            this.blast(b.x,b.z,3.31,b.damage,true,'rift',true,b.precise);
          }else this.blast(b.x,b.z,b.kind==='shell'?2.65:3.8,b.damage,b.kind!=='shell'||b.crew,b.kind,true,b.precise);
        }
      }
      if(kill)s.shots.splice(i,1);
    }
    for(const z of s.zones){
      z.life-=dt;z.tick-=dt;
      for(let e of this.targets(z.precise)){
        if(e.dead||dist2(e,z)>z.r**2||!connected(s.world,e,z))continue;
        if(z.kind==='bile')e.corrosion=1.1;
        else if(!e.structure&&!isChief(e.kind)&&!e.wind){e.x+=(z.x-e.x)*dt*2;e.z+=(z.z-e.z)*dt*2}
        if(z.tick<=0)this.damage(e,z.damage*(z.kind==='bile'&&e.burn>0?2:1),true);
      }
      if(z.tick<=0)z.tick=.36;
      if(z.life<=0&&z.kind!=='bile')hatch(this,z);
    }
    s.zones=s.zones.filter(z=>z.life>0);
  }
  shelling(dt){
    const s=this.s,n=s.wave;
    if(s.phase!=='fight'||s.waveTime<1||!sources(s).length)return;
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
      this.event('warning',{incoming:life});
    }
    for(let zone of s.strikes){
      if(zone.source!==-1||zone.life>dt)continue;
      this.event('blast',{x:zone.x,z:zone.z,r:zone.r,style:'enemy'});
      for(let u of underFire(s))if(u.kind!=='plane'&&dist2(zone,u)<zone.r**2)this.hurt(u,15+Math.round(n*1.6));
      for(let f of s.foes)if(!f.fly&&!f.dead&&dist2(zone,f)<zone.r**2)this.damage(f,40+n*6);
    }
  }
  updateWave(dt){waveStep(this,dt)}
  step(dt,i){
    const s=this.s;
    if(s.offering||s.phase==='dead')return;
    s.time+=dt;s.waveTime+=dt;s.comboTime-=dt;
    if(!s.range&&!s.sortie&&!s.foes.length&&!sources(s).length){
      s.tour.quiet=(s.tour.quiet||0)+dt;
    }
    if(s.comboTime<=0)s.combo=0;
    this.updatePlayer(dt,i);
    if(!s.range){
      streamEnemies(s);streamStores(s);
      fortTick(this,dt);
      progress(this,dt,spawnAlly);
      this.updateAllies(dt);
      operations(this,dt);
      contractTick(this,dt);
    }
    const enemyDt=slowed(s)?dt*.19:dt;
    this.updateFoes(enemyDt);
    this.updateShots(dt);
    gasTick(this,dt);
    if(!s.range)this.shelling(dt);
    checkStrikes(this,dt,enemyDt);
    s.foes=s.foes.filter(e=>!e.dead);s.allies=s.allies.filter(a=>!a.dead);
    s.corpses=s.corpses.filter(c=>(c.life-=dt)>0);
    s.strikes=s.strikes.filter(z=>(z.life-=z.source>=0||z.source===-3?enemyDt:dt)>0&&(z.source<0||s.foes.some(e=>e.id===z.source)));
    if(s.range){rangeTick(this,dt);return}
    if(!s.player.dead){
      this.updateWave(dt);sortieTick(this,dt);
      if(s.phase!=='dead'&&!s.offering)this.collect(dt);
    }
    if(s.player.dead)s.player.hp=0;
    if(s.phase==='dead'||s.time>=s.tour.nextCheck)account(this);
  }
}
