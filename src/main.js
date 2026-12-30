import {laneAt} from './front.js';
import {dialogue} from './field-office.js';
import {nearNPC} from './outposts.js';
import {accept,claim,abandon} from './contracts.js';
import {fitting,fittingUI} from './fitting.js';
import {drawStudio,leaveStudio} from './studio.js';
import {chartUI,drawChart} from './chart.js';
import {personalBest,savedRun} from './records.js';
import {lanes,practice,rangeLoadout,resetLane,togglePart} from './range.js';
import {profile,wallet,allowed,buy,medalsWon,anomalies,account} from './career.js';
import {headquarters,section,ordersUI,geneUI} from './hq.js';
import {missionsUI,replaceUI} from './briefing.js';
import {beginSortie} from './sorties.js';
import {toggleGene,resetGenes} from './mutations.js';
import {Battle,STEP} from './game.js';
import {View} from './view.js';
import {Motion} from './motion.js';
import {Controls} from './input.js';
import {Sound} from './audio.js';
import {Hud} from './hud.js';
import {icon,texture} from './icons.js';
import {elevation} from './field.js';
import {calculate,prioritize,weapons,order,ordinary} from './catalog.js';
import {$,homeUI,fieldUI,pauseUI,confirmUI,endUI,upgradeUI,settingsUI,helpUI,archiveUI,assemblyUI,guide,ids,iconBtn} from './layout.js';

