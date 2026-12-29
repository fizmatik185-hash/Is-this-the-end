import {icon as I,titleLogo} from './icons.js';
import {weapons,foes,grades,tones,boosts,order,calculate} from './catalog.js';
export const $=id=>document.getElementById(id);
export const fmt=x=>Math.floor(x).toLocaleString('ru-RU');
export const num=n=>String(n).padStart(2,'0');
export const clock=t=>num(Math.floor(t/60))+':'+num(Math.floor(t%60));
export const btn=(action,html,cls='',label='')=>'<button type="button" data-action="'+action+'" class="'+cls+'"'+(label?' aria-label="'+label+'" title="'+label+'"':'')+'>'+html+'</button>';
export const iconBtn=(a,name,label)=>btn(a,I(name),'square',label);
export const primary=(a,txt,icon='play')=>btn(a,I(icon)+'<span>'+txt+'</span>','primary');
const close=()=>iconBtn('back','close','Закрыть');
const title=(k,s)=>'<header class="head"><div><div class="eyebrow">'+k+'</div><h2>'+s+'</h2></div>'+close()+'</header>';
export function homeUI(record,saved,settings){
  const best=record?.score||0;
  return `<div id="cover"></div><div id="embers"></div>
  <div class="tools">
    ${iconBtn('audio',settings.mute?'mute':'sound',settings.mute?'Включить звук':'Выключить звук')}
    ${iconBtn('settings','gear','Настройки')}
    ${document.fullscreenEnabled?iconBtn('full','expand','На весь экран'):''}
  </div>
  <div class="home-panel">
    <h1>${titleLogo()}</h1>
    <nav>
      ${primary(saved?'continue':'start',saved?'Продолжить':'В бой')}
      ${saved?btn('new',I('restart')+'Новый бой','nav-link'):''}
      ${btn('archive',I('dossier')+'Досье','nav-link')}
      ${btn('help',I('book')+'Как играть','nav-link')}
    </nav>
  </div>
  ${best?`<div class="best">${I('medal')}<strong>${fmt(best)}</strong><i></i>Волна ${record.wave}</div>`:''}`;
}
export function fieldUI(){
  const stick=(id,i)=>`<div id="${id}" class="stick"><div class="axis"></div><div class="knob">${I(i)}</div></div>`;
  return `<div class="top-left hud">
    <div class="health">${I('health')}<strong id="currentHp">110</strong><small id="maxHp"> / 110</small><div class="bar"><i id="hpBar"></i></div></div>
    <div class="dna">${I('bio')}<div class="bar"><i id="bioBar"></i></div><span id="amount"></span></div>
    <div class="gun-status">${I('gun')}<b id="gunName"></b><span id="gunLevel"></span></div>
  </div>
  <div class="top-mid hud">
    <div class="wave-label"><i></i><b id="wave">ВОЛНА 01</b><i></i></div>
    <div id="waveInfo"></div><div class="bar"><i id="waveBar"></i></div>
  </div>
  <div class="top-right"><div class="points hud"><b id="pts">0</b><span>${I('kill')}<em id="kills">0</em></span></div>${iconBtn('pause','pause','Пауза')}</div>
  <div id="combo"></div><div id="bossBar" hidden><strong>ВЛАДЫКА РАЗЛОМА</strong><div class="bar"><i></i></div></div>
  <div id="alert" aria-live="polite"></div><div id="tips"></div>
  <div id="pad"><div class="zone" id="moveZone"></div><div class="zone" id="aimZone"></div>
    ${stick('moveStick','move')}${stick('aimStick','cross')}
    <button type="button" id="jump" aria-label="Прыжок">${I('jump')}<span></span></button>
  </div>`;
}
export function settingsUI(s){
  const select=(label,key,entries)=>`<div class="setting"><b>${label}</b><div class="segments">${entries.map(([id,label])=>btn('set/'+key+'/'+id,label,s[key]===id?'selected':'')).join('')}</div></div>`;
  const toggle=(label,key,flip=false)=>`<div class="setting"><b>${label}</b>${btn('toggle/'+key,'<i></i>',(Boolean(s[key])!==flip?'switch on':'switch'),label)}</div>`;
  return `<article class="panel config">${title('Параметры','Настройки')}<div class="scroll">
    ${select('Графика','quality',[['auto','Авто'],['eco','Эко'],['normal','Норма'],['high','Высокая']])}
    ${select('Камера','zoom',[['close','Ближе'],['mid','Средняя'],['far','Дальше']])}
    ${select('Кнопки','size',[['small','Малые'],['mid','Обычные'],['large','Большие']])}
    ${toggle('Звук','mute',true)}${toggle('Музыка','music')}${toggle('Вибрация','vibrate')}${toggle('Тряска камеры','shake')}${toggle('Числа урона','numbers')}
    ${document.fullscreenEnabled?btn('full',I(document.fullscreenElement?'shrink':'expand')+(document.fullscreenElement?'Свернуть':'На весь экран'),'minor'):''}
  </div></article>`;
}
export function helpUI(){
  const tip=(ic,b,t)=>'<div class="hint">'+I(ic)+'<div><b>'+b+'</b><p>'+t+'</p></div></div>';
  return `<article class="panel help">${title('Приказ № 7','Удержи рубеж')}
    <div class="scroll hints">
    ${tip('move','Движение','Веди левый стик. В окопах получаешь на 22% меньше урона.')}
    ${tip('cross','Стрельба','Нажми или держи правый стик для автонаводки. Потяни его, чтобы целиться вручную.')}
    ${tip('jump','Прыжок','Кнопка над левым стиком. Перепрыгивай мешки, ежи и удары по земле.')}
    ${tip('gun','Оружие','Подбери золотой автомат и выбери усиление или новую форму. Усиления сохраняются при смене формы.')}
    ${tip('bio','Биомасса','Собирай зелёные останки, даже если врага убил союзник. Полная шкала даёт ещё один выбор.')}
    ${tip('health','Выживание','Аптечки и передышки лечат. Каждая пятая волна приводит Владыку. Продержись как можно дольше.')}
    <p class="key-guide">На компьютере — WASD, пробел и мышь. F — автоогонь, Esc — пауза.</p>
    </div>
  </article>`;
}
export function pauseUI(s){
  const stats=calculate(s.player),fmtStat=value=>value.toLocaleString('ru-RU',{maximumFractionDigits:1});
  return `<article class="panel compact"><div class="eyebrow">ВОЛНА ${num(s.wave)} &nbsp; / &nbsp; ${clock(s.time)}</div><h2>Пауза</h2>
    <div class="pause-stats">${I('gun')}${weapons[s.player.form].name} · Ур. ${s.level}</div>
    <div class="combat-data"><span>Урон <b>${fmtStat(stats.damage)}</b></span><span>Темп <b>${fmtStat(stats.rate)}/с</b></span><span>Радиус <b>${fmtStat(stats.range)} м</b></span></div>
    ${primary('resume','Продолжить')}
    <div class="compact-links">${btn('settings',I('gear')+'Настройки','minor')}${btn('help',I('book')+'Как играть','minor')}</div>
    ${btn('home',I('save')+'Сохранить и выйти','minor')}
  </article>`;
}
export function confirmUI(){
  return `<article class="panel compact"><h2>Новый бой?</h2><p>Текущая попытка завершится. Рекорд и досье сохранятся.</p>${primary('start','В бой')}${btn('back','Отмена','minor')}</article>`;
}
export function endUI(s,best,isRecord){
  const stat=(name,n)=>'<div><strong>'+n+'</strong><small>'+name+'</small></div>';
  return `<article class="panel compact over">
    <div class="eyebrow">${isRecord?'Новый рекорд':'Рекорд · '+fmt(best)}</div><h2>Рубеж пал</h2>
    <div class="score-total">${fmt(s.score)} <span>очков</span></div>
    <div class="stats">${stat('Волна',s.wave)}${stat('Убито',s.kills)}${stat('Время',clock(s.time))}${stat('Серия',s.peak)}</div>
    ${primary('start','Ещё бой','restart')}${btn('home','В меню','minor')}
  </article>`;
}
export function upgradeUI(s){
  const cards=s.offering.map((c,i)=>{
    const w=weapons[c.key],b=boosts[c.key];
    let top=c.form?'Эволюция':grades[c.grade],graphic=c.form?'<img draggable="false" alt="" src="'+(window.LOCAL_ASSETS?.['img/'+c.key+'.webp']||'img/'+c.key+'.webp')+'">':I(b.icon);
    let note=c.form?w.info:'+'+String(c.bonus).replace('.',',')+b.unit+' '+b.stat;
    let meta=c.form?'С волны '+w.wave:'Усиление';
    let html=`<span class="card-label">${I(c.form?'dna':'star')}${top}</span>
    <span class="graphic">${graphic}</span><span class="card-text"><strong>${c.form?w.name:b.name}</strong><span>${note}</span></span>
    <span class="card-foot">${meta}${I('next')}</span>`;
    return btn('pick/'+i,html,'choice '+(c.form?'evolution':'modification')).replace('<button','<button style="--accent:'+(c.form?w.color:tones[c.grade])+'"');
  }).join('');
  return `<article class="upgrade"><div class="upgrade-head"><div class="eyebrow">${s.source} &nbsp; / &nbsp; Ур. ${num(s.level+1)}</div><h2>Что поглотить?</h2></div><div class="choices">${cards}</div>
    <div class="options"><span>${I('gun')}${weapons[s.player.form].name}</span>${s.rerolls?btn('roll',I('restart')+'Обновить · '+s.rerolls,'minor'):'<span>Замена использована</span>'}</div>
  </article>`;
}
export const ids=['hero',...order,...Object.keys(foes)];
const notes={
  beetle:'Идёт по земле и режет жвалами. Двигайся вбок, когда он разводит челюсти.',
  skitter:'Меньше и быстрее жнеца. Прорывается в тыл и атакует стаей.',
  wing:'Перелетает через заграждения и атакует даже самолёты. Уклоняйся от фиолетовых сгустков.',
  demon:'Рывком сокращает дистанцию. Отойди до удара когтями.',
  spitter:'Извергает едкую кислоту с дальней дистанции. Смотри за зелёными снарядами.',
  horror:'Парит над землёй. Поднимает щупальца перед ударом по площади.',
  titan:'Тяжёлый демон. Бьёт по земле обеими лапами. Перепрыгни удар или покинь круг.',
  boss:'Выходит из разлома на каждой пятой волне. Бьёт по площади и выпускает кольцо снарядов.',
};
export function archiveUI(id,found){
  let i=ids.indexOf(id),w=weapons[id],f=foes[id];
  let tag=w?'Арсенал':f?'Бестиарий':'Боец',n=w?w.name:f?f.name:'Стрелок';
  let stat=w?'Урон '+w.damage+' · '+w.rate.toLocaleString('ru-RU')+' выстр./с · '+w.range.toLocaleString('ru-RU')+' м':f?'Базовое здоровье '+f.hp+' · Урон '+f.damage:'Красная армия · 1944 год';
  let info=w?w.info:f?notes[id]:'Красноармеец Громов нашёл в окопе автомат. Когда он потянулся к затвору, на ствольной коробке открылся глаз. С тех пор они сражаются вместе.';
  const tab=(to,txt,active)=>btn('jumpTo/'+to,txt,active?'selected':'');
  return `<div id="dragModel"></div><div class="archive-head">${iconBtn('home','back','В меню')}
    <div class="segments">${tab('hero','Боец',id==='hero')}${tab('rifle','Арсенал',w)}${tab('beetle','Бестиарий',f)}</div></div>
    <div class="archive-info"><div class="eyebrow">${tag} &nbsp; / &nbsp; ${num(i+1)} – ${num(ids.length)}</div>
    <h2>${n}</h2><p>${info}</p><div class="data">${stat}</div>
    ${w?'<div class="found">'+I(found.includes(id)?'star':'eye')+(found.includes(id)?'Испытано в бою':'Доступно с волны '+w.wave)+'</div>':''}
    <div class="pager">${iconBtn('previous','prev','Предыдущая модель')}${iconBtn('next','next','Следующая модель')}</div></div>
    <div class="drag-note">${I('rotate')}Вращай модель</div>`;
}
