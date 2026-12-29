import {elevation,bound,TAU,sq} from './field.js';
import {weapons} from './catalog.js';
import {$,num,fmt} from './layout.js';
const set=(id,text)=>{let el=$(id);text=String(text);if(el.textContent!==text)el.textContent=text};
function bar(id,t){$(id).style.transform='scaleX('+bound(t,0,1).toFixed(3)+')'}
export class Hud {
  constructor(view,settings){
    this.v=view;this.settings=settings;this.ctx=$('markers').getContext('2d');this.resize();this.reset();
  }
  reset(){
    this.points=[];this.damaged=0;this.hintTime=0;this.fired=false;this.stepped=false;this.guided=false;
    $('alert').className='';$('wound').style.opacity=0;
  }
  size(){return this.v.w>this.v.h?bound(this.v.h*.021,11,20):bound(this.v.w*.031,11,20)}
  resize(){
    let c=this.ctx.canvas,w=this.v.w,h=this.v.h;
    const d=Math.min(1.6,window.devicePixelRatio||1,Math.sqrt(1700000/(w*h)));
    c.width=Math.ceil(w*d);c.height=Math.ceil(h*d);
    this.ctx.setTransform(d,0,0,d,0,0);
  }
  event(e){
    if(e.t==='number'&&(this.settings.numbers||e.heal)){
      let list=this.points;
      if(list.length>=26)list.shift();
      let i=list.find(x=>x.life>.482&&x.heal===e.heal&&sq(x.x-e.x,x.z-e.z)<.58);
      if(i){i.amount+=e.amount;i.crit||=e.crit;return}
      list.push({...e,dx:Math.random()*20-10,life:.623});
    }
    if(e.t==='hurt')this.damaged=.367;
    if(e.t==='notice')this.say(e.text,e.k);
    if(e.t==='clear')this.say('Волна '+num(e.n)+' отбита','evolve');
    if(e.t==='wave'&&!e.boss)this.say('Волна '+num(e.n));
    if(e.t==='fire')this.fired=true;
  }
  say(text,cls=''){
    const a=$('alert');a.className='';a.textContent=text;
    void a.offsetWidth;a.className=cls+' visible';
  }
  sync(s,dt){
    const p=s.player;
    set('currentHp',Math.ceil(p.hp));set('maxHp','/ '+p.maxHp);
    set('amount',s.xp+'/'+s.need);
    bar('hpBar',p.hp/p.maxHp);bar('bioBar',s.xp/s.need);
    set('gunName',weapons[p.form].short||weapons[p.form].name);set('gunLevel','Ур. '+num(s.level));
    set('wave','ВОЛНА '+num(s.wave));set('waveInfo',s.phase==='rest'?'Отдых · '+Math.ceil(s.rest)+' с':'Врагов '+(s.total-s.spawned+s.foes.length));
    bar('waveBar',s.phase==='rest'?s.rest/5:(s.spawned-s.foes.length)/s.total);
    set('pts',fmt(s.score));set('kills',s.kills);set('combo',s.combo>=3?'×'+s.combo:'');
    let boss=s.foes.find(e=>e.kind==='boss');
    $('bossBar').hidden=!boss;if(boss)$('bossBar').querySelector('i').style.transform='scaleX('+boss.hp/boss.maxHp+')';
    $('jump').style.setProperty('--cd',Math.ceil(100*p.jumpCD/1.12)+'%');
    this.damaged=Math.max(0,this.damaged-dt);
    $('wound').style.opacity=String(Math.max(this.damaged*2.46,p.hp/p.maxHp<.25?.23+.16*Math.sin(s.time*5):0));
    if(p.motion>.1)this.stepped=true;
    this.hintTime+=dt;
    let hint='';
    if(s.wave===1&&!this.guided){
      const phone=matchMedia('(pointer:coarse)').matches;
      if(!this.fired&&this.hintTime<5.4)hint=phone?'Зажми правый стик для автоогня':'Удерживай F или стреляй мышью';
      else if(this.hintTime<10&&s.level===1)hint=phone?'Подойди к золотому оружию левым стиком':'Подойди к золотому оружию · WASD';
      else if(s.level>1&&this.hintTime<15)hint='Собирай зелёные останки для усиления';
    }
    set('tips',hint);
  }
  draw(s,dt,input){
    const ctx=this.ctx,v=this.v,w=v.w,h=v.h,p=s.player,u=this.size();
    ctx.clearRect(0,0,w,h);
    const marker=(e,high,ally=false)=>{
      let [x,y]=v.project(e.x,elevation(e.x,e.z)+high,e.z);
      const target=p.target===e.id;
      const size=bound(e.r*1.72,.91,2.37)*u;
      if(ally){
        ctx.beginPath();ctx.moveTo(x-u*.326,y-u*.27);ctx.lineTo(x,y);ctx.lineTo(x+u*.326,y-u*.27);
        ctx.lineWidth=u*.295;ctx.strokeStyle='#22201faf';ctx.stroke();
        ctx.lineWidth=u*.146;ctx.strokeStyle='#9dedff';ctx.stroke();
      }
      if(e.hp<e.maxHp&&e.kind!=='boss'&&(!ally||e.hp/e.maxHp<.75)){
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
      const dx=Math.sin(p.a),dz=Math.cos(p.a),d=weapons[p.form].range*(1+p.stats.range*.01);
      const [x,y]=v.project(p.x,elevation(p.x,p.z)+p.h+.98,p.z),[tx,ty]=v.project(p.x+d*dx,elevation(p.x,p.z)+p.h+.98,p.z+d*dz);
      ctx.beginPath();ctx.moveTo(x+.07*(tx-x),y+.07*(ty-y));ctx.lineTo(tx,ty);ctx.setLineDash([4,6]);ctx.strokeStyle='#ffefb69a';ctx.lineWidth=1.72;ctx.stroke();ctx.setLineDash([]);
    }
    for(let e of s.allies)if(v.near(e.x,e.z))marker(e,e.h+(e.kind==='tank'?2.953:e.kind==='plane'?1.064:2.488),true);
    for(let e of s.foes){
      const y=e.fly?e.h+1.072:e.r*(e.kind==='demon'||e.kind==='titan'||e.kind==='boss'?4.884:2.59);
      if(v.near(e.x,e.z)&&e.age>.08)marker(e,y);
      if(s.total-s.spawned+s.foes.length<=3||e.kind==='boss'){
        let [x,z]=v.project(e.x,elevation(e.x,e.z)+e.h+.8,e.z);
        if(x>0&&x<w&&z>0&&z<h)continue;
        const a=Math.atan2(z-h/2,x-w/2),t=Math.min((w/2-19)/Math.abs(Math.cos(a)),(h/2-20)/Math.abs(Math.sin(a)));
        ctx.save();ctx.translate(w/2+t*Math.cos(a),h/2+t*Math.sin(a));ctx.rotate(a);
        ctx.beginPath();ctx.moveTo(9,0);ctx.lineTo(-6,-7);ctx.lineTo(-6,7);ctx.closePath();ctx.fillStyle='#ff5527';ctx.fill();ctx.strokeStyle='#421209';ctx.lineWidth=1.33;ctx.stroke();ctx.restore();
      }
    }
    // Telegraph remains visible across a trench or a sharp change of elevation.
    for(let st of s.strikes){
      const [x,y]=v.project(st.x,elevation(st.x,st.z)+.1,st.z);
      let r=Math.max(1,v.project(st.x+st.r,elevation(st.x,st.z)+.1,st.z)[0]-x);
      ctx.beginPath();ctx.ellipse(x,y,r,r*.8,0,0,TAU);ctx.lineWidth=2;ctx.strokeStyle='#ff442b';ctx.stroke();ctx.fillStyle='#fc42172b';ctx.fill();
    }
    ctx.textAlign='center';
    for(let i=this.points.length-1;i>=0;i--){
      const n=this.points[i],f=n.life/.623;
      if((n.life-=dt)<=0){this.points.splice(i,1);continue}
      let [x,y]=v.project(n.x,elevation(n.x,n.z)+(n.h||0)+1.73,n.z);
      x+=n.dx;y-=(1-f)*u*2.64;
      ctx.font='700 '+Math.round(u*(n.crit?1.496:1.135))+'px Os,sans-serif';
      ctx.globalAlpha=Math.min(1,3*f);ctx.fillStyle=n.heal?'#b1ff5d':n.crit?'#ffd442':'#fff2db';ctx.strokeStyle='#251716cd';ctx.lineWidth=2.97;
      let txt=(n.heal?'+':'')+n.amount;ctx.strokeText(txt,x,y);ctx.fillText(txt,x,y);
    }
    ctx.globalAlpha=1;
  }
}
