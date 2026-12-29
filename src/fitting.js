import {icon as I} from './icons.js';
import {btn,iconBtn,clock,num} from './layout.js';
import {skins,skinIds,portrait} from './wardrobe.js';
import {allowed,unlock} from './career.js';
import {baseAngle} from './studio.js';

const poses=[['walk','Посмотреть бег'],['stand','Опустить оружие'],['gun','Поднять оружие']];
const bound=(x,lo=0,hi=1)=>Math.min(hi,Math.max(lo,x));
const owns=(c,id)=>allowed(c,'skin',id);
const ownCount=c=>skinIds.filter(id=>owns(c,id)).length;
const status=(career,id)=>career.skin===id?'Надето':owns(career,id)?'Доступно':'Закрыто';
export const selection=(c,f)=>skinIds.filter(id=>f==='all'||owns(c,id)===(f==='own'));
export function cycle(c,f,key,n){
  const list=selection(c,f);
  return list[(list.indexOf(key)+list.length+n)%list.length]||key;
}
export function requirement(c,id){
  const m=unlock('skin',id);
  if(!m)return null;
  const progress=Math.min(c.stats[m.stat],m.n),format=m.stat==='seconds'?clock:String;
  return {task:m.task,percent:progress/m.n*100,count:format(progress)+' / '+format(m.n)};
}
function tiles(c,f){
  return selection(c,f).map(k=>{
    const m=skins[k],own=owns(c,k),worn=k===c.skin;
    const stamp=worn?'check':own?'':'lock';
    return btn('look/show/'+k,portrait(k)+(stamp?'<i>'+I(stamp)+'</i>':'')+'<b>'+m.name+'</b>',
      'sample'+(worn?' worn':'')+(own?'':' locked'),m.name+' · '+status(c,k));
  }).join('');
}
function selector(c){
  const n=ownCount(c);
  return [['all','Все',skinIds.length],['own','Мои',n],['locked','Закрыты',skinIds.length-n]]
    .map(([k,name,count])=>btn('look/filter/'+k,name+' <b>'+count+'</b>','')
      .replace('<button',count?'<button':'<button disabled')).join('');
}
function entry(c,id){
  const m=skins[id],hint=requirement(c,id);
  if(owns(c,id))return '<b>'+m.series+'</b><p>'+m.story+'</p>';
  return `<b>${I('lock')} ${m.series} <strong>${hint.count}</strong></b><p>${hint.task}</p><div class="goal-line"><i style="width:${hint.percent}%"></i></div>`;
}
const change=(el,name,label)=>{
  el.innerHTML=I(name);
  el.setAttribute('aria-label',label);el.title=label;
};
export function fittingUI(){
  return `<div id="closet" hidden>
    <header>${iconBtn('look/close','back','В меню')}<h2>Облики</h2><span id="owned"></span></header>
    <div id="album">
      <div id="description"></div>
      <nav id="filters" aria-label="Фильтр обликов"></nav>
      <div id="samples" class="scroll"></div>
    </div>
  </div>
  <div id="dressing">
    <div id="turntable" role="img" aria-label="Проведи по бойцу, чтобы повернуть. Сведи или разведи пальцы для изменения масштаба."><div id="standby"></div></div>
    <div id="turn-tools">
      ${iconBtn('look/zoom','nearer','Приблизить')}
      ${iconBtn('look/turn','rotate','Вид со спины')}
      ${iconBtn('look/pose','walk','Сменить позу')}
    </div>
    <div id="nameplate">
      ${iconBtn('look/prev','prev','Предыдущий облик')}
      <button type="button" data-action="look/open" id="wardrobe" aria-label="Открыть все облики"></button>
      ${iconBtn('look/next','next','Следующий облик')}
      <div id="wear"></div>
      <div id="condition" hidden></div>
    </div>
  </div>`;
}
// Browsing, including a locked item, never writes career.skin. Only Wear
// commits a choice. A previously suspended fight reads it on resume.
export function fitting(front,c,save,changed){
  const find=k=>front.querySelector('#'+k);
  const action=k=>front.querySelector('[data-action="look/'+k+'"]');
  const board=find('turntable'),album=find('samples'),name=find('wardrobe');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const look={catalog:false,id:c.skin,zoom:0,pose:0,angle:baseAngle,tilt:0,filter:'all',last:0,
    rect:null,busy:false,reduced};
  const pointers=new Map();
  let tween=null,foot=null,lastTap=-1000;
  function invalidate(){
    look.last=performance.now();
    changed();
  }
  function measure(){
    front.style.setProperty('--unlock-height',find('condition').offsetHeight+'px');
    const previous=look.rect;
    look.rect=board.getBoundingClientRect();
    if(look.catalog&&previous&&(previous.width!==look.rect.width||previous.height!==look.rect.height)){
      action('show/'+look.id)?.scrollIntoView({block:'nearest',inline:'nearest'});
    }
    invalidate();
  }
  function updateTools(){
    const zoom=look.zoom>=.52,back=Math.cos(look.angle)<0;
    change(action('zoom'),zoom?'farther':'nearer',zoom?'В полный рост':'Приблизить');
    change(action('turn'),'rotate',back?'Вид спереди':'Вид со спины');
    change(action('pose'),...poses[look.pose]);
    front.classList.toggle('detail',look.zoom>.21);
  }
  function refresh(rebuild=false,reveal=false){
    const {id,catalog,filter}=look;
    const own=owns(c,id),worn=c.skin===id;
    const tag=catalog?skins[id].series:'Облики';
    const label=`<small>${tag} <em>${num(skinIds.indexOf(id)+1)} / ${skinIds.length}</em></small><b>${skins[id].name}</b>`;
    name.innerHTML=(catalog?'':I('tiles'))+'<span aria-live="polite">'+label+'</span>';
    name.disabled=catalog;
    name.setAttribute('aria-label',catalog?skins[id].name:'Облики · '+skins[id].name+' · Открыть каталог');
    const control=find('wear');
    control.innerHTML=worn?'<span>'+I('check')+'Надето</span>':own?btn('look/wear','Надеть','take','Надеть облик «'+skins[id].name+'»'):
      catalog?'<span class="padlock">'+I('lock')+'Закрыто</span>':btn('look/open',I('lock')+'Закрыто','padlock','Как открыть облик');
    const cond=find('condition');
    cond.hidden=own||catalog;
    if(!cond.hidden){
      const h=requirement(c,id);
      cond.innerHTML='<span>'+h.task+'</span><b>'+h.count+'</b>';
    }
    front.classList.toggle('trying',!own&&!catalog);
    if(!front.classList.contains('live'))find('standby').innerHTML=portrait(id);
    if(catalog){
      find('description').innerHTML=entry(c,id);
      if(rebuild){
        find('owned').innerHTML=I('check')+ownCount(c)+' / '+skinIds.length;
        find('filters').innerHTML=selector(c);
        for(const el of find('filters').children)el.setAttribute('aria-pressed',el.dataset.action.endsWith('/'+filter));
        const top=album.scrollTop;
        album.innerHTML=tiles(c,filter);
        album.scrollTop=top;
      }
      for(const el of album.children)el.setAttribute('aria-pressed',el.dataset.action.endsWith('/'+id));
      const tile=action('show/'+id);
      if(reveal&&tile)tile.scrollIntoView({block:'nearest',inline:'nearest'});
    }
    updateTools();measure();
  }
  function stop(){
    pointers.clear();foot=null;tween=null;look.busy=false;lastTap=-1000;
  }
  function catalog(on){
    stop();look.catalog=on;look.filter='all';
    if(!on){
      look.id=c.skin;look.zoom=look.pose=look.tilt=0;look.angle=baseAngle;
    }
    front.classList.toggle('in-closet',on);
    find('closet').hidden=!on;
    refresh(true,true);
    if(!on)name.focus({preventScroll:true});
    else action('close').focus({preventScroll:true});
  }
  function move(angle,zoom,tilt){
    tween={start:performance.now(),from:[look.angle,look.zoom,look.tilt],to:[angle,zoom,tilt]};
    look.busy=true;invalidate();
    if(reduced)advance(tween.start+400);
  }
  function advance(ms){
    if(!tween)return;
    const {start,from,to}=tween;
    const t=1-(1-bound((ms-start)/318))**3;
    [look.angle,look.zoom,look.tilt]=from.map((x,i)=>x+(to[i]-x)*t);
    front.classList.toggle('detail',look.zoom>.21);
    if(t===1){tween=null;look.busy=false;look.angle%=Math.PI*2;updateTools()}
  }
  function run(k,v){
    switch(k){
      case 'open':catalog(true);break;
      case 'close':catalog(false);break;
      case 'filter':{
        if(!look.catalog||!['own','all','locked'].includes(v))return;
        const entries=selection(c,v);
        if(!entries.length)return;
        look.filter=v;
        if(!entries.includes(look.id))look.id=v==='own'?c.skin:entries[0];
        album.scrollTop=0;refresh(true,true);break;
      }
      case 'show':
        if(!look.catalog||!selection(c,look.filter).includes(v))return;
        look.id=v;refresh(false,true);break;
      case 'prev':case 'next':
        look.id=cycle(c,look.filter,look.id,k==='next'?1:-1);refresh(false,true);break;
      case 'wear':
        if(!owns(c,look.id))return;
        c.skin=look.id;
        refresh(true,false);
        if(!save()){
          const hint=find('condition');
          hint.innerHTML='<span>Облик выбран до закрытия игры. Хранилище недоступно.</span>';hint.hidden=false;
        }
        break;
      case 'turn':{
        const diff=(Math.cos(look.angle)>0?Math.PI+.138:baseAngle)-look.angle;
        move(look.angle+Math.atan2(Math.sin(diff),Math.cos(diff)),look.zoom,0);break;
      }
      case 'zoom':move(look.angle,look.zoom<.52?1:0,0);break;
      case 'pose':
        look.pose=(look.pose+2)%3;
        updateTools();move(look.pose===0?baseAngle:-.83,0,0);break;
    }
  }
  const chord=()=>{
    const [p,q]=pointers.values();
    return q?{length:Math.max(1,Math.hypot(q.x-p.x,q.y-p.y)),zoom:look.zoom}:null;
  };
  board.addEventListener('pointerdown',e=>{
    if(e.button!==0||pointers.size>=2)return;
    tween=null;look.busy=true;
    board.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId,{x:e.clientX,y:e.clientY,dx:0});
    if(pointers.size===2)for(const p of pointers.values())p.dx=100;
    foot=chord();invalidate();
  });
  board.addEventListener('pointermove',e=>{
    const p=pointers.get(e.pointerId);if(!p)return;
    const dx=e.clientX-p.x,dy=e.clientY-p.y;
    p.dx+=Math.abs(dx)+Math.abs(dy);p.x=e.clientX;p.y=e.clientY;
    if(foot)look.zoom=bound(foot.zoom+Math.log2(chord().length/foot.length)*1.43);
    else{
      look.angle+=dx*5.36/Math.min(450,look.rect.width);
      look.tilt=bound(look.tilt+dy*1.1/look.rect.height,-.218,.359);
    }
    invalidate();
  });
  function up(e){
    const p=pointers.get(e.pointerId);
    if(!p)return;
    pointers.delete(e.pointerId);foot=null;
    look.busy=!!pointers.size;
    if(!look.busy&&e.type==='pointerup'&&p.dx<7){
      const now=performance.now();
      if(now-lastTap<337){run('zoom');lastTap=-1000}
      else lastTap=now;
    }
    updateTools();invalidate();
  }
  for(const event of ['lostpointercapture','pointercancel','pointerup'])board.addEventListener(event,up);
  board.addEventListener('wheel',e=>{
    e.preventDefault();tween=null;look.busy=false;
    look.zoom=bound(look.zoom-e.deltaY*.0027);
    updateTools();invalidate();
  },{passive:false});
  refresh();
  return Object.assign(look,{run,measure,advance,stop});
}
