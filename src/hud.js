import {elevation,bound,TAU,sq} from './field.js';
import {weapons,foes,rangeOf,order} from './catalog.js';
import {lanes} from './range.js';
import {isChief,objective,region,laneAt,laneName} from './front.js';
import {$,num,fmt} from './layout.js';
import {partners,medals,anomalies,skins} from './career.js';
import {radioTime,active} from './squad.js';
import {jobs,perils,goalText} from './operations.js';
import {slowed} from './mutations.js';
import {station,raid,objectiveFor,sortieText} from './sorties.js';
import {dashDelay} from './armor.js';
import {beacon} from './ark.js';
import {icon} from './icons.js';
import {taskText,taskGoal} from './contracts.js';
import {interaction,lesson} from './field-office.js';
import {intelligence,placeWaymark} from './intel.js';
import {hiveGoal,sources} from './hives.js';
import {organs} from './symbiote.js';
import {shielded} from './wildlife.js';
const set=(id,text)=>{let el=$(id);text=String(text);if(el.textContent!==text)el.textContent=text};
function bar(id,t){$(id).style.transform='scaleX('+bound(t,0,1).toFixed(3)+')'}
export class Hud {
  constructor(view,settings,storeLesson){
    this.storeLesson=storeLesson;
    this.widgets=[...document.querySelectorAll('#game .top-left,#game .top-mid,#game .top-right,#position,#bossBar,#signal,#serviceAward,#comms,#tips,#interact,#orders,#jump,#moveStick,#aimStick')];
    // Reading layout after every shot would stall mobile WebGL. Invalidate
    // the rectangles only when the HUD changes size or the phone is rotated.
    if(typeof ResizeObserver==='function'){
      this.observer=new ResizeObserver(()=>{this.panels=null});
      for(const el of this.widgets)this.observer.observe(el);
    }
    this.v=view;this.settings=settings;this.ctx=$('markers').getContext('2d');this.resize();this.reset();
  }
  reset(){
    this.mail=[];this.readTime=0;this.dialogue=0;this.lastHud=null;this.points=[];this.damaged=0;this.hintTime=0;this.fired=false;this.stepped=false;this.quiet=0;
    for(const id of ['comms','signal','serviceAward'])set(id,'');
    $('alert').className='';$('wound').style.opacity=0;
  }
  size(){return this.v.w>this.v.h?bound(this.v.h*.021,11,20):bound(this.v.w*.031,11,20)}
  resize(){
    this.panels=null;
    let c=this.ctx.canvas,w=this.v.w,h=this.v.h;
    const d=Math.min(1.6,window.devicePixelRatio||1,Math.sqrt(1700000/(w*h)));
    c.width=Math.ceil(w*d);c.height=Math.ceil(h*d);
    this.ctx.setTransform(d,0,0,d,0,0);
  }
  event(e){
    if(e.t==='number'&&(this.settings.numbers||e.heal)){
      let list=this.points;
      const crowded=this.v.fx.crowded;
      let i=list.find(x=>x.life>(crowded?.273:.399)&&x.heal===e.heal&&
        (e.id!==undefined?x.id===e.id:sq(x.x-e.x,x.z-e.z)<.58));
      if(i){i.amount+=e.amount;i.crit||=e.crit;i.x=e.x;i.z=e.z;return}
      if(list.length>=(crowded?11:19))list.shift();
      list.push({...e,dx:Math.random()*15-7.5,life:.623});
    }
    if(e.t==='assist'&&!this.v.fx.crowded&&this.points.length<11){
      this.points.push({...e,dx:0,life:.62,amount:0});
    }
    if(e.t==='comms'){
      const b=partners[e.role];this.dialogue=3.31;
      const el=$('comms');el.style.setProperty('--voice',b.color);
      el.innerHTML=icon(b.icon)+'<div><b>'+b.name+'</b> '+e.text+'</div>';
    }
    if(e.t==='dispatch')this.say(jobs[e.id].name,'mission');
    if(e.t==='medal'){
      const m=medals.find(a=>a.id===e.id);
      this.mail.push(m.name+' · '+(m.skin?'Облик «'+skins[m.skin].name+'»':'Мутация «'+anomalies[m.mutation].name+'»'));
    }
    if(e.t==='success')this.say('Задание выполнено  +6 ★','mission');
    if(e.t==='hurt')this.damaged=.367;
    if(e.t==='notice')this.say(e.text,e.k);
    if(e.t==='sector')this.say(e.title,'sector');
    if(e.t==='silence')this.quiet=1.5;
    if(e.t==='clear'&&this.quiet<=0)this.say('Волна '+num(e.n)+' отбита','evolve');
    if(e.t==='wave'&&!e.boss)this.say('Волна '+num(e.n));
    if(e.t==='fire')this.fired=true;
  }
  say(text,cls=''){
    const a=$('alert');a.className='';a.textContent=text;
    void a.offsetWidth;a.className=cls+' visible';
  }
  sync(s,dt){
    const p=s.player,q=s.world.activeQuest;
    const context=interaction(s);
    $('game').classList.toggle('opening',!s.range&&!s.sortie&&!s.world.destroyed&&Math.abs(p.x)<4&&Math.abs(p.z)<5);
    this.quiet-=dt;
    const radio=$('orders'),u=s.unit,d=s.ops,cd=radioTime(s),j=q?null:d.job;
    const crew=s.allies.filter(active).length,down=s.allies.find(a=>a.role&&a.down);
    const call=s.range?'Мутации':cd?cd+' с':!crew?'Вызов':u.barrage>s.time?'Огонь':u.anchor?'На месте':'Отряд';
    if(this.lastHud!==call){
      this.lastHud=call;set('orderLabel',call);
      radio.ariaLabel=s.range?'Мутации на полигоне':'Приказы отряду';
      radio.classList.toggle('busy',!s.range&&cd>0);
      $('radioIcon').innerHTML=icon(s.range?'dna':!crew?'tower':'team');
    }
    radio.classList.toggle('distress',!!down);
    set('teamCount',s.range?s.tour.genes.length:down?'!':crew);
    const slow=slowed(s),armed=s.tour.genes.includes('time')&&p.focus>=3&&!(s.tour.ability.recover>s.time);
    $('game').classList.toggle('slowed',slow);
    let signal='';
    const beaconPoint=beacon(s);
    if(beaconPoint)signal=(s.range?'К маяку':'Приказ или маяк')+' · '+Math.min(100,Math.floor(beaconPoint.charge/1.82*100))+'%';
    else if(s.range)signal=armed?'Отпусти огонь':slow?'Мёртвый час':'';
    else if(d.shock>0)signal='Разряд · '+d.shock.toFixed(1)+' с';
    else if(down)signal=(down.callsign||partners[down.role].name)+' · Помоги · '+Math.ceil(down.down)+' с';
    else if(s.sortie)signal=sortieText(s);
    else if(!s.range&&s.foes.some(e=>e.kind==='ark'))signal='Ковчег · Бей по сердцу';
    else if(q)signal=taskText(q);
    else if(j)signal=goalText(j)+' · '+Math.ceil(j.until-s.time)+' с';
    else if(s.phase==='fight'&&d.threats.length)signal=d.threats.map(k=>perils[k].name).join(' + ');
    if(armed&&!s.range&&!down&&!j&&!q&&!d.shock&&!s.sortie&&!beaconPoint)signal='Отпусти огонь';
    set('signal',signal);
    $('signal').className=beaconPoint?'beacon':d.shock||down?'red':q||j?'mission':'';
    this.dialogue-=dt;
    if(this.dialogue<=0)set('comms','');
    this.readTime-=dt;
    if(this.readTime<=0){
      const mail=this.mail.shift();set('serviceAward',mail?'★  '+mail:'');
      if(mail)this.readTime=3;
    }
    set('currentHp',Math.ceil(p.hp));set('maxHp','/ '+p.maxHp);
    set('amount',s.range?s.forms.length+'/'+order.length:s.xp+'/'+s.need);
    bar('hpBar',p.hp/p.maxHp);bar('bioBar',s.range?s.forms.length/order.length:s.xp/s.need);
    set('gunName',weapons[p.form].short||weapons[p.form].name);set('gunLevel',s.range?'Сборка':'Ур. '+num(s.level));set('formCount',s.forms.length>1?'×'+s.forms.length:'');
    if(s.range){
      set('wave','ПОЛИГОН');set('waveInfo',lanes[s.range.lane]+' ›');
      bar('waveBar',s.foes.length/s.total);set('location','урона/с');set('distance',fmt(s.range.dps));
    }else{
    const lull=!sources(s).length,waiting=lull&&!s.foes.some(e=>e.lane===laneAt(p.x)&&!e.stranded);
    const left=Math.max(0,s.total-s.spawned)+s.foes.length;
    set('wave','ВОЛНА '+num(s.wave));set('waveInfo',waiting?'Затишье':s.phase==='rest'?'Отдых · '+Math.ceil(s.rest)+' с':'Врагов '+left);
    bar('waveBar',s.phase==='rest'?s.rest/(s.restSpan||5):(s.spawned-s.foes.length)/Math.max(1,s.total));
    set('location',laneAt(p.x)?laneName(laneAt(p.x)):region(p.z));set('distance',p.z>1?'−'+Math.floor(p.z)+' м':Math.max(0,Math.floor(-p.z))+' м');
    }
    for(const k of Object.keys(organs))$('mark-'+k).hidden=!p.organs[k];
    set('pts',fmt(s.range?s.range.total:s.score));set('kills',s.kills);set('combo',s.combo>=3?'×'+s.combo:'');
    const boss=s.foes.find(e=>isChief(e.kind)&&(s.range||e.lane===laneAt(p.x)));
    $('bossBar').hidden=!boss;
    if(boss){
      set('chiefName',foes[boss.kind].name);set('weak',shielded(boss)?'Разбей узлы':boss.plan?({bastion:'В сторону!',breaker:'Между линий!',matron:'Из круга!'})[boss.kind]||'Уклоняйся':boss.screen?'Щит · '+Math.ceil(boss.screen.left)+' с':boss.exposed>0?'+75% урона':'');
      $('bossBar').classList.toggle('weak',!boss.screen&&boss.exposed>0);
      $('bossBar').querySelector('i').style.transform='scaleX('+boss.hp/boss.maxHp+')';
    }
    const jump=$('jump');
    if(jump.classList.contains('dash')!==!!p.ride){
      jump.classList.toggle('dash',!!p.ride);
      jump.setAttribute('aria-label',p.ride?'Таран':'Прыжок');
      jump.querySelector('.icon').outerHTML=icon(p.ride?'fast':'jump');
    }
    jump.style.setProperty('--cd',Math.ceil(100*p.jumpCD/(p.ride?dashDelay:1.12))+'%');
    this.damaged=Math.max(0,this.damaged-dt);
    $('wound').style.opacity=String(Math.max(this.damaged*2.46,p.hp/p.maxHp<.25?.23+.16*Math.sin(s.time*5):0));
    if(p.motion>.1)this.stepped=true;
    this.hintTime+=dt;
    let hint='';
    if(s.range&&this.hintTime<7){
      hint=this.hintTime<3.5?'Смена мишени — кнопка «Полигон»':'Сборка — оружие под здоровьем';
    }
    const guide=lesson(s,context,this.fired,this.stepped,this.storeLesson);
    if(guide)hint=guide;
    if(station(s)&&s.wave===1&&this.hintTime<16)hint='Защити рацию · В круге идёт ремонт';
    if(raid(s)&&this.hintTime<12)hint='Вверх к стражам · Успей к ракете';
    if(!s.range&&s.waveTime<5&&d.threats.length)hint=perils[d.threats[s.waveTime<2.5?0:d.threats.length-1]].info;
    if(p.ride)hint='Т-34'+(s.range?'':' · '+Math.max(0,Math.ceil(p.ride.until-s.time))+' с')+' · Таран вместо прыжка';
    if(d.shock>0)hint=p.ride?'К отряду или включи таран!':'К своим или в прыжок!';
    if(armed)hint='Отпусти огонь, чтобы замедлить время';
    if(guide||context){this.dialogue=0;set('comms','')}
    if(context)hint=guide;
    set('tips',boss||this.dialogue>0?'':hint);
  }
  waypoint(s,ctx,u){
    this.waymark=null;
    const v=this.v,w=v.w,h=v.h,p=s.player;
    const signal=beacon(s);
    const fallen=!signal&&s.allies.find(u=>u.role&&u.down);
    const quest=taskGoal(s),job=signal||!fallen&&(objectiveFor(s)||quest||!s.foes.some(e=>e.kind==='ark')&&s.ops.job);
    const target=!fallen&&!job&&hiveGoal(s);
    const a=fallen||job||target||objective(s);
    const dx=a.x-p.x,dz=a.z-p.z,d=Math.hypot(dx,dz);
    const med=a.kind==='medic',cache=a.kind==='cache';
    if(!fallen&&!job&&!target&&(d>48||!med&&p.z>3||s.foes.some(e=>isChief(e.kind))&&d>17))return;
    if(fallen&&d<5||job&&d<(signal?2.8:s.sortie?5.2:quest?2.7:(job.r||1)+.33))return;
    const r=u*.798,margin=u*1.5;
    const col=job&&s.sortie&&!signal?'#93ffb0':signal?'#82ffff':fallen?'#ff9274':job?'#ffdc66':target?'#ffbe7b':cache?'#ffd167':'#98f2f1',ink='#0d2430';
    // Behind-camera projections would point in the wrong direction. Use a
    // ray from the player for off-screen points instead.
    const [sx,sy]=v.project(a.x,elevation(a.x,a.z)+2.54,a.z);
    const off=sx<margin||sx>w-margin||sy<.11*h||sy>h-margin||dz>v.distance*.52;
    if(!off&&(target||quest)&&d<15&&sy<h*.8)return;
    const angle=Math.atan2(dz*.751,dx);
    const narrow=w<h;
    let x=sx,y=sy;
    if(!narrow&&y>h*.81&&x>w*.28&&x<w*.72)y=h*.783;
    if(off){
      const rx=Math.cos(angle),ry=Math.sin(angle);
      const edge=Math.min((w*.5-margin)/(Math.abs(rx)||.001),(h*.5-margin)/(Math.abs(ry)||.001));
      x=w*.5+edge*rx;y=h*.5+edge*ry;
      if(y<h*.3){
        const padding=narrow?h*.139:Math.max(u*6.9,h*.148);
        y=Math.max(y,padding);
        if(!narrow&&x>w*.39&&x<w*.61)x=w*(dx<0?.346:.654);
      }else if(narrow&&y>h*.75)y=h*.73;
      else if(y>h*.6&&Math.abs(x/w-.5)>.257)y=h*.512;
      else if(y>h*.79)y=h*.774;
    }
    x=bound(x,(fallen||job||target?5.4:2.2)*u,w-(fallen||job||target?5.4:2.2)*u);y=bound(y,u*1.42,h-u*1.42);
    const label=target||quest?(a.label||'Цель')+' · '+Math.round(d)+' м':!fallen&&!job&&d<10?(med?'Медпункт':cache?'Оружие':'Связь'):Math.round(d)+' м';
    ctx.save();
    ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='700 '+Math.round(u*1.02)+'px Os,sans-serif';
    const tx=ctx.measureText(label).width;
    this.panels??=this.widgets.map(el=>el.getBoundingClientRect()).filter(r=>r.width&&r.height);
    const spot=this.waymark=placeWaymark(x,y,w,h,u,tx,this.panels);
    const flip=spot.flip;
    ctx.translate(spot.x,spot.y);
    const left=flip<0?-r*1.28-tx-u*.55:r*1.1;
    ctx.fillStyle='#0d232de2';ctx.fillRect(left,-r,tx+u*.69,2*r);
    ctx.fillStyle=col;ctx.fillText(label,left+tx*.5+u*.345,-.2);
    ctx.fillStyle=ink;ctx.lineWidth=1.26;ctx.strokeStyle=col;
    ctx.beginPath();ctx.moveTo(0,-r*1.31);ctx.lineTo(r*1.31,0);ctx.lineTo(0,r*1.31);ctx.lineTo(-r*1.31,0);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.fillStyle=col;
    if(job||target){ctx.beginPath();ctx.arc(0,0,r*.49,0,TAU);ctx.fill()}else if(med||fallen){
      ctx.fillRect(-r*.161,-r*.611,r*.322,r*1.222);ctx.fillRect(-r*.611,-r*.161,r*1.222,r*.322);
    }else if(cache){
      ctx.fillRect(-r*.53,-r*.31,r*1.06,r*.34);ctx.fillRect(-r*.32,0,r*.23,r*.44);
    }else{
      ctx.fillRect(-r*.36,-r*.61,r*.16,r*1.202);
      ctx.beginPath();ctx.moveTo(-r*.286,-r*.61);ctx.lineTo(r*.663,-r*.311);ctx.lineTo(-r*.286,0);ctx.closePath();ctx.fill();
    }
    if(off){
      ctx.rotate(angle);ctx.beginPath();ctx.moveTo(r*2.21,0);ctx.lineTo(r*1.38,-r*.56);ctx.lineTo(r*1.38,r*.56);ctx.closePath();ctx.strokeStyle=ink;ctx.lineWidth=2.1;ctx.stroke();ctx.fill();
    }
    ctx.restore();
  }
  draw(s,dt,input){
    const ctx=this.ctx,v=this.v,w=v.w,h=v.h,p=s.player,u=this.size();
    ctx.clearRect(0,0,w,h);
    const [hx,hy]=v.project(p.x,elevation(p.x,p.z)+p.h+(p.ride?1.96:1.154),p.z);
    const keepClear=Math.max(u*1.44,h*1.33/v.distance);
    const marker=(e,high,ally=false)=>{
      let [x,y]=v.project(e.x,elevation(e.x,e.z)+high,e.z);
      if(Math.abs(x-hx)<keepClear&&Math.abs(y-hy)<keepClear)y=hy-keepClear;
      const target=p.target===e.id;
      const size=bound(e.r*1.72,.91,2.37)*u;
      if(e.role){
        const name=partners[e.role],tag=e.down?'✚ '+Math.ceil(e.down):e.callsign||name.name;
        ctx.font='700 '+Math.round(u*.95)+'px Os,sans-serif';
        const width=ctx.measureText(tag).width+u*.75;
        ctx.fillStyle=e.down?'#8a211af4':'#10222cdf';
        ctx.fillRect(x-width/2,y-u*1.55,width,u*1.52);
        ctx.textAlign='center';ctx.fillStyle=e.down?'#fff5d0':name.color;
        ctx.fillText(tag,x,y-u*.374);
        if(!e.down)ctx.fillRect(x-width/2,y,width*bound(e.hp/e.maxHp,0,1),u*.168);
        return;
      }
      if(e.armor&&sq(e.x-p.x,e.z-p.z)>36){
        ctx.lineWidth=1.6;ctx.strokeStyle='#99bcff';
        ctx.beginPath();ctx.moveTo(x-5,y-12);ctx.lineTo(x+5,y-12);ctx.lineTo(x+4,y-6);ctx.lineTo(x,y-2);ctx.lineTo(x-4,y-6);ctx.closePath();ctx.fillStyle='#162750';ctx.fill();ctx.stroke();
      }
      if(ally){
        ctx.beginPath();ctx.moveTo(x-u*.326,y-u*.27);ctx.lineTo(x,y);ctx.lineTo(x+u*.326,y-u*.27);
        ctx.lineWidth=u*.295;ctx.strokeStyle='#22201faf';ctx.stroke();
        ctx.lineWidth=u*.146;ctx.strokeStyle='#9dedff';ctx.stroke();
      }
      if(e.hp<e.maxHp&&!isChief(e.kind)&&(!ally||e.hp/e.maxHp<.75)){
        let left=x-size,height=Math.max(2,u*.17);
        ctx.fillStyle='#1d1b19dc';ctx.fillRect(left-1,y+2,size*2+2,height+2);
        ctx.fillStyle=ally?'#84dbea':e.elite?'#ffad2b':'#ff4624';ctx.fillRect(left,y+3,size*2*(e.hp/e.maxHp),height);
      }
      if(target){
        let [a,b]=v.project(e.x,elevation(e.x,e.z)+e.h+e.r,e.z),r=u*(e.r*1.74+.67);
        for(let j=0;j<4;j++){
          let rad=j*Math.PI/2+Math.PI/4;
          ctx.beginPath();ctx.arc(a,b,r,rad-.29,rad+.29);
          ctx.lineWidth=3.6;ctx.strokeStyle='#301c11af';ctx.stroke();ctx.lineWidth=1.82;ctx.strokeStyle='#ffefb7';ctx.stroke();
        }
      }
    };
    if(input?.manual&&p.trigger){
      const dx=Math.sin(p.a),dz=Math.cos(p.a),d=rangeOf(p.form,p,s.forms);
      const [x,y]=v.project(p.x,elevation(p.x,p.z)+p.h+(p.ride?1.86:.98),p.z),[tx,ty]=v.project(p.x+d*dx,elevation(p.x,p.z)+p.h+(p.ride?1.86:.98),p.z+d*dz);
      ctx.beginPath();ctx.moveTo(x+.07*(tx-x),y+.07*(ty-y));ctx.lineTo(tx,ty);ctx.setLineDash([4,6]);ctx.strokeStyle='#ffefb69a';ctx.lineWidth=1.72;ctx.stroke();ctx.setLineDash([]);
    }
    for(let e of s.allies)if(!e.npc&&v.near(e.x,e.z))marker(e,e.down?1.72:e.h+(e.kind==='tank'?2.953:e.kind==='plane'?1.064:2.488),true);
    for(let e of s.foes){
      const y=e.fly?e.h+1.072:e.r*(e.kind==='demon'||e.kind==='titan'||e.kind==='boss'?4.884:2.59);
      if(v.near(e.x,e.z)&&e.age>.08)marker(e,y);
      if((s.range||s.total-s.spawned+s.foes.length<=3||isChief(e.kind))){
        let [x,z]=v.project(e.x,elevation(e.x,e.z)+e.h+.8,e.z);
        const boss=isChief(e.kind),wide=w>h;
        const minY=wide?h*.182:h*.13,maxY=boss?(wide?h*.826:h*.779):h*.909;
        if(x>0&&x<w&&z>minY&&z<maxY&&e.z<v.camera.position.z)continue;
        const a=Math.atan2((e.z-p.z)*.751,e.x-p.x);
        const half=(Math.sin(a)<0?h/2-minY:maxY-h/2);
        const t=Math.min((w/2-19)/(Math.abs(Math.cos(a))||.001),half/(Math.abs(Math.sin(a))||.001));
        ctx.save();ctx.translate(w/2+t*Math.cos(a),h/2+t*Math.sin(a));ctx.rotate(a);
        if(boss){
          ctx.beginPath();ctx.arc(0,0,u*1.173,0,TAU);ctx.fillStyle='#20141ce8';ctx.fill();
          ctx.strokeStyle='#ffcc8c';ctx.lineWidth=1.29;ctx.stroke();
        }
        ctx.beginPath();ctx.moveTo(9,0);ctx.lineTo(-6,-7);ctx.lineTo(-6,7);ctx.closePath();ctx.fillStyle='#ff5527';ctx.fill();ctx.strokeStyle='#421209';ctx.lineWidth=1.33;ctx.stroke();ctx.restore();
      }
    }
    // Telegraph remains visible across a trench or a sharp change of elevation.
    for(let st of s.strikes){
      if(st.source===-4||!v.near(st.x,st.z,st.r+2)||st.z>v.camera.position.z)continue;
      const [x,y]=v.project(st.x,elevation(st.x,st.z)+.1,st.z);
      let r=Math.max(1,v.project(st.x+st.r,elevation(st.x,st.z)+.1,st.z)[0]-x);
      const friendly=st.source===-2,sonic=st.source===-3;
      if(friendly)ctx.setLineDash([8,6]);
      ctx.beginPath();ctx.ellipse(x,y,r,r*.79,0,0,TAU);
      ctx.lineWidth=friendly?1.65:2.08;ctx.strokeStyle=friendly?'#9efbff':sonic?'#ff48b9':'#f43a25';ctx.stroke();
      if(friendly)ctx.setLineDash([]);
      else{
        ctx.fillStyle=sonic?'#fa128120':'#fc42172b';ctx.fill();
        if(st.life<.32){
          ctx.fillStyle='#ffebca';ctx.fillRect(x-1,y-u*.65,2,u*.87);ctx.fillRect(x-1,y+u*.46,2,2);
        }
      }
    }
    intelligence(s,v,ctx,u);
    if(!s.range||beacon(s))this.waypoint(s,ctx,u);
    ctx.textAlign='center';
    const busy=v.fx.crowded,labels=[];
    for(let i=this.points.length-1;i>=0;i--){
      const n=this.points[i],f=n.life/.623;
      if((n.life-=dt)<=0){this.points.splice(i,1);continue}
      let [x,y]=v.project(n.x,elevation(n.x,n.z)+(n.h||0)+1.73,n.z);
      x+=n.dx;y-=(1-f)*u*2.64;
      if(Math.abs(x-hx)<keepClear&&Math.abs(y-hy)<keepClear)y=hy-keepClear-.54*u;
      if(y<0||x<0||x>w||y>h)continue;
      if(busy&&!n.heal){
        if(labels.some(label=>Math.abs(label.x-x)<u*2.7&&Math.abs(label.y-y)<u*1.318))continue;
        labels.push({x,y});
      }
      ctx.font='700 '+Math.round(u*(n.crit?(busy?1.163:1.396):busy?1.026:1.135))+'px Os,sans-serif';
      ctx.globalAlpha=Math.min(1,3*f);ctx.fillStyle=n.role?partners[n.role].color:n.heal?'#b1ff5d':n.crit?'#ffd442':'#fff2db';ctx.strokeStyle='#251716cd';ctx.lineWidth=2.97;
      let txt=n.role?partners[n.role].name+' +1':(n.heal?'+':'')+n.amount;ctx.strokeText(txt,x,y);ctx.fillText(txt,x,y);
    }
    ctx.globalAlpha=1;
  }
}
