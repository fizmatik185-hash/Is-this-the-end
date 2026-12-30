import * as T from 'three';
import {matrix,child,Batch,lit} from './geometry.js';
import {drawFront} from './front-view.js';
import {buildFieldKit,poseTurret} from './emplacements.js';
import {buildSoldier,poseSoldier} from './soldier.js';
import {makeScarf} from './cloth.js';
import {inspectScene,inspect} from './inspection.js';
import {armory,buildWeapon} from './arms.js';
import {modules} from './grafts.js';
import {buildMonsters,poseMonster} from './monsters.js';
import {tank,plane,poseVehicle} from './vehicles.js';
import {makeTerrain} from './terrain.js';
import {warEffects} from './warfx.js';
import {Effects} from './effects.js';
import {elevation,mix,sq,smooth,bound} from './field.js';
import {makeLook,printShader,SUN,LIGHTS,FILL,heatAt} from './surface.js';
import {laneAt,isChief,getBand,indexAt,recordOf} from './front.js';
const fogColors=[0xbed2cf,0x8999ae,0xd98a67,0xc34632,0x4f99ac].map(hex=>new T.Color(hex));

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
// Large enemies and props can cross the camera ray to the soldier. Reserve
// a shallow depth interval for his actual animated meshes, without moving
// his shadow, changing screen coordinates or paying for a second render.
function soldierMaterial(look){
  const m=printShader(material(),look,true);
  const prepare=m.onBeforeCompile;
  m.onBeforeCompile=shader=>{
    prepare(shader);
    const key='#include <project_vertex>';
    shader.vertexShader=shader.vertexShader.replace(key,key+
      '\n gl_Position.z+=projectionMatrix[3][2]*3.74/max(.1,gl_Position.w-3.74);\n');
  };
  m.customProgramCacheKey=()=> 'winter-lead-1';
  m.userData.lead=true;
  return m;
}
function previewModels(){
  return {material:material(),hero:buildSoldier(true),guns:{rifle:buildWeapon('rifle')}};
}
export function models(libs=previewModels()){
  return Object.assign(libs,{kit:buildFieldKit(),soldier:buildSoldier(false),guns:armory(libs.guns),foes:buildMonsters(),tank:tank(),plane:plane()});
}
function lights(scene,shadow){
  const sky=new T.HemisphereLight(LIGHTS[1],LIGHTS[2],1);
  const key=new T.DirectionalLight(LIGHTS[0],1);key.position.set(...SUN);key.castShadow=shadow;
  key.shadow.mapSize.set(1024,1024);
  Object.assign(key.shadow.camera,{left:-18,right:18,bottom:-18,top:18,near:1,far:82});
  key.shadow.camera.updateProjectionMatrix();
  key.shadow.bias=-.00042;key.shadow.normalBias=.034;key.shadow.radius=1.56;
  const fill=new T.DirectionalLight(LIGHTS[3],1);fill.position.set(...FILL);
  scene.add(sky,key,key.target,fill);
  return {key,sky,fill};
}
const levels={eco:{ratio:1,area:520000},normal:{ratio:1.53,area:1024000},high:{ratio:2.16,area:2050000}};
export class View {
  constructor(canvas,settings){
    this.canvas=canvas;this.settings=settings;
    this.renderer=new T.WebGLRenderer({canvas,antialias:false,alpha:true,powerPreference:'high-performance',preserveDrawingBuffer:false,stencil:false});
    this.renderer.setClearColor(0x8d6857);
    this.renderer.shadowMap.type=T.BasicShadowMap;
    this.frustum=new T.Frustum();this.boundsSphere=new T.Sphere();this.clipMat=new T.Matrix4();
    this.libs=previewModels();this.libs.flow=makeScarf();this.look=makeLook();
    printShader(this.libs.material,this.look,true);
    this.lead=soldierMaterial(this.look);
    this.costumes=new Set();
    this.libs.touchSuit=id=>{
      if(this.currentSuit===id)return;
      this.currentSuit=id;
      this.costumes.delete(id);this.costumes.add(id);
      // A thumbnail sheet is permanent. In 3D retain the base soldier and
      // the four most recently worn suits, even after a tour of the album.
      if(this.costumes.size>4)this.releaseSuit(this.costumes.values().next().value);
    };
    this.scene=new T.Scene();
    this.scene.fog=new T.Fog(0xc59572,20,50);
    this.camera=new T.PerspectiveCamera(43,1,.3,96);
    this.batch=new Batch(this.scene,this.libs.material);
    this.fx=null;
    this.lights=lights(this.scene,true);
    this.cx=this.cz=this.cy=0;this.autoLevel='normal';this.scale=1;this.avg=0;this.frames=0;
    this.resetQuality();
    this.terrain=null;this.gameCreated=false;
  }
  prepareCombat(){
    // Opening the main menu should not construct enemies, vehicles, terrain
    // or the remaining fifteen guns. The world reuses the preview's soldier.
    if(this.fx)return;
    models(this.libs);
    this.libs.grafts=modules(this.libs.guns);
    this.fx=new Effects(this);
  }
  releaseSuit(id){
    const name='hero-'+id,kit=this.libs[name];
    if(!kit)return;
    const dispose=g=>{
      if(!g?.isBufferGeometry)return;
      this.batch.remove(g);this.demoBatch?.remove(g);this.rig?.batch.remove(g);g.dispose();
    };
    for(const part of Object.values(kit))dispose(part);
    for(const part of Object.values(kit.rifle||{}))dispose(part);
    this.costumes.delete(id);
    delete this.libs[name];
  }
  releaseBuffers(){
    // A restored WebGL context has a new owner for every GPU handle. Remove
    // Three's old disposal listeners now, including the hidden quality variant.
    // Typed arrays remain available for the first frame after restoration.
    for(const part of this.terrain?.groups3D.parts||[])part.release();
    for(const scene of [this.scene,this.demo,this.rig?.scene]){
      scene?.traverse(o=>{
        o.geometry?.dispose();
        if(o.isInstancedMesh)o.dispose();
      });
    }
  }
  buildWorld(){
    if(this.terrain)return;
    this.terrain=makeTerrain(this.scene,this.libs,this.look);
  }
  resize(){
    const w=this.w=window.innerWidth,h=this.h=window.innerHeight;
    const profile=levels[this.level];
    // Avoid stretching a half-resolution soldier over a phone-sized canvas.
    // Keep the pixel budget on larger tablets and the low-cost terrain tier.
    const native=Math.min(profile.ratio,Math.max(1.17,window.devicePixelRatio||1),Math.sqrt(profile.area/(w*h)));
    const ratio=Math.min(native,Math.max(1,native*this.scale));
    const sw=Math.floor(w*ratio),sh=Math.floor(h*ratio);
    if(this.canvas.width!==sw||this.canvas.height!==sh)this.renderer.setSize(sw,sh,false);
    this.camera.aspect=w/h;
    this.baseDistance=17.7*(this.settings.zoom==='close'?.823:this.settings.zoom==='far'?1.214:1)*Math.max(1,Math.min(1.74,.79/this.camera.aspect));
    this.camera.fov=43;this.camera.updateProjectionMatrix();
    this.frameDistance(this.baseDistance);
  }
  frameDistance(distance){
    this.distance=distance;
    this.radiusX=this.distance*this.camera.aspect*.48;
    this.radiusZ=this.distance*.69;
    this.scene.fog.near=this.distance+.4;this.scene.fog.far=this.distance+16.73;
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
    // A cached dynamic shadow is a second silhouette at the previous pose.
    this.renderer.shadowMap.autoUpdate=this.detail;
    this.renderer.shadowMap.needsUpdate=true;
  }
  measure(dt){
    if(this.settings.quality!=='auto'||dt>2||dt<=0)return;
    this.frames++;this.avg+=dt;
    if(this.avg<2.4&&(this.avg<1.05||this.frames>15))return;
    let fps=this.frames/this.avg;
    this.frames=0;this.avg=0;this.fps=fps;
    if(fps<34){
      if(this.level==='eco')return;
      if(this.scale>.81&&fps>=17)this.scale=.8;
      else {this.level=this.autoLevel='eco';this.scale=1;this.setDetails()}
    }else if(fps>56&&this.scale<1)this.scale=Math.min(1,this.scale+.08);
    else return;
    this.resize();
  }
  near(x,z,pad=1){return Math.abs(x-this.cx)<this.radiusX+pad&&Math.abs(z-this.cz)<this.radiusZ+pad}
  focus(s,dt,instant=false){
    let p=s.player;
    let ease=instant?1:1-Math.exp(-dt*8.4);
    let lead=p.trigger?.58:.31;
    const boss=s.foes.find(e=>isChief(e.kind)&&!e.dead&&(s.range||e.lane===laneAt(p.x)));
    // Widen the framing for a boss, preserving the sticks' north-up axes.
    // Bias along the line of fire just enough to see an airborne hit tell.
    const aspect=this.camera.aspect,base=this.baseDistance*(p.ride?1.18:1);
    const bx=boss?boss.x-p.x:0,bz=boss?boss.z-p.z:0;
    const focus=boss?1-smooth(15.5,25.5,Math.hypot(bx,bz)):0;
    // The bottom of a perspective view covers less ground than the top.
    // Bias toward the closer edge and leave room for the boss health strip.
    const padding=Math.max(Math.abs(bx)*2.18/aspect,bz*1.64+5,-bz*1.29+5);
    const want=bound(padding,base*(aspect<.84?1.13:1.192),Math.min(44,base*1.44));
    // The first mouth must stay below the map button even on a 2:1 phone.
    const start=!s.sortie&&!s.range&&!s.world.destroyed?1-smooth(2,6,Math.hypot(p.x,p.z)):0;
    const dist=mix(Math.max(base,start*20.8),want,focus);
    if(Math.abs(dist-this.distance)>.022||instant){
      this.frameDistance(mix(this.distance,dist,instant?1:1-Math.exp(-dt*2.96)));
    }
    const limitX=Math.min(4.94,dist*aspect*.178);
    const a=bound(bx*.431,-limitX,limitX);
    const b=bound(bz*(bz>0?.562:.416)-.241-(boss?.fly||0)*.315,-dist*.169,dist*.248);
    const dx=mix(Math.sin(p.a)*lead,a,focus);
    const dz=mix(Math.cos(p.a)*lead-1.19-start*2.53,b,focus);
    this.cx=mix(this.cx,p.x+dx,ease);
    this.cz=mix(this.cz,p.z+dz,ease);
    this.cy=mix(this.cy,elevation(p.x,p.z)*.47+.47+p.h*.16+.65*focus,ease);
    let f=this.fx.shake;this.fx.shake=Math.max(0,f-dt*.85);
    if(this.settings.shake===false)f=0;
    const x=this.cx+(Math.random()-.5)*f*2,z=this.cz+(Math.random()-.5)*f*2;
    this.camera.position.set(x,this.cy+this.distance*.751,z+this.distance*.66);
    this.camera.lookAt(x,this.cy,z);this.camera.updateMatrixWorld();
    this.frustum.setFromProjectionMatrix(this.clipMat.multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse));
    const sun=this.lights.key;
    sun.position.set(Math.round(x*3)/3+SUN[0],SUN[1],Math.round(z*3)/3+SUN[2]);
    sun.target.position.set(Math.round(x*3)/3,0,Math.round(z*3)/3);
  }
  start(s){
    this.buildWorld();this.fx.reset();this.fx.tune(s);this.focus(s,0,true);
    this.gameCreated=true;
  }
  project(x,y,z){
    const v=new V(x,y,z).project(this.camera);
    return [(v.x+1)*this.w*.5,(1-v.y)*this.h*.5];
  }
  showActor(e,t,ally=false,hero=false){
    const batch=this.batch,libs=this.libs,fx=this.fx;
    this.boundsSphere.center.set(e.x,(e.h||0)+.91,e.z);
    this.boundsSphere.radius=e.kind==='tank'||e.kind==='plane'?3.6:isChief(e.kind)?4.7:2.56;
    if(!this.frustum.intersectsSphere(this.boundsSphere))return;
    let floor=elevation(e.x,e.z),size=hero?1.119:e.size||1;
    const lift=e.rise>0?e.rise/e.riseSpan:0;
    const pos=matrix(e.x,floor+(e.h||0)-lift*e.r*1.56,e.z,e.a,-lift*.36,0,size*(1-lift*.69));
    const glow=e.flash>.038?lit(0xffcfba,2.04):e.chill>0?lit(0x8fd5ff,2.54):e.corrosion>0?lit(0x97ff72,1.64):e.elite?lit(0xffb688,1.56):hero?lit(0xffedc3,1.65):0xffffff;
    const put=(geo,m)=>batch.put(geo,m,glow,hero?this.lead:this.libs.material);
    if(hero&&e.ride){
      const m=e.ride;
      fx.shadow(e.x,e.z,1.64,2.15,m.dir);
      poseVehicle(put,libs,{kind:'tank',a:m.dir,turret:e.a,recoil:m.kick},t,matrix(e.x,floor+.092,e.z,m.dir,0,0,.829));
      const hatch=matrix(e.x,floor+.906,e.z,e.a,0,0,.994);
      poseSoldier(put,libs,{...e,motion:0},t,hatch,true);
      if(m.boost>t){
        for(const dir of [-.94,.94]){
          const x=e.x-1.68*Math.sin(m.dir)+dir*Math.cos(m.dir);
          const z=e.z-1.68*Math.cos(m.dir)-dir*Math.sin(m.dir);
          fx.fire(x,z,.19,.71,t,true);
        }
      }
    }else if(hero||e.kind==='soldier'){
      fx.shadow(e.x,e.z,.646,.693,e.a);
      poseSoldier(put,libs,e,t,e.down?child(pos,0,.19,0,0,1.456,.37):pos,hero,!!e.down);
    }else if(e.kind==='turret'){
      fx.shadow(e.x,e.z,1.03,1.09,0);poseTurret(put,libs.kit,e,t,pos);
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
  airCover(a,t){
    if(!a?.pass)return;
    const dir=a.pass===1?1:-1,age=a.age-.25-(a.pass-1)*2.9;
    const x=a.from+dir*(age-.94)*17.45,z=a.line+.9*age;
    if(age>2.7||!this.near(x,z,5))return;
    const h=4.22+Math.max(0,age-1)*1.22;
    const root=matrix(x,h,z,dir*1.519,0,-dir*.19,1.114);
    this.fx.shadow(x+1.74,z+1.29,2.86,1.92,dir*1.519,0x111423);
    poseVehicle((g,m)=>this.batch.put(g,m),this.libs,{kind:'plane',id:76},t,root);
    this.fx.glow(new V(x-dir*1.86,h,z),.73,0xff7616);
    if(this.detail)for(let side of [-1,1]){
      const tip=new V(2.28*side,0,.184).applyMatrix4(child(root,0,0,0,0,0,.302*Math.sin(t*1.3+76)));
      this.fx.line(tip,tip.clone().add(new V(-dir*3,-.067,-.13)),.026,0xb8e2e8);
    }
  }
  fallen(s,t){
    const j=indexAt(s.player.z);
    for(let i=Math.max(1,j-1);i<=j+1;i++){
      const record=recordOf(s,i);
      if(!s.front.records[i])continue;
      for(const a of getBand(i).guards){
        if(record[a.key]!==0||!this.near(a.x,a.z,2)||a.kind!=='soldier'||s.corpses.some(c=>c.key===a.key))continue;
        const root=matrix(a.x,elevation(a.x,a.z)+.173,a.z,a.x*1.777,1.526,.24);
        poseSoldier((g,m)=>this.batch.put(g,m,0x999999),this.libs,{...a,h:0,a:a.dir,id:1},t,root,false,true);
        this.fx.shadow(a.x,a.z,.76,1.07,0,0x611b15);
      }
    }
  }
  render(s,dt){
    this.focus(s,dt);
    const p=s.player,t=s.time,fx=this.fx;
    fx.tune(s);
    this.look.strength.value=this.settings.print??(this.settings.style==='light'?0:1.13);
    const lane=laneAt(p.x),d=-this.cz,heat=this.look.heat.value=lane?0:heatAt(this.cz);
    this.scene.fog.color.copy(fogColors[0]).lerp(fogColors[1],smooth(32,74,d)).lerp(fogColors[2],smooth(75,120,d)).lerp(fogColors[3],smooth(116,195,d)).lerp(fogColors[4],smooth(188,224,d)*(1-heat));
    this.lights.key.color.copy(LIGHTS[0]);this.lights.key.color.g*=1-.46*heat;this.lights.key.color.b*=1-.43*heat;
    this.lights.sky.color.copy(LIGHTS[1]);
    if(lane){
      this.scene.fog.color.set(lane<0?0x7dada0:0x9adefd);
      this.lights.key.color.set(lane<0?0xf7de8a:0xd1efff).multiplyScalar(lane<0?3.52:3.19);
      this.lights.sky.color.set(lane<0?0x92dcc9:0x75c4ff).multiplyScalar(1.75);
    }
    this.terrain.update(this);
    this.batch.start();
    this.fallen(s,t);
    drawFront(this,s);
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
    this.libs.grafts.configure(p.form,s.forms);
    this.showActor(p,t,true,true);
    this.airCover(s.front.air,t);
    fx.ground('hoop',p.x,p.z,p.ride?2.46:.809,0xffe8a2,.169);
    if(p.invul>.02)fx.ground('hoop',p.x,p.z,p.ride?2.58:.948,0x82f6ff,.251);
    warEffects(this,s);fx.world(s,dt);
    this.batch.end();
    this.renderer.render(this.scene,this.camera);
  }
  showcase(id,t,spin=0,assembly=null){
    if(!this.demo)inspectScene(this,material,lights);
    inspect(this,id,t,spin,assembly);
  }
}
