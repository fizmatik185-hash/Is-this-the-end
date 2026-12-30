import {attackInfo} from './wildlife.js';
import {icon as I,titleLogo} from './icons.js';
import {medals,medalsWon,anomalies,wallet} from './career.js';
import {headline} from './briefing.js';
import {badge} from './insignia.js';
import {lanes} from './range.js';
import {unlockAt,unlockWave} from './front.js';
import {tools} from './boundaries.js';
import {organs} from './symbiote.js';
import {recipes,reaction} from './reactions.js';
import {grafts,hybridName} from './fusion.js';
import {weapons,foes,grades,tones,boosts,order,calculate,wanted,ordinary} from './catalog.js';
export const $=id=>document.getElementById(id);
export const fmt=x=>Math.floor(x).toLocaleString('ru-RU');
export const num=n=>String(n).padStart(2,'0');
export const clock=t=>num(Math.floor(t/60))+':'+num(Math.floor(t%60));
export const btn=(action,html,cls='',label='')=>'<button type="button" data-action="'+action+'" class="'+cls+'"'+(label?' aria-label="'+label+'" title="'+label+'"':'')+'>'+html+'</button>';
export const iconBtn=(a,name,label)=>btn(a,I(name),'square',label);
export const primary=(a,txt,icon='play')=>btn(a,I(icon)+'<span>'+txt+'</span>','primary');
const close=()=>iconBtn('back','close','Закрыть');
const title=(k,s)=>'<header class="head"><div><div class="eyebrow">'+k+'</div><h2>'+s+'</h2></div>'+close()+'</header>';
export function homeUI(record,saved,settings,career){
  const balance=career?wallet(career):0,newMedal=career&&medalsWon(career).some(m=>!career.seen.includes(m.id));
  const best=record?.score||0;
  return `<div id="embers"></div>
  ${btn('hq/drill',I('medal')+'<b>Штаб</b><span>'+balance+I('star')+'</span>'+(newMedal?'<i></i>':''),'home-hq')}
  <div class="tools">
    ${iconBtn('audio',settings.mute?'mute':'sound',settings.mute?'Включить звук':'Выключить звук')}
    ${iconBtn('settings','gear','Настройки')}
    ${document.fullscreenEnabled?iconBtn('full','expand','На весь экран'):''}
  </div>
  <div class="home-panel${saved?' with-save':''}">
    <h1>${titleLogo()}</h1>
    <nav>
      ${primary(saved?'continue':'start',saved?'Продолжить':'В бой')}
      ${saved?btn('new',I('restart')+'Новый бой','nav-link'):''}
      ${btn('sorties',I('flare')+'Операции','nav-link')}
      ${btn('range',I('cross')+'Полигон','nav-link')}
      ${btn('archive',I('dossier')+'Досье','nav-link')}
      ${btn('help',I('book')+'Как играть','nav-link')}
    </nav>
  </div>
  ${best?`<div class="best">${I('medal')}<strong>${fmt(best)}</strong><i></i>Волна ${record.wave}${record.distance?' <i></i>'+fmt(record.distance)+' м':''}</div>`:''}`;
}
export function fieldUI(){
  const stick=(id,i)=>`<div id="${id}" class="stick"><div class="axis"></div><div class="knob">${I(i)}</div></div>`;
  return `<div class="top-left hud">
    <div class="health">${I('health')}<strong id="currentHp">110</strong><small id="maxHp"> / 110</small><div class="bar"><i id="hpBar"></i></div></div>
    <div class="dna">${I('bio')}<div class="bar"><i id="bioBar"></i></div><span id="amount"></span></div>
    <button class="gun-status" data-action="assembly" aria-label="Симбионт. Сменить основной выстрел">${I('gun')}<b id="gunName"></b><b id="formCount"></b><span class="organs">${Object.keys(organs).map(k=>`<i id="mark-${k}" hidden>${I(organs[k].icon)}</i>`).join('')}</span><span id="gunLevel"></span>${I('next','open-gun')}</button>
  </div>
  <div class="top-mid hud">
    <button class="wave-label" data-action="map" aria-label="Карта фронта">${I('map')}<span><b id="wave">Волна 01</b><span id="waveInfo"></span></span></button>
    <div class="bar"><i id="waveBar"></i></div>
    <div id="position"><b id="distance">0 м</b><span id="location"></span></div>
  </div>
  <div class="top-right"><div class="points hud"><b id="pts">0</b><span>${I('kill')}<em id="kills">0</em></span></div>${iconBtn('pause','pause','Пауза')}</div>
  <div id="combo"></div><div id="bossBar" hidden><strong id="chiefName"></strong><span id="weak"></span><div class="bar"><i></i></div></div>
  <div id="comms"></div><div id="signal"></div><div id="serviceAward"></div>
  <div id="alert" aria-live="polite"></div><div id="tips"></div>
  <div id="pad"><div class="zone" id="moveZone"></div><div class="zone" id="aimZone"></div>
    ${stick('moveStick','move')}${stick('aimStick','cross')}
    <button type="button" id="orders" data-action="orders" aria-label="Приказы отряду"><span id="radioIcon">${I('team')}</span><em id="teamCount"></em><b id="orderLabel">Отряд</b></button>
    <button type="button" id="interact" hidden></button>
    <button type="button" id="jump" aria-label="Прыжок">${I('jump')}<span></span></button>
  </div>`;
}
export function settingsUI(s){
  const select=(label,key,entries)=>`<div class="setting"><b>${label}</b><div class="segments">${entries.map(([id,label])=>btn('set/'+key+'/'+id,label,s[key]===id?'selected':'')).join('')}</div></div>`;
  const toggle=(label,key,flip=false)=>`<div class="setting"><b>${label}</b>${btn('toggle/'+key,'<i></i>',(Boolean(s[key])!==flip?'switch on':'switch'),label)}</div>`;
  return `<article class="panel config">${title('Параметры','Настройки')}<div class="scroll">
    ${select('Графика','quality',[['auto','Авто'],['eco','Эко'],['normal','Норма'],['high','Высокая']])}
    ${select('Рисунок','style',[['print','Плакат'],['light','Мягкий свет']])}
    ${select('Камера','zoom',[['close','Ближе'],['mid','Средняя'],['far','Дальше']])}
    ${select('Кнопки','size',[['small','Малые'],['mid','Обычные'],['large','Большие']])}
    ${toggle('Автовыбор всех улучшений','autoPick')}${toggle('Автовыбор только параметров','autoStats')}${toggle('Звук','mute',true)}${toggle('Музыка','music')}${toggle('Вибрация','vibrate')}${toggle('Тряска камеры','shake')}${toggle('Числа урона','numbers')}
    ${document.fullscreenEnabled?btn('full',I(document.fullscreenElement?'shrink':'expand')+(document.fullscreenElement?'Свернуть':'На весь экран'),'minor'):''}
    <div class="install-row" hidden>${btn('install',I('save')+'Установить игру','minor')}</div>
    <footer class="version"><span>Ульи и три фронта · ${__VERSION__}</span><span id="offlineStatus"></span></footer>
  </div></article>`;
}
export function helpUI(training){
  const tip=(ic,b,t)=>'<div class="hint">'+I(ic)+'<div><b>'+b+'</b><p>'+t+'</p></div></div>';
  return `<article class="panel help">${title('Приказ № 7','Ульи и три фронта')}
    <div class="scroll hints">
    <div class="guide-actions">${btn('lesson/repeat',I('restart')+'Повторить обучение','minor')}${training?.skip?'':btn('lesson/skip',I('fast')+'Пропустить обучение','minor')}</div>
    ${tip('nest','Ульи','Левый стик — движение. Зажми правый для автоогня, потяни к ядру для точного выстрела. Броня раскрывается после вывода жуков. У связанного улья сначала разбей узлы.')}
    ${tip('cutters','Проходы','В джунгли слева — за '+tools[-1].need+' убийств в центре. На ледник справа — за '+tools[1].need+' убийств в джунглях. Считаются победы героя и отряда во всех забегах. У ограды удерживай «Прорезать». Зачистка и проходы действуют один забег, кусачки и улучшения штаба остаются навсегда.')}
    ${tip('tower','Связные','Подойди к бойцу с восклицательным знаком. Возьми задание и сдай у любого живого связного. Врач у шлагбаума всегда на месте.')}
    ${tip('snow','Фланги','В джунглях обходи ядовитую зелень и вязкую грязь. На леднике тормози заранее. Красная линия ограничивает продвижение вперёд. Для перехода между биомами достаточно кусачек.')}
    ${tip('map','Линия фронта','Вверх — к разлому. Чем дальше, тем опаснее враги и ценнее оружие. Вниз — к своим. Нажми на номер волны, чтобы открыть карту.')}
    ${tip('team','Отряд','Кнопка над стрельбой открывает приказы и ставит бой на паузу. Зоя лечит, Грач ведёт огонь, Крот минирует поле. Если боец ранен, подойди за 18 с. Прикажи держать позицию для долгой обороны. Отряд бьёт на 36% сильнее, а ядра ульев можно разбить только прицельно.')}
    ${tip('medal','Штаб','Между боями трать звёзды на обучение. За волну и связь с постом дают по 2 ★, за босса 3 ★, за 25 убийств или спасение бойца 1 ★. Достижения открывают облики и редкие мутации.')}
    ${tip('tiles','Примерка','В главном меню листай облики стрелками. Вращай бойца пальцем, разведи два пальца для увеличения. Нажми на имя, чтобы открыть все 24 комплекта и посмотреть их в движении. В бой попадёт облик с отметкой «Надето».')}
    ${tip('dna','Мутации','Открытые мутации выпадают на третьей карточке. Они сохраняются при обновлении выбора. За первое выполненное полевое задание в бою гарантирована редкая карточка. На полигоне нажми кнопку над стрельбой.')}
    ${tip('flare','Операции','Для коротких боёв выбери «Операции» в меню. Удержи рацию восемь волн или победи трёх боссов и дойди до эвакуации за четыре минуты. Победа приносит 20 ★.')}
    ${tip('flare','Задания и угрозы','Жёлтая стрелка ведёт к заданию. Оно добровольное. За успех получишь 6 ★, улучшение и готовую рацию. Подробности задания и условия волны есть в приказах.')}
    ${tip('fast','Автовыбор','В настройках можно поручить автомату только прокачку параметров. Тогда новые формы, трофеи боссов и редкие мутации ты выбираешь сам. Кнопка «Параметры на авто» включит это прямо в бою.')}
    ${tip('tower','Полевые посты','Войди в голубой круг для вызова авиации и лечения. В жёлтом круге забери оружие погибших. Каждый пост срабатывает один раз.')}
    ${tip('move','Движение','Веди левый стик. В окопах получаешь на 22% меньше урона.')}
    ${tip('cross','Стрельба','Нажми или держи правый стик для автонаводки. Потяни его, чтобы целиться вручную.')}
    ${tip('jump','Прыжок','Кнопка над левым стиком. Перепрыгивай мешки, ежи и удары по земле.')}
    ${tip('gun','Слияние','Подбирай золотое оружие и встраивай новые формы. Все 16 могут работать вместе. Особые пары указаны во вкладке «Сочетания». Нажми на оружие под здоровьем, чтобы сменить основной выстрел.')}
    ${tip('cross','Выбрать цель','Открой оружие и найди нужную пару в «Сочетаниях». Отметь её целью. Как только откроется нужная форма, она появится первой при следующем улучшении.')}
    ${tip('bolt','Сочетания','Лазер и огнемёт прошивают стаю горящими лучами. Пушка с «Кусакой» взрывает дальние цели и лечит тебя укусом вблизи.')}
    ${tip('cross','Полигон','В главном меню можно собрать любое оружие. Вверху переключай мишени, стаю или босса. После поражения можно взять на полигон все найденные в бою формы. Рекорд не изменится.')}
    ${tip('fast','Автовыбор','В настройках можно включить прокачку без пауз. Приоритет у новых форм и лечения при тяжёлом ранении. Выбранный тобой основной выстрел сохраняется.')}
    ${tip('bio','Биомасса','Собирай зелёные останки, даже если врага убил союзник. Полная шкала даёт ещё один выбор.')}
    ${tip('health','В тылу','У шлагбаума есть медпункт, который полностью лечит раз за волну. За каждым новым постом остаётся всё меньше защитников.')}
    ${tip('kill','Боссы','Первый босс ждёт в 56 метрах от старта. Дальше — каждые 80 метров и на каждой пятой волне. Осадник уязвим после тарана. У Матки корней разбей узлы. От разломов Ледокола уходи между полосами.')}
    ${tip('shield','Контратака','В бесконечном бою после первого Ковчега подойди к Т-34 по жёлтой стрелке. Дави гнёзда гусеницами. Выстрел добавляет снаряд, прыжок заменяет таран. Испытай танк в разделе «Мутации» на полигоне.')}
    ${tip('tower','Радиоразведка','В круге передатчика отпусти огонь на 2 секунды. Напарники прикроют, а по сигналу ударит авиация. После третьего Ковчега разведка и танковый прорыв могут идти подряд.')}
    ${tip('flare','Ковчег','Каждые пять минут у живого улья появляется живой бомбардировщик. Подойди к голубому маяку или отдай боевой приказ. После пробития щита бей по сердцу. Ядро сокращает время между приказами.')}
    ${tip('dna','Наследие боссов','Подбери светящееся ядро. Царица даёт рой личинок, Звонарь — защиту от снарядов при прыжке, Владыка — вторую жизнь. Эти способности остаются при смене оружия.')}
    <p class="key-guide">На компьютере — WASD, пробел и мышь. F — автоогонь, M — карта, E — оружие, Q — отряд, C — говорить или резать, Esc — пауза.</p>
    </div>
  </article>`;
}
export function pauseUI(s){
  const stats=calculate(s.player,s.forms),fmtStat=value=>value.toLocaleString('ru-RU',{maximumFractionDigits:1});
  return `<article class="panel compact"><div class="eyebrow">${s.range?'ПОЛИГОН':'ВОЛНА '+num(s.wave)} &nbsp; / &nbsp; ${clock(s.time)}</div><h2>Пауза</h2>
    <button class="pause-stats" data-action="assembly">${I('gun')}${hybridName(s.player.form,s.forms)} · ${s.forms.length}/${order.length} ${I('next')}</button>
    <div class="combat-data"><span>Урон <b>${fmtStat(stats.damage)}</b></span><span>Темп <b>${fmtStat(stats.rate)}/с</b></span><span>Радиус <b>${fmtStat(stats.range)} м</b></span></div>
    ${primary('resume','Продолжить')}
    <div class="compact-links">${s.range?btn('lane',I('cross')+lanes[s.range.lane],'minor'):btn('map',I('map')+'Карта','minor')}${btn('settings',I('gear')+'Настройки','minor')}${btn('help',I('book')+'Как играть','minor')}</div>
    ${btn('home',s.range?I('back')+'Выйти с полигона':I('save')+'Сохранить и выйти','minor')}
  </article>`;
}
export function confirmUI(){
  return `<article class="panel compact"><h2>Новый бой?</h2><p>Текущая попытка завершится. Штаб, звёзды, рекорд и досье сохранятся.</p>${primary('start','В бой')}${btn('back','Отмена','minor')}</article>`;
}
export function endUI(s,best,isRecord){
  const stat=(name,n)=>'<div><strong>'+n+'</strong><small>'+name+'</small></div>';
  return `<article class="panel compact over">
    <div class="eyebrow">${isRecord?'Новый рекорд':'Рекорд · '+fmt(best)}</div><h2>${headline(s)}</h2>
    <div class="score-total">${fmt(s.score)} <span>очков</span></div>
    <div class="stats">${stat('Волна',s.wave)}${stat('Убито',s.kills)}${stat('Время',clock(s.time))}${stat('Рубеж',fmt(s.front.best)+' м')}</div>
    <div class="after-action">Постов ${s.front.posts} &nbsp; / &nbsp; Боссов ${s.bosses} &nbsp; / &nbsp; Серия ×${s.peak}</div>
    <div class="debrief">${I('star')} +${s.tour.paid} &nbsp; · &nbsp; Заданий ${s.tour.missions} &nbsp; · &nbsp; Убито отрядом ${s.tour.team}</div>
    ${s.tour.news.length?'<div class="new-awards">'+s.tour.news.map(k=>medals.find(m=>m.id===k)?.name).join(' · ')+'</div>':''}
    ${primary(s.sortie?'deploy/'+s.sortie.id:'start',s.sortie?'Повторить':'Ещё бой','restart')}<div class="compact-links">${btn('hq/'+(s.tour.news.length?'honors':'drill'),I('medal')+'Штаб','minor')}${s.forms.length>1?btn('retryBuild',I('gun')+'На полигон · '+s.forms.length+'/'+order.length,'minor'):''}${btn('home','В меню','minor')}</div>
  </article>`;
}
function hybridArt(id){
  const x=id%5*360,y=Math.floor(id/5)*160;
  const src=window.LOCAL_ASSETS?.['img/pairs.webp']||'img/pairs.webp';
  return '<svg class="hybrid-art" viewBox="0 0 360 160" aria-hidden="true"><svg width="360" height="160" viewBox="'+x+' '+y+' 360 160" overflow="hidden"><image width="1800" height="800" href="'+src+'"/></svg></svg>';
}
export function upgradeUI(s){
  const cards=s.offering.map((c,i)=>{
    if(c.rare){
      const m=anomalies[c.key];
      const art='<span class="graphic">'+badge(c.key)+'</span>';
      return btn('pick/'+i,'<span class="card-label">'+I('dna')+'Мутация<em>№ '+num(i+1)+'</em></span>'+art+
        '<span class="card-text"><strong>'+m.name+'</strong><span>'+m.info+'</span></span><span class="card-foot">До конца боя'+I('next')+'</span>','choice rare').replace('<button','<button style="--accent:'+m.color+'"');
    }
    const w=weapons[c.key],b=boosts[c.key];
    let top=c.goal?'Цель':c.form?'Слияние':grades[c.grade],graphic=c.form?'<img draggable="false" alt="" src="'+(window.LOCAL_ASSETS?.['img/'+c.key+'.webp']||'img/'+c.key+'.webp')+'">':I(b.icon);
    let note=c.form?w.info:'+'+String(c.bonus).replace('.',',')+b.unit+' '+b.stat;
    let meta=c.form?'Урон '+w.damage+' · '+w.range.toLocaleString('ru-RU')+' м':'Усиление';
    let paired=false;
    if(c.form){
      const plan=c.goal&&recipes[s.prefer];
      const target=plan&&(s.forms.includes(plan.a)||s.forms.includes(plan.b))?plan:null;
      const pair=target||reaction(c.key,[s.player.form])||reaction(c.key,s.forms);
      const complete=order.every(k=>s.forms.includes(k)||k===c.key);
      if(complete||pair){
        paired=true;
        top=complete?'Полный симбиоз':pair.name;
        graphic=hybridArt(complete?24:pair.id);
        note=complete?'Все 16 форм работают вместе. Основной ствол можно менять прямо в бою.':pair.info;
        meta=complete?'16 из 16':'+ '+weapons[pair.a===c.key?pair.b:pair.a].name;
      }
    }
    let html=`<span class="card-label">${I(c.goal?'cross':c.form?'dna':'star')}${top}<em>№ ${num(i+1)}</em></span>
    <span class="graphic"><span class="sunburst"></span>${graphic}</span><span class="card-text"><strong>${c.form?w.name:b.name}</strong><span>${note}</span></span>
    <span class="card-foot">${meta}${I('next')}</span>`;
    return btn('pick/'+i,html,'choice '+(c.form?'evolution':'modification')+(c.goal?' chosen':'')+(paired?' paired':'')).replace('<button','<button style="--accent:'+(c.form?w.color:tones[c.grade])+'"');
  }).join('');
  const gift=s.organ&&organs[s.organ];
  const head=gift?`<div class="eyebrow">${gift.info(s.player.organs[s.organ])}</div><h2>${s.source}</h2>`:`<div class="eyebrow">${s.source} &nbsp; / &nbsp; Ур. ${num(s.level+1)}</div><h2>${s.offering.some(c=>c.rare)?'Редкая мутация':s.offering.some(c=>c.form)?'Что присоединить?':'Что усилить?'}</h2>`;
  return `<article class="upgrade"><div class="upgrade-head${gift?' gifted':''}">${head}</div><div class="choices">${cards}</div>
    <div class="options">${s.level>=10&&ordinary(s)?btn('quick',I('fast')+'Параметры на авто','minor quick'):`<span>${I('gun')}${weapons[s.player.form].short||weapons[s.player.form].name} · ${s.forms.length}/${order.length}</span>`}${s.rerolls?btn('roll',I('restart')+'Обновить · '+s.rerolls,'minor'):'<span>Замена использована</span>'}</div>
  </article>`;
}
export function guide(s){
  const list=recipes.map(pair=>({...pair,count:Number(s.forms.includes(pair.a))+Number(s.forms.includes(pair.b))}));
  return list.sort((a,b)=>b.count-a.count);
}
function recipeRow(s,r,sample){
  const fitted=r.id===sample.id;
  const part=k=>'<i class="'+(s.forms.includes(k)?'known':'')+'">'+weapons[k].name+'</i>';
  return btn('links/'+r.id,
    '<b>'+r.name+(s.prefer===r.id?I('cross'):r.count===2?I('star'):'')+'</b><em>'+part(r.a)+' + '+part(r.b)+'</em><small>'+r.info+'</small>',
    'recipe'+(r.count===2?' linked':'')+(fitted?' fitted':'')).replace('<button','<button aria-pressed="'+fitted+'"');
}
function guidance(s,sample,range){
  if(range)return sample?'Нажми «Испытать», чтобы стрелять этой парой.':'Нажми на форму для смены ствола. Кнопки + и − меняют состав.';
  if(sample){
    const key=wanted(s,sample);
    if(!key)return 'Обе формы уже в оружии. Звезда отмечает активные сочетания.';
    const tier=weapons[key].wave,selected=s.prefer===sample.id;
    const when=tier>unlockWave(s)?'Волна '+tier+' или '+unlockAt[tier-1]+' м':'В следующем выборе';
    return '<div class="pin-row">'+btn('pin/'+sample.id,I('cross')+(selected?'Отменить цель':'Выбрать цель'),selected?'pin active':'pin')+
      '<span><b>'+weapons[key].name+'</b><br>'+when+'</span></div>';
  }
  if(wanted(s))return btn('links/'+s.prefer,I('cross')+'Цель · '+recipes[s.prefer].name+I('next'),'show-goal');
  return s.forms.length===1?'Собирай оружие. Наметь цель во вкладке «Сочетания».':'Все свойства действуют вместе. Нажми на форму, чтобы сменить основной выстрел.';
}
export function assemblyUI(s,sample=null){
  const p=s.player,n=s.forms.length,num=n+'/'+order.length;
  const range=!!s.range;
  const list=(range?order:s.forms.slice().reverse()).map(id=>{
    const src='img/'+id+'.webp',img=window.LOCAL_ASSETS?.[src]||src;
    const owned=s.forms.includes(id);
    const button=btn('core/'+id,`<img src="${img}" alt="" draggable="false"><span><b>${weapons[id].name}</b><small>${grafts[id]}</small></span>${I(id===p.form?'star':'next')}`,'part'+(id===p.form?' fitted':''))
      .replace('<button','<button aria-pressed="'+(id===p.form)+'"');
    if(!range)return button;
    const toggle=id==='rifle'?'<span class="fixed-base">'+I('gun')+'</span>':
      btn((owned?'detach/':'attach/')+id,owned?'−':'+','toggle-module',(owned?'Снять ':'Добавить ')+weapons[id].name);
    return '<div class="module-slot'+(owned?' fitted-part':'')+'">'+button+toggle+'</div>';
  }).join('');
  const stat=calculate(p,s.forms),pairs=guide(s),complete=pairs.filter(r=>r.count===2).length;
  const display=sample?pairs.map(r=>recipeRow(s,r,sample)).join(''):list;
  const val=v=>v.toLocaleString('ru-RU',{maximumFractionDigits:1});
  return `<article class="workshop${range?' practice':''}">
    <div class="bench-head">${close()}<b>${sample?'Образец':range?'Полигон':'Симбионт'}</b><span>${I('dna')}${sample?(complete+'/'+pairs.length):num}</span></div>
    <div class="assembly-preview" id="benchDrag" aria-label="Модель оружия. Проведи пальцем, чтобы повернуть"></div>
    <div class="loadout">
      <h2>${sample?sample.name:hybridName(p.form,s.forms)}</h2>
      <div class="spec">${sample?(range?'Пробная сборка':sample.count===2?'Уже действует':sample.count?'Собрана 1 из 2 форм':'Нужно собрать обе формы'):'Урон '+val(stat.damage)+' · '+val(stat.rate)+'/с · '+val(stat.range)+'&nbsp;м'}</div>
      ${primary(range?'testGun':'resume',range?'Испытать':'К бою')}
    </div>
    <section class="build-list">
      <div class="segments tabs">${btn('loadout',range?'Сборка':'Моё оружие',sample?'':'selected')}${btn('links','Сочетания',sample?'selected':'')}</div>
      ${range&&!sample?'<div class="range-tools">'+btn('rangeGenes','Мутации'+(s.tour.genes.length?' ×'+s.tour.genes.length:''))+btn('all','Все 16 форм')+btn('strip','Сбросить')+'</div>':''}
      <div class="assembly-hint">${guidance(s,sample,range)}</div>
      <div class="scroll" id="components">${display}</div>
    </section>
  </article>`;
}
export const ids=['hero',...order,...Object.keys(foes)];
const notes={
  ...attackInfo,
  beetle:'Идёт по земле и режет жвалами. Двигайся вбок, когда он разводит челюсти.',
  skitter:'Меньше и быстрее жнеца. Прорывается в тыл и атакует стаей.',
  wing:'Перелетает через заграждения и атакует даже самолёты. Уклоняйся от фиолетовых сгустков.',
  demon:'Рывком сокращает дистанцию. Отойди до удара когтями.',
  spitter:'Извергает едкую кислоту с дальней дистанции. Смотри за зелёными снарядами.',
  horror:'Парит над землёй. Поднимает щупальца перед ударом по площади.',
  titan:'Тяжёлый демон. Бьёт по земле обеими лапами. Перепрыгни удар или покинь круг.',
  ark:'Каждые пять минут над фронтом появляется живой бомбардировщик. Отдай боевой приказ или постой у маяка, чтобы обнажить сердце. С отрядом маяк заряжается быстрее.',
  queen:'Выпускает бегунов и плюётся веером. Когда раскрывает надкрылья, попадай в светлую кладку — урон выше на 75%.',
  herald:'Удар звона проходит по линии из пяти кругов. Беги поперёк или прыгай, затем стреляй в открытый глаз.',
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
    ${w?'<div class="found">'+I(found.includes(id)?'star':'eye')+(found.includes(id)?'Испытано в бою':'Волна '+w.wave+(w.wave>1?' или рубеж ' +unlockAt[w.wave-1]+' м':''))+'</div>':''}
    <div class="pager">${iconBtn('previous','prev','Предыдущая модель')}${w?btn('range/'+id,'Испытать','minor'):''}${iconBtn('next','next','Следующая модель')}</div></div>
    <div class="drag-note${w?' weapon-note':''}">${I('rotate')}Вращай · Коснись для атаки</div>`;
}
