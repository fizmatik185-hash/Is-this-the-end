import {icon as I} from './icons.js';
import {iconBtn,btn,primary,fmt} from './layout.js';
import {indexAt,getBand,recordOf,objective,survivors,bossDepth,medic,guardians as chiefs,isChief,road,railZ,region,randomSource,WIDTH,REAR} from './front.js';
import {foes} from './catalog.js';
import {TAU,bound} from './field.js';

import {sorties,sortieText,station,objectiveFor} from './sorties.js';
import {jobs,goalText} from './operations.js';
const ink='#182f3c',blue='#195873',red='#b62d20',brown='#755d3a',paper='#efe2c0';
const distance=(p,u)=>Math.round(Math.hypot(u.x-p.x,u.z-p.z));
export function chartUI(s){
  const j=s.ops.job;
  const f=s.front,p=s.player,a=objective(s),chief=s.foes.find(e=>isChief(e.kind));
  const enemy=chief?chief.kind:chiefs[f.gate%chiefs.length];
  const remaining=chief?distance(p,chief):Math.max(0,Math.ceil(bossDepth(f.gate)+p.z));
  const line=(symbol,title,metres,hint)=>'<div class="dispatch">'+I(symbol)+'<div><b>'+title+'</b><em>'+metres+' м</em><small>'+hint+'</small></div></div>';
  const med=a.kind==='medic';
  const hint=med?'Полное лечение':a.kind==='radio'?'Выживших '+survivors(s,a.i)+' · Вызов авиации':'Связи нет · Забрать оружие';
  const enemyText=chief?'В бою · Уязвим после залпа':remaining?'Следующий рубеж':'Ждёт на рубеже';
  return `<article class="atlas">
    <div class="sheet"><canvas id="chart" role="img" aria-label="Линия фронта. Красная звезда — боец, треугольники — противники, синие точки — союзники"></canvas>
      <div class="map-keys">${iconBtn('chart/-1','prev','К блокпосту')}${iconBtn('chart/0','cross','К бойцу')}${iconBtn('chart/1','next','Вперёд')}</div>
    </div>
    <div class="report"><header><div><div class="eyebrow">Карта фронта</div><h2>${region(p.z)}</h2></div>${iconBtn('back','close','Закрыть')}</header>
    <section>
      ${line(med?'health':a.kind==='radio'?'tower':'gun',a.label,distance(p,a),hint)}
      ${line('kill',foes[enemy].name,remaining,enemyText)}
      ${s.sortie?line(sorties[s.sortie.id].icon,sorties[s.sortie.id].name,distance(p,s.sortie),sortieText(s)):j?line(jobs[j.id].icon,jobs[j.id].name,distance(p,j),goalText(j)+' · '+Math.ceil(j.until-s.time)+' с'):med?line('ground','Передовая',Math.max(0,Math.round(p.z)),'Выше по карте · К разлому'):line('health','Медпункт',distance(p,medic),f.medWave===s.wave?'Закрыт до следующей волны':'Внизу карты · У шлагбаума')}
    </section>
    <div class="logbook"><span>Рубеж <b>${fmt(f.best)} м</b></span><span>Посты <b>${f.posts}</b></span><span>Боссы <b>${s.bosses}</b></span></div>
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
  const p=s.player,f=s.front,px=Math.min(W/98,H/112),sz=bound(Math.min(W/29,H/24),11,20);
  const base=Math.min(REAR+8-H*.5/px,p.z-9),topLimit=Math.min(-f.best-51,-bossDepth(f.gate)-18);
  const min=base<REAR+8-H*.5/px-1?-Math.ceil((REAR+8-H*.5/px-base)/60):0,max=Math.max(0,Math.ceil((base-topLimit)/60));
  page=bound(page,min,max);
  const z0=Math.max(topLimit,Math.min(REAR+8-H*.5/px,base-page*60)),x0=W*.5;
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
  c.fillStyle='#99825420';c.fillRect(0,0,X(-WIDTH),H);c.fillRect(X(WIDTH),0,W,H);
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
  const startBand=indexAt(endZ),endBand=indexAt(startZ);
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
      }else if(u.kind==='pine'||u.kind==='birch')spot(0,0,h*3,'#67805960','#49645194');
      else if(u.kind==='bunker')spot(0,0,h,ink,paper,1.2);
      else{c.fillStyle=u.kind==='wreck'?'#704736':u.kind==='spine'?'#992b1a':ink;c.fillRect(-h*.67,-h,h*1.34,h*2)}
      c.restore();
    }
    if(!b.post)continue;
    const u=b.post,x=X(u.x),y=Y(u.z),side=Math.sign(u.x),spent=recordOf(s,i).used;
    const alive=survivors(s,i),col=spent?'#83755f':alive?blue:brown;
    spot(x,y,sz*.627,paper,col,1.63);
    c.fillStyle=col;c.fillRect(x-sz*.31,y-sz*.31,sz*.62,sz*.62);
    const tx=X(side*16);
    path([[x,y],[tx-side*3,y+sz*.28]],col,1.52);
    const name='Пост '+u.number+(spent?' ✓':alive?'':' ×');
    if(y>0&&y<H)text(name,tx,bound(y+sz*.28,sz*1.29,H-sz*1.23),spent?col:paper,.99,side<0?'right':'left',spent?paper:col,'Os');
  }
  if(Y(REAR)<H+5){
    const y=Y(REAR);
    path([[X(-WIDTH),y],[X(WIDTH),y]],ink,px*1.85);
    c.setLineDash([px*2,px*2]);path([[X(-WIDTH),y],[X(WIDTH),y]],paper,px*1.84);c.setLineDash([]);
    text('БЛОКПОСТ',X(-7),y-sz,ink,.91,'right',true,'Os');
    const x=X(medic.x),yy=Y(medic.z);
    path([[x-sz*.44,yy],[x+sz*.44,yy]],red,sz*.37);path([[x,yy-sz*.44],[x,yy+sz*.44]],red,sz*.37);
  }
  for(let k=Math.max(0,Math.floor((-endZ-56)/80));k<=(-startZ-56)/80;k++){
    const y=Y(-bossDepth(k));
    c.setLineDash([6,5]);path([[0,y],[W,y]],k<f.gate?brown:red,1.42);c.setLineDash([]);
    if(k>=f.gate)text(foes[chiefs[k%chiefs.length]].name.toUpperCase(),X(6.4),bound(y,sz*1.36,H-sz*1.41),paper,.88,'left',red,'Os');
  }
  for(let u of s.allies)if(!u.dead&&u.kind!=='plane')spot(X(u.x),Y(u.z),u.kind==='tank'?sz*.353:sz*.206,blue,paper,.736);
  for(let u of s.foes){
    const x=X(u.x),y=Y(u.z),r=sz*(isChief(u.kind)?.81:.328);
    path([[x-r,y-r*.81],[x+r,y-r*.81],[x,y+r]],paper,1,red);
  }
  if(s.ops.job||s.sortie){
    const j=s.ops.job||s.sortie,xx=X(j.x),yy=Y(j.z);
    spot(xx,yy,sz*.78,s.sortie?'#77efa9':'#ffcf66',ink,1.6);
    text('!',xx,yy,ink,.99,'center',false,'Os');
  }
  const x=X(p.x),y=Y(p.z),r=sz*1.03;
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
  text('С',sz*1.89,sz*1.63,ink,1,'center');
  path([[sz*1.89,sz*2.18],[sz*1.43,sz*3.49],[sz*1.89,sz*3.16],[sz*2.35,sz*3.49]],ink,1.01,red);
  text('10 м',14,H-23,ink,.87,'left',true);
  path([[14,H-17],[14,H-13],[14+10*px,H-13],[14+10*px,H-17]],ink,1.7);
  return page;
}
