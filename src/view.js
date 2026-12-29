import * as T from 'three';
import {matrix,child,Batch,lit} from './geometry.js';
import {buildSoldier,poseSoldier} from './soldier.js';
import {armory,drawGun} from './arms.js';
import {buildMonsters,poseMonster} from './monsters.js';
import {tank,plane,poseVehicle} from './vehicles.js';
import {makeTerrain} from './terrain.js';
import {Effects} from './effects.js';
import {elevation,mix,sq} from './field.js';

const V=T.Vector3;
function material(){
  // Instance transforms may be mirrored on left limbs. Vertex normals already include that reflection.
  let m=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
  m.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_begin>',T.ShaderChunk.normal_fragment_begin.replace('normal *= faceDirection;', ''));
  };
  m.customProgramCacheKey=()=> 'limbs-1';
  return m;
}
export function models(){
  return {material:material(),hero:buildSoldier(true),soldier:buildSoldier(false),guns:armory(),foes:buildMonsters(),tank:tank(),plane:plane()};
}
function lights(scene,shadow){
  const sky=new T.HemisphereLight(0xc9d9ff,0xb78981,1.55);
  const key=new T.DirectionalLight(0xffdda9,3.52);key.position.set(7,12,-9);key.castShadow=shadow;
  key.shadow.mapSize.set(1024,1024);
  Object.assign(key.shadow.camera,{left:-18,right:18,bottom:-18,top:18,near:1,far:82});
  key.shadow.camera.updateProjectionMatrix();
  key.shadow.bias=-.00042;key.shadow.normalBias=.034;key.shadow.radius=1.56;
  const fill=new T.DirectionalLight(0x9ec5ff,.77);fill.position.set(-4,5,7);
  scene.add(sky,key,key.target,fill);
  return {key,sky,fill};
}
const levels={eco:{ratio:1,area:520000},normal:{ratio:1.53,area:1024000},high:{ratio:2.16,area:2050000}};
export class View {
  constructor(canvas,settings){
    this.canvas=canvas;this.settings=settings;
    this.renderer=new T.WebGLRenderer({canvas,antialias:false,alpha:false,powerPreference:'high-performance',preserveDrawingBuffer:false,stencil:false});
    this.renderer.setClearColor(0x8d6857);
    this.renderer.shadowMap.type=T.BasicShadowMap;
    this.frustum=new T.Frustum();this.boundsSphere=new T.Sphere();this.clipMat=new T.Matrix4();this.iter=0;
    this.libs=models();
    this.scene=new T.Scene();
    this.scene.fog=new T.Fog(0xc59572,20,50);
    this.camera=new T.PerspectiveCamera(43,1,.3,96);
    this.batch=new Batch(this.scene,this.libs.material);
    this.fx=new Effects(this);
    this.lights=lights(this.scene,true);
    this.cx=this.cz=this.cy=0;this.autoLevel='normal';this.scale=1;this.avg=0;this.frames=0;
    this.setupShowcase();
    this.resetQuality();
    this.terrain=null;this.gameCreated=false;
  }
  buildWorld(){
    if(this.terrain)return;
    this.terrain=makeTerrain(this.scene,this.libs);
  }
  resize(){
    const w=this.w=window.innerWidth,h=this.h=window.innerHeight;
    const profile=levels[this.level];
    const ratio=Math.min(profile.ratio,Math.max(1.17,window.devicePixelRatio||1),Math.sqrt(profile.area/(w*h)))*this.scale;
    const sw=Math.floor(w*ratio),sh=Math.floor(h*ratio);
    if(this.canvas.width!==sw||this.canvas.height!==sh)this.renderer.setSize(sw,sh,false);
    this.camera.aspect=w/h;
    this.distance=18.95*(this.settings.zoom==='close'?.823:this.settings.zoom==='far'?1.214:1)*Math.max(1,Math.min(1.74,.824/this.camera.aspect));
    this.camera.fov=43;this.camera.updateProjectionMatrix();
    this.radiusX=this.distance*this.camera.aspect*.48;
    this.radiusZ=this.distance*.62;
    this.scene.fog.near=this.distance+1.45;this.scene.fog.far=this.distance+17.64;
    this.demoCamera.aspect=w/h;this.demoCamera.updateProjectionMatrix();
  }
  resetQuality(){
    this.level=this.settings.quality==='auto'?this.autoLevel:this.settings.quality;
    this.scale=1;this.frames=0;this.avg=0;
    this.setDetails();this.resize();
  }
  setDetails(){
    this.detail=this.level!=='eco';
    this.lights.key.castShadow=this.detail;
    this.renderer.shadowMap.enabled=this.detail;
    this.renderer.shadowMap.type=this.level==='high'?T.PCFSoftShadowMap:T.BasicShadowMap;
    this.renderer.shadowMap.autoUpdate=this.level==='high';
    this.renderer.shadowMap.needsUpdate=true;
  }
  measure(dt){
    if(this.settings.quality!=='auto'||dt>2||dt<=0)return;
    this.frames++;this.avg+=dt;
    if(this.avg<2.4&&(this.avg<1.05||this.frames>15))return;
    let fps=this.frames/this.avg;
    this.frames=0;this.avg=0;this.fps=fps;
    if(fps<34){
      if(this.scale>.81&&fps>=17)this.scale=.8;
      else if(this.level!=='eco'){this.level=this.autoLevel='eco';this.setDetails();this.scale=fps<14?.83:1}
      else if(this.scale>.74)this.scale=.72;
      else return;
    }else if(fps>56&&this.scale<1)this.scale=Math.min(1,this.scale+.08);
    else return;
    this.resize();
  }
  near(x,z,pad=1){return Math.abs(x-this.cx)<this.radiusX+pad&&Math.abs(z-this.cz)<this.radiusZ+pad}
  focus(s,dt,instant=false){
    let p=s.player;
    let ease=instant?1:1-Math.exp(-dt*8.4);
    let lead=p.trigger?.44:.24;
    this.cx=mix(this.cx,p.x+Math.sin(p.a)*lead,ease);
    this.cz=mix(this.cz,p.z+Math.cos(p.a)*lead-.48,ease);
    this.cy=mix(this.cy,elevation(p.x,p.z)*.47+.47+p.h*.16,ease);
    let f=this.fx.shake;this.fx.shake=Math.max(0,f-dt*.85);
    if(this.settings.shake===false)f=0;
    const x=this.cx+(Math.random()-.5)*f*2,z=this.cz+(Math.random()-.5)*f*2;
    this.camera.position.set(x,this.cy+this.distance*.798,z+this.distance*.6027);
    this.camera.lookAt(x,this.cy,z);this.camera.updateMatrixWorld();
    this.frustum.setFromProjectionMatrix(this.clipMat.multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse));
    const sun=this.lights.key;
    sun.position.set(Math.round(x*3)/3-19,19,Math.round(z*3)/3-13);
    sun.target.position.set(Math.round(x*3)/3,0,Math.round(z*3)/3);
  }
  start(s){
    this.buildWorld();this.fx.parts.length=0;this.fx.shake=0;this.focus(s,0,true);
    this.gameCreated=true;
  }
  project(x,y,z){
    const v=new V(x,y,z).project(this.camera);
    return [(v.x+1)*this.w*.5,(1-v.y)*this.h*.5];
  }
  showActor(e,t,ally=false,hero=false){
    const batch=this.batch,libs=this.libs,fx=this.fx;
    this.boundsSphere.center.set(e.x,(e.h||0)+.91,e.z);
    this.boundsSphere.radius=e.kind==='tank'||e.kind==='plane'?3.6:e.r>1?4.2:2.06;
    if(!this.frustum.intersectsSphere(this.boundsSphere))return;
    let floor=elevation(e.x,e.z),size=e.size||1;
    const pos=matrix(e.x,floor+(e.h||0),e.z,e.a,0,0,size);
    const glow=e.flash>.038?lit(0xffcfba,2.04):e.elite?lit(0xffb688,1.56):0xffffff;
    const put=(geo,m)=>batch.put(geo,m,glow);
    if(hero||e.kind==='soldier'){
      fx.shadow(e.x,e.z,.646,.693,e.a);
      poseSoldier(put,libs,e,t,pos,hero);
    }else if(ally){
      if(e.kind==='tank')fx.shadow(e.x,e.z,1.889,2.78,e.a);
      else fx.shadow(e.x-1.2,e.z+1.24,2.671,1.2,e.a);
      poseVehicle(put,libs,e,t,pos);
    }else{
      fx.shadow(e.x,e.z,e.r*1.61,e.r*1.8,e.a);
      poseMonster(put,libs,e,t,pos,false,!this.detail||sq(e.x-this.cx,e.z-this.cz)>182);
      if(e.burn>0)fx.fire(e.x,e.z,e.h+.521,e.r*1.61,t+e.id,false);
    }
  }
  render(s,dt){
    this.focus(s,dt);
    const p=s.player,t=s.time,fx=this.fx;
    this.terrain.floor.userData.focus(this.cx,this.cz,this.radiusX*1.38+1.6,this.radiusZ*1.31+2.1);
    this.terrain.groups3D.update(this.camera,this.frustum,this.level);
    if(this.level==='normal'&&(this.iter++%2===0||dt===0))this.renderer.shadowMap.needsUpdate=true;
    this.batch.start();
    for(let c of s.corpses){
      if(!this.near(c.x,c.z))continue;
      const root=matrix(c.x,elevation(c.x,c.z)+.103,c.z,c.a,.09,0,c.size);
      if(c.kind==='soldier'){
        poseSoldier((g,m)=>this.batch.put(g,m,0x999999),this.libs,{...c,h:0,id:1},t,child(root,0,.031,0,0,1.56,0),false,true);
      }else if(this.libs.foes[c.kind]){
        this.batch.put(this.libs.foes[c.kind].body,child(root,0,.056,0,0,Math.PI,.12,.774,.476,.782),0xb79287);
      }
      fx.shadow(c.x,c.z,.66,.92,0,0x651e15);
    }
    for(let e of s.allies)if(this.near(e.x,e.z,5))this.showActor(e,t,true);
    for(let e of s.foes)if(this.near(e.x,e.z,3.54))this.showActor(e,t);
    this.showActor(p,t,true,true);
    fx.ground('hoop',p.x,p.z,.809,0xffe8a2,.169);
    if(p.invul>.02)fx.ground('hoop',p.x,p.z,.948,0x82f6ff,.251);
    fx.world(s,dt);
    this.batch.end();
    this.renderer.render(this.scene,this.camera);
  }
  setupShowcase(){
    this.demo=new T.Scene();
    this.demo.background=new T.Color(0x20201e);
    const mat=material();this.demoBatch=new Batch(this.demo,mat);
    this.demoCamera=new T.PerspectiveCamera(31,1,.08,80);
    let k=lights(this.demo,false);k.key.position.set(-5,7,6);k.fill.position.set(-1,4,-6);k.fill.intensity=2.431;
    this.demo.add(new T.AmbientLight(0xffede0,.424));
    const floor=new T.Mesh(new T.CylinderGeometry(1.53,1.61,.164,48),new T.MeshLambertMaterial({color:0x49473d}));
    floor.position.y=-.084;
    const trim=new T.Mesh(new T.TorusGeometry(1.397,.013,5,60),new T.MeshBasicMaterial({color:0xb69856}));
    trim.rotation.x=Math.PI/2;trim.position.y=.006;
    this.demo.add(floor,trim);
    this.pedestal=[floor,trim];
  }
  showcase(id,t,spin=0,zoom=1){
    const scene=this.demo,b=this.demoBatch,libs=this.libs,gun=libs.guns[id],foe=libs.foes[id];
    const put=(g,m)=>b.put(g,m);
    const view=this.demoCamera,ratio=this.w/this.h;
    const big=id==='boss',bug=!!foe?.jaw,fly=!!foe?.wing,titan=id==='titan',large=id==='horror';
    const narrow=ratio<=1;
    const windowRect=this.galleryRect||{top:this.h*.12,bottom:this.h*.576};
    const areaW=this.w*(narrow?.92:.532);
    const areaH=narrow?windowRect.bottom-windowRect.top:this.h*.827;
    const midX=this.w*(narrow?.5:.699),midY=narrow?windowRect.top+areaH*.5:this.h*.482;
    const bodyW=gun?gun.length+.58:large?4.635:big?5.54:fly?3.11:titan?3.04:bug?2.91:id==='hero'?3.54:2.65;
    const bodyH=gun?.914:big?6.828:titan?4.665:bug?2.1:fly?large?4.05:3.66:id==='hero'?2.946:3.505;
    const d=Math.max(bodyW/areaW,bodyH/areaH)*this.h/(2*Math.tan(view.fov*Math.PI/360))/zoom;
    let y=gun?0:fly?large?1.41:1.22:bug?.483:id==='hero'?.929:big?2.54:titan?1.656:1.126;
    view.position.set(0,y+d*.213,d);view.lookAt(0,y,0);
    view.clearViewOffset();
    view.setViewOffset(this.w,this.h,this.w*.5-midX,this.h*.5-midY,this.w,this.h);
    b.start();
    for(let p of this.pedestal)p.visible=!gun;
    this.pedestal[0].scale.setScalar(big?1.77:1);
    this.pedestal[1].scale.setScalar(big?1.77:1);this.pedestal[1].position.y=big?.074:.006;
    const a=spin-.813,root=matrix(id==='hero'?-.264*Math.sin(a):0,fly?id==='horror'?2.34:1.96:0,0,a);
    if(gun)drawGun(put,gun,child(matrix(0,Math.sin(t*2.7)*.024,0,spin+Math.PI/2-(id==='triple'?.59:.317),-.071,.202),0,0,-(gun.length-.36)*.5),.18*Math.sin(t*3)+.23);
    else if(foe)poseMonster(put,libs,{kind:id,walk:t*4,id:1,motion:.09,wind:0},t,root);
    else poseSoldier(put,libs,{form:'rifle',h:0,walk:0,id:1,a,dir:a},t,root,true);
    b.end();this.renderer.render(scene,view);
  }
}
