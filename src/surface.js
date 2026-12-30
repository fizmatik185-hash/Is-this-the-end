import * as T from 'three';
import {ditch,elevation,randomSource,bound,mix,smooth,sq} from './field.js';
import {road,railZ,getBand,indexAt,district} from './front.js';

export const TILE=20;
export const SUN=[-17,15,-12],FILL=[5,6,4];
export const LIGHTS=[new T.Color(0xffddab).multiplyScalar(3.67),
  new T.Color(0xa0d2f2).multiplyScalar(1.58),new T.Color(0x735c73).multiplyScalar(1.5),
  new T.Color(0x83acdc).multiplyScalar(.63)];
const V=T.Vector3,C=T.Color;
// A small tiling print, generated once. It is mapped in world coordinates so
// paper fibres are attached to the ground instead of flickering on the camera.
function inkTexture(){
  const rnd=randomSource(61),c=document.createElement('canvas');c.width=c.height=512;
  const g=c.getContext('2d',{alpha:false});
  g.fillStyle='#fbfbf7';g.fillRect(0,0,512,512);
  for(let n=0;n<13650;n++){
    const x=rnd()*512,y=rnd()*512,width=1+rnd()*7,height=.43+rnd()*1.21;
    g.fillStyle=n%3===1?'#4b565c':'#746551';g.globalAlpha=.045+rnd()*.27;
    g.beginPath();g.moveTo(x,y);g.lineTo(x+width,y-.48*width);g.lineTo(x+height,y+height);g.fill();
  }
  g.strokeStyle='#49463a';
  for(let n=0;n<86;n++){
    let x=rnd()*512,y=rnd()*512;
    g.globalAlpha=rnd()*.23+.09;g.lineWidth=.62+rnd()*.727;
    g.beginPath();
    for(let k=0;k<4;k++){
      let w=(3+9*rnd())*(k===3?.6:1);
      g.moveTo(x-k*.8,y+k*2.5);g.lineTo(x-k*.8+w,y+k*2.5-.54*w);
    }
    g.stroke();
  }
  let tex=new T.CanvasTexture(c);tex.wrapS=tex.wrapT=T.RepeatWrapping;
  tex.colorSpace=T.SRGBColorSpace;
  return tex;
}
// Two ways to print the same field. The poster look cuts the light into
// pigmented bands. The natural look keeps continuous shading and cooler fog.
export function printShader(material,style,person=false){
  const before=material.onBeforeCompile.bind(material);
  const suffix=person?'actor':'scenery';
  material.onBeforeCompile=shader=>{
    before(shader);
    shader.uniforms.printStrength=style.strength;
    shader.uniforms.inferno=style.heat;
    shader.fragmentShader='uniform float printStrength;\nuniform float inferno;\n'+shader.fragmentShader;
    const key='#include <opaque_fragment>';
    const rim=person?`
      float edge=1.-abs(dot(normalize(vViewPosition),normal));
      float shine=smoothstep(.53,.91,edge)*max(0.,normal.y+.39*abs(normal.x));
      outgoingLight+=shine*mix(vec3(.31,.39,.42),vec3(.58,.126,.014),inferno)*.62;
      outgoingLight*=1.-(.48*printStrength)*smoothstep(.82,.997,edge);
    `:'';
    shader.fragmentShader=shader.fragmentShader.replace(key,rim+`
      float lum=dot(outgoingLight,vec3(.29,.58,.13));
      float stepTone=sqrt(max(.0001,lum));
      float cut=(floor(stepTone*8.0)+.5)/8.0;
      vec3 pigment=outgoingLight*mix(1.,clamp(cut*cut/(.0001+lum),.57,1.5),.54*printStrength);
      float ink=1.-smoothstep(.009,.176,lum);
      vec3 shadowTint=mix(vec3(.005,.014,.024),vec3(.025,.004,.021),inferno);
      pigment=mix(pigment*vec3(1.074,1.019,.987),
        pigment*mix(vec3(.67,.82,1.05),vec3(1.13,.64,.76),inferno)+shadowTint,ink*.82);
      outgoingLight=mix(outgoingLight,pigment,printStrength);
      `+key);
  };
  material.customProgramCacheKey=()=> 'winter-print-3-'+suffix;
  return material;
}
export function makeLook(){
  return {strength:{value:1},heat:{value:0}};
}
export function makeGroundMaterial(look){
  return printShader(new T.MeshLambertMaterial({map:inkTexture(),vertexColors:true}),look);
}
const snow=new C(0xe6efea),frost=new C(0x8facba),blue=new C(0x486678),frozen=new C(0x364653),
  clay=new C(0x827567),mud=new C(0x504e4f),warm=new C(0xab744a),night=new C(0x262530),
  ash=new C(0x595060),scar=new C(0x562934),pit=new C(0x221f2d),charcoal=new C(0x17232e);
