import * as T from 'three';
import {Batch,child,matrix} from './geometry.js';
import {drawGun} from './arms.js';
import {poseMonster} from './monsters.js';
import {poseSoldier} from './soldier.js';
import {foes,weapons} from './catalog.js';
import {TAU,randomSource} from './field.js';

// Projected sizes include the full spread of the claws, mantle and wings.
// Orthographic projection keeps the comparisons stable through a full turn.
// Width, height, aim height, pedestal radius.
const framing={
  stalker:[3.62,2.46,.82,1.55],spore:[3.01,2.32,.71,1.27],vine:[3.84,3.01,1.09,1.48],
  burrow:[3.43,2.41,.63,1.65],kite:[4.3,4.36,1.66,1.84],ram:[4.19,3.21,.94,1.82],
  bastion:[6.53,4.87,1.31,2.91],matron:[7.21,6.72,2.31,3.09],breaker:[7.22,6.27,2.35,3.21],
  ark:[10.84,8.82,2.32,3.14],hero:[3.87,3.25,1.012,1.38],beetle:[2.98,1.99,.54,1.28],skitter:[2.38,1.64,.46,1.01],
  spitter:[3.31,2.21,.57,1.52],wing:[3.73,4.3,1.654,1.52],demon:[3.24,3.38,1.16,1.23],
  titan:[4.42,4.72,1.661,1.71],horror:[5.25,5.34,2.096,2.03],queen:[7.6,4.97,1.423,3.18],
  herald:[8.21,7.39,2.808,2.73],boss:[6.87,7.61,2.713,2.62]
};
function blueprint(){
  const c=document.createElement('canvas');c.width=c.height=640;
  const rnd=randomSource(75),g=c.getContext('2d',{alpha:false});
  const grad=g.createRadialGradient(320,320,39,320,320,432);
  grad.addColorStop(0,'#3a5b65');grad.addColorStop(.59,'#1b3445');grad.addColorStop(1,'#101e2b');
  g.fillStyle=grad;g.fillRect(0,0,640,640);
  for(let i=0;i<=32;i++){
    g.fillStyle=i%4?'#9ccbd811':'#b0ddd625';
    g.fillRect(20*i,0,1,640);g.fillRect(0,20*i,640,1);
  }
  g.translate(320,320);
  for(let y=-3;y<4;y++)for(let x=-3;x<4;x++){
    g.fillStyle='#cef7ee39';g.fillRect(x*80-4,y*80,9,1);g.fillRect(x*80,y*80-4,1,9);
  }
  g.strokeStyle='#9acdd333';g.lineWidth=1.2;
  for(let r of [177,232,239]){
    g.beginPath();g.arc(0,0,r,0,TAU);g.stroke();
  }
  for(let j=0;j<108;j++){
    g.fillStyle=j%9?'#c7e7d433':'#f5d7a488';
    g.fillRect(-.5,238,1,j%9?4:13);g.rotate(TAU/108);
  }
  for(let i=0;i<26087;i++){
    g.fillStyle=i%3?'#13172225':'#c3cbb81c';
    g.fillRect(rnd()*640-320,rnd()*640-320,1+rnd(),1);
  }
  const edge=g.createRadialGradient(0,0,248,0,0,318);
  edge.addColorStop(0,'#0e1c2800');edge.addColorStop(1,'#0e1c28');g.fillStyle=edge;g.fillRect(-320,-320,640,640);
  const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;return tex;
}
function dial(){
  const c=document.createElement('canvas');c.width=c.height=512;
  const g=c.getContext('2d');
  g.translate(256,256);g.fillStyle='#0f1f28';
  g.beginPath();g.arc(0,0,254,0,TAU);g.fill();
  const grad=g.createRadialGradient(0,0,29,0,0,239);
  grad.addColorStop(0,'#060d14');grad.addColorStop(1,'#2c424b');
  g.fillStyle=grad;g.beginPath();g.arc(0,0,247,0,TAU);g.fill();
  for(let r of [208,245]){
    g.strokeStyle='#d5ba7b';g.lineWidth=2;g.beginPath();g.arc(0,0,r,0,TAU);g.stroke();
  }
  for(let n=0;n<96;n++){
    g.fillStyle=n%4?'#97a7a7':'#f5d29a';g.fillRect(-1,215,2,n%4?12:20);
    if(n%24===0){g.fillStyle='#eb5229';g.fillRect(-7,203,14,36)}
    g.rotate(TAU/96);
  }
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
  const plane=new T.Mesh(new T.PlaneGeometry(2,2),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}));
  plane.rotation.x=-Math.PI/2;return plane;
}
export function inspectScene(v,material,lights){
  const scene=v.demo=new T.Scene();
  scene.background=blueprint();
  v.demoBatch=new Batch(scene,material());
  v.demoCamera=new T.OrthographicCamera(-1,1,1,-1,.1,85);
  const k=lights(scene,false);
  k.key.position.set(-5,7,5);k.key.intensity=1.15;
  k.fill.position.set(1,3,-5);k.fill.color.set(0xadeaff);k.fill.intensity=2.14;
  scene.add(new T.AmbientLight(0xffecda,.35));
  v.pedestal=dial();scene.add(v.pedestal);
  v.flash=new T.Mesh(new T.OctahedronGeometry(1),new T.MeshBasicMaterial({color:0xff7426}));
  scene.add(v.flash);
}
export function inspect(v,id,t,spin,assembly){
  const scene=v.demo,b=v.demoBatch,libs=v.libs,gun=libs.guns[id],foe=libs.foes[id];
  const put=(g,m)=>b.put(g,m);
  const view=v.demoCamera,w=v.w,h=v.h,narrow=w<=h;
  const rect=v.galleryRect||{top:h*.12,bottom:h*.576};
  const pane=assembly?.rect;
  const width=pane?.width??w*(narrow?.936:.519),height=Math.max(30,pane?.height??(narrow?rect.bottom-rect.top:h*.802));
  const midX=pane?pane.left+width*.5:w*(narrow?.5:.706),midY=pane?pane.top+height*.5:narrow?rect.top+height*.5:h*.494;
  libs.grafts.configure(id,assembly?.forms||[]);
  const fangs=libs.grafts.fangs;
  const [W,H,y,r]=gun?[gun.length+(fangs?1.29:.789),assembly?1.292:1.19,0,0]:framing[id];
  const unit=Math.max(W/width,H/height);
  Object.assign(view,{left:-midX*unit,right:(w-midX)*unit,top:midY*unit,bottom:(midY-h)*unit});
  view.position.set(0,y+(gun?2.43:6.23),25);view.lookAt(0,y,0);view.updateProjectionMatrix();
  const radius=assembly?Math.min(height*2.32,width*1.37):Math.min(height*1.12,width*.806),tex=scene.background;
  tex.repeat.set(w/radius,h/radius);tex.offset.set(.5-midX/radius,.5-(h-midY)/radius);
  v.pedestal.visible=!!r;v.pedestal.scale.setScalar(r);
  v.flash.visible=false;
  const dt=t-(v.actedAt??-1e3);
  const a=spin-(foe?.halo?.37:id==='hero'?.958:.684);
  const recoil=Math.max(0,1-dt/.304),wind=dt<.41?.41-dt:0;
  const attack=dt>.41&&dt<.91?Math.sin((dt-.41)*Math.PI*2):0;
  const root=matrix(0,foes[id]?.fly||0,0,a);
  b.start();
  if(gun){
    const gunRoot=child(matrix(0,Math.sin(t*2.7)*.024,0,spin+Math.PI/2-(id==='triple'?.59:.317),-.071-recoil*.128,.202),0,0,-(gun.length-.36)*.5-recoil*.087-(fangs?.196:0));
    drawGun(put,gun,gunRoot,.154*Math.sin(t*3)+.211+recoil*.511,t,assembly?libs.grafts:null);
    if(recoil>.25){
      v.flash.position.set(0,0,gun.length+.085).applyMatrix4(gunRoot);
      v.flash.visible=true;v.flash.material.color.set(weapons[id].color);
      v.flash.quaternion.setFromRotationMatrix(gunRoot);
      v.flash.scale.set(.157*recoil,.117*recoil,.33*recoil);
    }
  }else if(foe){
    poseMonster(put,libs,{kind:id,walk:t*4,id:1,motion:.07,wind,maxWind:.41,recoil:attack*.194,exposed:dt<1.41||t%4.4>2.9?1:0},t,root);
  }else poseSoldier(put,libs,{form:'rifle',skin:assembly?.skin||v.outfit,role:assembly?.role,h:0,walk:0,id:1,a,dir:a,recoil:.138*recoil},t,root,!assembly?.role);
  b.end();v.renderer.render(scene,view);
}