const key='eto-konec-v1-';
function read(k,def){
  try{return JSON.parse(localStorage.getItem(key+k))??def}catch{return def}
}
function write(k,x){
  try{
    if(x===null)localStorage.removeItem(key+k);else localStorage.setItem(key+k,JSON.stringify(x));
    return true;
  }catch{return false}
}
const settings={style:'print',autoPick:false,autoStats:false,quality:'auto',zoom:'mid',size:'mid',mute:false,music:true,shake:true,vibrate:true,numbers:true,...read('settings',{})};
if(!['eco','normal','high','auto'].includes(settings.quality))settings.quality='auto';
const score=personalBest(read('best',null));
let saved=savedRun(read('run',null));
const career=profile(read('career',null),score);
const veteran=!!(saved||score.score||read('career',null));
let training=read('training',null)??saved?.training??{active:!veteran,skip:veteran};
function storeLesson(t){training=t;write('training',t)}
let hq=null,fromBench=false,returnedDirect=false;
if(saved?.tour&&saved.front?.rev===2)account({s:saved,career},true);
const audio=new Sound(settings);
let view=null,battle=null,hud=null,mode='home',sheet='',state='idle',turn=0,model='hero',spin=0,swipe=null,lastMove=0;
let look=null,flat=false;
let mapPage=0,direct=false,bench=null;
let installEvent=null,watcher=null,recovering=false;
function installState(){
  const row=document.querySelector('.install-row');
  if(row)row.hidden=!installEvent;
  const status=$('offlineStatus');
  if(!status)return;
  if(window.LOCAL_ASSETS){status.textContent='Автономный файл';return}
  if(!navigator.serviceWorker)return;
  // The controller may still belong to an older build. Wait for confirmation
  // from this release's active worker before promising offline play.
  status.textContent='Подготовка к игре без сети';
  const worker=navigator.serviceWorker.controller;
  if(!worker)return;
  try{
    const channel=new MessageChannel();
    const expire=setTimeout(()=>channel.port1.close(),3500);
    channel.port1.onmessage=e=>{
      clearTimeout(expire);channel.port1.close();
      if(e.data===__VERSION__&&status.isConnected&&worker===navigator.serviceWorker.controller)
        status.textContent='Доступно без сети';
    };
    worker.postMessage('offline-ready',[channel.port2]);
  }catch{status.textContent=''}
}
window.addEventListener('beforeinstallprompt',e=>{installEvent=e;installState()});
window.addEventListener('appinstalled',()=>{installEvent=null;installState()});
// CloseWatcher lets an Android back gesture pause a running session without
// adding synthetic browser history entries or trapping Back on the title.
function androidBack(){
  watcher?.destroy();watcher=null;
  if(!window.CloseWatcher||!matchMedia('(pointer:coarse)').matches||mode==='home'&&!sheet&&!look?.catalog)return;
  try{
    watcher=new CloseWatcher();
    watcher.onclose=()=>{
      watcher=null;
      if(mode==='home'&&!sheet&&look?.catalog){look.run('close');androidBack();return}
      if(mode==='hq'||mode==='archive'||sheet==='pause'||sheet==='dead'||sheet==='upgrade'){
        persist();home();
      }else if(sheet)close();
      else if(mode==='battle')pause();
    };
  }catch{}
}
let last=0,acc=0,saveTick=0,rolling=false,frameToken=null,storageWarned=false;
const front=$('front'),field=$('game'),modal=$('modal'),loading=$('loading'),canvas=$('world');
const now=()=>performance.now();
const display=(el,shown)=>el.hidden=!shown;
function syncControls(){
  document.body.dataset.size=settings.size;
  for(const btn of document.querySelectorAll('[data-action="full"]')){
    const full=!!document.fullscreenElement;
    const str=full?'Свернуть':'На весь экран';
    btn.innerHTML=icon(full?'shrink':'expand')+(btn.classList.contains('minor')?str:'');
    btn.title=btn.ariaLabel=str;
  }
  let a=document.querySelector('[data-action="audio"]');
  if(a){a.innerHTML=icon(settings.mute?'mute':'sound');a.title=a.ariaLabel=settings.mute?'Включить звук':'Выключить звук'}
  audio.sync();
}
texture();
field.innerHTML=fieldUI();
const input=new Controls(()=>mode==='battle'&&!sheet,()=>{
  let p=battle.s.player;
  return view.project(p.x,elevation(p.x,p.z)+(p.ride?1.86:.98)+p.h,p.z);
},()=>audio.unlock());
function safeShow(){
  loading.innerHTML='<div class="panel compact"><h2>Нет WebGL 2</h2><p>Открой игру в свежем Chrome с аппаратным ускорением.</p><button class="minor" data-action="reload">Повторить</button><button class="minor" data-action="home">В меню</button></div>';
  display(loading,true);
}
function prepare(quiet=false){
  try{
    view??=new View(canvas,settings);
    if(!quiet){view.prepareCombat();hud??=new Hud(view,settings,storeLesson)}
    return true;
  }
  catch(err){if(!quiet){console.error(err);safeShow()}return false}
}
function persist(){
  if(!battle||mode!=='battle'||battle.s.range||battle.s.phase==='dead')return;
  const s=battle.s;
  s.world.dirty=false;
  account(battle,true);
  const banked=write('career',career);
  if((!write('run',s)||!banked)&&!storageWarned){
    storageWarned=true;hud.say('Сохранение недоступно','danger');
  }
  saved=s;saveTick=s.time;
}
function rememberForms(){
  if(!battle||battle.s.range)return;
  const old=score.forms.length;
  score.forms=[...new Set([...score.forms,...battle.s.forms])];
  if(score.forms.length>old)write('best',score);
}
function offstage(){
  if(!look)return;
  look.stop();look=null;
  document.body.classList.remove('onstage');
  leaveStudio(view);
  canvas.setAttribute('aria-label','Трёхмерное поле боя');
}
function home(){
  offstage();
  turn++;input.clear();bench=null;hq=null;fromBench=false;swipe=null;document.body.classList.remove('inspecting');state='idle';mode='home';sheet='';rolling=false;
  display(front,true);display(field,false);display(modal,false);display(loading,false);display(canvas,false);display($('markers'),false);
  $('wound').style.opacity=0;
  audio.play(false);front.className='stage'+(saved?' suspended':'')+(score.score?' has-record':'');androidBack();
  document.body.classList.add('onstage');
  front.innerHTML=homeUI(score,saved,settings,career)+fittingUI();
  look=fitting(front,career,()=>write('career',career),requestFrame);
  canvas.setAttribute('aria-label','Предпросмотр облика');
  const hold=look;
  document.fonts.ready.then(()=>{if(look===hold)look.measure()});
  if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
    for(let i=0;i<38;i++){
      let b=document.createElement('i');
      b.style.cssText='left:'+(Math.random()*100)+'%;top:'+(-10+Math.random()*89)+'%;--s:'+(1+Math.random()*1.95)+'px;--d:-'+(Math.random()*7)+'s;--t:'+(3+Math.random()*4)+'s';
      $('embers').append(b);
    }
  }
  syncControls();
}
function panel(name,html){
  if(sheet==='assembly'&&name!=='assembly')leaveBench();
  input.clear(name==='upgrade'||name==='orders');sheet=name;modal.innerHTML=html;display(modal,true);audio.play(false);
  document.activeElement?.blur();installState();androidBack();
}
function close(){
  if(sheet==='genes'||sheet==='orders'){closeRadio();return}
  if(mode==='battle'){
    if(battle.s.phase==='dead')return;
    if(battle.s.range&&!battle.s.practiced&&sheet==='assembly'){home();return}
    if(battle.s.offering){panel('upgrade',upgradeUI(battle.s));return}
    if(sheet==='pause'||sheet==='dialogue'||(sheet==='map'||sheet==='assembly')&&direct)resume();
    else pause();
  }else {sheet='';display(modal,false);androidBack();if(look)look.measure()}
}
function talk(){
  if(mode!=='battle'||sheet||battle.s.offering||battle.s.phase==='dead')return;
  const a=nearNPC(battle.s);if(!a)return;
  battle.s.localHint=null;persist();panel('dialogue',dialogue(battle.s,a));
}
function respond(action,key){
  if(sheet!=='dialogue')return;
  const ok=action==='accept'?accept(battle,key):action==='reward'?claim(battle,key):abandon(battle);
  if(!ok)return;
  rememberForms();persist();resume();
}
function instruct(action){
  const playing=mode==='battle'&&!battle.s.range&&!battle.s.sortie;
  storeLesson(action==='skip'?{active:false,skip:true}:{active:true,start:playing?battle.s.world.destroyed:0});
  if(playing){
    hud.stepped=hud.fired=false;battle.s.training=training;
    battle.s.localHint=null;persist();resume();
  }else if(mode==='home'&&action!=='skip')start(!!saved);
  else close();
}
function radio(){
  if(!battle||mode!=='battle'||battle.s.phase==='dead'||battle.s.offering)return;
  if(sheet==='orders'||sheet==='genes'){closeRadio();return}
  if(sheet&&sheet!=='assembly')return;
  fromBench=sheet==='assembly';returnedDirect=direct;
  if(battle.s.range)panel('genes',geneUI(battle.s));
  else{persist();panel('orders',ordersUI(battle.s))}
}
function closeRadio(){
  if(fromBench){
    fromBench=false;inspectGun();direct=returnedDirect;return;
  }
  resume();
}
function sampleMutation(id){
  if(sheet!=='genes'||!battle.s.range)return;
  const s=battle.s;
  if(id==='tank')s.practiceTank=!s.practiceTank;
  else if(id==='all'||id==='none'){
    s.tour.genes=id==='all'?Object.keys(anomalies):[];resetGenes(s);
  }else toggleGene(battle,id);
  const top=modal.querySelector('.scroll').scrollTop;
  resetLane(battle,s.range.lane);
  modal.innerHTML=geneUI(s);modal.querySelector('.scroll').scrollTop=top;
  if(s.practiced)savePractice(s);
  view.start(s);hud.reset();frame(0,0);
}
function savePractice(s){write('range',{forms:s.forms,base:s.player.form,genes:s.tour.genes,tank:!!s.practiceTank})}
function showHQ(tab='drill',key){
  if(recovering||!prepare())return;
  offstage();
  const previous=hq;
  const oldTop=previous?.tab===tab?$('files').scrollTop:0;
  const k=section(career,tab,key);
  if(tab==='honors'){career.seen=medalsWon(career).map(m=>m.id);write('career',career)}
  input.clear();audio.play(false);swipe=null;
  mode='hq';sheet='';display(front,true);display(canvas,tab!=='genes');
  display(modal,false);display(field,false);display($('markers'),false);
  $('wound').style.opacity=0;
  front.className='hq';front.innerHTML=headquarters(career,tab,k,saved);
  hq={tab,k,skin:tab==='kit'?k:career.skin,role:tab==='team'?k:null};
  if(tab!=='genes'){
    const retain=previous?.tab===tab?spin:0;
    wireModel($('figure'),'hero');spin=retain;
  }
  const list=$('files');list.scrollTop=oldTop;
  const target=tab==='honors'&&key?list.querySelectorAll('.award-row')[0]:list.querySelector('.looking');
  const reveal=()=>{
    if(mode!=='hq'||!list.isConnected)return;
    hq.rect=$('figure').getBoundingClientRect();
    if(!previous||previous.tab!==tab){
      const focus=tab==='honors'&&key?list.querySelector('[data-award="'+key+'"]'):target;
      if(focus)focus.scrollIntoView({block:'nearest'});
    }
  };
  reveal();document.fonts.ready.then(reveal);last=now();androidBack();requestFrame();
}
function pause(){
  if(mode!=='battle'||battle.s.phase==='dead'||battle.s.offering)return;
  persist();panel('pause',pauseUI(battle.s));
}
function chart(){
  if(!battle||battle.s.phase==='dead'||battle.s.offering||mode!=='battle')return;
  if(battle.s.range){switchLane();return}
  direct=!sheet;persist();panel('map',chartUI(battle.s));mapPage=drawChart(battle.s,0)??0;
}
function leaveBench(){
  document.body.classList.remove('inspecting');bench=null;swipe=null;
  if(battle)frame(0,0);
}
function inspectGun(key,sampleId=null){
  if(!battle||mode!=='battle'||battle.s.phase==='dead'||battle.s.offering)return;
  const opening=sheet!=='assembly';
  if(!opening&&key){
    if(battle.s.range){if(!togglePart(battle,key))return}
    else if(!battle.setBase(key,true))return;
  }
  if(opening)direct=!sheet;
  const sample=sampleId==null?null:guide(battle.s).find(r=>sampleId===''||r.id===+sampleId);
  const switched=opening||!!sample!==!!bench?.sample;
  const top=switched?0:$('components').scrollTop;
  persist();panel('assembly',assemblyUI(battle.s,sample));
  document.body.classList.add('inspecting');
  $('components').scrollTop=top;
  if(switched){
    const list=$('components'),current=list.querySelector('.fitted');
    if(current&&current.offsetTop+current.offsetHeight>list.clientHeight){
      list.scrollTop=Math.max(0,current.offsetTop-1);
    }
  }
  const drag=$('benchDrag'),base=sample?.base??battle.s.player.form;
  wireModel(drag,base);
  bench={rect:drag.getBoundingClientRect(),base,sample,forms:sample?['rifle',sample.a,sample.b]:battle.s.forms};
  document.fonts.ready.then(()=>{if(bench)bench.rect=$('benchDrag').getBoundingClientRect()});
  requestFrame();
}
function switchLane(){
  if(!battle?.s.range)return;
  const s=battle.s;
  resetLane(battle,s.range.lane+1);
  view.start(s);hud.reset();hud.say(lanes[s.range.lane],'sector');
  if(sheet==='pause'){frame(0,0);pause()}
}
function configure(action,k){
  if(!battle?.s.range||sheet!=='assembly')return;
  const s=battle.s;
  if(action==='testGun'){
    if(bench.sample){
      const {a,b,base}=bench.sample;
      rangeLoadout(battle,[a,b],base);
    }
    s.practiced=true;savePractice(s);view.start(s);hud.reset();
    resume();return;
  }
  if(action==='strip')rangeLoadout(battle,['rifle'],'rifle');
  if(action==='all')rangeLoadout(battle,order,s.player.form);
  if(action==='attach')rangeLoadout(battle,[...s.forms,k],s.player.form);
  if(action==='detach')togglePart(battle,k,true);
  inspectGun();
  if(action==='strip')$('components').scrollTop=0;
}
function resume(){
  if(sheet==='genes'&&fromBench){closeRadio();return}
  if(recovering||!battle||battle.s.phase==='dead'||battle.s.offering)return;
  if(sheet==='assembly')leaveBench();
  input.clear(sheet==='upgrade'||sheet==='orders');display(modal,false);sheet='';audio.play(true);
  last=now();acc=0;motion.remember(battle.s);androidBack();requestFrame();
}
const nextPaint=()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
async function start(continuing=false,range=false,sortie=null){
  if(state==='loading'||recovering)return;
  state='loading';const token=++turn;
  display(loading,true);
  loading.innerHTML='<div class="loading-mark">★</div><span>'+(range?'НА ПОЛИГОН':'НА ПЕРЕДОВУЮ')+'</span>';
  await nextPaint();
  if(token!==turn)return;
  if(!prepare()){state='idle';return}
  offstage();hq=null;fromBench=false;
  const g=new Battle(continuing?saved:null,Date.now()>>>0,range?profile():career);
  if(sortie)beginSortie(g,sortie);
  view.outfit=career.skin;
  g.s.player.skin=career.skin;
  if(range){
    const previous=range===true?read('range',null):typeof range==='object'?range:null;
    practice(g,typeof range==='string'?range:null);
    if(previous){
      g.s.practiceTank=previous.tank===true;
      rangeLoadout(g,previous.forms,previous.base);
      if(Array.isArray(previous.genes))for(const id of new Set(previous.genes))toggleGene(g,id);
    }
  }
  battle=g;
  if(!g.s.range&&!g.s.sortie){
    if(!continuing||!g.s.training||training!==g.s.training&&training.start>g.s.world.destroyed)training.start=0;
    g.s.training=training;storeLesson(training);
  }
  field.classList.toggle('practicing',!!range);
  const label=field.querySelector('.wave-label');
  label.ariaLabel=range?'Сменить мишень':'Карта фронта';
  label.querySelector('.icon').outerHTML=icon(range?'cross':'map');
  mode='battle';sheet='';display(modal,false);display(front,false);display(field,true);display(canvas,true);display($('markers'),true);
  input.clear();hud.reset();view.resize();hud.resize();view.start(g.s);
  audio.play(true);last=now();acc=0;saveTick=g.s.time;
  state='ready';persist();
  frame(0,0);
  if(range)inspectGun();else if(!g.s.offering)androidBack();
  display(loading,false);
  last=now(); // Loading and shader compilation do not count as slow gameplay.
  if(document.hidden)pause();
  requestFrame();
}
function doEvents(){
  for(let event of battle.fx){
    view.fx.event(event);audio.event(event,battle.s.player);hud.event(event);
  }
  battle.fx.length=0;
}
function finish(){
  const s=battle.s;rememberForms();
  const isRecord=s.score>score.score;
  score.distance=Math.max(score.distance||0,Math.floor(s.front.best));
  score.score=Math.max(score.score,s.score);score.wave=Math.max(score.wave,s.wave);
  account(battle,true);write('career',career);
  write('best',score);write('run',null);saved=null;
  panel('dead',endUI(s,score.score,isRecord));
}
const motion=new Motion();
function frame(dt,real){
  const s=battle.s;
  acc+=dt;
  while(acc>=STEP){
    if(acc<STEP*2)motion.remember(s);
    battle.step(STEP,input.sample());
    acc-=STEP;
    if(s.offering&&(settings.autoPick||settings.autoStats&&ordinary(s))&&s.phase!=='dead'&&battle.chooseAuto()){
      rememberForms();persist();
    }
    if(s.offering||s.phase==='dead'){acc=0;break}
  }
  doEvents();
  if(!sheet)audio.weather(laneAt(s.player.x));
  const draw=dt?motion.frame(s,acc/STEP):s;
  view.render(draw,dt);
  hud.sync(s,dt);hud.draw(draw,dt,input.i);
  if(s.phase==='dead')finish();
  else if(s.offering){persist();panel('upgrade',upgradeUI(s));rolling=true;setTimeout(()=>{rolling=false},165)}
  else if(s.world.dirty||s.time-saveTick>3.8)persist();
  if(!sheet)view.measure(real);
}
function requestFrame(){
  if(frameToken===null&&!document.hidden)frameToken=requestAnimationFrame(loop);
}
function loop(ms){
  frameToken=null;
  const real=Math.max(0,(ms-last)*.001),dt=Math.min(.117,real);
  if(document.hidden||recovering)return;
  if(mode==='home'&&look&&state==='idle'){
    if(flat||sheet)return;
    if(!view&&!prepare(true)){flat=true;front.classList.add('flat');return}
    const idle=!look.busy&&ms-look.last>650;
    const limit=look.busy?.013:view.level==='eco'?.063:idle?.049:.029;
    if(!look.reduced&&real<limit&&ms-look.last>28){requestFrame();return}
    look.advance(ms);
    drawStudio(view,look,look.reduced?.322:ms*.001);
    display(canvas,true);front.classList.add('live');
    last=ms;
    if(!look.reduced)requestFrame();
    return;
  }
  // Keep a manual power-saving profile usable on high-refresh phones.
  // The 60 Hz simulation still samples both controls on each physics tick.
  const preview=sheet==='assembly'||mode==='archive'||mode==='hq';
  const limited=settings.quality==='eco'||preview&&swipe==null&&ms-lastMove>1200;
  if((limited&&real<.030||settings.quality==='auto'&&real<.0103)&&
      (preview||mode==='battle'&&!sheet)){
    requestFrame();return;
  }
  // Count elapsed time from the last rendered frame, even if one or
  // several refreshes were skipped.
  last=ms;
  if(sheet==='assembly'&&bench){
    view.showcase(bench.base,ms*.001,spin,bench);
    requestFrame();
  }else if(mode==='hq'&&hq&&hq.tab!=='genes'){
    if(!swipe&&ms-lastMove>1530&&!matchMedia('(prefers-reduced-motion:reduce)').matches)spin+=dt*.257;
    view.showcase('hero',ms*.001,spin,hq);requestFrame();
  }else if(mode==='archive'){
    if(!swipe&&ms-lastMove>1700&&!matchMedia('(prefers-reduced-motion:reduce)').matches)spin+=dt*.199;
    view.showcase(model,ms*.001,spin);requestFrame();
  }else if(mode==='battle'&&!sheet){
    frame(dt,real);if(!sheet)requestFrame();
  }
}
function galleryBounds(){
  if(mode!=='archive')return;
  const a=front.querySelector('.archive-head'),b=front.querySelector('.archive-info');
  view.galleryRect={top:a.getBoundingClientRect().bottom+9,bottom:b.getBoundingClientRect().top-6};
}
function archive(id='hero'){
  if(recovering||!prepare())return;
  offstage();view.outfit=career.skin;model=id;lastMove=now();spin=0;swipe=null;
  mode='archive';sheet='';display(front,true);display(canvas,true);display(modal,false);display(field,false);display($('markers'),false);
  front.className='archive';front.innerHTML=archiveUI(id,score.forms);
  wireModel($('dragModel'),id);
  galleryBounds();document.fonts.ready.then(galleryBounds);last=now();androidBack();requestFrame();
}
function wireModel(drag,id){
  let motion=0;swipe=null;spin=0;lastMove=now();
  view.actedAt=null;
  drag.addEventListener('pointerdown',e=>{
    drag.setPointerCapture(e.pointerId);swipe=e.clientX;motion=0;
  });
  drag.addEventListener('pointermove',e=>{
    if(swipe==null)return;
    motion+=Math.abs(e.clientX-swipe);spin+=(e.clientX-swipe)*.014;swipe=e.clientX;lastMove=now();
  });
  const up=e=>{
    if(swipe!=null&&motion<7&&e.type==='pointerup'){
      audio.unlock();view.actedAt=now()*.001;
      if(weapons[id]||id==='hero')audio.event({t:'fire',kind:id==='hero'?'rifle':id});
      else audio.event({t:'kill'});
    }
    swipe=null;lastMove=now();
  };
  drag.addEventListener('pointerup',up);drag.addEventListener('lostpointercapture',up);
}
function rotate(j){archive(ids[(ids.indexOf(model)+j+ids.length)%ids.length])}
function resize(){
  if(look)look.measure();
  if(!view||recovering)return;
  if(!look||!sheet)view.resize();
  hud?.resize();galleryBounds();
  if(mode==='hq'&&hq)hq.rect=$('figure').getBoundingClientRect();
  if(sheet==='map')mapPage=drawChart(battle.s,mapPage)??0;
  if(sheet==='assembly'&&bench)bench.rect=$('benchDrag').getBoundingClientRect();
  else if(mode==='battle'&&sheet){
    view.render(battle.s,0);hud.draw(battle.s,0,null);
  }
  syncControls();
}
function apply(scroll,reconfigure=false){
  write('settings',settings);
  if(view&&reconfigure)view.resetQuality();
  if(sheet==='settings'){panel('settings',settingsUI(settings));modal.querySelector('.scroll').scrollTop=scroll}
  syncControls();if(reconfigure)resize();
}
function choose(index){
  if(sheet!=='upgrade'||rolling)return;
  if(battle.choose(+index)){
    rememberForms();persist();doEvents();resume();
  }
}
document.addEventListener('click',e=>{
  const target=e.target.closest('button[data-action]');
  if(!target||target.closest('[hidden]'))return;
  const [a,k,v]=target.dataset.action.split('/');
  if(a!=='pick'&&a!=='audio')audio.click();
  switch(a){
    case 'look':
      if(look&&!sheet){
        look.run(k,v);
        if(k==='open'||k==='close')androidBack();
      }
      break;
    case 'sorties':panel('sorties',missionsUI());break;
    case 'sortie':if(saved)panel('replace',replaceUI(k));else start(false,false,k);break;
    case 'deploy':start(false,false,k);break;
    case 'hq':showHQ(k,v);break;
    case 'buy':
      if(mode==='hq'&&buy(career,k)){
        write('career',career);showHQ('drill');
        document.querySelector('[data-action="buy/'+k+'"]').closest('.drill-row').classList.add('purchased');
      }
      break;
    case 'equip':
      if(mode!=='hq'||hq.k!==v||hq.tab!==k)break;
      if(k==='team')career.partner=v;
      if(k==='kit'&&allowed(career,'skin',v))career.skin=v;
      write('career',career);showHQ(k,v);break;
    case 'rangeGenes':case 'orders':radio();break;
    case 'tryGene':start(false,{forms:['rifle','laser'],base:'laser',genes:[k]});break;
    case 'gene':sampleMutation(k);break;
    case 'command':
      if(sheet==='orders'&&battle.order(k)){persist();resume()}
      break;
    case 'start':start();break;
    case 'range':start(false,k||true);break;
    case 'retryBuild':
      if(sheet==='dead')start(false,{forms:battle.s.forms,base:battle.s.player.form,genes:battle.s.tour.genes});
      break;
    case 'lane':switchLane();break;
    case 'testGun':case 'strip':case 'all':case 'attach':case 'detach':configure(a,k);break;
    case 'continue':start(true);break;
    case 'new':panel('new',confirmUI());break;
    case 'settings':panel(a,settingsUI(settings));break;
    case 'help':panel(a,helpUI(training));break;
    case 'talk':talk();break;
    case 'accept':case 'reward':case 'abandon':respond(a,k);break;
    case 'lesson':instruct(k);break;
    case 'back':close();break;
    case 'home':persist();home();break;
    case 'pause':pause();break;
    case 'map':chart();break;
    case 'assembly':inspectGun();break;
    case 'core':inspectGun(k);break;
    case 'links':inspectGun(null,k??'');break;
    case 'loadout':inspectGun();break;
    case 'pin':
      if(sheet==='assembly'&&prioritize(battle.s,Number(k)))inspectGun(null,k);
      break;
    case 'chart':mapPage=drawChart(battle.s,+k?mapPage+Number(k):0)??0;break;
    case 'resume':resume();break;
    case 'archive':archive();break;
    case 'jumpTo':archive(k);break;
    case 'next':rotate(1);break;
    case 'previous':rotate(-1);break;
    case 'install':
      if(installEvent){
        const prompt=installEvent;
        installEvent=null;installState();
        prompt.prompt().catch(()=>{});
      }
      break;
    case 'full':
      if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
      else document.documentElement.requestFullscreen?.({navigationUI:'hide'}).catch(()=>{
        target.title='Открой в отдельной вкладке';
      });break;
    case 'audio':settings.mute=!settings.mute;audio.click();apply();break;
    case 'set':settings[k]=v;apply(modal.querySelector('.scroll')?.scrollTop||0,k==='zoom'||k==='quality');break;
    case 'toggle':
      settings[k]=!settings[k];
      if(k==='autoStats'&&settings[k])settings.autoPick=false;
      if(k==='autoPick'&&settings[k])settings.autoStats=false;
      audio.unlock();apply(modal.querySelector('.scroll')?.scrollTop||0);break;
    case 'quick':
      if(sheet==='upgrade'&&!rolling&&ordinary(battle.s)&&battle.chooseAuto()){
        settings.autoStats=true;apply();
        rememberForms();persist();doEvents();resume();hud.say('Параметры на авто · Отключить в настройках','radio');
      }
      break;
    case 'roll':
      if(battle.reroll()){modal.innerHTML=upgradeUI(battle.s);persist()}
      break;
    case 'pick':choose(k);break;
    case 'reload':location.reload();break;
  }
});
document.addEventListener('keydown',e=>{
  if(e.repeat)return;
  if(look&&!sheet){
    if(e.code==='ArrowRight'||e.code==='ArrowLeft'){e.preventDefault();look.run(e.code==='ArrowLeft'?'prev':'next');return}
    if(e.code==='Escape'&&look.catalog){e.preventDefault();look.run('close');androidBack();return}
    if(e.code==='Enter'&&look.catalog&&e.target===document.body){look.run('wear');return}
  }
  if(e.code==='KeyC'&&mode==='battle'&&!sheet&&$('interact').dataset.mode==='talk'){talk();return}
  if(e.code==='KeyQ'&&mode==='battle'){radio();return}
  if(e.code==='KeyE'&&mode==='battle'){
    if(sheet==='assembly')close();else if(!sheet||sheet==='pause')inspectGun();
  }else if(e.code==='KeyM'&&mode==='battle'){
    if(sheet==='map')close();else if(!sheet||sheet==='pause')chart();
  }else if(e.code==='Escape'||e.code==='KeyP'){
    if(e.code==='Escape'&&watcher)e.preventDefault();
    if(sheet==='upgrade')return;
    if(sheet==='dead'||mode==='archive'||mode==='hq')home();else if(sheet)close();else pause();
  }else if(sheet==='upgrade'&&/^Digit[123]$/.test(e.code))choose(Number(e.key)-1);
  else if(mode==='archive'&&['ArrowRight','ArrowLeft'].includes(e.code))rotate(e.code==='ArrowLeft'?-1:1);
  else if(e.code==='Enter'&&mode==='home'&&!sheet&&e.target===document.body){audio.click();start(!!saved)}
});
window.addEventListener('resize',resize);
document.addEventListener('fullscreenchange',resize);
window.addEventListener('pagehide',()=>{input.clear();persist()});
window.addEventListener('blur',()=>{input.clear();if(!sheet&&mode==='battle')pause()});
document.addEventListener('visibilitychange',()=>{
  if(document.hidden){
    input.clear();persist();if(!sheet)pause();audio.sync();
  }else{
    last=now();if(look||mode==='archive'||mode==='hq'||mode==='battle'&&(!sheet||sheet==='assembly'))requestFrame();
  }
});
canvas.addEventListener('webglcontextlost',e=>{
  e.preventDefault();
  recovering=true;input.clear();persist();if(!sheet)pause();
  view?.releaseBuffers();
  if(look){look.stop();front.classList.remove('live');display(canvas,false)}
  if(mode!=='home'){
    loading.innerHTML='<div class="loading-mark">★</div><span>ВОССТАНОВЛЕНИЕ ГРАФИКИ</span>';
    display(loading,true);
  }
  setTimeout(()=>{
    if(recovering&&!loading.hidden)loading.innerHTML='<span>Графика недоступна</span><button class="minor" data-action="reload">Перезагрузить</button>';
  },7000);
});
canvas.addEventListener('webglcontextrestored',()=>requestAnimationFrame(()=>{
  recovering=false;
  if(view){
    view.renderer.shadowMap.needsUpdate=true;
    resize();
  }
  display(loading,false);last=now();requestFrame();
}));
if(!__TEST__&&'serviceWorker' in navigator&&location.protocol!=='file:'&&!window.LOCAL_ASSETS){
  navigator.serviceWorker.addEventListener('controllerchange',installState);
  const offline=()=>navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).catch(()=>{});
  if(document.readyState==='complete')offline();else window.addEventListener('load',offline);
}
if(__TEST__){
  window.qa={get look(){return look},get career(){return career},get view(){return view},get battle(){return battle},get hud(){return hud},get input(){return input},
    get sheet(){return sheet},get mode(){return mode},get sound(){return audio},get settings(){return settings},
    frame,pause,resume,panel,persist,archive,choose,refresh(){battle.stats=calculate(battle.s.player,battle.s.forms);view.focus(battle.s,0,true);frame(0,0)}};
}
home();
