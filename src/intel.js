import {bound,dist2,elevation,TAU} from './field.js';
import {isChief,laneAt,WIDTH} from './front.js';
import {structures,nearHives,hiveNames,hiveLocked} from './hives.js';
import {foes} from './catalog.js';
import {depthLimit} from './boundaries.js';

// Project the tactical marks from the same transforms as the meshes. The
// opening, shield, health and timers retain different shapes without colour.
export function intelligence(s,v,ctx,u){
  const w=v.w,h=v.h,p=s.player,q=s.world.activeQuest,l=laneAt(p.x);
  const project=(e,y)=>v.project(e.x,elevation(e.x,e.z)+y,e.z);
  const seen=e=>v.near(e.x,e.z,2)&&e.z<v.camera.position.z;
  function badge(e,high,caption,color,hp=null,small=false){
    if(!seen(e))return;
    let [x,y]=project(e,high);
    const a=small?.91:1.06,fs=Math.round(u*a),rh=fs*1.56;
    if(x<2||x>w-2||y<-rh*2||y>h*.919)return;
    const inset=w<h?h*.116:Math.max(h*.185,u*6.25);
    const underMap=(w<h?x>w*.43&&x<w*.72:x>w*.37&&x<w*.63);
    const top=(underMap||x<w*.32?inset:u*2.1);
    if(y<top&&hp==null&&small)return;
    ctx.font='700 '+fs+'px Os,sans-serif';
    const width=Math.ceil(ctx.measureText(caption).width)+fs*1.1;
    // A short leader to the right keeps the mouth itself visible under the HUD.
    if(y<top+rh){
      const [ax,ay]=project(e,1.36);
      if(ay<top*.64)return;
      x=bound(x+(x>w*.72?-1:1)*(width*.55+u*2.24),width*.5+4,w-width*.5-4);
      y=top+rh;
      ctx.beginPath();ctx.moveTo(ax,Math.max(ay,top));ctx.lineTo(x,y-rh*.34);
      ctx.lineWidth=1.24;ctx.strokeStyle=color;ctx.stroke();
    }
    x=bound(x,width*.5+4,w-width*.5-4);
    x=Math.round(x);y=Math.round(y);
    const left=x-width*.5;
    ctx.fillStyle='#0e1c25ed';ctx.fillRect(left,y-rh,width,rh+(hp==null?0:4));
    ctx.fillStyle=color;ctx.fillText(caption,x,y-rh*.5-.63);
    if(hp!=null){
      ctx.fillStyle='#794136';ctx.fillRect(left+1,y,width-2,3);
      ctx.fillStyle=color;ctx.fillRect(left+1,y,(width-2)*bound(hp,0,1),3);
    }
  }
  ctx.save();ctx.textAlign='center';ctx.textBaseline='middle';
  if(q?.kind==='guard'&&!q.ready&&Math.abs(p.z-q.z)<q.r+22){
    ctx.strokeStyle='#ffde73d9';ctx.lineWidth=2.21;ctx.setLineDash([9,6]);ctx.beginPath();
    for(let i=0;i<=96;i++){
      const a=i*TAU/96,x=q.x+q.r*Math.cos(a),z=q.z+q.r*Math.sin(a);
      const xy=v.project(x,elevation(x,z)+.15,z);
      if(!i||laneAt(x)!==q.l||z>v.cz+v.radiusZ*.65)ctx.moveTo(...xy);
      else ctx.lineTo(...xy);
    }
    ctx.stroke();ctx.setLineDash([]);
  }
  for(const a of s.allies)if(a.npc&&!a.dead&&dist2(a,p)>2.61**2&&dist2(a,p)<15**2){
    const [xx,yy]=project(a,2.27);
    if(w<h&&yy>h*.685&&Math.abs(xx-w*.5)>w*.13)continue;
    const near=dist2(a,p)<6.15**2;
    badge(a,2.27,near?'!  '+a.npc:'!',q?.ready||q?.carry?'#baff8c':'#9bfaff',null,!near);
  }
  if(q?.kind==='rescue'&&!q.carry)badge(q,1.42,'✚  Раненый','#ffe268');
  const alerted=new Set();
  for(const e of s.foes){
    if(e.dead||!e.plan||isChief(e.kind)||alerted.has(e.kind)||!seen(e))continue;
    alerted.add(e.kind);if(alerted.size<=2)badge(e,e.h+e.r*2.48,'!  '+foes[e.kind].name,'#ffaf77',null,true);
  }
  for(const e of structures(s)){
    if(e.lane!==l&&e.structure!=='node'&&e.id!==p.target)continue;
    if(e.structure==='node'){
      if(e.lane===l||s.range||e.lane==null)badge(e,2.01,'Узел','#cfff87',e.hp/e.maxHp,true);
      continue;
    }
    const lock=hiveLocked(e),marked=q?.marks?.some(m=>m.uid===e.uid);
    const text=e.warn>0?'!  Выводок':e.emission>0?'!  Выход':lock?e.variant==='link'?'Разбей узлы':'Броня':e.open>0?'Ядро · '+e.open.toFixed(1)+' с':hiveNames[e.variant];
    const col=lock?'#9ee6ff':marked?'#ffde66':e.warn>0?'#ff9074':'#ffdf95';
    badge(e,2.56,(marked?'◆  ':'')+text,col,e.hp/e.maxHp);
    if(p.target===e.id||e.open>0||marked){
      const [x,y]=project(e,1.23),r=u*.92;
      ctx.beginPath();
      for(let k=0;k<4;k++){
        const a=k*TAU/4;
        ctx.moveTo(x+r*Math.sin(a-.48),y+r*Math.cos(a-.48));ctx.lineTo(x+1.35*r*Math.sin(a),y+1.35*r*Math.cos(a));ctx.lineTo(x+r*Math.sin(a+.48),y+r*Math.cos(a+.48));
      }
      ctx.lineWidth=3.6;ctx.strokeStyle='#160c14cf';ctx.stroke();ctx.lineWidth=1.63;ctx.strokeStyle=col;ctx.stroke();
    }
  }
  if(s.sortie?.id==='siege')for(const e of nearHives(s))if(e.warn>0)badge(e,2.56,'!  Разлом','#ff926c');
  if(!s.range&&s.sortie?.id!=='siege'&&Math.abs(Math.abs(p.x)-WIDTH)>3&&p.z<depthLimit(s)+6)badge({x:p.x,z:depthLimit(s)},.61,'Вперёд после победы над боссом','#ff9879',null,true);
  ctx.restore();
}

// Fit the whole caption and the arrow under the fixed UI. The arrow keeps
// pointing at the real objective even when the label has to change sides.
export function placeWaymark(x,y,w,h,u,tx,panels){
  const tail=2*u,wide=tx+1.86*u;
  const preferred=x<wide+3?1:x>w-wide-3?-1:x>w*.5?1:-1;
  const boundY=2*u+3,sign=y<h*.5?1:-1;
  let first;
  for(let j=0;j<=22;j++){
    const cy=Math.round(bound(y+sign*u*Math.ceil(j/2)*(j%2?1:-1),boundY,h-boundY));
    for(let i=0;i<2;i++){
      const flip=i?-preferred:preferred;
      const a=flip<0?wide:tail,b=flip<0?tail:wide;
      const cx=Math.round(bound(x,3+a,w-3-b));
      const left=cx-a,right=cx+b,top=cy-tail,bottom=cy+tail;
      let clear=true;
      for(const r of panels)if(left<r.right+2&&right>r.left-2&&top<r.bottom+2&&bottom>r.top-2){clear=false;break}
      if(clear)return {x:cx,y:cy,flip,left,right,top,bottom};
      first??={x:cx,y:cy,flip,left,right,top,bottom};
    }
  }
  return first;
}