const tintLate={
  bone:new C(0x542434),gate:new C(0x163446),hive:new C(0x854032),
  grove:new C(0x41555a),iron:new C(0x392935),field:new C(0x613434)
};
const glowLate={bone:1,gate:.135,hive:1,grove:.024,iron:.727,field:1};
const groundDye=new C();
const districtsAt=z=>{
  const k=Math.floor(-z/40),d=-z-k*40;
  return [district(k),district(k+1),smooth(6,34,d)];
};
export function heatAt(z){
  if(z>=-168)return smooth(78,192,-z);
  const [a,b,r]=districtsAt(z);
  return smooth(78,192,-z)*mix(glowLate[a],glowLate[b],r);
}
const rough=(x,z)=>{
  let k=Math.imul((x*2)|0,212809493)^Math.imul((z*2)|0,702395653);
  k=Math.imul(k^(k>>>16),2246822507);
  return ((k^(k>>>13))>>>0)/4294967296;
};
const bioColors=[0x153f3e,0x65913f,0x927243,0x376547,0x68992a,0x254843,0x437fa9,0xa6e7f6,0xdefaff,0x569ed5,0x55cfe4].map(x=>new C(x));
const color=new C(),dust=new C(),normal=new V();
function pigment(band,x,z,c){
  const d=-z,wear=smooth(32,142,d),heat=smooth(112,212,d);
  const grain=rough(x,z);
  const a=Math.sin(x*.497+z*.3+Math.sin(z*.478)),b=Math.cos(z*.68+x*.363);
  const patch=a+.71*b+.54*Math.sin(x*.973+z*2.173)+.21*Math.cos(x*2.6-z*.341)+.49*grain;
  const soot=smooth(.44,1.22,patch+.37*wear);
  if(Math.abs(x)>30.5){
    const green=x<0,path=Math.abs(Math.abs(x)-47.5-Math.sin(z*.153)*1.45);
    const m=bioColors;
    if(green){
      c.copy(m[0]).lerp(m[1],smooth(-1.7,1.8,patch)).lerp(m[2],1-smooth(1.34,3.17+patch*.27,path));
    }else c.copy(m[6]).lerp(m[7],smooth(-1.6,.38,patch)).lerp(m[8],smooth(.34,2.1,patch));
    for(const p of band.pools){
      const q=Math.hypot(x-p.x,z-p.z)/p.r;
      if(q>1.3)continue;
      c.lerp(m[green?p.kind==='poison'?4:5:9],1-smooth(.78,1.18,q));
      if(q<.9)c.lerp(m[green?3:10],.35+.16*a);
    }
    let shade=.8+.19*grain;
    for(const o of band.obstacles){
      if(Math.abs(o.x-x)>4||Math.abs(o.z-z)>4)continue;
      const r=Math.hypot(x-o.x,z-o.z);
      shade*=.53+.47*smooth(.28*o.r,2.21*o.r,r);
    }
    return c.multiplyScalar(shade);
  }
  const offset=x-road(z);
  // Two narrow dark ruts with a snow ridge between them. The road slowly
  // disappears where the forward units have stopped returning.
  const rut=Math.abs(Math.abs(offset)-.985);
  const track=(1-smooth(1.42,2.64+.287*patch,Math.abs(offset)))*(1-smooth(55,155,d));
  const furrow=1-smooth(.174,.482+grain*.17,rut);
  const hollow=ditch(x,z,band);
  c.copy(frost).lerp(snow,smooth(-1.6,.8,patch+.38));
  c.lerp(blue,smooth(-.31,1.48,-patch)*.52);
  c.lerp(clay,.51*soot+.143*grain);
  c.lerp(mud,(.29+.38*furrow+.16*grain)*track);
  dust.copy(ash).lerp(warm,soot*.632);
  c.lerp(dust,wear*(.52+grain*.27));
  dust.copy(scar).lerp(night,.52+.42*a);
  c.lerp(dust,heat*.862);
  if(d>166){
    c.lerp(groundDye,smooth(166,198,d)*(.58+.187*b+.121*grain));
    c.lerp(night,(1-soot)*.162*smooth(166,198,d));
  }
  let shade=.836+.185*grain+.046*b;
  if(hollow<2.45){
    c.lerp(mud,1-smooth(1.35,2.45,hollow));
    shade*=.38+.62*smooth(.26,1.612,hollow);
  }
  for(const [cx,cz,r] of band.craters){
    let dx=cx-x,dz=cz-z;
    if(Math.abs(dx)>r*1.72||Math.abs(dz)>r*1.72)continue;
    const q=Math.sqrt(dx*dx+dz*dz)/r+grain*.121;
    c.lerp(heat>.45?pit:charcoal,1-smooth(.79,1.412,q));
    shade*=.55+.45*smooth(.24,1.14,q);
    if(q<.52&&d<95)c.lerp(frozen,.625);
  }
  if(band.i===1)c.lerp(mud,(1-smooth(1.1,2.4,Math.abs(z-railZ(x))))*.815);
  for(let o of band.obstacles){
    let dx=x-o.x,dz=z-o.z,r=o.r;
    if(Math.abs(dx)>r+6||Math.abs(dz)>r+5)continue;
    let q=Math.sqrt(dx*dx+dz*dz)/r;
    if(q<1.81){
      shade*=.36+.64*smooth(.66,1.71,q);
      c.lerp(o.kind==='wreck'||o.kind==='stove'?pit:blue,.83*(1-smooth(.8,1.8,q)));
    }
    // Cold, long-edged contact shadows survive even with shadow maps off.
    let u=bound((dx*.81+dz*.58)/1.295,0,o.h);
    let shape=Math.sqrt(sq(dx-u*1.067,dz-u*.766))/(r+.065);
    if(shape<1.34)shade*=.582+.418*smooth(.55,1.34,shape);
  }
  return c.multiplyScalar(shade);
}
export function groundTile(tx,tz){
  const n=TILE*2,g=new T.PlaneGeometry(TILE,TILE,n,n);
  g.rotateX(-Math.PI/2);
  const x0=tx*TILE,z0=(tz+.5)*TILE;
  let p=g.attributes.position,uv=g.attributes.uv,b=g.attributes.normal,colors=new Float32Array(p.count*3);
  let band;
  for(let j=0;j<p.count;j++){
    const x=x0+p.getX(j),z=z0+p.getZ(j);
    const h=elevation(x,z);
    p.setY(j,h);uv.setXY(j,x*.126-z*.031,z*.126+x*.031);
    if(j%(n+1)===0){
      band=getBand(indexAt(z));
      if(z< -166){
        const [a,b,k]=districtsAt(z);
        groundDye.copy(tintLate[a]).lerp(tintLate[b],k);
      }
    }
    pigment(band,x,z,color).toArray(colors,j*3);
    normal.set(elevation(x-.5,z)-elevation(x+.5,z),1,elevation(x,z-.5)-elevation(x,z+.5)).normalize();
    b.setXYZ(j,normal.x,normal.y,normal.z);
  }
  return {position:p.array,uv:uv.array,normal:b.array,color:colors,index:g.index.array};
}
export function mountFloor(tx,tz,data,material){
  const g=new T.BufferGeometry();
  for(const name of ['position','color','uv','normal']){
    g.setAttribute(name,new T.BufferAttribute(data[name],name==='uv'?2:3));
  }
  const x=tx*TILE,z=tz*TILE,n=TILE*2;
  const order=new Uint16Array(data.index.length);
  // A tile has sixteen patches. Keep adjacent strips in the same draw call
  // but skip the vertices of patches outside the view, even on a wide phone.
  const cells=[];
  let cursor=0;
  for(let row=0;row<4;row++)for(let col=0;col<4;col++){
    const loX=x-TILE*.5+col*5,loZ=z+row*5;
    const range=new T.Box3(new V(loX,-2.01,loZ),new V(loX+5,1.33,loZ+5)).expandByScalar(1.61);
    cells.push({range,offset:cursor});
    for(let j=0;j<10;j++){
      const offset=((row*10+j)*n+col*10)*6;
      order.set(data.index.subarray(offset,offset+60),cursor);cursor+=60;
    }
  }
  const index=new T.BufferAttribute(new Uint16Array(order.length),1);
  index.setUsage(T.DynamicDrawUsage);g.setIndex(index);
  const m=new T.Mesh(g,material);m.position.set(x,0,z+TILE*.5);m.receiveShadow=true;
  m.frustumCulled=false;
  let last=-1;
  m.cover=frustum=>{
    let bits=0;
    for(let j=0;j<cells.length;j++)if(frustum.intersectsBox(cells[j].range))bits|=1<<j;
    if(last===bits)return;
    m.visible=!!bits;last=bits;
    if(bits){
      let count=0;
      for(let j=0;j<cells.length;j++)if(bits&(1<<j)){
        const off=cells[j].offset;
        index.array.set(order.subarray(off,off+600),count);count+=600;
      }
      g.setDrawRange(0,count);
      index.clearUpdateRanges();index.addUpdateRange(0,count);index.needsUpdate=true;
    }
  };
  return m;
}
