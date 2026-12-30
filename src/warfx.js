import {Vector3 as V} from 'three';
import {matrix,child,Shape,lit} from './geometry.js';
import {TAU,elevation,dist2} from './field.js';
import {mutated,twin,blade,cables,flightPath} from './mutations.js';
import {poseVehicle} from './vehicles.js';
import {poseSoldier} from './soldier.js';
import {drawGun} from './arms.js';
import {poseMonster} from './monsters.js';

const at=(p,h)=>new V(p.x,elevation(p.x,p.z)+h,p.z);
function buildAssets(){
  const set={},s=new Shape(),cream=0xf9deb4,brass=0xe5ac61,blue=0x4195ac,ink=0x252630;
  // Portable field set, folding tripod and signal lamp.
  s.box(0x374842,0,.49,0,1.07,.92,.64);
  s.box(0x293337,0,.534,.331,.963,.652,.042);
  for(const side of [-1,1]){
    s.box(0x995539,side*.487,.47,.216,.112,1,.325);
    s.rod(ink,[side*.323,.426,.31],[side*.323,.426,.418],.121,.127,9);
    s.rod(brass,[side*.323,.426,.417],[side*.323,.426,.437],.094,.082,9);
  }
  s.box(0xf3c370,0,.694,.364,.55,.154,.021);
  for(let j=0;j<6;j++)s.box(ink,-.21+.085*j,.728,.379,.017,.074,.022);
  s.rod(ink,[-.421,.92,-.178],[-.493,2.366,-.157],.035,.017);
  s.oval(lit(0x8eeaff),-.493,2.366,-.157,.067,.063,.057);
  s.box(blue,.294,1.02,.032,.135,.208,.152);
  set.radio=s.build();
  const b=new Shape();
  b.box(0x9d6035,0,.296,0,.903,.484,.676);
  for(let i of [-1,1]){
    b.box(brass,.343*i,.291,0,.07,.529,.708);
    b.box(ink,.343*i,.341,.368,.112,.174,.049);
  }
  b.box(cream,0,.566,0,.483,.038,.37,.21);
  b.star(0xd33123,0,.591,0,.135,.21,-Math.PI/2);
  set.case=b.build();
  const mine=new Shape();
  mine.rod(ink,[0,.012,0],[0,.173,0],.415,.377,10);
  mine.rod(blue,[0,.163,0],[0,.211,0],.334,.267,10);
  mine.rod(ink,[0,.215,0],[0,.239,0],.172,.166,9);
  for(let i=0;i<8;i++){
    const a=i*TAU/8;
    mine.box(cream,Math.sin(a)*.33,.185,Math.cos(a)*.33,.05,.043,.095,a);
  }
  set.mine=mine.build();
  const eggs=new Shape();
  for(let i=0;i<8;i++){
    const a=i*TAU/8,x=Math.sin(a),z=Math.cos(a);
    eggs.oval(0x56193b,x*.78,.35,z*.78,.362,.371,.468,a,-.27,.21,0);
    eggs.horn(0xfad98e,[[x,.26,z,.114],[x*1.1,.62,z*1.1,.087],[x*.93,.85,z*.93,0]]);
  }
  for(let i=0;i<6;i++){
    const x=.46*Math.cos(i*1.256),z=.46*Math.sin(i*1.256);
    eggs.oval(lit(0xceee63,1.13),i===5?0:x,.482,i===5?0:z,.289,i===5?.66:.44,.263);
  }
  set.eggs=eggs.build(.24);
  // Independent upper and lower jaw segments for the flesh trap.
  const tooth=new Shape();
  tooth.oval(0x721431,0,.12,0,.41,.26,.36,0,0,0,0);
  tooth.horn(0xffe2a2,[[0,.07,0,.227],[0,.731,-.09,.139],[0,1.139,-.51,0]]);
  set.tooth=tooth.build(.11);
  const ghost=new Shape();
  ghost.oval(0x17415f,0,0,0,.255,.259,.425);
  for(let j=0;j<3;j++)for(let side of [-1,1]){
    const x=side*(.59+j*.083);
    ghost.horn(j===1?0xbdd5d9:0x267fb4,[[side*.173,.04,.29-j*.164,.114],[x,.22,.15-j*.217,.083],[x*1.26,.071,-.27-j*.217,0]],4);
  }
  ghost.oval(lit(0x71ffff),0,0,.344,.17,.137,.157);
  set.twin=ghost.build();
  return set;
}
function tactical(v,s,prop){
  const t=s.time,u=s.unit,fx=v.fx,j=s.world.activeQuest?null:s.ops.job;
  if(u.anchor)fx.ground('hoop',u.anchor.x,u.anchor.z,2.51,0x98ecff,.17);
  if(s.sortie){
    const r=s.sortie;
    if(r.id==='siege'){
      prop('radio',r,-.29,.11,1.51);
      const tint=r.flash>0?0xff6848:0x73ffbd;
      fx.ground('hoop',r.x,r.z,3.31,tint,.126);
      const top=at(r,3.54);
      top.x-=.623;
      fx.glow(top,1.45,tint);
      if(r.hp<r.maxHp/2)fx.fire(r.x+.42,r.z,.62,1,t,true);
    }else if(s.front.cleared>=3&&v.near(r.x,r.z,6)){
      fx.ground('hoop',r.x,r.z,3.8,0x62ffa8,.132);
      fx.ground('hoop',r.x,r.z,3.8*r.count/r.goal,0xe2ffbb,.17);
      fx.put('pillar',matrix(r.x,elevation(r.x,r.z)+2.51,r.z,0,0,0,3.6,5,3.6),0x4aff99);
      fx.glow(at(r,.6),3.83,0x4aff84);
      for(let i=0;i<3;i++)fx.glow(at(r,((s.time*2+i)%3)+.32),.81,0x55ff88);
    }
  }
  for(const m of u.mines){
    if(!v.near(m.x,m.z))continue;
    prop('mine',m,0,.02,.82);
    fx.ground('hoop',m.x,m.z,.49,0x65efff,.11);
    fx.glow(at(m,.25),.495,0x65dcff);
  }
  for(const a of s.allies){
    if(a.dead||!v.near(a.x,a.z,4))continue;
    if(s.ops.shock>0&&!a.down&&a.kind!=='plane')fx.ground('hoop',a.x,a.z,3.8,0x63feff,.117);
    if(!a.role)continue;
    if(a.down){
      fx.ground('hoop',a.x,a.z,1.65,0xfe7043,.126);
      fx.put('kit',matrix(a.x,elevation(a.x,a.z)+1.12+.1*Math.sin(t*6),a.z,t*.85));
    }else{
      fx.ground('hoop',a.x,a.z,.606,a.role==='medic'?0x89ffbc:a.role==='gunner'?0xfab853:0x78ddff,.113);
    }
  }
  for(const e of s.foes){
    if(!v.near(e.x,e.z))continue;
    if(e.armor&&dist2(e,s.player)>36)fx.ground('hoop',e.x,e.z,e.r+.23,0x7d85ff,.14);
    if(e.bomb)fx.put('shard',matrix(e.x,elevation(e.x,e.z)+e.h+e.r*1.67+.19,e.z,t,0,.6,.181,.243,.181),0xff2344);
    if(e.fury&&e.hp<e.maxHp*.55)fx.glow(at(e,e.h+.64),1.32,0xf22b19);
  }
  if(!j||s.foes.some(e=>e.kind==='ark')||!v.near(j.x,j.z,j.r+2))return;
  const {x,z,id}=j,near=dist2(s.player,j)<j.r*j.r,ink=near?0xb5ff8c:0xffdb66;
  const y=elevation(x,z);
  fx.ground('hoop',x,z,j.r,ink,.14);
  if(!near)fx.ground('hoop',x,z,j.r*(.68+.309*((t*.813)%1)),ink,.16);
  if(id==='train'||id==='prey')return;
  if(j.ride){
    prop('eggs',j,.36,.12,1.43);
    for(let k=0;k<4;k++){
      const dir=k*1.57+.57;
      prop('tooth',{x:j.x+Math.sin(dir)*1.49,z:j.z+Math.cos(dir)*1.49},dir,.04,1.33);
    }
  }else if(id==='armor'){
    poseVehicle((g,m)=>v.batch.put(g,m),v.libs,{kind:'tank',a:Math.PI,turret:Math.PI,recoil:0},t,matrix(x,y+.062,z,Math.PI,0,0,.829));
    fx.shadow(x,z,1.64,2.15,Math.PI);
  }else if(id==='recon'||id==='breakthrough'){
    prop('radio',j,.26,.12,1.41);
    fx.ground('hoop',x,z,j.r*(.23+.769*j.hold/2),s.player.trigger?0xff694a:0x86ffdd,.175);
    fx.glow(at(j,3.35),1.82,0x75ebff);
  }else if(['mast','flag','towers'].includes(id)){
    prop(id==='mast'||id==='flag'&&j.n?'radio':id==='towers'?'mine':'case',j,.32,.1,1.16);
  }else if(id==='eggs')prop('eggs',j);
  else if(id==='help'){
    const root=matrix(x,y+.207,z,.307,1.45,.15);
    poseSoldier((g,m)=>v.batch.put(g,m),v.libs,{h:0,a:0,id:12},t,root,false,true);
    fx.put('kit',matrix(x,y+.98+Math.sin(t*4)*.09,z,-.24,.34,.14,1.23));
  }
  if(!near){
    fx.put('pillar',matrix(x,y+1.36,z,0,0,0,1.55,2.58,1.55),ink);
    fx.glow(at(j,.79),1.672,0xffbc38);
  }
}
export function warEffects(v,s){
  const fx=v.fx,t=s.time,p=s.player,a=s.tour.ability;
  const prop=(name,obj,yaw=0,h=.1,size=1)=>{
    v.props??=buildAssets();
    v.batch.put(v.props[name],matrix(obj.x,elevation(obj.x,obj.z)+h,obj.z,yaw,0,0,size));
  };
  const ark=s.foes.find(e=>e.kind==='ark'&&e.screen&&!e.dead);
  if(ark){
    const b=ark.screen;
    prop('radio',b);
    fx.ground('hoop',b.x,b.z,2.87,0x41ffff,.16);
    fx.ground('disk',b.x,b.z,2.87,0x159998,.15);
    fx.ground('hoop',b.x,b.z,.46+2.41*(b.charge/1.82),0xaffff7,.176);
    fx.line(at(b,2.26),at(ark,ark.h),.054,0xa6dfff);
    fx.glow(at(b,2.26),1.8,0x64e9ff);
    for(let i=0;i<8;i++){
      const u=t*1.9+i*TAU/8;
      const h=at(ark,ark.h+.35);
      fx.put('shard',matrix(h.x+Math.sin(u)*2.13,h.y,h.z+Math.cos(u)*2.13,u,.34,0,.374,.761,.086),0x55ddd9);
    }
  }
  if(!s.range)tactical(v,s,prop);
  if(!s.tour.genes.length)return;
  const phantom=(id,obj,scale)=>{
    if(!v.near(obj.x,obj.z,4))return;
    const root=matrix(obj.x,elevation(obj.x,obj.z)+obj.h+.1,obj.z,obj.a,0,0,scale);
    poseMonster((geo,m)=>v.batch.put(geo,m,lit(0x2cfff9,2.61)),v.libs,{kind:id,motion:1,walk:t*18,a:obj.a,id:13},t,root,false,true);
    fx.glow(at(obj,obj.h+.46),1.56,0x1caaae);
  };
  if(a.plane&&t<a.plane.launched+2.42)phantom('horror',flightPath(a.plane,t),1.53);
  for(const b of a.ghosts||[]){
    phantom(b.kind,b,.75);
    fx.ground('hoop',b.x,b.z,.695,0x8bffff);
  }
  if(mutated(s,'orbit')){
    for(let i=0;i<3;i++){
      const e=blade(p,t,i),m=at(e,e.h);
      fx.put('sawBlade',matrix(m.x,m.y,m.z,t*16,.23,1.57,1.42));
      fx.glow(m,1.09,0xe3782b);fx.shadow(e.x,e.z,.471,.46,0);
    }
  }
  if(mutated(s,'echo')){
    const e=twin(p,t),v0=at(e,e.h),yaw=a.twinAim??p.a;
    prop('twin',e,yaw,e.h);
    const root=matrix(v0.x,v0.y,v0.z,yaw,0,0,.49);
    drawGun((g,m)=>v.batch.put(g,m,lit(0x67e9ff,2)),v.libs.guns[p.form],child(root,0,-.329,-.19),.15,t);
    fx.glow(v0,.99,0x1a8bcd);
  }
  if(mutated(s,'mirror')&&!(a.mirror>t)){
    for(let i=0;i<3;i++){
      const n=t*1.6+i*TAU/3;
      fx.put('shard',matrix(p.x+Math.sin(n)*1.19,elevation(p.x,p.z)+1.17,p.z+Math.cos(n)*1.19,n,.39,.3,.144,.37,.082),0x7ce6ff);
    }
  }
  if(mutated(s,'storm')){
    for(const [u,b] of cables(s)){
      const l=at(u,1.31),r=at(b,1.31);
      const m=l.clone().lerp(r,.5);m.y+=Math.sin(t*42)*.146;
      fx.line(l,m,.059,0xb568ff);fx.line(m,r,.047,0xdba5ff);
      if(s.range)fx.glow(r,.824,0xcd9eff);
    }
  }
  for(const m of a.mouths||[]){
    if(!v.near(m.x,m.z,5))continue;
    const age=1-(m.until-t)/.89,r=3.26*(1-age**4);
    fx.ground('disk',m.x,m.z,r,0x610437,.15);
    fx.ground('hoop',m.x,m.z,r,0xff5888,.142);
    for(let i=0;i<14;i++){
      const u=i*TAU/14;
      prop('tooth',{x:m.x+r*Math.sin(u),z:m.z+r*Math.cos(u)},u,.139,1.21+age*.58);
    }
  }
  if(a.sun>t){
    const o=at(p,3.26),a0=t*2.91;
    fx.put('shell',matrix(o.x,o.y,o.z,a0,0,0,.638),0x210c28);
    fx.glow(o,2.83,0xf86e1a);
    for(let j=0;j<3;j++){
      const u=a0+j*TAU/3,b=at({x:p.x+Math.sin(u)*10.5,z:p.z+Math.cos(u)*10.5},.48);
      fx.line(o,b,.173,0xff7839);fx.line(o,b,.081,0xffffcb);fx.glow(b,1.44,0xff7919);
    }
  }
}
