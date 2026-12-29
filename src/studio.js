import * as T from 'three';
import {matrix,Batch} from './geometry.js';
import {poseSoldier} from './soldier.js';

// One rig serves the interactive view and the contact sheet in the catalogue.
// Hardware instancing also batches the scarf, legs and moving gun parts.
export function studioRig(){
  const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.1,42);
  const material=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
  material.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
      float rim = pow(max(0.,1.0-abs(normal.z)),3.);
      float grain = fract(52.982 * fract(dot(gl_FragCoord.xy, vec2(.06711, .005837))));
      float shade = (1.-smoothstep(-.27,.41,normal.y-normal.x*.47+normal.z*.18));
      // Speckles in the light, sparse dry-brush hatching in the shade.
      float hatch = smoothstep(.81,.97,sin(dot(gl_FragCoord.xy,vec2(.54,-.67))+grain*.79));
      outgoingLight *= 1.+.126*(grain-.5)-shade*(.20+.29*hatch);
      outgoingLight = mix(outgoingLight,outgoingLight*vec3(.68,.87,1.33),shade*.87);
      if(grain>.988)outgoingLight+=vec3(.064,.051,.029);
      vec3 edge = mix(vec3(.17,.29,.39), vec3(.93,.52,.19), smoothstep(-.7,.4,normal.x));
      outgoingLight += edge * rim * max(0.,.56+.38*normal.y);
      outgoingLight = max(vec3(.006,.009,.015), outgoingLight);
      #include <opaque_fragment>
    `);
  };
  const key=new T.DirectionalLight(0xffe1bc,3.42),bounce=new T.DirectionalLight(0xaddfff,1.37);
  const hair=new T.DirectionalLight(0xffc47b,3.64);
  key.position.set(-3.3,5,4);bounce.position.set(3,1,2);hair.position.set(3.5,4,-5);
  key.castShadow=true;
  key.shadow.mapSize.set(512,512);
  key.shadow.bias=-.00062;key.shadow.normalBias=.007;
  key.target.position.y=1.08;
  Object.assign(key.shadow.camera,{left:-2.06,right:2.06,bottom:-1.9,top:1.9,near:2.6,far:10.5});
  key.shadow.camera.updateProjectionMatrix();
  scene.add(key.target);
  scene.add(new T.HemisphereLight(0xfff3da,0x8593ac,1.37),key,bounce,hair);
  const floor=new T.Mesh(new T.PlaneGeometry(2.61,2.35),new T.ShaderMaterial({
    transparent:true,depthWrite:false,
    vertexShader:'varying vec2 st;void main(){st=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`varying vec2 st;
      void main(){
        vec2 p=st*vec2(1.46,2.57);
        float ambient=exp(-dot(p,p)*1.86);
        vec2 boots=(vec2(abs(p.x)-.257,p.y+.234)*vec2(1.58,1.));
        float a=ambient*.52+exp(-dot(boots,boots)*5.73)*.63;
        gl_FragColor=vec4(.047,.119,.161,min(1.,a));
      }`
  }));
  floor.rotation.x=-Math.PI/2;floor.position.y=.005;scene.add(floor);
  return {camera,scene,floor,batch:new Batch(scene,material)};
}
export const baseAngle=.438;
export function studioPose(rig,libs,look,t=0,portrait=false){
  const {camera,batch,floor}=rig;
  const {id,angle=baseAngle,zoom=0,tilt=0,aspect=1,pose=0}=look;
  const walking=pose===2;
  const tall=['fiend','abyss','dawn','frost','signal','wolf'].includes(id);
  // Horns, the antenna and the rotating halo reach above an ordinary
  // helmet. Preserve the boots' baseline while reserving space overhead.
  const crown=id==='swarm'?.161:id==='skull'?.103:id==='abyss'||id==='dawn'?.146:0;
  const lift=crown+(walking?.057:0)+(portrait?0:Math.abs(tilt)*.259);
  const extent=(tall?2.665:2.39)+lift;
  const mix=(a,b)=>a+(b-a)*zoom;
  const height=portrait?(tall?1.586:1.328)+crown:Math.max(mix(extent,(tall?1.52:1.29)+lift),
    mix(pose?3.27:2.34,id==='raven'?1.663:1.487)/aspect);
  const target=(portrait?(tall?1.742:1.621):mix(tall?1.171:1.06,tall?1.741:1.61))+lift*.474;
  const pitch=portrait?.12:.125+tilt;
  const center=portrait?-.012:.031+(pose?.242*Math.sin(angle-.139):.126*Math.sin(angle+.712))*(1-zoom);
  camera.position.set(0,target+10*Math.sin(pitch),10*Math.cos(pitch));
  camera.lookAt(0,target,0);
  Object.assign(camera,{left:-height*aspect*.5+center,right:height*aspect*.5+center,top:height*.5,bottom:-height*.5});
  camera.updateProjectionMatrix();
  floor.visible=!portrait&&zoom<.69;
  floor.rotation.z=angle;
  batch.start();
  poseSoldier((g,m)=>batch.put(g,m),libs,{
    form:'rifle',skin:id,id:1,h:0,walk:t*8.57,motion:walking?.9:0,
    a:angle,dir:angle,rest:!pose,studio:true,pitch:pose===1?.082:0
  },t,matrix(0,0,0,angle),true);
  batch.end();
}
// Only the rectangular area occupied by the figure needs a drawing buffer.
// No second WebGL context or model downloads, even while switching skins.
export function drawStudio(v,look,t){
  const rig=v.rig??=studioRig(),r=v.renderer,el=v.canvas;
  const {width:w,height:h,left,top}=look.rect;
  if(w<=0||h<=0)return;
  const eco=v.level==='eco';
  const ratio=Math.min(eco?1.32:2.15,Math.sqrt((eco?376000:1250000)/(w*h)));
  const rw=Math.max(1,Math.round(w*ratio)),rh=Math.max(1,Math.round(h*ratio));
  if(el.width!==rw||el.height!==rh)r.setSize(rw,rh,false);
  if(v.rigRect!==look.rect){
    Object.assign(el.style,{left:left+'px',top:top+'px',width:w+'px',height:h+'px'});
    v.rigRect=look.rect;
  }
  studioPose(rig,v.libs,{...look,aspect:w/h},t);
  r.shadowMap.needsUpdate=true;
  r.setClearColor(0,0);
  r.render(rig.scene,rig.camera);
  r.setClearColor(0x8d6857,1);
}
export function leaveStudio(v){
  if(!v?.rigRect)return;
  v.rigRect=null;
  v.canvas.removeAttribute('style');
  v.resize();
}
