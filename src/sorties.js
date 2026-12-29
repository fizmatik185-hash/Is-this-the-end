import {dist2,resolve,clearSpot} from './field.js';
import {isChief} from './front.js';
import {reinforce} from './squad.js';

export const sorties={
  siege:{name:'Последний эфир',icon:'tower',target:'8 волн',reward:'Морпех',brief:'Защити рацию до конца восьмой волны. Встань у мачты, чтобы чинить её. В финале прилетит Ковчег.'},
  raid:{name:'По ту сторону',icon:'flare',target:'4 минуты',reward:'Лётчик',brief:'Убей трёх стражей передовой. Уходи к зелёной ракете за третьим рубежом и продержись там 4 секунды.'}
};
export const station=s=>s.sortie?.id==='siege'?s.sortie:null;
export const raid=s=>s.sortie?.id==='raid'?s.sortie:null;
export const underFire=s=>station(s)?[s.player,s.sortie,...s.allies]:[s.player,...s.allies];
export function beginSortie(g,id){
  const s=g.s,p=s.player;
  if(s.range||s.time!==0||s.sortie||!Object.prototype.hasOwnProperty.call(sorties,id))return false;
  if(id==='raid'){
    const landing={x:0,z:-233,h:0,r:1.33};
    for(let i=0;i<12&&!clearSpot(landing.x,landing.z,1.5);i++)landing.z--;
    resolve(landing);
    s.sortie={...landing,id,goal:4,count:0,until:240};
  }else{
    const r=s.sortie={id,kind:'relay',x:0,z:30,h:0,r:1,hp:425,maxHp:425,goal:8,repair:0,flash:0};
    s.foes=[];s.loot=[];s.spawned=0;s.front.wakeZ=0;
    p.z=r.z-2.61;p.a=p.dir=Math.PI;
    for(const a of s.allies)if(a.role){a.x=p.x-1.6;a.z=p.z+.2}
    reinforce(g,s.tour.partner==='gunner'?'sapper':'gunner',true);
    for(const a of s.allies)if(a.kind==='plane')a.z+=25;
    for(const [x,z] of [[-2,27.2],[4,29],[2.7,22.1],[-4,32]])g.drop('gun',x,z,1,1,true);
    s.total=20;s.spawnCD=.25;
    for(let i=0;i<5;i++)g.spawn();
  }
  return true;
}
export function finishSortie(g,win){
  const s=g.s,r=s.sortie;
  if(!r||s.phase==='dead')return;
  r.win=win;s.phase='dead';s.offering=null;
  if(win)s.score+=15000;
  g.event('end');
}
export function sortieTick(g,dt){
  const s=g.s,r=s.sortie,p=s.player;
  if(!r||s.phase==='dead'||p.dead)return;
  if(raid(s)){
    if(r.until<=s.time){finishSortie(g,false);return}
    if(s.front.cleared>=3&&dist2(p,r)<=3.8**2){
      r.count+=dt;if(r.count>=r.goal)finishSortie(g,true);
    }else r.count=0;
    return;
  }
  r.flash=Math.max(0,r.flash-dt);
  if(r.hp<=0){finishSortie(g,false);return}
  if(dist2(p,r)<3.31**2&&r.hp<r.maxHp&&r.flash<=0){
    const repaired=Math.min(r.maxHp-r.hp,dt*9);
    r.hp+=repaired;r.repair+=repaired;
    if(r.repair>=10){r.repair-=10;g.event('number',{x:r.x,z:r.z,h:1.65,heal:true,amount:10})}
  }
  if(s.tour.cleared>=r.goal)finishSortie(g,true);
}
export function defend(g,n){
  const s=g.s,r=station(s);
  if(!r)return;
  s.total+=5+n;s.waveBoss=n===5||n===r.goal;
  s.rerolls=Math.min(3,s.rerolls+1);
  for(let k=0;k<2;k++)g.drop('gun',r.x+(k?1:-1)*(2.23+g.rng()*3),r.z-3.64+g.rng()*5,1,g.grade());
  reinforce(g,null,true);
}
export function assaultSpawn(g,e,i){
  const s=g.s,r=station(s);
  if(!r)return;
  e.raider=i%3!==1||isChief(e.kind);
  e.hunter=!e.raider;
  if(e.raider&&!isChief(e.kind)){
    for(let j=0;j<18;j++){
      const radius=10.62+g.rng()*4.2;
      const dir=(g.rng()-.5)*(s.wave>=4?5.6:3.3);
      e.x=r.x+Math.sin(dir)*radius;e.z=r.z-Math.cos(dir)*radius;
      if((e.fly||clearSpot(e.x,e.z,e.r+.1))&&dist2(s.player,e)>41)break;
    }
  }
}
export function objectiveFor(s){
  if(station(s))return s.sortie;
  if(raid(s)&&s.front.cleared>=3)return s.sortie;
  return null;
}
export function sortieText(s){
  const r=s.sortie;
  if(!r)return '';
  if(station(s))return 'Рация '+Math.ceil(r.hp/r.maxHp*100)+'% · '+s.wave+'/8';
  const left=Math.max(0,Math.ceil(r.until-s.time)),time=Math.floor(left/60)+':'+String(left%60).padStart(2,'0');
  return (s.front.cleared>=3?'Эвакуация '+Math.min(4,Math.floor(r.count))+'/4':'Стражи '+s.front.cleared+'/3')+' · '+time;
}
