import * as T from 'three';
import {Shape,lit,matrix} from './geometry.js';
import {weapons} from './catalog.js';
import {organs} from './symbiote.js';
import {eyePosition} from './fusion.js';
import {has} from './reactions.js';
import {buildSawDisc} from './grafts.js';
import {isChief,laneAt,indexAt,recordOf,postAt,survivors,medic} from './front.js';
import {TAU,elevation,bound} from './field.js';
const V=T.Vector3,axis=new V(0,1,0),mat=(opts={})=>new T.MeshBasicMaterial(opts);
const jetColors=[0xfeffef,0x94faff,0x43c8ff,0x176eeb];
const flameColors=[0xfff78d,0xff9523,0xff5e13,0xcc3017],beamColors={heal:'#85ff9a',squad:'#96eeff',ally:'#ffe191',strafe:'#8dfef2',...Object.fromEntries(Object.entries(weapons).map(([k,w])=>[k,w.color]))};
function gradient(stops){
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=96;
  const ctx=canvas.getContext('2d'),g=ctx.createRadialGradient(48,48,0,48,48,48);
  for(let [pos,opacity] of stops)g.addColorStop(pos,'rgba(255,255,255,'+opacity+')');
  ctx.fillStyle=g;ctx.fillRect(0,0,96,96);
  return new T.CanvasTexture(canvas);
}
export function makeEffects(){
  const transparent={transparent:true,depthWrite:false};
  let basic=mat({fog:false}),glowing=mat({...transparent,blending:T.AdditiveBlending,map:gradient([[0,.89],[.15,.61],[.53,.143],[1,0]])}),
  shade=mat({...transparent,map:gradient([[0,.76],[.47,.558],[.76,.29],[1,0]]),opacity:.87}),
  cloud=mat({...transparent,map:gradient([[0,.68],[.45,.44],[.76,.23],[1,0]]),opacity:.69}),
  pillar=mat({...transparent,opacity:.25,blending:T.AdditiveBlending}),
  ring=mat({...transparent,opacity:.89,side:T.DoubleSide,depthTest:true}),
  disk=mat({...transparent,opacity:.24,side:T.DoubleSide});
  let kit=new Shape();
  kit.box(0xded6ba,0,0,0,.577,.355,.458);
  kit.box(0xb42d21,0,.186,0,.137,.017,.401);kit.box(0xb42d21,0,.186,0,.402,.018,.134);
  kit.box(0xb42d21,0,0,.234,.091,.271,.021);kit.box(0xb42d21,0,0,.234,.278,.092,.021);
  let gun=new Shape();
  gun.box(0xffe197,0,.032,0,.669,.156,.128);
  gun.box(0xffbf49,-.315,0,0,.354,.227,.119,0,0,.119);
  gun.box(0xffb83f,-.089,-.126,0,.111,.251,.116,0,0,-.342);
  gun.box(0xffed9c,.125,-.112,0,.168,.244,.117,0,0,.242);
  gun.box(0xfff2c2,.43,.042,0,.23,.069,.081);
  return {
    sawBlade:[buildSawDisc(),mat({vertexColors:true,side:T.DoubleSide})],
    cone:[new T.CylinderGeometry(.04,.49,1,8,1,true),mat({...transparent,opacity:.123,blending:T.AdditiveBlending,side:T.DoubleSide})],
    boot:[new T.PlaneGeometry(1,1),mat({...transparent,opacity:.586})],
    glow:[new T.PlaneGeometry(1,1),glowing],shadow:[new T.PlaneGeometry(1,1),shade],
    smoke:[new T.PlaneGeometry(1,1),cloud],beam:[new T.CylinderGeometry(.5,.5,1,5,1,true),basic],
    shard:[new T.OctahedronGeometry(1),basic],pillar:[new T.CylinderGeometry(.071,.21,1,7,1,true),pillar],
    hoop:[new T.RingGeometry(.94,1,40),ring],disk:[new T.CircleGeometry(1,32),disk],
    kit:[kit.build(),mat({vertexColors:true})],gun:[gun.build(),mat({vertexColors:true})],
    speck:[new T.TetrahedronGeometry(1),basic],shell:[new T.IcosahedronGeometry(1,1),basic]
  };
}
const ctemp=new T.Color();
const pos=(x,z,h=0)=>new V(x,elevation(x,z)+h,z);
const shadeRed=lit(0xff5023,1.6);
const quaternion=new T.Quaternion(),vec=new V();
const splinterColors=[0xe87222,0xffc44a,0x722518,0x2d1b1c];
function particles(arr,p,n,color,speed,size){
  for(let i=0;i<n;i++){
    let a=Math.random()*TAU,r=speed*(Math.random()+.25),life=.19+Math.random()*.34;
    arr.push({type:'bit',p:p.clone(),v:new V(Math.sin(a)*r,Math.random()*speed*1.5,Math.cos(a)*r),size:size*(.45+Math.random()),color:Array.isArray(color)?color[i%color.length]:color,life,duration:life});
  }
}
export class Effects {
  constructor(view){
    this.v=view;this.library=makeEffects();this.reset();
  }
  reset(){
    this.steps=[];this.foot=-1;this.parts=[];this.shake=0;
  }
  tune(s){
    this.crowded=s.forms.length>7||s.foes.length>18||s.shots.length>23;
    this.cap=this.v.detail?(this.crowded?284:415):(this.crowded?158:229);
  }
  put(name,m,hex=0xffffff){
    let [g,material]=this.library[name];this.v.batch.put(g,m,hex,material);
  }
  line(a,b,w,color){
    let direction=vec.subVectors(b,a),len=direction.length();
    if(len<.01)return;
    let m=new T.Matrix4().compose(new V().lerpVectors(a,b,.5),quaternion.setFromUnitVectors(axis,direction.normalize()),new V(w,len,w));
    this.put('beam',m,color);
  }
  ground(name,x,z,r,c,h=.074,depth=r,yaw=0){
    this.put(name,matrix(x,elevation(x,z)+h,z,yaw,-Math.PI/2,0,r,depth,1),c);
  }
  glow(v,scale,color,smoke=false){
    const m=new T.Matrix4().compose(v,this.v.camera.quaternion,vec.setScalar(scale));
    this.put(smoke?'smoke':'glow',m,color);
  }
  shadow(x,z,r,d,angle,hex=0x211720){
    let m=matrix(x,elevation(x,z)+.055,z,angle,-Math.PI/2,0,r*2.22,d*2.22,1);
    this.put('shadow',m,hex);
  }
  event(e){
    const parts=this.parts,crowded=this.crowded,detail=this.v.detail&&!crowded;
    switch(e.t){
      case 'ray':{
        const ally=e.style==='ally'||e.style==='strafe'||e.style==='squad',energy=['laser','beam','arc','watch','frost'].includes(e.style);
        let a=pos(e.x,e.z,e.h),b=pos(e.x2,e.z2,e.h2);
        const off=e.a===undefined||e.style==='watch'?0:ally?.86:1.31;
        let span=e.style==='heal'?.43:e.style==='squad'?.128:ally?.074:e.style==='harpoon'?.211:energy?(crowded?.073:.111):.069;
        let delta=b.clone().sub(a);
        if(delta.length()>off)a.addScaledVector(delta.normalize(),off);
        const c=beamColors[e.style];
        if(e.style==='arc'){
          let last=a;
          const n=detail?8:4;
          for(let k=1;k<=n;k++){
            let t=a.clone().lerp(b,k/n);
            if(k!==n){t.y+=Math.random()*.52-.22;t.x+=Math.random()*.49-.21;t.z+=Math.random()*.47-.23}
            parts.push({type:'line',a:last,b:t,color:c,life:.134,duration:.134,width:crowded?.046:.075,energy:true});last=t;
          }
        }else parts.push({type:'line',a,b,color:c,life:span,duration:span,width:e.style==='heal'?.126:e.style==='squad'?.055:ally?.026:energy?e.style==='beam'?crowded?.071:.136:crowded?.052:.077:e.style==='harpoon'?.094:.047,energy});
        if(e.hit&&!ally&&!crowded){particles(parts,b,detail?3:2,[c,0xfff7c7,0xd74e20],2.4,.062)}
        break;
      }
      case 'fire':{
        let m=pos(e.x+Math.sin(e.a)*1.47,e.z+Math.cos(e.a)*1.47,e.h+.094);
        let c=weapons[e.kind].color;
        parts.push({type:'flare',p:m,color:c,life:.081,duration:.081,size:e.kind==='cannon'?1.94:1.09});
        this.shake=Math.max(this.shake,e.kind==='cannon'?.119:e.kind==='triple'?.046:.021);
        if(e.kind==='rifle'||e.kind==='triple')particles(parts,m,2,0xffce5d,1.83,.041);
        break;
      }
      case 'flame':{
        const n=detail?10:crowded?3:5;
        for(let j=0;j<n;j++){
          let a=e.a+(Math.random()-.5)*(e.arc||.49)*2,s=.36+Math.random()*.12;
          let p=pos(e.x+Math.sin(a)*1.31,e.z+Math.cos(a)*1.31,e.h),v=new V(Math.sin(a),Math.random()*.139-.026,Math.cos(a));
          v.multiplyScalar((e.range-1)*(.64+Math.random()*.49)/s);
          parts.push({type:'flame',p,v,laser:e.laser&&j%4!==0,life:s,duration:s,size:.217+Math.random()*.254});
        }
        break;
      }
      case 'kill':{
        let b=pos(e.x,e.z,e.h+.531);
        const col=[e.color,e.color,0x2f1e2b,0x52202a,0xc3401a];
        particles(parts,b,detail?16:crowded?4:7,col,4,.121*e.size+.044);
        if(isChief(e.kind)||e.kind==='tank'||e.kind==='plane')this.event({t:'blast',x:e.x,z:e.z,r:4,style:'blast'});
        break;
      }
      case 'spark':particles(parts,pos(e.x,e.z,e.h),crowded?2:6,e.color,2,.069);break;
      case 'blast':case 'evolve':case 'land':case 'bite':{
        const land=e.t==='land',bite=e.t==='bite';
        const small=e.style==='shock'||e.style==='blade'||e.style==='spore';
        let c=e.style==='shock'?0xc6f9ff:e.style==='blade'?0x549bdf:land?0xccefff:e.style==='bile'?0x9adb43:e.style==='mortar'?0xffdf90:e.style==='air'?0x9efaff:e.style==='sonic'?0xb334f3:bite?0xd3ff5d:e.t==='evolve'?weapons[e.form].color:
          e.style==='rift'?0xe649fc:e.style==='spore'?0xe1ef4b:e.style==='cannon'?0x4fd4ff:0xff7625;
        let b=pos(e.x,e.z,.37),d=bite?.154:land||crowded?.247:.469;
        if(!crowded||!small)parts.push({type:'wave',p:b,color:c,life:d,duration:d,size:e.r||(bite?2.4:land?1.081:3.4)});
        if(!land&&!bite&&!small)parts.push({type:'flare',p:b,color:c,life:.351,duration:.351,size:crowded?3.47:6.21});
        particles(parts,b,crowded?3:land||bite||small?6:detail?29:13,[c,c,0xf5e1a8],land?1.7:5.42,land?.052:.106);
        if(e.t==='blast'&&!small){
          this.shake=Math.max(this.shake,e.style==='enemy'?.157:crowded?.032:e.style==='mortar'?.061:.084);
          const cols=e.style==='bile'?[0xbbef57,0x6fc229]:e.style==='mortar'?[0xe4b368,0xe3ded1]:e.style==='sonic'?[0xfb70ff,0x527cc5]:e.style==='air'?[0xd5efff,0xff8c3e]:e.style==='cannon'?[0x82faff,0x488bff]:e.style==='rift'?[0xff62aa,0xd776fe]:[0xffba41,0xff731c];
          for(let i=0;i<(detail?11:crowded?3:6);i++){
            const a=i*2.399,life=.194+Math.random()*.357,v=new V(Math.sin(a),.7+.74*Math.random(),Math.cos(a));
            parts.push({type:'blast',p:b.clone(),v:v.multiplyScalar(1.98+Math.random()*1.37),size:(e.r||3)*(crowded?.14:.238),color:cols[i%2],life,duration:life});
          }
        }break;
      }
      case 'pulse':{
        const origin=pos(e.x,e.z,.42);
        for(let span of [.36,.52])parts.push({type:'wave',p:origin,color:e.color,life:span,duration:span,size:e.r});
        particles(parts,origin,detail?14:5,[e.color,0xffe2c6],3.6,.092);break;
      }
      case 'hurt':this.shake=.17;break;
    }
    if(parts.length>this.cap)parts.splice(0,parts.length-this.cap);
  }
  dynamic(dt){
    const arr=this.parts;
    for(let i=arr.length-1;i>=0;i--){
      let b=arr[i];if(b.drawn)b.life-=dt;
      else b.drawn=true;
      if(b.life<=0){arr[i]=arr[arr.length-1];arr.pop();continue}
      const f=b.life/b.duration,u=1-f;
      switch(b.type){
        case 'bit':{
          b.v.y-=dt*12.7;b.p.addScaledVector(b.v,dt);
          const w=b.size*(.211+f*.812);
          this.put('speck',matrix(b.p.x,b.p.y,b.p.z,f*6,f,0,w,w*1.7,w),b.color);break;
        }
        case 'line':{
          if(b.energy){
            this.line(b.a,b.b,b.width*2.1*f,b.color);
            this.line(b.a,b.b,b.width*1.28*f,0xffffff);
            this.glow(b.b,.62*f,b.color);
          }else{
            const v=b.a.clone().lerp(b.b,u*.96);
            this.line(v,b.b,b.width*(.4+f),b.color);
          }
          break;
        }
        case 'blast':{
          b.p.addScaledVector(b.v,dt);
          let scale=b.size*(.46+u);
          if(f>.27)this.put('shard',matrix(...b.p.toArray(),f,u,0,scale*f,scale*f*1.29,scale*f),b.color);
          if(this.v.detail&&!this.crowded&&f<.77)this.glow(b.p,scale*2.86*Math.sin(f*3.14),0x534441,true);
          break;
        }
        case 'wave':this.ground('hoop',b.p.x,b.p.z,.061+b.size*(1-f*f),b.color,.113+u*.14);break;
        case 'flare':this.glow(b.p,b.size*f,b.color);break;
        case 'flame':{
          b.p.addScaledVector(b.v,dt);
          let r=b.size*(.52+Math.sin(u*Math.PI));
          const c=(b.laser?jetColors:flameColors)[Math.min(3,Math.floor(u*4))];
          this.put('shard',matrix(...b.p.toArray(),u,u*1.4,0,r*.675,r,r*.71),c);
          this.glow(b.p,r*3.7,c);break;
        }
      }
    }
  }
  fire(x,z,h,r,t,smoke=true){
    const y=elevation(x,z)+h;
    let n=this.v.detail&&(smoke||!this.crowded)?6:this.crowded&&!smoke?2:3;
    for(let j=0;j<n;j++){
      const u=(t*1.57+j/n)%1,a=j*2.34,rad=.29*r*(1-u*.583);
      this.put('shard',matrix(x+Math.sin(a)*.32*r-u*r*.22,y+u*r*1.17,z+Math.cos(a)*.25*r,0,.08,.174,rad,rad*(1.94+u*1.3),rad),flameColors[Math.floor(u*4)]);
    }
    this.glow(new V(x,y+.46*r,z),2.92*r,0xff721c);
    if(smoke)for(let j=0;j<n;j++){
      let u=(.29*t+j/n)%1;
      const v=new V(x-r*(1.93*u+.23)+Math.sin(j*5.4)*r*.46,y+r*(1.1+3.32*u),z+Math.cos(j*.7)*r*.41);
      this.glow(v,(1.4+3*Math.sin(Math.PI*u))*r,0x312a2a,true);
    }
  }
  beacons(t){
    for(let f of this.v.terrain.beacons){
      if(!this.v.near(f.x,f.z,6))continue;
      if(f.kind){
        const ancient=f.kind==='spire',tone=ancient?0x43e3ff:0xff802a;
        const blink=.8+.26*Math.cos(t*3.171+f.x);
        this.glow(new V(f.x,f.y,f.z),blink*f.r,tone);
        if(!this.v.detail)continue;
        for(let j=0;j<5;j++){
          const phase=t*1.341+j*2.61;
          let d=(t*.47+j*.2)%1,r=.116*(1-d);
          this.put('shard',matrix(f.x+.78*Math.sin(phase),f.y+1.89*d,f.z+.72*Math.cos(phase),phase,0,.225,r,r*(ancient?2.32:1.13),r),tone);
        }
        continue;
      }
      const tower=f.y>3;
      const a=f.a+(tower?.393*Math.sin(t*.69+f.x*.08):0),span=tower?7.81:3.34;
      const end=pos(f.x+Math.sin(a)*span,f.z+Math.cos(a)*span,.107);
      this.glow(new V(f.x,f.y,f.z),tower?2.47:.926,0xffd584);
      if(!this.v.detail)continue;
      const anchor=new V(f.x,f.y,f.z);
      const vec=end.clone().sub(anchor);
      let m=new T.Matrix4().compose(anchor.lerp(end,.5),quaternion.setFromUnitVectors(axis,vec.negate().normalize()),new V(f.r,tower?9.574:3.59,f.r));
      this.put('cone',m,0xffeda4);
      this.glow(end,f.r*1.41,0xf9aa51);
    }
  }
  stations(s,t){
    const j=indexAt(s.player.z);
    for(let i=Math.max(1,j-1);i<=j+1;i++){
      const u=postAt(i);
      if(!this.v.near(u.x,u.z,3.5)||recordOf(s,i).used)continue;
      const active=survivors(s,i),c=active?0x5cfffc:0xffc232;
      const blink=(.5+.5*Math.cos(t*3.85));
      const r=pos(u.x+Math.sign(u.x)*.86-.283,u.z+.13,2.73);
      this.glow(r,.85+blink*.85,c);
      this.put('shard',matrix(r.x,r.y,r.z,0,0,0,.085),c);
      this.ground('hoop',u.x,u.z,1.87,c,.126);
      if(active)this.ground('hoop',u.x,u.z,.22+1.64*((t*.73)%1),0xcefbfb,.136);
      else this.put('gun',matrix(u.x,elevation(u.x,u.z)+.63+.12*blink,u.z,-.37,-.81,.32,1.25));
    }
    const f=s.front;
    if(s.wave!==f.medWave&&this.v.near(medic.x,medic.z)){
      this.ground('hoop',medic.x,medic.z,1.53,0x72ffe1,.155);
      this.put('kit',matrix(medic.x,elevation(medic.x,medic.z)+.64+.1*Math.sin(t*3),medic.z,.262,0,0,1.48));
      this.glow(pos(medic.x,medic.z,.58),1.94,0x57efc8);
    }
    const a=f.air;
    if(a&&this.v.near(a.x,a.z,5)){
      for(let k=0;k<7;k++){
        const u=(a.age*.571+k/7)%1;
        const puff=pos(a.x-u*1.53+Math.sin(k*3.64)*.29,a.z+Math.cos(k*2.78)*.23, .277+3.332*u);
        this.glow(puff,1.13+1.5*Math.sin(u*3.14),0xd13c26,true);
      }
      this.glow(pos(a.x,a.z,.36),1.834,0xfe3518);
    }
  }
  weather(s,t){
    const p=s.player,v=this.v;
    const l=laneAt(p.x),ice=1-v.look.heat.value,detail=v.detail;
    // World-anchored drifting layers. Flakes move with the wind instead of
    // sliding across the screen in lockstep with the player.
    const n=(detail?133:57)*(l>0?1.64:l<0?.67:1);
    const width=32,depth=27;
    const wrap=(x,d)=>x-d*Math.floor(x/d);
    for(let j=0;j<n;j++){
      const snow=j/n<ice,u=snow?1:-1;
      const drift=(.71+.59*(j%6)/5),d=t*drift;
      const x=p.x+wrap(j*17.891-d*(l>0?6.81:l<0?.78:1.35)+.28*Math.sin(j+d*2)-p.x+16,width)-16;
      const z=p.z+wrap(j*7.79+t*.37+.25*Math.cos(d+j)-p.z+13,depth)-13;
      if(!v.near(x,z,2))continue;
      const y=wrap(j*1.339-d*u*(l<0?5.8:1.524),6.5)-.51;
      const c=l<0?j%4?0xb4ecdd:0xaed34f:snow?(j%4?0xf2f5ec:0xb4d7e7):j%4?0xea7a37:0xffb324;
      const r=.012+.009*drift;
      this.put('speck',matrix(x,y,z,0,.023,l<0?-.16:l>0?-1.36:-u*.86,r,(l>0?.22:l<0?.129:snow?.073:.053)*drift,r),c);
    }
    if(!detail)return;
    const steps=this.steps,last=steps.at(-1);
    if(p.motion>.2&&p.h===0&&(!last||(last.x-p.x)**2+(last.z-p.z)**2>.59)){
      if(p.ride){
        const a=p.ride.dir;
        steps.push({x:p.x,z:p.z,a,t,tracks:true});
      }else{
        const offset=this.foot*-.128;
        this.foot=-this.foot;
        steps.push({x:p.x+Math.cos(p.dir)*offset,z:p.z-Math.sin(p.dir)*offset,a:p.dir,t});
      }
    }
    while(steps.length&&(steps.length>24||steps[0].t<t-5))steps.shift();
    for(let pt of steps){
      if(!v.near(pt.x,pt.z))continue;
      const ink=ice>.5?0x293445:0x8f3b2b;
      if(pt.tracks)for(const side of [-.97,.97]){
        this.ground('boot',pt.x+Math.cos(pt.a)*side,pt.z-Math.sin(pt.a)*side,.36,ink,.049,.458,pt.a);
      }else this.ground('boot',pt.x,pt.z,.167,ink,.046,.31,pt.a);
    }
  }
  world(s,dt){
    const t=s.time,p=s.player;
    if(has(s,'watch')){
      const e=eyePosition(p,t),y=elevation(p.x,p.z)+e.h;
      const a=Math.atan2(e.x-p.x,e.z-p.z);
      this.put('shell',matrix(e.x,y,e.z,a,0,.12,.245,.266,.247),0x271438);
      this.put('shell',matrix(e.x,y+.125,e.z+.103,a,0,0,.186,.199,.191),0xe968ff);
      this.put('shard',matrix(e.x,y+.263,e.z+.184,a,.651,.28,.071,.112,.065),0x361748);
      this.glow(new V(e.x,y,e.z),.916,0x9132be);
      for(let i=0;i<5;i++){
        let theta=i*TAU/5+t*3;
        this.put('shard',matrix(e.x+.267*Math.cos(theta),y+.026,e.z+.267*Math.sin(theta),-theta,.86,.11,.069,.283,.061),0xffebaf);
      }
      this.shadow(e.x,e.z,.294,.356,a);
    }
    if(!s.range)this.stations(s,t);
    this.beacons(t);
    for(let [x,z,a,w,d] of this.v.terrain.shadows)if(this.v.near(x,z,4))this.shadow(x,z,w,d,a);
    for(let f of this.v.terrain.fires)if(this.v.near(f.x,f.z,4))this.fire(f.x,f.z,f.h,f.r,t+((f.x*.95+f.z)%7+7));
    for(let l of s.loot){
      if(!this.v.near(l.x,l.z,2)||l.life>0&&l.life<3&&Math.sin(t*11)<-.46)continue;
      let x=l.x,z=l.z,gun=l.kind==='gun',aid=l.kind==='aid',c=gun?0xffb72d:aid?0xff5a46:0x98fa5c;
      let h=elevation(x,z)+.34+.076*Math.sin(l.id+t*3.54);
      if(l.organ){
        c=organs[l.organ].color;
        const pulse=.299+.047*Math.sin(t*5);
        this.put('shell',matrix(x,h+.44,z,t,0,0,pulse,pulse*1.37,pulse),c);
        for(let j=0;j<5;j++){
          const a=j*TAU/5+t*2.3,X=x+Math.cos(a)*.51,Z=z+Math.sin(a)*.51;
          this.put('shard',matrix(X,h+.412,Z,a,.431,.1,.086,.264,.095),0xffeac2);
        }
        this.glow(new V(x,h+.644,z),1.791,c);
        this.ground('hoop',x,z,1.01,c,.17);
        this.put('pillar',matrix(x,h+1.18,z,0,0,0,1.92,2.89,1.92),c);
      }else if(gun||aid){
        this.ground('hoop',x,z,gun?.637:.504,c,.137);
        this.put(gun?'gun':'kit',matrix(x,h+.219,z,.302*Math.sin(t*1.71+l.id),gun?-.8:0,gun?.27:0,1.08));
        if(gun)this.put('pillar',matrix(x,h+.467,z,0,0,0,1.14,1.874,1),c);
      }else{
        let w=.129+.023*Math.min(l.value,6);
        this.put('shard',matrix(x,h,z,t*3,.22,.13,w,w*1.44,w),0xd4ff82);
      }
      this.glow(new V(x,h,z),gun?1.76:aid?1.04:.724,c);
    }
    for(let b of s.shots){
      if(!this.v.near(b.x,b.z,4))continue;
      let c=b.kind==='venom'?0xff33bc:b.kind==='acid'?0xcdff1c:b.kind==='shell'?0xffb930:weapons[b.kind].color;
      let v=pos(b.x,b.z,b.h),r=b.kind==='hive'?.117:b.kind==='rift'?.37:.219;
      if(b.kind==='saw'){
        this.put('sawBlade',matrix(...v.toArray(),t*28,.14,1.57,1.07),0xffffff);
        this.shadow(b.x,b.z,.47,.48,b.a);
        this.glow(v,1.081,0xff9033);continue;
      }
      this.put('shell',matrix(...v.toArray(),0,0,0,r),c);this.glow(v,r*(this.crowded?3.561:5.42),c);
      this.line(new V(v.x-b.dx*.85,v.y,v.z-b.dz*.85),v,.08,c);
      if(b.kind==='venom'||b.kind==='acid')this.ground('hoop',b.x,b.z,.382,0xff4b19);
    }
    for(let u of s.strikes){
      if(!this.v.near(u.x,u.z,6))continue;
      if(u.source===-4){
        const y=u.life*23;
        const spike=pos(u.x-y*.122,u.z,y+.45);
        this.put('shard',matrix(...spike.toArray(),.46,.021,.126,.186,.867,.164),0xffe0b1);
        this.line(spike,spike.clone().add(new V(-.249,1.947,0)),.08,0xffad4c);
        if(!this.crowded)this.ground('hoop',u.x,u.z,u.r*.682,0xffcc6b,.131);
        continue;
      }
      const friendly=u.source===-2,sonic=u.source===-3;
      const color=friendly?0x2adcef:sonic?0xfd47c8:0xff3421;
      this.ground('hoop',u.x,u.z,u.r,color,.143);
      this.ground('disk',u.x,u.z,u.r,color,.139);
      if(friendly&&u.life<.46){
        const altitude=u.life*15;
        const bomb=pos(u.x-altitude*.34,u.z,altitude);
        this.put('shard',matrix(...bomb.toArray(),0,.04,.34,.17,.416,.163),0x17232e);
        this.line(bomb,bomb.clone().add(new V(-.54,1.59,0)),.087,0xd1ffff);
      }
      if(u.source===-1&&u.life<.472){
        const twice=u.life*28;
        let shell=pos(u.x+.264*twice,u.z+.128*twice,twice);
        this.put('shard',matrix(...shell.toArray(),0,.136,-.252,.137,.342,.134),0xffcb66);
        this.line(shell,shell.clone().add(new V(.419,1.64,.211)),.08,0xffe493);
        this.glow(shell,.986,0xff921c);
      }
      this.ground('hoop',u.x,u.z,u.r*(1-.986*u.life/u.span),friendly?0xd3ffff:sonic?0xfb85dd:0xffb432,.168);
    }
    for(let u of s.zones){
      if(!this.v.near(u.x,u.z,u.r))continue;
      if(u.kind==='bile'){
        this.ground('disk',u.x,u.z,u.r,0x68b824);
        for(let j=0;j<(this.crowded?2:6);j++){
          const a=j*2.399,x=u.x+u.r*.64*Math.sin(a),z=u.z+u.r*.64*Math.cos(a);
          this.ground('hoop',x,z,.16+.38*((u.life*2+j*.21)%1),0xc3f43a,.141);
        }
        this.glow(pos(u.x,u.z,.26),1.89,0x489724);continue;
      }
      this.ground('disk',u.x,u.z,u.r,0x4a005c);
      if(this.crowded){
        this.ground('hoop',u.x,u.z,u.r*((u.life*.732)%1),0xcc62b9,.14);
        this.glow(pos(u.x,u.z,.46),u.r*.72,0x9833a2);
      }else{
        for(let j=0;j<3;j++)this.ground('hoop',u.x,u.z,u.r*((u.life*.83+j/3)%1),0xff65dd,.192);
        this.glow(pos(u.x,u.z,.56),u.r*1.4,0xed36e5);
      }
    }
    this.weather(s,t);
    this.dynamic(dt);
  }
}
