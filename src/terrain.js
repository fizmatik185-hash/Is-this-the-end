import {groupScene} from './sectors.js';
import * as T from 'three';
import {Shape,child,matrix,tint} from './geometry.js';
import {makeScenery} from './props.js';
import {poseSoldier} from './soldier.js';
import {rubble,randomSource,segments,craters,elevation,ditch,SIZE,LIMIT,CELLS,TAU,sq,smooth,mix,clearSpot} from './field.js';

function groundTexture(rand){
  const c=document.createElement('canvas');c.width=c.height=512;
  const ctx=c.getContext('2d',{alpha:false});
  ctx.fillStyle='#ede8e1';ctx.fillRect(0,0,512,512);
  for(let j=0;j<26000;j++){
    let x=rand()*512,y=rand()*512,r=rand();
    ctx.fillStyle=['#786f68','#b8a281','#fffef1','#fffefa','#968784'][j%5];
    ctx.globalAlpha=.052+r*.25;
    ctx.fillRect(x,y,r*1.24+1,r*1.26+.43);
  }
  for(let j=0;j<1240;j++){
    let x=rand()*512,y=rand()*512,r=rand()**2*6;
    ctx.fillStyle=j%2?'#604b40':'#fff5e5';ctx.globalAlpha=.22+rand()*.15;
    ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+r,y+r*.51);ctx.lineTo(x+r*(rand()-.2),y+r*1.3);ctx.fill();
  }
  let tex=new T.CanvasTexture(c);
  tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(11,11);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=2;
  return tex;
}
function groundMesh(rng){
  let g=new T.PlaneGeometry(2*SIZE,2*SIZE,CELLS,CELLS);
  g.rotateX(-Math.PI/2);
  let p=g.attributes.position,c=new T.Color(),colors=[];
  const ochre=new T.Color(0xb49368),cold=new T.Color(0x605e55),dry=new T.Color(0x85715a),dark=new T.Color(0x302d32);
  for(let i=0;i<p.count;i++){
    let x=p.getX(i),z=p.getZ(i),y=elevation(x,z),d=ditch(x,z);
    p.setY(i,y);
    const patch=Math.sin(x*.48+Math.sin(z*.96)+1.2)+Math.cos(z*.67+x*.28)+Math.sin(z*.33+x*.19)+.442*Math.cos(2.02*x+.74*z)+.36*Math.sin(2.31*z-.64*x);
    c.copy(cold).lerp(ochre,smooth(-2.85,3.15,patch)).lerp(dry,.278);
    // Deep furrows, raised sunlit rims, char and ambient occlusion at points of contact.
    let shade=1.12+.25*(rng()-.5);
    if(d<2.6){
      shade*=.49+.51*smooth(.57,1.579,d);
      c.lerp(dry,.54);
    }
    for(const [cx,cz,r] of craters){
      if(Math.abs(cx-x)>r*1.44||Math.abs(cz-z)>r*1.44)continue;
      let q=Math.sqrt(sq(cx-x,cz-z))/r;
      c.lerp(dark,1-smooth(.25,1.2,q));shade*=.51+.49*smooth(.24,.81,q);
    }
    for(let o of rubble){
      if(Math.abs(o.x-x)>o.r+2||Math.abs(o.z-z)>o.r+2)continue;
      const q=Math.sqrt(sq(o.x-x,o.z-z))/o.r;
      shade*=(.45+.55*smooth(.60,1.51,q));
      if(o.kind==='wreck')c.lerp(dark,.88*(1-smooth(.67,1.82,q)));
    }
    const edge=Math.max(Math.abs(x),Math.abs(z));
    c.lerp(dark,.57*smooth(29,36,edge));
    c.multiplyScalar(shade);colors.push(c.r,c.g,c.b);
  }
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.computeVertexNormals();
  const m=new T.MeshLambertMaterial({vertexColors:true,map:groundTexture(rng)});
  const mesh=new T.Mesh(g,m);mesh.receiveShadow=true;
  // Cull ground by a sliding window of grid quads instead of drawing the entire map.
  const index=g.index;index.setUsage(T.DynamicDrawUsage);
  let previous='';
  mesh.userData.focus=(cx,cz,rx,rz)=>{
    const x0=Math.max(0,Math.floor((cx-rx+SIZE)/2)*4);
    const x1=Math.min(CELLS,Math.ceil((cx+rx+SIZE)/2)*4);
    const z0=Math.max(0,Math.floor((cz-rz+SIZE)/2)*4);
    const z1=Math.min(CELLS,Math.ceil((cz+rz*.74+SIZE)/2)*4);
    const token=[x0,x1,z0,z1].join();
    if(token===previous)return;
    previous=token;
    let write=0;
    const arr=index.array;
    for(let j=z0;j<z1;j++)for(let i=x0;i<x1;i++){
      const a=i+j*(CELLS+1),b=a+CELLS+1;
      arr[write++]=a;arr[write++]=b;arr[write++]=a+1;
      arr[write++]=b;arr[write++]=b+1;arr[write++]=a+1;
    }
    index.clearUpdateRanges();index.addUpdateRange(0,write);index.needsUpdate=true;g.setDrawRange(0,write);
  };
  return mesh;
}
const wood=0x846144,iron=0x514442,coal=0x282529;
export function makeTerrain(scene,libs){
  const rng=randomSource(19441229),rnd=(a,b)=>mix(a,b,rng());
  const geo=makeScenery(),groups=new Map(),fires=[],scorch=[],shadows=[];
  const floor=groundMesh(rng);scene.add(floor);
  const scale=5.75;
  const chunk=(x,z)=>{
    const key=Math.floor(x/scale)*200+Math.floor(z/scale);
    if(!groups.has(key))groups.set(key,new Shape(22,.077));
    return groups.get(key);
  };
  const mark=(x,z,yaw,w,d,opacity=.65)=>shadows.push([x,z,yaw,w,d,opacity]);
  function place(type,x,z,a=0,scale=1,pitch=0,roll=0,height=0){
    const root=matrix(x,elevation(x,z)+height,z,a,pitch,roll,scale);
    chunk(x,z).add(geo[type],root);
    return root;
  }
  for(let o of rubble){
    let {kind,x,z,yaw:a,r}=o;
    if(kind==='wreck'){
      place(kind,x,z,a,.96,rnd(-.126,.127),rnd(-.111,.134),-.22);
      fires.push({x:x-Math.sin(a),z:z-Math.cos(a),h:1.39,r:1.03});
      fires.push({x:x+.36,z:z+.125,h:1.9,r:.61});
      scorch.push([x,z,3.6]);
    }else{
      place(kind,x,z,a);
      if(kind==='bunker'&&x<0)place('flag',x+.31,z-.85,-.32,.825,0,0,2.23);
    }
    mark(x,z,a,kind==='sacks'?.6:r*1.32,r*1.5);
    for(let j=0;j<(r>1.5?27:9);j++){
      let g=rnd(0,TAU),dist=r*rnd(1,1.57);
      let X=x+Math.sin(g)*dist,Z=z+Math.cos(g)*dist;
      chunk(X,Z).box(kind==='wall'?0x86533a:j%2?0x695341:0x534a41,X,elevation(X,Z)+.053,Z,rnd(.1,.42),rnd(.07,.26),rnd(.09,.282),g,rnd(-.42,.33),rnd(-.21,.56));
    }
  }
  // Timbers along both sides of the communication trenches, supports and duckboards.
  for(let {x,z,dx,dz,len,yaw} of segments){
    let count=Math.ceil(len/.64),d=len/count;
    for(let i=0;i<count;i++){
      let px=x+dx*(i+.5)*d,pz=z+dz*(i+.5)*d,h=elevation(px,pz);
      let g=chunk(px,pz);
      if(rng()<.89)g.box(tint(wood,rnd(.68,1.18)),px,h+.058,pz,rnd(1.12,1.52),.114,d*.927,yaw+rnd(-.05,.05),rnd(-.088,.088));
      for(let v of [-1,1]){
        const cx=px+v*dz*.879,cz=pz-v*dx*.879;
        if(ditch(cx,cz)<.69)continue;
        if(i%4===1)g.rod(0x52392b,[cx-v*dz*.062,h,cz+v*dx*.062],[cx,h+1.147,cz],.095,.071,5);
        g.box(0x624431,cx,h+.539,cz,.122,.976,d+.05,yaw,0,rnd(-.1,.1));
        if(i%2===0)for(let j=0;j<2;j++){
          g.box(j?0x8e6346:0x704831,cx+v*dz*.133+dx*d*.42,h+.678+j*.273,cz-v*dx*.133+dz*d*.42,.232,.223,d*1.98,yaw,rnd(-.066,.066));
        }
      }
    }
  }
  const corpse=(x,z,a)=>{
    const m=matrix(x,elevation(x,z)+.184,z,a,Math.PI*.49,rnd(-.33,.36));
    poseSoldier((g,b)=>chunk(x,z).add(g,b,null,.68),libs,{kind:'soldier',dir:a,a,h:0,motion:0,walk:2,id:1},0,m,false,true);
    chunk(x,z).add(libs.guns.ally.core,matrix(x-.695,elevation(x-.695,z)+.071,z-.281,a+.91,0,1.57),null,.87);
    mark(x+.9*Math.sin(a),z+.9*Math.cos(a),a,.66,1.56,.79);
  };
  for(let [x,z,a] of [[2.93,-2.1,.93],[-5.1,5.26,-1.06],[12.7,-6.6,.61],[-11.5,-11.88,1.7],[2.28,15,-1.36],[24,7.2,2.16],[-19,-9,-.84],[-11,12.5,-1],[11.9,25,-2.9],[-4.8,-19,1.56]])corpse(x,z,a);
  for(let [x,z,a] of [[-6,-4.8,1.14],[5.4,6.24,.22],[15,15,.176],[-21,14,-1.21],[-24,-15,-2.51],[7.9,-18,.72],[-11,21,.17],[22,-18,.91],[13,-1.9,.1]]){
    place('engine',x,z,a,.8);
    mark(x,z,a,1.42,1.17);scorch.push([x,z,1.89]);
    if(rng()>.4)fires.push({x,z,h:.42,r:.48});
  }
  for(let [x,z] of [[-6.1,.67],[7.1,-1.64],[-.86,4.61],[-4.84,-5.53],[9.67,10.17],[-13,13],[-12,1.6],[1.4,-11.9],[10.1,-13],[17,15],[22,6],[24,-26],[-11,22.23]]){
    place('crate',x,z,rnd(-.7,.7),.803);
    mark(x,z,0,.88,.71);if(rng()<.6)place('crate',x+.613,z+.483,rnd(.2,.89),.65,.04,.16);
  }
  for(let j=0;j<178;j++){
    let x=rnd(-40,40),z=rnd(-40,40);
    if(!clearSpot(x,z,1)||ditch(x,z)<1.84||sq(x,z)<98||Math.max(Math.abs(x),Math.abs(z))<24&&rng()<.7)continue;
    place(rng()<.5?'tree':'stub',x,z,rnd(0,TAU),rnd(.64,1.27),rnd(-.21,.152),rnd(-.16,.18));
    mark(x,z,0,.51,.82);
  }
  // Stretches of damaged power line.
  for(let line of [[[-18,18],[-12,12],[-3.5,9.16],[3.69,9.26]],[[26,-2],[21,-8],[16,-13],[9,-19]],[[2.5,-12.6],[-5.5,-15.8],[-13.1,-16.7],[-20.6,-14.5]]]){
    let prev;
    for(let [x,z] of line){
      let m=place('pole',x,z,.41,.956,rnd(-.092,.091),rnd(-.25,.25));
      if(prev)for(let v of [-1,1]){
        let a=new T.Vector3(.652*v,3.493,0).applyMatrix4(prev),b=new T.Vector3(.652*v,3.493,0).applyMatrix4(m),l=a;
        for(let k=1;k<=7;k++){
          let next=a.clone().lerp(b,k/7);next.y-=.807*Math.sin(k*Math.PI/7);
          chunk(x,z).rod(coal,l.toArray(),next.toArray(),.018,.018,3,true);l=next;
        }
      }
      prev=m;
    }
  }
  // Tank tracks gouged into the dirt.
  for(let [sx,sz,a,length] of [[6,-4,2.12,16],[-10,9,1.29,16],[10,-15,1.57,25],[4,23,1.46,16]]){
    for(let i=0;i<length*3;i++)for(let v of [-1,1]){
      let x=sx-i*.33*Math.sin(a)+v*Math.cos(a)*.983,z=sz-i*.33*Math.cos(a)-v*Math.sin(a)*.983;
      if(ditch(x,z)<1.817||rng()<.29)continue;
      chunk(x,z).box(0x675547,x,elevation(x,z)+.006,z,rnd(.38,.567),.022,.092,a+rnd(-.12,.12));
    }
  }
  // No-man's-land and a visible wire perimeter.
  for(let k=0;k<4;k++){
    let a=TAU*k/4,v=Math.sin(a),w=Math.cos(a);
    for(let i=-33;i<=33;i+=3){
      const x=v*(LIMIT+.84)+w*i,z=w*(LIMIT+.84)-v*i,g=chunk(x,z);
      g.rod(wood,[x,elevation(x,z)-.3,z],[x+.1,elevation(x,z)+1.52,z],.117,.073,5);
      if(i%2===0)g.box(0xc13b20,x+.054,elevation(x,z)+1.201,z,.376,.254,.137,a,0,.193);
      for(let h of [.61,1.022]){
        let b=[x,elevation(x,z)+h,z],end=[x+3*w,elevation(x+3*w,z-3*v)+h,z-3*v];
        g.rod(coal,b,end,.033,.033,4);
      }
      for(let j=0;j<3;j++)g.rod(iron,[x+j*w,.88,z-j*v],[x+(j+.25)*w,1.204,z-(j+.25)*v],.042,0,4);
      if(rng()>.28){
        let c=x+v*rnd(4,7),d=z+w*rnd(4,7);
        place(jumble(i),c,d,a+rnd(-1,1),rnd(1.1,1.78));
      }
    }
  }
  function jumble(i){return i%2?'wall':'stub'}
  // Grass, stones, ash, scattered boards. Batches are culled as entire field sectors.
  for(let k=0;k<3960;k++){
    let x=rnd(-33,33),z=rnd(-33,33),h=elevation(x,z);
    if(ditch(x,z)<1.38)continue;
    let g=chunk(x,z),f=rng();
    if(f<.31){
      let hue=rng()>.65?0x897327:rng()>.53?0xc6a249:0x5d6334;
      for(let j=0;j<6;j++){
        let size=rnd(.226,.558),u=x+rnd(-.193,.194),w=z+rnd(-.176,.176);
        g.tri([u-.054,h-.057,w],[u+.035,h-.044,w+.034],[u+rnd(-.249,.266),h+size,w+.074],hue,true);
      }
    }else if(f<.87){
      let r=rnd(.035,.149),d=rnd(.52,1.711);
      const c=k%3?0x736451:0xb09b74;
      const a=[x+r*d,h-.006,z+r*.381],b=[x-r*d*.61,h-.012,z+r],u=[x-r*d,h-.011,z-r*.51],v=[x+r*d*.577,h-.016,z-r],q=[x,h+.64*r,z];
      g.tri(a,q,b,c);g.tri(b,q,u,c);g.tri(u,q,v,c);g.tri(v,q,a,c);
    }else if(f<.964)g.box(k%2?0x765539:0x5c493a,x,h+.041,z,rnd(.07,.259),.091,rnd(.168,1.17),rng()*TAU,rnd(-.154,.169),rng()*.42);
    else g.oval(k%3?0x554b43:0x685855,x,h,z,.248,.184,.306,rng()*TAU,0,0,0);
  }
  for(const [x,z,r] of craters){
    const g=chunk(x,z),y=elevation(x,z)+.063;
    for(let j=0;j<33;j++){
      let a=TAU*j/33,d=r*rnd(.731,1.12),cx=x+d*Math.sin(a),cz=z+d*Math.cos(a);
      g.oval(j%4===0?0x484141:0x604e40,cx,elevation(cx,cz)+.021,cz,r*rnd(.051,.19),r*rnd(.024,.085),r*rnd(.044,.129),a,0,0,0);
    }
    for(let j=0;j<7;j++){
      let a=rnd(0,TAU),d=r*rnd(.113,.819),cx=x+d*Math.sin(a),cz=z+d*Math.cos(a);
      g.rod(0x433e35,[cx,elevation(cx,cz)-.062,cz],[cx+rnd(-.17,.17),elevation(cx,cz)+rnd(.13,.59),cz-.057],.067,.021,4);
    }
    g.rod(0x465054,[x,y-.22,z],[x,y,z],r*.252,r*.422,13);
    g.rod(0x536064,[x+.04,y,z-.081],[x+.04,y+.011,z-.081],r*.291,r*.294,11);
  }
  const groups3D=groupScene(scene,groups,libs.material);
  return {floor,groups3D,fires,shadows,scorch};
}
