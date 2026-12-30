import {icon as I} from './icons.js';
import {iconBtn,primary,fmt} from './layout.js';
import {indexAt,getBand,recordOf,objective,survivors,bossDepth,lineDepth,medic,isChief,road,railZ,region,randomSource,WIDTH,REAR,
  EDGE,SIDE,laneAt,laneName,laneGate,gateKind,zoneKey,SPAN} from './front.js';
import {sites,sectorClear,hiveGoal,gatePit,siegeSources} from './hives.js';
import {fortAt} from './outposts.js';
import {progressFor,section,SECTION,depthLimit} from './boundaries.js';
import {taskGoal,taskText,details,orders,payouts} from './contracts.js';
import {foes} from './catalog.js';
import {TAU,bound} from './field.js';
import {sorties,sortieText,objectiveFor} from './sorties.js';
import {jobs,goalText} from './operations.js';

const ink='#182f3c',blue='#195873',red='#b62d20',brown='#755d3a',paper='#efe2c0';
const distance=(p,u)=>Math.round(Math.hypot(u.x-p.x,u.z-p.z));
const hardware=(s,l)=>{
  const t=progressFor(s,l);
  const hint=t.ready?'Кусачки получены':'Убито '+t.where;
  const count=t.n+'/'+t.need+(t.ready?'':' · ещё '+t.remaining);
  return '<div style="--tint:'+t.color+'">'+I(t.ready?'check':t.stat)+'<b>'+t.target+'</b><small>'+hint+'</small><em>'+count+'</em></div>';
};
export function chartUI(s){
  const q=s.world.activeQuest,j=q?null:s.ops.job,p=s.player,f=s.front,l=laneAt(p.x),a=objective(s);
  const sleeper=s.world.dormant[l],chief=s.foes.find(e=>isChief(e.kind)&&e.lane===l)??sleeper;
  const pit=gatePit(s,l),enemy=chief?.kind||pit.kind,task=taskGoal(s),next=hiveGoal(s);
  const line=(symbol,title,metres,hint)=>'<div class="dispatch">'+I(symbol)+'<div><b>'+title+'</b><em>'+metres+' м</em><small>'+hint+'</small></div></div>';
  let report='';
  if(q){
    report+=line(orders[q.kind].icon,orders[q.kind].title,distance(p,task||q),taskText(q)+' · '+q.issuer+'<br>'+details(q)+'<br>6 ★ и награда на выбор · '+payouts(s,q).map(o=>o.title).join(' / '));
  }else if(s.sortie){
    report+=line(sorties[s.sortie.id].icon,sorties[s.sortie.id].name,distance(p,objectiveFor(s)||s.sortie),sortieText(s));
  }else if(j)report+=line(jobs[j.id].icon,jobs[j.id].name,distance(p,j),goalText(j)+' · '+Math.ceil(j.until-s.time)+' с');
  if(next&&next.kind!=='chief'){
    const hint=next.variant==='link'||next.kind==='node'?'Оборви связь с ядром':next.variant==='shell'?'Стреляй после выхода жуков':next.variant==='sky'?'Выпускает летучих':'Бей по светящемуся ядру';
    report+=line('nest',next.label,distance(p,next),hint);
  }
  if(s.sortie?.id!=='siege'){
    report+=line('kill',foes[enemy].name,distance(p,chief||pit),chief?sleeper===chief?'Босс остался на прежней позиции':'Босс в бою':'Логово · Глубина '+bossDepth(pit.gate)+' м');
    if(!l)report+=line(a.kind==='medic'?'health':a.kind==='radio'?'tower':'gun',a.label,distance(p,a),
      a.kind==='medic'?'Лечение у шлагбаума':a.kind==='radio'?'Выживших '+survivors(s,a.i)+' · Вызов авиации':'Связи нет · Забери оружие');
  }
  return `<article class="atlas">
    <div class="sheet"><canvas id="chart" role="img" aria-label="Карта трёх фронтов. Звезда — боец, красные шестигранники — ульи, синие квадраты — посты, зелёные участки зачищены"></canvas>
      <div class="map-keys">${iconBtn('chart/-1','prev','К блокпосту')}${iconBtn('chart/0','cross','К бойцу')}${iconBtn('chart/1','next','Вперёд')}</div>
    </div>
    <div class="report"><header><div><div class="eyebrow">Карта фронта · ${laneName(l)}</div><h2>${l?laneName(l):region(p.z)}</h2></div>${iconBtn('back','close','Закрыть')}</header>
    ${s.sortie?'':'<div class="hardware">'+hardware(s,-1)+hardware(s,1)+'</div>'}
    <section class="scroll">${report}
      <div class="map-notes">${I('nest')} Красные ульи активны. Зелёные участки зачищены. Синим отмечены свои, жёлтым — цель задания.${s.sortie?'':'<p>Слева медная ограда, справа железная. Удерживай «Прорезать» у ограды. Убийства героя и отряда копятся между боями.</p><p>Зачистка и проходы действуют один забег, кусачки и улучшения штаба остаются навсегда.</p>'}</div>
    </section>
    <div class="logbook"><span>Рубеж <b>${fmt(f.best)} м</b></span><span>Ульи <b>${s.world.destroyed}</b></span><span>Боссы <b>${s.bosses}</b></span></div>
    ${primary('resume','К бою')}
    </div></article>`;
}
// All marks are made from the same immutable bands and saved garrisons as the
// battle. A map redraw never advances the battlefield random generator.
export function drawChart(s,page=0){
  const el=document.getElementById('chart');if(!el)return;
  const W=el.clientWidth,H=el.clientHeight;
  if(!W||!H)return;
  const d=Math.min(2,Math.max(1.38,window.devicePixelRatio||1));
  el.width=Math.floor(W*d);el.height=Math.floor(H*d);
  const c=el.getContext('2d',{alpha:false});c.scale(d,d);
  const p=s.player,f=s.front,px=Math.min(W/(s.sortie?88:141),H/118),sz=bound(Math.min(W/29,H/25),10,18);
  const fronts=s.sortie?[0]:[-1,0,1];
  const base=Math.min(REAR+12-H*.5/px,p.z-9),topLimit=Math.min(-f.best-51,...fronts.map(l=>-bossDepth(laneGate(s,l))-18));
  const min=base<REAR+12-H*.5/px-1?-Math.ceil((REAR+12-H*.5/px-base)/60):0,max=Math.max(0,Math.ceil((base-topLimit)/60));
  page=bound(page,min,max);
  const z0=Math.max(topLimit,Math.min(REAR+12-H*.5/px,base-page*60)),x0=W*.5;
  const X=x=>x0+px*x,Y=z=>H*.5+(z-z0)*px;
  const startZ=z0-H*.5/px,endZ=z0+H*.5/px;
  const steps=document.querySelectorAll('.map-keys button');
  steps[0].disabled=page<=min;steps[1].disabled=page===0;steps[2].disabled=page>=max;
  const path=(points,color,width=1,fill=null)=>{
    c.beginPath();
    for(let [x,y] of points)c.lineTo(x,y);
    if(fill){c.closePath();c.fillStyle=fill;c.fill()}
    if(color){c.strokeStyle=color;c.lineWidth=width;c.stroke()}
  };
  const text=(s,x,y,color,size=1,align='left',box=false,font='Mono')=>{
    c.font=(font==='Os'?'700 ':'600 ')+Math.round(sz*size)+'px '+font+',sans-serif';
    c.textAlign=align;c.textBaseline='middle';
    const width=c.measureText(s).width;
    if(box){
      const dx=align==='left'?x:align==='right'?x-width:x-width*.5;
      c.fillStyle=box===true?paper:box;c.fillRect(dx-4,y-sz*.74*size,width+8,sz*1.48*size);
    }
    c.fillStyle=color;c.fillText(s,x,y+.4);
  };
  const spot=(x,y,r,col,line,w=1)=>{
    c.beginPath();c.arc(x,y,r,0,TAU);
    if(col){c.fillStyle=col;c.fill()}if(line){c.lineWidth=w;c.strokeStyle=line;c.stroke()}
  };
  const rnd=randomSource(36151);
  c.fillStyle=paper;c.fillRect(0,0,W,H);
  c.fillStyle='#b0c09a';c.fillRect(0,0,X(-WIDTH),H);
  c.fillStyle='#afd1d9';c.fillRect(X(WIDTH),0,W,H);
  const startBand=indexAt(endZ),endBand=indexAt(startZ);
  for(const l of fronts)for(let i=Math.max(0,startBand);i<=endBand;i++){
    if(s.sortie?.id==='siege'||!sectorClear(s,l,i))continue;
    const y=Y(-i*SPAN-SPAN/2),x=X(l?l<0?-EDGE:WIDTH:-WIDTH),width=px*(l?EDGE-WIDTH:WIDTH*2);
    c.fillStyle='#5caf7099';c.fillRect(x,y,width,SPAN*px);
    text('ЧИСТО',x+width*.5,y+sz*.9,'#104e37',.82,'center',false,'Os');
  }
  // Contour lines on the far side of the margins, a fold, coordinate grid.
  for(let side of [-1,1])for(let r=0;r<5;r++){
    const a=[];
    for(let y=0;y<=H+8;y+=6){
      const u=y-z0*px;
      let x=X(side*(34+r*5+Math.sin(.03*u+side)*3.5+Math.cos(.059*u)*1.5+Math.sin(.017*u+r)*1.3));
      a.push([x,y]);
    }
    path(a,'#9173463a',.86);
  }
  for(let x=-Math.ceil(W/px/20)*10;x<W/px/2;x+=10)path([[X(x),0],[X(x),H]],'#41626b33',.86);
  for(let z=Math.floor(startZ/10)*10;z<endZ+1;z+=10){
    path([[0,Y(z)],[W,Y(z)]],'#41626b38',.86);
    if(z%20===0&&Y(z)>48&&Y(z)<H-16)text(z>0?'−'+z:String(-z),W-9,Y(z)-sz*.57,'#635641b5',.78,'right');
  }
  const lanes=[];
  for(let z=startZ-1;z<=Math.min(REAR,endZ+2);z+=1.1)lanes.push([X(road(z)),Y(z)]);
  path(lanes,'#64513192',px*2.61);
  path(lanes,'#f6e7c2',px*1.68);
  if(Y(-45)>-px*11&&Y(-45)<H+px*11){
    path([[X(-WIDTH),Y(railZ(-WIDTH))],[X(WIDTH),Y(railZ(WIDTH))]],ink,px*1.36);
    c.setLineDash([px*2,px*2]);path([[X(-WIDTH),Y(railZ(-WIDTH))],[X(WIDTH),Y(railZ(WIDTH))]],paper,px*.8);c.setLineDash([]);
  }
  for(let i=startBand;i<=endBand;i++){
    const b=getBand(i);
    for(const o of b.pools||[])spot(X(o.x),Y(o.z),px*o.r,o.kind==='ice'?'#4a94b782':'#46562165','#344f354a');
    for(let [x,z,r] of b.craters)spot(X(x),Y(z),r*px*.76,'#503a2834','#66402449');
    for(let q of b.segments){
      const x=X(q.x),y=Y(q.z),a=[[x,y],[x+q.dx*q.len*px,y+q.dz*q.len*px]];
      path(a,brown,px*1.81);
      path(a,paper,px*.72);
    }
    for(let u of b.obstacles){
      const h=u.r*px;
      c.save();c.translate(X(u.x),Y(u.z));c.rotate(-u.yaw);
      if(u.kind==='sacks')path([[-h,0],[h,0]],ink,px*.92);
      else if(u.kind==='hedgehog'||u.kind==='rib'){
        path([[-h,-h],[h,h]],brown,1.36);path([[h,-h],[-h,h]],brown,1.36);
      }else if(['pine','birch','palm','pandan','tree'].includes(u.kind))spot(0,0,h*3,'#67805960','#49645194');
      else if(u.kind==='bunker')spot(0,0,h,ink,paper,1.2);
      else{c.fillStyle=u.kind==='wreck'?'#704736':u.kind==='spine'?'#992b1a':ink;c.fillRect(-h*.67,-h,h*1.34,h*2)}
      c.restore();
    }
    for(const l of fronts){
      const u=fortAt(l,i);if(!u)continue;
      const key=zoneKey(s.world,l,i),saved=s.world.posts[key],x=X(u.x),y=Y(u.z);
      const intact=saved?saved.npc>0:u.count>0,used=!l&&recordOf(s,i).used;
      const col=saved?.secured?'#17794a':intact?blue:brown;
      const r=sz*.5;
      c.fillStyle=col;c.strokeStyle=paper;c.lineWidth=1.1;
      c.fillRect(x-r,y-r,r*2,r*2);c.strokeRect(x-r,y-r,r*2,r*2);
      text(!intact?'×':used?'✓':'+',x,y, '#fff7e5',.87,'center',false,'Os');
      if(!l&&i>0)text(u.number,x+sz*Math.sign(x-W*.5)*1.63,y,col,.8,'center',paper);
    }
  }
  const w=s.world;
  if(!s.sortie)for(const l of [-1,1]){
    const col=l<0?'#a75e25':'#355b7f',x=X(l*WIDTH);
    for(let z=Math.round(startZ/SECTION)*SECTION;z<Math.min(REAR,endZ)+SECTION/2;z+=SECTION){
      const a=Y(z-SECTION/2),b=Y(Math.min(z+SECTION/2,REAR));
      if(w.cuts[section(w,l,z).id]){
        path([[x-5,Y(z)],[x+5,Y(z)]],'#239467',4.25);
        path([[x-5,Y(z)],[x+5,Y(z)]],'#eaffc1',1.48);continue;
      }
      path([[x,a],[x,b]],col,2.55);
      path([[x-2.63,a],[x+2.63,a]],col,1.62);
    }
  }
  if(Y(REAR)<H+5){
    const y=Y(REAR);
    path([[X(-EDGE),y],[X(EDGE),y]],ink,px*1.85);
    c.setLineDash([px*2,px*2]);path([[X(-EDGE),y],[X(EDGE),y]],paper,px*1.84);c.setLineDash([]);
    text('БЛОКПОСТ',X(-5),y-sz,ink,.86,'right',true,'Os');
  }
  const markHive=h=>{
    const x=X(h.x),y=Y(h.z),r=sz*.619;
    if(h.dead){
      spot(x,y,r,'#ebe3ce','#537c5d',1.26);
      path([[x-r*.46,y],[x-r*.1,y+r*.41],[x+r*.63,y-r*.47]],'#316141',1.63);
      return;
    }
    const marked=w.activeQuest?.marks?.some(m=>m.uid===h.uid);
    if(marked)spot(x,y,r*1.53,'#ffe15b',ink,1.35);
    const points=Array.from({length:6},(_,k)=>[x+Math.sin(k*TAU/6)*r,y+Math.cos(k*TAU/6)*r]);
    path(points,paper,1.15,red);spot(x,y,r*.32,'#ffcf54');
    if(h.variant==='link')for(const n of h.nodes)if(!n.dead){
      path([[X(n.x),Y(n.z)],[x,y]],red,1.52);spot(X(n.x),Y(n.z),r*.41,red,paper,.8);
    }
  };
  if(s.sortie?.id==='siege')siegeSources(s).forEach(markHive);
  else for(const l of fronts){
    const k=w.block[l]??laneGate(s,l),pit=gatePit(s,l);
    const limit=depthLimit(s),y=Y(limit);
    const x1=X(l===0?-WIDTH:l<0?-EDGE:WIDTH),x2=X(l===0?WIDTH:l<0?-WIDTH:EDGE);
    c.setLineDash([6,4]);path([[x1,y],[x2,y]],red,1.66);c.setLineDash([]);
    if(y>sz*2.92&&y<H&&-lineDepth(k)===limit){
      const label=foes[gateKind(s,l,k)].name.toUpperCase();
      text(label,(x1+x2)*.5,y-sz*.81,paper,l?.79:.86,'center',red,'Os');
    }
    spot(X(pit.x),Y(pit.z),sz*.58,red,paper,1.15);
    text('!',X(pit.x),Y(pit.z),paper,.735,'center',false,'Os');
    for(let i=Math.max(0,startBand);i<=endBand;i++)sites(s,l,i,false).forEach(markHive);
  }
  for(let u of s.allies)if(!u.dead&&u.kind!=='plane')spot(X(u.x),Y(u.z),u.kind==='tank'?sz*.353:sz*.206,blue,paper,.736);
  const enemies=[...s.foes];
  for(let i=Math.max(-1,startBand);i<=endBand;i++)if(w.sleep[i])enemies.push(...w.sleep[i]);
  for(const u of enemies){
    const x=X(u.x),y=Y(u.z),r=sz*(isChief(u.kind)?.81:.328);
    path([[x-r,y-r*.81],[x+r,y-r*.81],[x,y+r]],paper,1,red);
  }
  const q=w.activeQuest,j=taskGoal(s)||s.ops.job||objectiveFor(s)||s.sortie;
  if(q?.kind==='guard'&&!q.ready){
    c.setLineDash([5,3]);spot(X(q.x),Y(q.z),q.r*px,'#ffc43c26','#a97106',2.1);c.setLineDash([]);
  }
  if(j&&(!q?.marks||q.ready)){
    const xx=X(j.x),yy=Y(j.z);
    spot(xx,yy,sz*.78,s.sortie?'#77efa9':'#ffcf66',ink,1.6);
    text('!',xx,yy,ink,.99,'center',false,'Os');
  }
  const target=j||hiveGoal(s);
  if(target){
    const u=X(target.x),v=Y(target.z),a=X(p.x),b=Y(p.z),d=Math.hypot(u-a,v-b);
    if(d>sz*2.4){
      c.setLineDash([sz*.33,sz*.27]);
      path([[a,b],[u,v]],ink,1.7);c.setLineDash([]);
      const t=Math.atan2(v-b,u-a),r=sz*.65;
      c.save();c.translate(a+.57*(u-a),b+.57*(v-b));c.rotate(t);
      path([[r,0],[-r*.62,r*.6],[-r*.62,-r*.6]],ink,1.1,'#ffce44');c.restore();
    }
  }
  const x=X(p.x),y=Y(p.z),r=sz*.873;
  spot(x,y,r*1.23,paper,red,1.6);
  const star=[];
  for(let j=0;j<10;j++){
    const a=j*TAU/10,d=j%2===0?r:r*.442;
    star.push([x+d*Math.sin(a),y-d*Math.cos(a)]);
  }
  path(star,red,.91,red);
  c.fillStyle='#5739142a';
  for(let j=0;j<4903;j++)c.fillRect(W*rnd(),H*rnd(),rnd()*2.1,rnd());
  c.fillStyle='#5c463312';c.fillRect(0,H*.5-2,W,6);c.fillStyle='#fffde02f';c.fillRect(0,H*.5+3,W,2);
  c.strokeStyle=ink;c.lineWidth=1.5;c.strokeRect(4,4,W-8,H-8);
  for(const l of fronts){
    text(laneName(l).toUpperCase(),X(l*SIDE),sz*1.37,paper,.876,'center',l<0?'#345738':l>0?'#2b5874':ink,'Os');
  }
  text('10 м',14,H-23,ink,.87,'left',true);
  path([[14,H-17],[14,H-13],[14+10*px,H-13],[14+10*px,H-17]],ink,1.7);
  return page;
}
