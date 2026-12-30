import {dist2,sq,bound,clearSpot,resolve,LIMIT,TAU} from './field.js';
import {isChief,REAR,laneAt} from './front.js';
import {reinforce,active,squadPower} from './squad.js';
import {mount} from './armor.js';
import {birthPoint,sources} from './hives.js';
import {account} from './career.js';

// Two independent decks. A shuffle cannot repeat the preceding operation.
// Even a stationary defence gets signals, and leaving one unanswered is safe.
export const jobs={
  help:{name:'Живой голос',icon:'health',brief:'Подойди к раненому и прикрывай его 2 с. Он пополнит отряд.',short:'Спаси бойца'},
  mast:{name:'Длинная волна',icon:'tower',brief:'Удерживай круг у рации 8 с. Когда выбегаешь, передача прерывается.',short:'Удержи рацию'},
  eggs:{name:'Разорить гнездо',icon:'bio',brief:'Прыгни на каждую кладку. Уничтожить яйца можно только ударом при приземлении.',short:'Прыгни на кладку'},
  flag:{name:'Важный груз',icon:'dossier',brief:'Подбери документы на месте крушения и доставь их связисту. С грузом бежишь медленнее.',short:'Забери документы'},
  prey:{name:'Красная метка',icon:'cross',brief:'Уничтожь меченого Костолома. Дальние попадания гасятся панцирем. Подойди ближе 6 м.',short:'Убей меченого'},
  train:{name:'Броня на ходу',icon:'shield',brief:'Сопровождай Т-34 в голубом круге 13 с. Он стреляет по врагам и ждёт тебя у края зоны.',short:'Сопровождай Т-34'},
  towers:{name:'Разомкнуть цепь',icon:'bolt',brief:'Подойди к каждому из трёх детонаторов. Задержись в круге на секунду, чтобы обезвредить заряд.',short:'Обезвредь заряды'},
  recon:{name:'Радиоразведка',icon:'tower',brief:'Найди два передатчика. В каждом круге отпусти огонь на 2 секунды. Отряд прикрывает, а по сигналу прилетает авиация.',short:'Ищи передатчик'},
  armor:{name:'Контратака',icon:'shield',brief:'Подойди к Т-34. Раздави танком три гнезда. Левый стик ведёт машину, правый стреляет, кнопка прыжка включает таран.',short:'Садись в Т-34'},
  breakthrough:{name:'Стальной грозой',icon:'flare',brief:'Перехвати сигнал в круге, отпустив огонь на 2 секунды. Затем веди Т-34 на гнёзда. Вместо прыжка — таран.',short:'Перехвати сигнал'},
  arena:{name:'Котёл',icon:'burst',brief:'Уничтожь 8 врагов, пока находишься в круге. Убийства напарников тоже в счёт.',short:'Бей из круга'}
};
export const perils={
  rush:{name:'Прорыв',info:'Из устьев рвутся бегуны. Не подпускай их.'},
  sky:{name:'Налёт',info:'В небе тени и ловчие. Уходи от залпов.'},
  carapace:{name:'Броня',info:'Враги со щитом получают полный урон с 6 м.'},
  hatch:{name:'Выводок',info:'Из тяжёлых врагов выходят бегуны.'},
  fury:{name:'Бешенство',info:'Раненые враги ускоряются вдвое.'},
  rain:{name:'Огневой вал',info:'Перепрыгивай цепочки разрывов.'},
  venom:{name:'Мёртвая кровь',info:'Меченые тела взрываются через секунду.'},
  swarm:{name:'Тучи',info:'Больше мелких врагов, меньше брони.'},
  pulse:{name:'Грозовой фронт',info:'Пережди разряд возле своего отряда или в прыжке.'},
  irons:{name:'Тяжёлая рота',info:'Костоломы идут парами. Не стой под ударом.'}
};
const decks=(s)=>s.ops??={job:null,last:'',bag:[],next:s.time+14,threats:[],mix:[],count:0};
const regular=Object.keys(jobs).filter(k=>!['armor','breakthrough'].includes(k));
function take(g,bag,keys,exclude){
  if(!bag.length)bag.push(...keys);
  let options=bag.filter(k=>!exclude.includes(k));
  if(!options.length){bag.splice(0,bag.length,...keys);options=bag.filter(k=>!exclude.includes(k))}
  return bag.splice(bag.indexOf(options[Math.floor(g.rng()*options.length)]),1)[0];
}
export function drawWave(g){
  const s=g.s,d=decks(s),n=s.wave,old=d.threats;
  d.threats=[];d.shock=0;d.hazard=6.2;d.larvae=0;
  if(n<=1||s.range)return;
  const all=Object.keys(perils);
  const count=n>=12?2:1;
  for(let j=0;j<count;j++){
    const exclusive=d.threats.some(k=>['sky','rush','swarm','irons'].includes(k))?['sky','rush','swarm','irons']:[];
    d.threats.push(take(g,d.mix,all,[...old,...d.threats,...exclusive]));
  }
  if(d.threats.includes('swarm'))s.total+=Math.min(74,Math.floor(s.total*.4));
  g.event('threat');
}
export function shapeSpawn(g,type,i,forced){
  const s=g.s,d=s.ops;
  if(!d||forced||isChief(type)||s.range)return type;
  if(d.threats.includes('rush')&&i%3===1)return 'skitter';
  if(d.threats.includes('sky')&&i%3!==0)return i%5===1?'horror':'wing';
  if(d.threats.includes('swarm')&&i%4!==1)return i%2?'beetle':'skitter';
  if(d.threats.includes('irons')&&i%8<2)return 'titan';
  if(d.threats.includes('hatch')&&i%6===0)return 'demon';
  return type;
}
export function brand(g,e,i,forced){
  const s=g.s,mods=s.ops?.threats;
  if(!mods?.length||forced||isChief(e.kind)||s.range)return;
  if(mods.includes('rush')&&i%3===1){
    e.speed*=1.22;
    e.hunter=true;
  }
  if(mods.includes('swarm'))e.maxHp=e.hp=Math.ceil(e.hp*.76);
  if(mods.includes('carapace')&&i%3===0)e.armor=true;
  if(mods.includes('venom')&&i%3===1)e.bomb=true;
  if(mods.includes('fury'))e.fury=true;
  if(mods.includes('hatch')&&['titan','demon','horror'].includes(e.kind))e.nest=true;
}
export function onKill(g,e){
  const s=g.s,d=s.ops,j=d.job;
  if(e.kind==='ark'&&!s.sortie){
    // Intercepted orders are held until the current mission is settled.
    const turn=s.tour.arks+1;
    d.intercept=turn>=3&&turn%2?'breakthrough':turn%2?'armor':'recon';
    if(!j)d.next=s.time+4;
  }
  if(j?.id==='prey'&&e.id===j.target)j.done=true;
  if(!s.world.activeQuest&&j?.id==='arena'&&dist2(s.player,j)<j.r*j.r)j.n++;
  if(e.bomb&&dist2(e,s.player)<64){
    s.strikes.push({source:-5,x:e.x,z:e.z,r:2.63,life:1.16,span:1.16,damage:9+Math.round(s.wave*1.48)});
  }
  if(e.nest&&d.larvae<Math.min(23,4+s.wave)&&s.foes.length<41&&s.phase==='fight'){
    // Hatch on the following step, outside the damage iteration.
    d.larvae++;(d.queued??=[]).push({x:e.x,z:e.z,lane:e.lane,source:e.source,home:e.home,wait:.68});
    g.event('hatch',{x:e.x,z:e.z});
  }
}
function incident(g,dt){
  const s=g.s,p=s.player,d=s.ops;
  if(d.queued?.length){
    for(const spot of d.queued){
      spot.wait=(spot.wait||0)-dt;
      if(spot.wait>0)continue;
      if(s.foes.length>=42)break;
      const e=g.spawn('skitter',spot,true);s.total++;
      e.hp=Math.ceil(.52*e.hp);spot.done=true;
    }
    d.queued=d.queued.filter(q=>!q.done);
  }
  if(s.phase!=='fight'||!d.threats.length||!sources(s).length)return;
  if(d.shock>0){
    d.shock=Math.max(0,d.shock-dt);
    if(!d.shock){
      const near=s.allies.some(a=>a.kind!=='plane'&&!a.dead&&!a.down&&dist2(p,a)<3.8**2);
      if(!near)g.hurt(p,14+Math.round(s.wave*1.41));
      g.event('pulse',{x:p.x,z:p.z,r:7,color:near?0x72fff1:0xff5891});
    }
  }
  d.hazard-=dt;
  if(d.hazard>0)return;
  d.hazard=7.8;
  if(d.threats.includes('rain')){
    const dir=(p.dx||0)>0?1:-1;
    for(let j=-3;j<=3;j++){
      let span=1.55+j*.176;
      s.strikes.push({x:p.x+dir*j*2.81,z:p.z,r:2.26,weather:true,span,life:span,source:-5,damage:17+s.wave*2});
    }
    g.event('warning');
  }
  if(d.threats.includes('pulse')){
    d.shock=3;
    g.notice('Разряд! К своим или в прыжок','danger');g.event('warning');
  }
}
function site(g,p,r,phase=0,buffer=.93){
  const s=g.s;
  for(let j=0;j<40;j++){
    const theta=phase+(j<14?g.rng()-.5:j*2.39996);
    const x=p.x+Math.sin(theta)*r,z=p.z-Math.cos(theta)*r;
    if(z>REAR-2||Math.abs(x)>LIMIT-2||laneAt(x)!==laneAt(p.x)||!clearSpot(x,z,buffer,s.world))continue;
    if(!s.allies.some(a=>a.kind==='tank'&&sq(a.x-x,a.z-z)<10))return {x,z};
  }
  const a={x:p.x,z:p.z-r,h:0,r:buffer};resolve(a,false,s.world);return {x:a.x,z:a.z};
}
export function operation(g,id){
  const s=g.s,p=s.player,d=decks(s);
  if(d.job||s.range||s.sortie||s.phase==='dead')return false;
  if(!id&&d.intercept){id=d.intercept;d.intercept=null}
  id??=d.count?take(g,d.bag,regular,[d.last]):'help';
  if(!Object.prototype.hasOwnProperty.call(jobs,id))return false;
  const armored=id==='armor'||id==='breakthrough';
  const duration=armored?54:id==='train'?41:id==='prey'?31:34;
  const loc=site(g,p,id==='help'?6.2:id==='train'?5:8.4,g.rng()<.5?-.61:.61,id==='train'||armored?1.74:.89);
  const j=d.job={id,...loc,until:s.time+duration,r:2,n:0,need:1,hold:0};
  d.last=id;d.count++;
  if(id==='help')j.need=2;
  if(id==='mast'){j.r=3.16;j.need=8}
  if(id==='arena'){j.r=4.55;j.need=8}
  if(id==='flag'){j.need=2;j.finish=site(g,j,15,Math.PI*.76)}
  if(armored){
    j.need=id==='armor'?3:5;j.ride=false;j.r=2.48;
  }
  if(id==='recon'){j.r=3.28;j.need=2}
  if(id==='eggs'||id==='towers'){
    j.need=id==='eggs'?2:3;j.r=2.1;
    j.points=[loc];
    for(let i=1;i<j.need;i++){
      const next=site(g,j.points.at(-1),7.8,i===1?-1.28:1.26);j.points.push(next);
    }
  }
  if(id==='train'){
    j.r=5;j.need=13;
    const a=g.ally('tank',j.x,j.z);
    a.convoy=true;a.travel=0;a.baseAngle=a.a=a.turret=Math.PI;
    a.hp=a.maxHp=Math.round(490*(1+s.wave*.22));
    j.target=a.id;
  }
  g.event('dispatch',{id});g.event('radio');
  return true;
}
export function landJob(g){
  const s=g.s,j=s.ops?.job;
  if(s.range||s.world.activeQuest||s.foes.some(e=>e.kind==='ark'&&!e.dead)||j?.id!=='eggs'||dist2(s.player,j)>j.r**2||j.n>=j.need)return;
  g.event('blast',{x:j.x,z:j.z,r:2.4,style:'bile'});
  j.n++;if(j.n<j.need)Object.assign(j,j.points[j.n]);
}
export function goalText(j){
  const brief=j.id==='flag'&&j.n?'Доставь пакет':jobs[j.id].short;
  if(j.id==='prey')return 'К цели ближе 6 м';
  if(j.ride)return 'Таран гнёзд '+j.n+'/'+j.need;
  if((j.id==='recon'||j.id==='breakthrough')&&j.inCircle)return 'Отпусти огонь · '+Math.floor(j.hold*50)+'%';
  if(j.id==='breakthrough'||j.id==='armor')return brief;
  if(j.id==='flag')return brief;
  const sec=['train','mast','help'].includes(j.id);
  return brief+' '+Math.min(j.need,Math.floor(j.n))+'/'+j.need+(sec?' с':'');
}
function end(g,win){
  const s=g.s,d=s.ops,j=d.job;
  if(j.id==='train'){
    const tank=s.allies.find(a=>a.id===j.target);
    if(tank){tank.convoy=false;tank.depart=s.time+9}
  }
  d.job=null;d.next=s.time+(d.intercept?4:(win?23:15)+g.rng()*9);
  if(!win){g.notice('Сигнал потерян','info');return}
  s.tour.missions++;s.score+=1250+s.wave*90;
  if(j.id==='help')s.tour.rescues++;
  if(j.ride||j.id==='help'||j.id==='flag'||j.id==='train')reinforce(g);
  else for(const a of s.allies)if(active(a))a.hp=Math.min(a.maxHp,a.hp+.3*a.maxHp);
  s.unit.ready=s.time;
  s.rerolls=Math.min(3,s.rerolls+1);
  s.tour.guarantee||=s.tour.missions%5===1||!!j.ride;
  account(g);
  g.event('success',{id:j.id});g.event('radio');
  g.open(3,jobs[j.id].name+' · +6 ★');
}
export function operations(g,dt){
  const s=g.s,p=s.player,d=decks(s);
  if(s.range||p.dead)return;
  incident(g,dt);
  if(s.offering||p.dead||s.sortie)return;
  if(s.world.activeQuest){
    if(d.job&&!d.job.ride)d.job.until+=dt;
    if(d.job?.ride&&!p.ride)end(g,false);
    return;
  }
  const j=d.job;
  if(s.foes.some(e=>e.kind==='ark'&&!e.dead)){
    if(j){
      j.until+=dt;
      if(j.ride&&p.ride)p.ride.until+=dt;
    }
    return;
  }
  if(!j){
    if(s.time>d.next&&!s.foes.some(e=>isChief(e.kind))&&sources(s).length)operation(g);
    return;
  }
  if(j.done||j.n>=j.need){end(g,true);return}
  if(s.time>=j.until||dist2(j,p)>65**2&&j.id!=='prey'){end(g,false);return}
  const inside=dist2(p,j)<=j.r*j.r;
  if(j.ride){
    if(!p.ride){end(g,false);return}
    if(inside){
      g.blast(j.x,j.z,4.65,230*squadPower(s),true,'bile');
      if(++j.n<j.need)Object.assign(j,site(g,p,11.2,j.n%2?.89:-.89,1.44));
    }
  }else if(j.id==='armor'||j.id==='breakthrough'||j.id==='recon'){
    const listen=j.id!=='armor';
    j.inCircle=inside;
    j.hold=inside&&!p.trigger?j.hold+dt:0;
    if(inside&&(!listen||j.hold>=2)){
      if(listen){
        s.front.air={x:j.x,z:j.z,age:0,pass:0};s.unit.ready=s.time;
        g.event('radio');g.notice('Сигнал принят · Авиация в пути','radio');
      }
      j.hold=0;j.inCircle=false;
      if(j.id==='recon'){
        if(++j.n<j.need)Object.assign(j,site(g,j,12.56,.33));
      }else{
        mount(g,j.id==='armor'?35:48);
        j.ride=true;j.r=2.31;
        j.until=p.ride.until;
        Object.assign(j,site(g,p,10.4,-.66,1.45));
      }
    }
  }else if(j.id==='train'){
    const tank=s.allies.find(a=>a.id===j.target&&!a.dead);
    if(!tank){end(g,false);return}
    if(inside){
      j.n+=dt;
      const x=tank.x,z=tank.z;
      // Steer towards the clearest forward lane, pausing when out of contact.
      if((j.steer||0)<=s.time){
        j.steer=s.time+.43;
        const a=[0,.43,-.43,.89,-.89,1.39,-1.39].find(a=>clearSpot(x+Math.sin(a)*1.86,z-Math.cos(a)*1.86,1.52,s.world));
        tank.baseAngle=Math.PI-(a??0);
      }
      tank.z-=dt*1.68*Math.cos(Math.PI-tank.baseAngle);tank.x+=dt*1.68*Math.sin(tank.baseAngle);
      resolve(tank,false,s.world,x);tank.homeX=j.x=tank.x;tank.homeZ=j.z=tank.z;
    }
  }else if(j.id==='prey'){
    if(!j.target&&s.foes.length<42&&s.phase==='fight'){
      const h=birthPoint(s);
      if(!h){end(g,false);return}
      g.event('hatch',{x:h.x,z:h.z});
      const e=g.spawn('titan',h,true);s.total++;
      e.elite=true;e.armor=true;e.marked=true;e.hunter=true;e.hp=e.maxHp=Math.ceil(e.maxHp*2.22);
      j.target=e.id;
    }
    const e=s.foes.find(a=>a.id===j.target);
    if(e){j.x=e.x;j.z=e.z;j.r=6}
  }else if(j.id==='help'||j.id==='mast'){
    if(inside)j.n+=dt;
  }else if(j.id==='flag'&&inside){
    if(!j.n){Object.assign(j,j.finish);g.notice('Неси пакет связисту','radio')}
    j.n++;
  }else if(j.id==='towers'){
    j.hold=inside?j.hold+dt:0;
    if(j.hold>=1){
      g.event('pulse',{x:j.x,z:j.z,r:3,color:0xffe284});
      j.hold=0;j.n++;if(j.n<j.need)Object.assign(j,j.points[j.n]);
    }
  }
  if(j.n>=j.need)end(g,true);
}
