import * as T from 'three';
import {Shape,lit,matrix} from './geometry.js';
import {weapons,foes} from './catalog.js';
import {TAU,elevation,bound} from './field.js';
const V=T.Vector3,axis=new V(0,1,0),mat=(opts={})=>new T.MeshBasicMaterial(opts);
const flameColors=[0xfff78d,0xff9523,0xff5e13,0xcc3017],beamColors={ally:'#ffe191',strafe:'#8dfef2',...Object.fromEntries(Object.entries(weapons).map(([k,w])=>[k,w.color]))};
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
    this.v=view;this.library=makeEffects();this.parts=[];this.shake=0;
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
    const parts=this.parts,detail=this.v.detail;
    switch(e.t){
      case 'ray':{
        const ally=e.style==='ally'||e.style==='strafe',energy=['laser','beam','arc'].includes(e.style);
        let a=pos(e.x,e.z,e.h),b=pos(e.x2,e.z2,e.h2);
        const off=e.a===undefined?0:ally?.86:1.31;
        let span=ally?.074:energy?.111:.069;
        let delta=b.clone().sub(a);
        if(delta.length()>off)a.addScaledVector(delta.normalize(),off);
        const c=beamColors[e.style];
        if(e.style==='arc'){
          let last=a;
          for(let k=1;k<=8;k++){
            let t=a.clone().lerp(b,k/8);
            if(k!==8){t.y+=Math.random()*.52-.22;t.x+=Math.random()*.49-.21;t.z+=Math.random()*.47-.23}
            parts.push({type:'line',a:last,b:t,color:c,life:.141,duration:.141,width:.075,energy:true});last=t;
          }
        }else parts.push({type:'line',a,b,color:c,life:span,duration:span,width:ally?.026:energy?e.style==='beam'?.16:.092:.047,energy});
        if(e.hit&&!ally){particles(parts,b,detail?5:2,[c,0xfff7c7,0xd74e20],2.4,.062)}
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
        const n=detail?13:6;
        for(let j=0;j<n;j++){
          let a=e.a+(Math.random()-.5)*.95,s=.36+Math.random()*.12;
          let p=pos(e.x+Math.sin(a)*1.31,e.z+Math.cos(a)*1.31,e.h),v=new V(Math.sin(a),Math.random()*.139-.026,Math.cos(a));
          v.multiplyScalar((e.range-1)*(.64+Math.random()*.49)/s);
          parts.push({type:'flame',p,v,life:s,duration:s,size:.26+Math.random()*.24});
        }
        break;
      }
      case 'kill':{
        let b=pos(e.x,e.z,e.h+.531);
        const col=[e.color,e.color,0x2f1e2b,0x52202a,0xc3401a];
        particles(parts,b,detail?16:7,col,4,.121*e.size+.044);
        if(e.kind==='boss'||e.kind==='tank'||e.kind==='plane')this.event({t:'blast',x:e.x,z:e.z,r:4,style:'blast'});
        break;
      }
      case 'spark':particles(parts,pos(e.x,e.z,e.h),6,e.color,2,.069);break;
      case 'blast':case 'evolve':case 'land':case 'bite':{
        const land=e.t==='land',bite=e.t==='bite';
        let c=land?0xd2b274:bite?0xd3ff5d:e.t==='evolve'?weapons[e.form].color:
          e.style==='rift'?0xe649fc:e.style==='spore'?0xe1ef4b:e.style==='cannon'?0x4fd4ff:0xff7625;
        let b=pos(e.x,e.z,.37),d=bite?.154:land?.247:.469;
        parts.push({type:'wave',p:b,color:c,life:d,duration:d,size:e.r||(bite?2.4:land?1.081:3.4)});
        if(!land&&!bite)parts.push({type:'flare',p:b,color:c,life:.351,duration:.351,size:6.21});
        particles(parts,b,land||bite?6:detail?29:13,[c,c,0xf5e1a8],land?1.7:5.42,land?.052:.106);
        if(e.t==='blast'&&e.style!=='spore'){
          this.shake=Math.max(this.shake,e.style==='enemy'?.175:.133);
          const cols=e.style==='cannon'?[0x82faff,0x488bff]:e.style==='rift'?[0xff62aa,0xd776fe]:[0xffba41,0xff731c];
          for(let i=0;i<(detail?11:6);i++){
            const a=i*2.399,life=.194+Math.random()*.357,v=new V(Math.sin(a),.7+.74*Math.random(),Math.cos(a));
            parts.push({type:'blast',p:b.clone(),v:v.multiplyScalar(1.98+Math.random()*1.37),size:(e.r||3)*.27,color:cols[i%2],life,duration:life});
          }
        }break;
      }
      case 'hurt':this.shake=.17;break;
    }
    if(parts.length>520)parts.splice(0,parts.length-520);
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
          if(this.v.detail&&f<.77)this.glow(b.p,scale*2.86*Math.sin(f*3.14),0x534441,true);
          break;
        }
        case 'wave':this.ground('hoop',b.p.x,b.p.z,.061+b.size*(1-f*f),b.color,.113+u*.14);break;
        case 'flare':this.glow(b.p,b.size*f,b.color);break;
        case 'flame':{
          b.p.addScaledVector(b.v,dt);
          let r=b.size*(.52+Math.sin(u*Math.PI));
          const c=flameColors[Math.min(3,Math.floor(u*4))];
          this.put('shard',matrix(...b.p.toArray(),u,u*1.4,0,r*.675,r,r*.71),c);
          this.glow(b.p,r*3.7,c);break;
        }
      }
    }
  }
  fire(x,z,h,r,t,smoke=true){
    const y=elevation(x,z)+h;
    let n=this.v.detail?6:3;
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
  world(s,dt){
    const t=s.time,p=s.player;
    for(let [x,z,a,w,d] of this.v.terrain.shadows)if(this.v.near(x,z,4))this.shadow(x,z,w,d,a);
    for(let f of this.v.terrain.fires)if(this.v.near(f.x,f.z,4))this.fire(f.x,f.z,f.h,f.r,t+f.x*.95+f.z+70);
    for(let l of s.loot){
      if(!this.v.near(l.x,l.z,2)||l.life>0&&l.life<3&&Math.sin(t*11)<-.46)continue;
      let x=l.x,z=l.z,gun=l.kind==='gun',aid=l.kind==='aid',c=gun?0xffb72d:aid?0xff5a46:0x98fa5c;
      let h=elevation(x,z)+.34+.076*Math.sin(l.id+t*3.54);
      if(gun||aid){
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
      let c=b.kind==='venom'?0xff33bc:b.kind==='acid'?0xcdff1c:b.kind==='shell'?0xffb930:weapons[b.kind].color;
      let v=pos(b.x,b.z,b.h),r=b.kind==='hive'?.117:b.kind==='rift'?.37:.219;
      this.put('shell',matrix(...v.toArray(),0,0,0,r),c);this.glow(v,r*6.76,c);
      this.line(new V(v.x-b.dx*.85,v.y,v.z-b.dz*.85),v,.08,c);
      if(b.kind==='venom'||b.kind==='acid')this.ground('hoop',b.x,b.z,.382,0xff4b19);
    }
    for(let u of s.strikes){
      this.ground('hoop',u.x,u.z,u.r,0xff3421,.143);
      this.ground('disk',u.x,u.z,u.r,0xff2b1a,.139);
      if(u.source===-1&&u.life<.472){
        const twice=u.life*28;
        let shell=pos(u.x+.264*twice,u.z+.128*twice,twice);
        this.put('shard',matrix(...shell.toArray(),0,.136,-.252,.137,.342,.134),0xffcb66);
        this.line(shell,shell.clone().add(new V(.419,1.64,.211)),.08,0xffe493);
        this.glow(shell,.986,0xff921c);
      }
      this.ground('hoop',u.x,u.z,u.r*(1-.986*u.life/u.span),0xffb432,.168);
    }
    for(let u of s.zones){
      this.ground('disk',u.x,u.z,u.r,0x4a005c);
      for(let j=0;j<3;j++)this.ground('hoop',u.x,u.z,u.r*((u.life*.83+j/3)%1),0xff65dd,.192);
      this.glow(pos(u.x,u.z,.56),u.r*1.4,0xed36e5);
    }
    for(let j=0;j<(this.v.detail?74:32);j++){
      let x=p.x+(j*7.342-t*.63+19000)%32-16,z=p.z+(j*3.84+t*.16)%24-12;
      let y=(j*1.339+t*.773)%5;
      this.put('speck',matrix(x,y,z,t*3,j,0,.018,.038,.024),j%4?0xeab275:0xff8539);
    }
    this.dynamic(dt);
  }
}
