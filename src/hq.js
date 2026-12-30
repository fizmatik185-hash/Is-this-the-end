import {portrait} from './wardrobe.js';
import {icon as I} from './icons.js';
import {btn,primary,iconBtn,fmt,clock,num} from './layout.js';
import {skills,medals,anomalies,partners,skins,medalsWon,allowed,cost,wallet,unlock,chanceAt} from './career.js';
import {active,radioTime,radioDelay,roles} from './squad.js';
import {sorties,sortieText} from './sorties.js';
import {jobs,perils,goalText} from './operations.js';
import {badge} from './insignia.js';
const tabs={drill:'Школа',team:'Отряд',kit:'Облики',honors:'Награды',genes:'Мутации'};
const coin=n=>I('star')+fmt(n);
const odds=rank=>[0,3].map(q=>(100*chanceAt(rank,q)).toFixed(1).replace('.',',')).join('–')+'%';
const has=(c,m)=>c.stats[m.stat]>=m.n;
const taskProgress=(c,m)=>m.stat==='seconds'?clock(Math.min(m.n,c.stats.seconds))+' / '+clock(m.n):
  Math.min(m.n,c.stats[m.stat])+' / '+m.n;
const first=(x,n)=>Object.keys(x)[n||0];
export function section(c,tab,k){
  if(tab==='kit')return k||c.skin;
  if(tab==='team')return k||c.partner;
  if(tab==='genes')return k||first(anomalies);
  return c.skin;
}
const summary=(label,value)=>'<span>'+label+' <b>'+value+'</b></span>';
const reward=m=>m.skin?'Облик «'+skins[m.skin].name+'»':'Шанс мутации «'+anomalies[m.mutation].name+'»';
function lesson(c,k){
  const b=skills[k],rank=c.ranks[k],price=cost(rank),full=rank>=b.max;
  const stripe=Array.from({length:b.max},(_,j)=>'<i'+(j<rank?' class="filled"':'')+'></i>').join('');
  return `<div class="drill-row">
    ${I(b.icon)}<div><b>${b.name}</b><span class="stripes">${stripe}</span><p>${b.info}</p></div>
    <button type="button" data-action="buy/${k}" ${full||wallet(c)<price?'disabled':''} class="buy${full?' done':''}" aria-label="${b.name} · ${full?'Максимум':price+' звёзд'}">${full?'Макс.':coin(price)}</button>
  </div>`;
}
function honor(c,m){
  const done=has(c,m);
  return `<div data-award="${m.id}" class="award-row${done?' earned':''}">
    <div class="ribbon">${I(done?'star':m.skin?skins[m.skin].icon:anomalies[m.mutation].icon)}</div>
    <div><b>${m.name}</b><span class="counter">${done?'+3 ★':taskProgress(c,m)}</span>
    <p>${m.task}</p>
    ${btn(m.skin?'hq/kit/'+m.skin:'hq/genes/'+m.mutation,reward(m)+I('next'),'reward')}</div>
  </div>`;
}
function choice(tab,c,k,key){
  const team=tab==='team',kit=tab==='kit',data=(team?partners:kit?skins:anomalies)[key];
  const selected=(kit?c.skin:team?c.partner:null)===key;
  const own=team||allowed(c,kit?'skin':'mutation',key);
  const m=team?null:unlock(kit?'skin':'mutation',key);
  const detail=team?data.job+' · '+data.desc:own?(kit?data.story:data.info):m.task+' · '+taskProgress(c,m);
  const art=team?I(data.icon):kit?portrait(key):badge(key);
  return btn('hq/'+tab+'/'+key,art+'<div><b>'+data.name+'</b><p>'+detail+'</p></div>'+I(selected?'star':own?'next':'lock'),
    'file-row'+(key===k?' looking':'')+(selected?' picked':'')+(own?'':' sealed')).replace('<button','<button aria-pressed="'+(key===k)+'"');
}
export function headquarters(c,tab,k,saved){
  const wins=medalsWon(c);
  const navigation=Object.entries(tabs).map(([id,name])=>btn('hq/'+id,name+(id==='honors'&&wins.some(m=>!c.seen.includes(m.id))?' •':''),id===tab?'current':'')).join('');
  let list,brief;
  const info=tab==='team'?partners[k]:tab==='genes'?anomalies[k]:skins[k];
  const owned=tab==='team'||allowed(c,tab==='genes'?'mutation':'skin',k);
  const show=tab==='genes';
  let act=primary(saved?'continue':'start',saved?'Продолжить':'В бой');
  let caption='Стрелок · '+skins[c.skin].name;
  if(tab==='drill'){
    brief='Каждый уровень действует во всех новых боях. Звёзды дают за волны, задания, подвиги и каждые 25 убийств.';
    list=Object.keys(skills).map(key=>lesson(c,key)).join('');
  }else if(tab==='honors'){
    brief='Получено '+wins.length+' из '+medals.length+'. Награды зачисляются сразу. Нажми на награду для просмотра.';
    list=[...medals].sort((a,b)=>Number(has(c,b))-Number(has(c,a))).map(m=>honor(c,m)).join('');
  }else{
    const team=tab==='team',kit=tab==='kit';
    brief=team?'Выбери первого напарника на следующий бой. Остальные присоединятся у живых постов, на заданиях и в тылу.':
      kit?'Выбранный облик меняет внешность бойца. Все облики можно примерить.':
      'Награда открывает мутацию для боя. Шанс редкой карточки в новом бою '+odds(c.ranks.gene)+' в зависимости от добычи. На полигоне доступны все десять.';
    list=Object.keys(team?partners:kit?skins:anomalies).map(id=>choice(tab,c,k,id)).join('');
    const worn=(team?c.partner:c.skin)===k;
    if(show){
      act=primary('tryGene/'+k,'Испытать','cross');
      caption=(owned?'Доступна в бою':'Только полигон')+' · '+info.name;
    }else{
      caption=team?info.job+' · '+info.name:info.name;
      if(!owned)act=btn('hq/honors/'+unlock('skin',k).id,I('lock')+'За достижение','sealed-button');
      else if(!worn)act=primary('equip/'+tab+'/'+k,team?'Взять в отряд':'Надеть',team?'team':'star');
      else caption+=' · '+(team?'В отряде':'Надето');
    }
  }
  return `<div class="hq-frame">
   <div class="hq-portrait">
    <header>${iconBtn('home','back','В меню')}<h2>Штаб</h2><strong class="balance">${coin(wallet(c))}</strong></header>
    <div id="figure"${show?' class="gene-figure"':''}>${show?badge(k)+'<p>'+info.info+'</p>':''}</div>
    <footer><div>${caption}</div>${act}</footer>
   </div>
   <article class="paper">
    <nav>${navigation}</nav>
    <div id="files" class="scroll">
     <div class="brief">${brief}</div>
     ${list}
    </div>
    <div class="milestones">${summary('Волны',fmt(c.stats.clears))}${summary('Задания',fmt(c.stats.missions))}${summary('Боссы',fmt(c.stats.bosses))}${summary('Рубеж',fmt(c.stats.best)+' м')}</div>
   </article>
  </div>`;
}
export function ordersUI(s){
  const u=s.unit,t=s.tour,j=s.ops.job,cd=radioTime(s),team=s.allies.filter(active);
  const potential=medals.filter(m=>m.mutation&&t.medals.includes(m.id)&&!t.genes.includes(m.mutation)).length;
  const progress=potential===0?(t.genes.length===10?'Все мутации собраны.':'Новые мутации открываются за достижения в штабе.'):
    t.guarantee||t.pity>=19?'Следующая карточка с мутацией гарантирована.':
    'Шанс '+odds(t.ranks.gene)+' за выбор. Без редкой карточки подряд — '+t.pity+' из 19. Затем она гарантирована.';
  const present=id=>s.allies.some(a=>a.role===id&&!a.dead);
  const rows=roles.slice().sort((a,b)=>Number(present(b))-Number(present(a))).map(id=>{
    const a=s.allies.find(a=>a.role===id&&!a.dead),b=partners[id];
    const state=a?.down?'Ранен · '+Math.ceil(a.down)+' с':a?Math.ceil(a.hp)+' / '+a.maxHp+' · '+a.kills+' убито':'На посту';
    const act=id==='sapper'&&!s.foes.length?'Нет целей':cd?cd+' с':b.skill;
    return `<div class="squad-row${!a?' absent':''}" style="--unit:${b.color}">
       ${I(b.icon)}<div><b>${a?.callsign||b.name} <small>${b.job}</small></b>
       <p>${a?a.down?'Подойди к бойцу, чтобы спасти его.':b.desc:'Ищи на постах и у медпункта.'}</p>
       </div>
       <aside><span>${state}</span>${a&&!a.down?'<button data-action="command/'+id+'" '+(cd||act==='Нет целей'?'disabled':'')+'>'+act+'</button>':''}</aside>
    </div>`;
  }).join('');
  return `<article class="panel command">
    <header class="head"><div><div class="eyebrow">Отряд · ${team.length} / 3</div><h2>Приказы</h2></div>${iconBtn('back','close','Закрыть')}</header>
    <section class="scroll">
    <div class="comm-facts">${summary('Убито отрядом',t.team)}${summary('Лечение',Math.floor(u.healed))}${summary('Приказы',t.orders)}</div>
    ${team.length?'':btn('command/sos',I('team')+(cd?'Подкрепление · '+cd+' с':'Подкрепление'),'minor sos').replace('<button',cd?'<button disabled':'<button')}
    <div class="radio-crew">${rows}</div>
    <p class="comm-rule">${team.length?'После приказа рация занята '+radioDelay(s)+' с. За успешное задание связь возвращается сразу. На позиции отряд наносит на 36% больше урона. Для долгой обороны автоогонь щадит ядра. Чтобы их разбить, потяни правый стик.':'Нет бойцов в строю. Вызови подкрепление.'}</p>
    ${s.sortie?'<div class="op-notes"><b>'+I(sorties[s.sortie.id].icon)+sortieText(s)+'</b><p>'+sorties[s.sortie.id].brief+'</p></div>':''}
    ${j&&!s.world.activeQuest?'<div class="op-notes"><b>'+I(jobs[j.id].icon)+jobs[j.id].name+' · '+Math.ceil(j.until-s.time)+' с</b><p>'+jobs[j.id].brief+' Награда за успех — 6 ★ и выбор улучшения.</p></div>':''}
    ${s.ops.threats.map(k=>'<div class="op-notes red"><b>'+I('kill')+perils[k].name+'</b><p>'+perils[k].info+'</p></div>').join('')}
    <div class="op-notes"><b>${I('dna')}Мутации · ${t.genes.length} / 10</b><p>${progress}</p></div>
    ${t.genes.map(k=>'<div class="op-notes"><b>'+I(anomalies[k].icon)+anomalies[k].name+'</b><p>'+anomalies[k].info+'</p></div>').join('')}
    </section>
    <footer>${team.length?btn('command/hold',I(u.anchor?'move':'shield')+(u.anchor?'За мной':'Держать позицию'),'minor'):''}${primary('resume','К бою')}</footer>
    </article>`;
}
export function geneUI(s){
  const list=Object.entries(anomalies).map(([k,m])=>{
    const on=s.tour.genes.includes(k);
    return btn('gene/'+k,badge(k)+'<div><b>'+m.name+'</b><p>'+m.info+'</p></div>'+I(on?'star':'add'),'rare-row'+(on?' selected':'')).replace('<button','<button aria-pressed="'+on+'" style="--unit:'+m.color+'"');
  }).join('');
  return `<article class="panel command">
   <header class="head"><div><div class="eyebrow">Полигон · ${s.tour.genes.length} / 10</div><h2>Мутации</h2></div>${iconBtn('back','close','Закрыть')}</header>
   <section class="scroll"><p class="comm-rule">Выбери любые мутации. Для «Чёрного солнца» и «Голодной земли» переключись на стаю. Достижения на полигоне не выдаются.</p>${btn('gene/tank',I('shield')+'<div><b>Т-34 · полигон</b><p>Помимо автомата стреляешь из пушки. Вместо прыжка — таран.</p></div>'+I(s.practiceTank?'star':'add'),'rare-row'+(s.practiceTank?' selected':'')).replace('<button','<button aria-pressed="'+!!s.practiceTank+'" style="--unit:#ffcd78"')}${list}</section>
   <footer>${btn('gene/'+(s.tour.genes.length===10?'none':'all'),s.tour.genes.length===10?'Убрать все':'Все десять','minor')}${primary('resume','К бою')}</footer>
  </article>`;
}
