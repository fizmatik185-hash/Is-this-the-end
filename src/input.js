import {angle,bound} from './field.js';
import {freshInput} from './game.js';
const byId=id=>document.getElementById(id);
export class Controls {
  constructor(active,view,engage){
    this.active=active;this.view=view;this.engage=engage;
    this.sticks=new Map();this.keys=new Set();this.jump=false;this.tap=null;
    this.i=freshInput();
    let pad=byId('pad');this.pad=pad;
    for(let key of ['move','aim']){
      const el=byId(key+'Zone');
      el.addEventListener('pointerdown',e=>this.down(e,key));
      el.addEventListener('pointermove',e=>this.move(e));
      el.addEventListener('pointerup',e=>this.up(e,true));
      el.addEventListener('lostpointercapture',e=>this.up(e,false));
      el.addEventListener('pointercancel',e=>this.up(e,false));
    }
    byId('jump').addEventListener('pointerdown',e=>{
      if(!this.active())return;
      e.preventDefault();this.engage();this.jump=true;
    });
    const interact=byId('interact');
    this.cutting=null;
    interact.addEventListener('pointerdown',e=>{
      if(!this.active()||interact.dataset.mode!=='cut')return;
      e.preventDefault();this.engage();this.cutting=e.pointerId;
      interact.setPointerCapture(e.pointerId);
    });
    for(const name of ['pointerup','pointercancel','lostpointercapture'])interact.addEventListener(name,e=>{
      if(this.cutting===e.pointerId)this.cutting=null;
    });
    pad.addEventListener('contextmenu',e=>e.preventDefault());
    window.addEventListener('keydown',e=>{
      if(!this.active())return;
      if(['Space','ArrowUp','ArrowDown','ArrowRight','ArrowLeft','KeyW','KeyS','KeyA','KeyD','KeyF','KeyC'].includes(e.code))e.preventDefault();
      if(e.code==='Space'&&!e.repeat)this.jump=true;
      this.keys.add(e.code);
    });
    window.addEventListener('keyup',e=>this.keys.delete(e.code));
    window.addEventListener('resize',()=>this.clear());
  }
  down(e,key){
    if(!this.active())return;
    e.preventDefault();this.engage();
    let mouse=e.pointerType==='mouse';
    const normalMouse=mouse&&e.button===0;
    if(mouse&&e.button!==0&&e.button!==2)return;
    let el=byId(key+'Stick'),b=el.getBoundingClientRect(),x=b.left+b.width*.5,y=b.top+b.height*.5;
    const offset=Math.hypot(e.clientX-x,e.clientY-y),onStick=offset<=b.width*.61;
    if(mouse&&!onStick){key='aim';el=byId('aimStick')}
    for(let st of this.sticks.values())if(st.key===key)return;
    e.currentTarget.setPointerCapture(e.pointerId);
    if(key==='aim'||!onStick){x=e.clientX;y=e.clientY}
    let s={key,el,x,y,r:b.width*.33,abs:normalMouse&&!onStick,auto:mouse&&e.button===2,
      dx:0,dz:0,yaw:0,manual:false,sampled:false,start:performance.now()};
    el.classList.add('engaged');this.sticks.set(e.pointerId,s);
    this.move(e);
  }
  move(e){
    let s=this.sticks.get(e.pointerId);
    if(!s)return;
    let dx=e.clientX-s.x,dz=e.clientY-s.y;
    if(s.abs){
      const target=this.view();dx=e.clientX-target[0];dz=e.clientY-target[1];
    }
    let r=Math.hypot(dx,dz);
    let frac=s.abs?1:bound((r/s.r-.12)/.88,0,1);
    if(s.key==='aim'){
      s.manual=!s.auto&&(r>s.r*.24||s.abs);
      if(s.manual)s.yaw=angle(dx,dz/.751);
      else frac=0;
    }
    s.dx=frac*dx/(r||1);s.dz=frac*dz/(r||1);
    s.el.firstElementChild.nextElementSibling.style.transform='translate('+s.dx*s.r+'px,'+s.dz*s.r+'px)';
  }
  up(e,completed){
    let s=this.sticks.get(e.pointerId);if(!s)return;
    if(completed&&this.active()&&s.key==='aim'&&!s.sampled)this.tap={manual:s.manual,yaw:s.yaw};
    this.sticks.delete(e.pointerId);
    s.el.classList.remove('engaged');s.el.lastElementChild.style.transform='';
  }
  sample(){
    const k=this.keys;
    let x=+(k.has('KeyD')||k.has('ArrowRight'))-+(k.has('KeyA')||k.has('ArrowLeft'));
    let z=+(k.has('KeyS')||k.has('ArrowDown'))-+(k.has('KeyW')||k.has('ArrowUp'));
    let trigger=k.has('KeyF'),manual=false,yaw=0;
    for(let st of this.sticks.values()){
      if(st.key==='move'){x=st.dx;z=st.dz}
      else if(st.manual||performance.now()-st.start>42){
        trigger=true;manual=st.manual;yaw=st.yaw;st.sampled=true;
      }
    }
    if(this.tap){trigger=true;manual=this.tap.manual;yaw=this.tap.yaw;this.tap=null}
    let jump=this.jump;this.jump=false;
    const cut=byId('interact').dataset.mode==='cut'&&(k.has('KeyC')||this.cutting!=null);
    this.i={x,z,trigger,manual,yaw,jump,cut};return this.i;
  }
  clear(held=false){
    // Picking up a gun is involuntary. Keep fingers that are still touching
    // their stick captured through the choice, obeying releases in the panel.
    if(!held){
      for(let pointerId of this.sticks.keys())this.up({pointerId},false);
      this.keys.clear();
    }
    this.cutting=null;this.jump=false;this.tap=null;this.i=freshInput();
  }
}
