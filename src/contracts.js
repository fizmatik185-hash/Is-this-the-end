import {laneAt,laneName,indexAt,zoneKey} from './front.js';
import {siteAt,sites,sectorClear,hiveGoal} from './hives.js';
import {nearNPC,postName} from './outposts.js';
import {dist2} from './field.js';
import {connected,viaCut,depthLimit} from './boundaries.js';
import {roles,reinforce} from './squad.js';
import {partners} from './career.js';
import {weapons,order} from './catalog.js';
import {install} from './fusion.js';

export const orders={
  rescue:{title:'Своих выносим',short:'Найди раненого',icon:'health',line:'Разведчик ещё на связи. Принеси его к любому из наших.'},
  fangs:{title:'Образцы для штаба',short:'Клыки',icon:'kill',line:'Нужны двадцать клыков. Заберём сами, кто бы из наших ни стрелял.'},
  guard:{title:'Периметр',short:'Защита поста',icon:'shield',line:'Держи круг у поста. Отряд и турели помогут. Если источники иссякнут, добей остатки.'},
  nests:{title:'Тишина в эфире',short:'Метки ульев',icon:'bio',line:'Отмечу устья на карте. Разнеси ядра и доложи любому связному.'}
};
const savedNames={medic:'Роса',gunner:'Гончар',sapper:'Кремень'};
export const taskID=(a,kind)=>a.post+':'+kind;
function upgradeForm(s){
  const priority=['laser','frost','arc','harpoon','mortar','rift'];
  return [...priority,...order].find(k=>!s.forms.includes(k));
}
function recruit(s){
  return roles.find(k=>!s.allies.some(a=>a.role===k&&!a.dead))||'gunner';
}
export function payouts(s,q){
  const options=[];
  if(q.kind==='rescue'){
    const role=q.role,old=s.allies.find(a=>a.role===role&&!a.dead);
    options.push({key:'recruit',title:savedNames[role]+' · '+partners[role].job,sub:old?'Заменить бойца «'+(old.callsign||partners[role].name)+'»':'Взять в отряд'});
  }
  if(q.kind==='fangs'||q.kind==='nests'){
    const k=upgradeForm(s);
    if(k)options.push({key:'form',title:weapons[k].name,sub:'Добавить форму, сохранив основной ствол'});
  }
  options.push({key:'force',title:'+16% к урону',sub:'Усилить живое оружие'},
    {key:'hp',title:'+24 здоровья',sub:'Увеличить запас и залечить раны'});
  return options;
}
function markTargets(s,u){
  const list=[];
  for(let j=Math.max(0,u.i);j<=Math.max(0,u.i)+1;j++){
    for(const h of sites(s,u.l,j,false))if(!h.dead&&h.z>=depthLimit(s,u.l)+1.5)list.push(h);
    if(list.length)break;
  }
  return list.sort((a,b)=>dist2(a,u)-dist2(b,u)).slice(0,2);
}
export function offer(s,a,kind){
  if(!a||s.world.activeQuest||!orders[kind]||s.world.contracts[taskID(a,kind)])return null;
  const u=s.world.posts[a.post],i=Math.max(0,u.i);
  const q={kind,id:taskID(a,kind),post:a.post,issuer:a.npc,number:u.number,l:u.l,i,x:u.x,z:u.z,n:0,need:1};
  if(kind==='rescue'){
    const z=Math.min(-16,u.z-18.5),pos=siteAt(u.l,indexAt(z),u.x+3,z,.68,[],7);
    if(pos.z<depthLimit(s,u.l)+1.5)return null;
    Object.assign(q,pos,{role:recruit(s),hold:0});
  }
  if(kind==='fangs')q.need=20;
  if(kind==='guard'){
    q.r=23;q.need=6;
    const patrol=sites(s,u.l,i,false);
    if(!patrol.some(h=>!h.dead&&dist2(h,u)<(q.r+4)**2)&&!sectorClear(s,u.l,i))return null;
    if(sectorClear(s,u.l,i))q.n=q.need;
  }
  if(kind==='nests'){
    const list=markTargets(s,u);
    if(!list.length)return null;
    q.marks=list.map(h=>({x:h.x,z:h.z,i:h.i,uid:h.uid}));
    q.need=list.length;
  }
  return q;
}
export function taskText(q){
  if(q.n>=q.need)return 'Сдать задание · Любой связной';
  if(q.kind==='rescue')return q.carry?'Донеси бойца к своим':q.hold?'Подними бойца · '+Math.min(99,Math.floor(q.hold*200))+'%':'Найди раненого';
  return orders[q.kind].short+' · '+q.n+'/'+q.need;
}
export function details(q){
  if(q.kind==='rescue')return 'Задержись у раненого на полсекунды и вынеси его к любому живому связному.';
  if(q.kind==='fangs')return 'Собери 20 клыков на любом фронте. Трофеи засчитываются автоматически.';
  if(q.kind==='guard')return 'Убей 6 врагов в радиусе '+q.r+' м от поста '+q.number+' или полностью зачисти участок.';
  return 'Уничтожь отмеченные на карте ульи. Целей — '+q.need+'. Фронт — '+laneName(q.l)+'.';
}
export function accept(g,kind){
  const s=g.s,a=nearNPC(s);
  const q=offer(s,a,kind);if(!q)return false;
  s.world.activeQuest=q;
  if(q.marks)for(const m of q.marks)sites(s,q.l,m.i);
  s.world.dirty=true;g.event('radio');g.notice(taskText(q),'radio');
  return true;
}
export function abandon(g){
  const w=g.s.world;
  if(!w.activeQuest||w.activeQuest.carry)return false;
  w.activeQuest=null;w.dirty=true;return true;
}
export function contractKill(s,e,credit){
  const q=s.world.activeQuest;
  if(!q||q.n>=q.need||!credit)return;
  if(q.kind==='fangs'||q.kind==='guard'&&dist2(e,q)<=q.r**2&&laneAt(e.x)===q.l)q.n++;
}
function done(s,q,m){
  return s.world.sites[zoneKey(s.world,q.l,m.i)]?.find(h=>h.uid===m.uid)?.dead;
}
export function returnTo(s,q){
  const p=s.player,w=s.world;
  let best=null,score=Infinity;
  for(const u of Object.values(w.posts)){
    if(!u.npc)continue;
    const d=Math.sqrt(dist2(u,p))+(u.l!==laneAt(p.x)?23:0);
    if(d<score){score=d;best=u}
  }
  return best?{...best,label:postName(best.l,best.i)}:{x:2.5,z:38,label:'Медпункт'};
}
export function taskGoal(s){
  const q=s.world.activeQuest;if(!q)return null;
  let target;
  if(q.n>=q.need||q.carry)target=returnTo(s,q);
  else if(q.kind==='nests')target=q.marks.find(m=>!done(s,q,m));
  else if(q.kind==='fangs')target=hiveGoal(s);
  else target=q;
  if(!target)return null;
  const from=s.player,way=viaCut(s.world,from,target);
  return {...way,kind:'contract',label:way!==target?'К проходу':target.label||orders[q.kind].short};
}
export function contractTick(g,dt){
  const s=g.s,q=s.world.activeQuest,p=s.player;
  if(!q)return;
  if(q.kind==='rescue'&&!q.carry){
    q.hold=dist2(p,q)<1.82**2&&connected(s.world,p,q)&&p.h<.15?q.hold+dt:0;
    if(q.hold>=.5){
      q.carry=true;s.world.dirty=true;
      g.event('radio');g.notice('Боец с тобой · Возвращайся к своим','radio');
    }
  }
  if(q.carry&&nearNPC(s))q.n=1;
  if(q.kind==='nests')q.n=q.marks.filter(m=>done(s,q,m)).length;
  if(q.kind==='guard'&&sectorClear(s,q.l,q.i))q.n=q.need;
  if(q.n>=q.need&&!q.ready){
    q.ready=true;s.world.dirty=true;g.event('radio');g.notice('Готово · Доложи любому связному','evolve');
  }
}
export function claim(g,key){
  const s=g.s,w=s.world,q=w.activeQuest,p=s.player,a=nearNPC(s);
  if(!q||!a||q.n<q.need||w.contracts[q.id]||!payouts(s,q).some(o=>o.key===key))return false;
  if(key==='recruit'){
    const old=s.allies.find(b=>b.role===q.role&&!b.dead);
    if(old)s.allies.splice(s.allies.indexOf(old),1);
    const unit=reinforce(g,q.role,true);
    unit.callsign=savedNames[q.role];unit.maxHp+=42;unit.hp=unit.maxHp;
  }
  if(key==='form')s.forms.push(upgradeForm(s));
  if(key==='force'){p.stats.force+=16;p.levels.force++}
  if(key==='hp'){p.stats.hp+=24;p.levels.hp++;p.maxHp+=24;p.hp=Math.min(p.maxHp,p.hp+51)}
  if(q.kind==='rescue')s.tour.rescues++;
  s.tour.missions++;s.unit.ready=s.time;s.score+=1250;
  w.contracts[q.id]={kind:q.kind,reward:key,to:a.post,role:q.role};
  w.activeQuest=null;w.dirty=true;
  g.stats=install(s);g.account();g.event('radio');g.notice('Задание выполнено · +6 ★','evolve');
  return true;
}
