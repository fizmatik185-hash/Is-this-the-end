import {Battle,STEP} from './game.js';
import {View} from './view.js';
import {Controls} from './input.js';
import {Sound} from './audio.js';
import {Hud} from './hud.js';
import {icon,texture} from './icons.js';
import {elevation} from './field.js';
import {calculate} from './catalog.js';
import {$,homeUI,fieldUI,pauseUI,confirmUI,endUI,upgradeUI,settingsUI,helpUI,archiveUI,ids,iconBtn} from './layout.js';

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
const settings={quality:'auto',zoom:'mid',size:'mid',mute:false,music:true,shake:true,vibrate:true,numbers:true,...read('settings',{})};
if(!['eco','normal','high','auto'].includes(settings.quality))settings.quality='auto';
const score=read('best',{score:0,wave:0,forms:['rifle']});
let saved=read('run',null);
if(saved&&(!saved.player||!saved.player.form||!saved.foes||!saved.loot||saved.phase==='dead'))saved=null;
const audio=new Sound(settings);
let view=null,battle=null,hud=null,mode='home',sheet='',state='idle',turn=0,model='hero',spin=0,swipe=null,lastMove=0;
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
  if(!battle||mode!=='battle'||battle.s.phase==='dead')return;
  const s=battle.s;
  if(!write('run',s)&&!storageWarned){
    storageWarned=true;hud.say('Сохранение недоступно','danger');
  }
  saved=s;saveTick=s.time;
}
function rememberForms(){
  if(!battle)return;
  const old=score.forms.length;
  score.forms=[...new Set([...score.forms,...battle.s.forms])];
  if(score.forms.length>old)write('best',score);
}
function home(){
  turn++;input.clear();state='idle';mode='home';sheet='';rolling=false;
  display(front,true);display(field,false);display(modal,false);display(loading,false);display(canvas,false);display($('markers'),false);
  $('wound').style.opacity=0;
  audio.play(false);front.className='';
  front.innerHTML=homeUI(score,saved,settings);
  if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
    for(let i=0;i<38;i++){
      let b=document.createElement('i');
      b.style.cssText='left:'+(Math.random()*100)+'%;top:'+(48+Math.random()*54)+'%;--s:'+(1+Math.random()*1.95)+'px;--d:-'+(Math.random()*7)+'s;--t:'+(3+Math.random()*4)+'s';
      $('embers').append(b);
    }
  }
  syncControls();
}
function panel(name,html){
  input.clear();sheet=name;modal.innerHTML=html;display(modal,true);audio.play(false);
  document.activeElement?.blur();
}
function close(){
  if(mode==='battle'){
    if(battle.s.phase==='dead')return;
    if(battle.s.offering){panel('upgrade',upgradeUI(battle.s));return}
    if(sheet==='pause')resume();
    else pause();
  }else {sheet='';display(modal,false)}
}
function pause(){
  if(mode!=='battle'||battle.s.phase==='dead'||battle.s.offering)return;
  persist();panel('pause',pauseUI(battle.s));
}
function resume(){
  if(!battle||battle.s.phase==='dead'||battle.s.offering)return;
  display(modal,false);sheet='';audio.play(true);input.clear();
  last=now();acc=0;requestFrame();
}
const nextPaint=()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
async function start(continuing=false){
  if(state==='loading')return;
  state='loading';const token=++turn;
  display(loading,true);
  loading.innerHTML='<div class="loading-mark">★</div><span>НА ПЕРЕДОВУЮ</span>';
  await nextPaint();
  if(token!==turn)return;
  if(!prepare()){state='idle';return}
  const g=new Battle(continuing?saved:null);
  battle=g;
  mode='battle';sheet='';display(modal,false);display(front,false);display(field,true);display(canvas,true);display($('markers'),true);
  input.clear();hud.reset();view.resize();hud.resize();view.start(g.s);
  audio.play(true);last=now();acc=0;saveTick=g.s.time;
  state='ready';persist();
  frame(0,0);
  if(g.s.offering)panel('upgrade',upgradeUI(g.s));
  display(loading,false);
  if(document.hidden)pause();
  requestFrame();
}
function doEvents(){
  for(let event of battle.fx){
    view.fx.event(event);audio.event(event);hud.event(event);
  }
  battle.fx.length=0;
}
function finish(){
  const s=battle.s;rememberForms();
  const isRecord=s.score>score.score;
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
  let real=Math.max(0,(ms-last)*.001),dt=Math.min(.117,real);last=ms;
  if(document.hidden)return;
  if(mode==='archive'){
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
  if(!prepare())return;
  model=id;lastMove=now();spin=0;swipe=null;
  mode='archive';sheet='';display(front,true);display(canvas,true);display(modal,false);display(field,false);display($('markers'),false);
  front.className='archive';front.innerHTML=archiveUI(id,score.forms);
  const drag=$('dragModel');
  drag.addEventListener('pointerdown',e=>{
    drag.setPointerCapture(e.pointerId);swipe=e.clientX;
  });
  drag.addEventListener('pointermove',e=>{
    if(swipe==null)return;
    spin+=(e.clientX-swipe)*.014;swipe=e.clientX;lastMove=now();
  });
  const up=()=>{swipe=null;lastMove=now()};
  drag.addEventListener('pointerup',up);drag.addEventListener('lostpointercapture',up);
  galleryBounds();document.fonts.ready.then(galleryBounds);last=now();requestFrame();
}
function rotate(j){archive(ids[(ids.indexOf(model)+j+ids.length)%ids.length])}
function resize(){
  if(!view)return;
  view.resize();hud.resize();galleryBounds();
  if(mode==='battle'&&sheet){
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
    case 'continue':start(true);break;
    case 'new':panel('new',confirmUI());break;
    case 'settings':panel(a,settingsUI(settings));break;
    case 'help':panel(a,helpUI());break;
    case 'back':close();break;
    case 'home':persist();home();break;
    case 'pause':pause();break;
    case 'resume':resume();break;
    case 'archive':archive();break;
    case 'jumpTo':archive(k);break;
    case 'next':rotate(1);break;
    case 'previous':rotate(-1);break;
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
  if(e.code==='Escape'||e.code==='KeyP'){
    if(sheet==='upgrade')return;
    if(sheet==='dead'||mode==='archive')home();else if(sheet)close();else pause();
  }else if(sheet==='upgrade'&&/^Digit[123]$/.test(e.code))choose(Number(e.key)-1);
  else if(mode==='archive'&&['ArrowRight','ArrowLeft'].includes(e.code))rotate(e.code==='ArrowLeft'?-1:1);
  else if(e.code==='Enter'&&mode==='home'&&!sheet&&e.target===document.body){audio.click();start(!!saved)}
});
window.addEventListener('resize',resize);
document.addEventListener('fullscreenchange',resize);
window.addEventListener('pagehide',persist);
window.addEventListener('blur',()=>{input.clear();if(!sheet&&mode==='battle')pause()});
document.addEventListener('visibilitychange',()=>{
  if(document.hidden){
    persist();if(!sheet)pause();audio.sync();
  }else{
    last=now();if(mode==='archive'||mode==='battle'&&!sheet)requestFrame();
  }
});
canvas.addEventListener('webglcontextlost',e=>{
  e.preventDefault();persist();if(!sheet)pause();
});
canvas.addEventListener('webglcontextrestored',resize);
if(!__TEST__&&'serviceWorker' in navigator&&location.protocol!=='file:'&&!window.LOCAL_ASSETS){
  window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js',{scope:'./'}).catch(()=>{}));
}
if(__TEST__){
  window.qa={get view(){return view},get battle(){return battle},get hud(){return hud},get input(){return input},
    get sheet(){return sheet},get mode(){return mode},get sound(){return audio},get settings(){return settings},
    frame,pause,resume,panel,persist,archive,choose,refresh(){battle.stats=calculate(battle.s.player);view.focus(battle.s,0,true);frame(0,0)}};
}
home();
