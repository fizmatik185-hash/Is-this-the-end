import {chartUI,drawChart} from './chart.js';
import {personalBest,savedRun} from './records.js';
import {lanes,practice,rangeLoadout,resetLane,togglePart} from './range.js';
import {Battle,STEP} from './game.js';
import {View} from './view.js';
import {Controls} from './input.js';
import {Sound} from './audio.js';
import {Hud} from './hud.js';
import {icon,texture} from './icons.js';
import {elevation} from './field.js';
import {calculate,prioritize,weapons,order} from './catalog.js';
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
const settings={style:'print',autoPick:false,quality:'auto',zoom:'mid',size:'mid',mute:false,music:true,shake:true,vibrate:true,numbers:true,...read('settings',{})};
if(!['eco','normal','high','auto'].includes(settings.quality))settings.quality='auto';
const score=personalBest(read('best',null));
let saved=savedRun(read('run',null));
const audio=new Sound(settings);
let view=null,battle=null,hud=null,mode='home',sheet='',state='idle',turn=0,model='hero',spin=0,swipe=null,lastMove=0;
let mapPage=0,direct=false,bench=null;
let installEvent=null,watcher=null,recovering=false;
function installState(){
  const row=document.querySelector('.install-row');
  if(row)row.hidden=!installEvent;
  const status=$('offlineStatus');
  if(status)status.textContent=window.LOCAL_ASSETS?'Автономный файл':
    navigator.serviceWorker?.controller?'Доступно без сети':'';
}
window.addEventListener('beforeinstallprompt',e=>{installEvent=e;installState()});
window.addEventListener('appinstalled',()=>{installEvent=null;installState()});
// CloseWatcher lets an Android back gesture pause a running session without
// adding synthetic browser history entries or trapping Back on the title.
function androidBack(){
  watcher?.destroy();watcher=null;
  if(!window.CloseWatcher||!matchMedia('(pointer:coarse)').matches||mode==='home'&&!sheet)return;
  try{
    watcher=new CloseWatcher();
    watcher.onclose=()=>{
      watcher=null;
      if(mode==='archive'||sheet==='pause'||sheet==='dead'||sheet==='upgrade'){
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
  return view.project(p.x,elevation(p.x,p.z)+.98+p.h,p.z);
},()=>audio.unlock());
function safeShow(){
  loading.innerHTML='<div class="panel compact"><h2>Нет WebGL 2</h2><p>Открой игру в свежем Chrome с аппаратным ускорением.</p><button class="minor" data-action="reload">Повторить</button><button class="minor" data-action="home">В меню</button></div>';
  display(loading,true);
}
function prepare(){
  if(view)return true;
  try{view=new View(canvas,settings);hud=new Hud(view,settings);return true}
  catch(err){console.error(err);safeShow();return false}
}
function persist(){
  if(!battle||mode!=='battle'||battle.s.range||battle.s.phase==='dead')return;
  const s=battle.s;
  if(!write('run',s)&&!storageWarned){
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
function home(){
  turn++;input.clear();bench=null;document.body.classList.remove('inspecting');state='idle';mode='home';sheet='';rolling=false;
  display(front,true);display(field,false);display(modal,false);display(loading,false);display(canvas,false);display($('markers'),false);
  $('wound').style.opacity=0;
  audio.play(false);front.className='';androidBack();
  front.innerHTML=homeUI(score,saved,settings);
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
  input.clear(name==='upgrade');sheet=name;modal.innerHTML=html;display(modal,true);audio.play(false);
  document.activeElement?.blur();installState();androidBack();
}
function close(){
  if(mode==='battle'){
    if(battle.s.phase==='dead')return;
    if(battle.s.range&&!battle.s.practiced&&sheet==='assembly'){home();return}
    if(battle.s.offering){panel('upgrade',upgradeUI(battle.s));return}
    if(sheet==='pause'||(sheet==='map'||sheet==='assembly')&&direct)resume();
    else pause();
  }else {sheet='';display(modal,false);androidBack()}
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
    s.practiced=true;write('range',{forms:s.forms,base:s.player.form});view.start(s);hud.reset();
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
  if(recovering||!battle||battle.s.phase==='dead'||battle.s.offering)return;
  if(sheet==='assembly')leaveBench();
  input.clear(sheet==='upgrade');display(modal,false);sheet='';audio.play(true);
  last=now();acc=0;androidBack();requestFrame();
}
const nextPaint=()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
async function start(continuing=false,range=false){
  if(state==='loading'||recovering)return;
  state='loading';const token=++turn;
  display(loading,true);
  loading.innerHTML='<div class="loading-mark">★</div><span>'+(range?'НА ПОЛИГОН':'НА ПЕРЕДОВУЮ')+'</span>';
  await nextPaint();
  if(token!==turn)return;
  if(!prepare()){state='idle';return}
  const g=new Battle(continuing?saved:null);
  if(range){
    const previous=range===true?read('range',null):typeof range==='object'?range:null;
    practice(g,typeof range==='string'?range:null);
    if(previous)rangeLoadout(g,previous.forms,previous.base);
  }
  battle=g;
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
  write('best',score);write('run',null);saved=null;
  panel('dead',endUI(s,score.score,isRecord));
}
function frame(dt,real){
  const s=battle.s;
  acc+=dt;
  while(acc>=STEP){
    battle.step(STEP,input.sample());
    acc-=STEP;
    if(s.offering&&settings.autoPick&&s.phase!=='dead'&&battle.chooseAuto()){
      rememberForms();persist();
    }
    if(s.offering||s.phase==='dead'){acc=0;break}
  }
  doEvents();
  view.render(s,dt);
  hud.sync(s,dt);hud.draw(s,dt,input.i);
  if(s.phase==='dead')finish();
  else if(s.offering){persist();panel('upgrade',upgradeUI(s));rolling=true;setTimeout(()=>{rolling=false},165)}
  else if(s.time-saveTick>3.8)persist();
  if(!sheet)view.measure(real);
}
function requestFrame(){
  if(frameToken===null&&!document.hidden)frameToken=requestAnimationFrame(loop);
}
function loop(ms){
  frameToken=null;
  const real=Math.max(0,(ms-last)*.001),dt=Math.min(.117,real);
  if(document.hidden||recovering)return;
  // Keep a manual power-saving profile usable on high-refresh phones.
  // The 60 Hz simulation still samples both controls on each physics tick.
  const preview=sheet==='assembly'||mode==='archive';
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
  model=id;lastMove=now();spin=0;swipe=null;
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
  if(!view||recovering)return;
  view.resize();hud.resize();galleryBounds();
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
    case 'start':start();break;
    case 'range':start(false,k||true);break;
    case 'retryBuild':
      if(sheet==='dead')start(false,{forms:battle.s.forms,base:battle.s.player.form});
      break;
    case 'lane':switchLane();break;
    case 'testGun':case 'strip':case 'all':case 'attach':case 'detach':configure(a,k);break;
    case 'continue':start(true);break;
    case 'new':panel('new',confirmUI());break;
    case 'settings':panel(a,settingsUI(settings));break;
    case 'help':panel(a,helpUI());break;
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
    case 'toggle':settings[k]=!settings[k];audio.unlock();apply(modal.querySelector('.scroll')?.scrollTop||0);break;
    case 'roll':
      if(battle.reroll()){modal.innerHTML=upgradeUI(battle.s);persist()}
      break;
    case 'pick':choose(k);break;
    case 'reload':location.reload();break;
  }
});
document.addEventListener('keydown',e=>{
  if(e.repeat)return;
  if(e.code==='KeyE'&&mode==='battle'){
    if(sheet==='assembly')close();else if(!sheet||sheet==='pause')inspectGun();
  }else if(e.code==='KeyM'&&mode==='battle'){
    if(sheet==='map')close();else if(!sheet||sheet==='pause')chart();
  }else if(e.code==='Escape'||e.code==='KeyP'){
    if(e.code==='Escape'&&watcher)e.preventDefault();
    if(sheet==='upgrade')return;
    if(sheet==='dead'||mode==='archive')home();else if(sheet)close();else pause();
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
    last=now();if(mode==='archive'||mode==='battle'&&(!sheet||sheet==='assembly'))requestFrame();
  }
});
canvas.addEventListener('webglcontextlost',e=>{
  e.preventDefault();
  recovering=true;input.clear();persist();if(!sheet)pause();
  view?.releaseBuffers();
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
  window.qa={get view(){return view},get battle(){return battle},get hud(){return hud},get input(){return input},
    get sheet(){return sheet},get mode(){return mode},get sound(){return audio},get settings(){return settings},
    frame,pause,resume,panel,persist,archive,choose,refresh(){battle.stats=calculate(battle.s.player,battle.s.forms);view.focus(battle.s,0,true);frame(0,0)}};
}
home();
