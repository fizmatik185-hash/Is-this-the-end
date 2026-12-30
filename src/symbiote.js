import {dist2,aimTo} from './field.js';

export const organs={
  bastion:{name:'Бронебойная очередь',icon:'gun',color:0xff9745,info:n=>'Каждый четвёртый залп прошивает строй. Урон '+(35+20*n)+'.'},
  matron:{name:'Цепные споры',icon:'bio',color:0xc9ff61,info:n=>'От убитого врага споры переходят ещё на '+(1+n)+' цели.'},
  breaker:{name:'Осколок льда',icon:'snow',color:0x8af6ff,info:n=>'Замораживающий выстрел каждые '+(2.2-.31*n).toFixed(1).replace('.',',')+' с.'},
  ark:{name:'Шифратор',icon:'tower',color:0x7de9fc,info:n=>'Перезарядка приказов быстрее на '+n+' с.'},
  queen:{name:'Выводок',icon:'bio',color:0xffbe31,info:n=>'Раз в 6 с выпускает '+(n+1)+' самонаводящихся личинки.'},
  herald:{name:'Отзвук',icon:'burst',color:0x50ecff,info:n=>'Прыжок гасит вражеские снаряды в радиусе '+(n+3)+' м.'},
  boss:{name:'Второе дыхание',icon:'heart',color:0xff4734,info:()=>'Один раз спасает от гибели и возвращает 60% здоровья.'}
};
export function symbiont(){
  return {bastion:0,matron:0,breaker:0,ark:0,queen:0,herald:0,boss:0,hatch:0};
}
export function absorb(g,l){
  const s=g.s,p=s.player,k=l.organ,t=p.organs;
  const n=k==='boss'?1:Math.min(3,(t[k]||0)+1);
  const repeated=t[k]===n;
  if(repeated){s.score+=900;s.rerolls=Math.min(3,s.rerolls+1)}
  t[k]=n;t.hatch=0;
  const label=organs[k].name+(repeated?' · +900 очков':n>1?' · Ур. '+n:'');
  g.open(l.grade,label,k);
  g.event('pulse',{x:p.x,z:p.z,r:3.84,color:organs[k].color});
}
export function brood(g,p,dt,target){
  const m=p.organs;
  if(!m.queen)return;
  m.hatch-=dt;
  if(m.hatch>0||!p.trigger||!target||target.dead)return;
  m.hatch=6;
  const angle=aimTo(p,target),damage=38+g.s.wave*4+Math.min(96,g.s.front.best*.09);
  for(let j=0;j<=m.queen;j++)g.projectile(p,angle+(j-m.queen*.5)*.304,damage,13,22,'hive',target,1.08);
  g.event('burst');
}
export function echo(g,p){
  const n=p.organs.herald;
  if(!n)return;
  const r=3+n;
  g.s.shots=g.s.shots.filter(b=>{
    if((b.kind!=='acid'&&b.kind!=='venom')||dist2(p,b)>r*r)return true;
    g.event('spark',{x:b.x,z:b.z,h:b.h,color:0x70e9ee});return false;
  });
  g.event('pulse',{x:p.x,z:p.z,r,color:organs.herald.color});
}
export function survive(g,p){
  if(!p.organs.boss)return false;
  p.organs.boss=0;p.invul=2;p.hp=Math.ceil(.6*p.maxHp);
  g.event('number',{x:p.x,z:p.z,amount:p.hp,heal:true});
  g.event('pulse',{x:p.x,z:p.z,r:5,color:organs.boss.color});
  g.notice('Второе дыхание · Сердце бьётся','evolve');return true;
}
