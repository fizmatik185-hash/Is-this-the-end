import * as T from 'three';
import {TAU, randomSource} from './field.js';
const V=T.Vector3,Q=T.Quaternion,M=T.Matrix4;
const I=new M(),unit=new V(1,1,1),up=new V(0,1,0);
const angles=new T.Euler(0,0,0,'YXZ'),pos=new V(),quat=new Q(),size=new V();
export function matrix(x=0,y=0,z=0,yaw=0,pitch=0,roll=0,sx=1,sy=sx,sz=sx){
  return new M().compose(pos.set(x,y,z),quat.setFromEuler(angles.set(pitch,yaw,roll)),size.set(sx,sy,sz));
}
export function child(root,...args){return matrix(...args).premultiply(root)}
const color=new T.Color();
const mount=(a,b)=>{
  const p0=new V(...a),p1=new V(...b),axis=p1.clone().sub(p0);
  const dist=axis.length();
  return new M().compose(p0, new Q().setFromUnitVectors(up,axis.normalize()),new V(1,dist,1));
};
const cache=new Map();
function primitive(id,make){
  if(!cache.has(id)){
    let g=make();
    if(g.index){const r=g.toNonIndexed();g.dispose();g=r}
    cache.set(id,g);
  }
  return cache.get(id);
}
function asBuffer(a,n){return new T.Float32BufferAttribute(a,n)}
// Build a single draw-ready mesh for a whole articulated section, with faceted surfaces.
export class Shape {
  constructor(seed=213,variation=.06){
    this.points=[];this.colors=[];this.variation=variation;
    this.random=randomSource(seed);
  }
  tri(a,b,c,hex,back=false){
    const pts=this.points;
    pts.push(...a,...b,...c);
    color.set(hex);
    const v=1+(this.random()-.5)*this.variation*2;
    for(let i=0;i<3;i++)this.colors.push(color.r*v,color.g*v,color.b*v);
    if(back)this.tri(a,c,b,hex);
    return this;
  }
  face(a,b,c,d,hex,back=false){
    this.tri(a,b,c,hex,back);this.tri(a,c,d,hex,back);return this;
  }
  add(g,m=I,hex=null,tint=1){
    const p=g.attributes.position.array,src=g.attributes.color?.array,q=m.elements;
    let v=1;
    if(hex!==null)color.set(hex);
    const flip=m.determinant()<0;
    for(let j=0;j<p.length;j+=3){
      if(j%9===0)v=tint*(1+(this.random()-.5)*2*this.variation);
      let i=flip&&j%9!==0?(j%9===3?j+3:j-3):j;
      const x=p[i],y=p[i+1],z=p[i+2];
      this.points.push(q[0]*x+q[4]*y+q[8]*z+q[12],q[1]*x+q[5]*y+q[9]*z+q[13],q[2]*x+q[6]*y+q[10]*z+q[14]);
      if(src&&hex===null)this.colors.push(src[i]*v,src[i+1]*v,src[i+2]*v);
      else this.colors.push(color.r*v,color.g*v,color.b*v);
    }
    return this;
  }
  box(c,x,y,z,w,h,d,yaw=0,pitch=0,roll=0) {
    return this.add(primitive('box',()=>new T.BoxGeometry(1,1,1)),matrix(x,y,z,yaw,pitch,roll,w,h,d),c);
  }
  oval(c,x,y,z,w,h,d,yaw=0,pitch=0,roll=0,n=1) {
    return this.add(primitive('o'+n,()=>new T.IcosahedronGeometry(1,n)),matrix(x,y,z,yaw,pitch,roll,w,h,d),c);
  }
  rod(c,a,b,r1,r2=r1,sides=7,open=false){
    const id='r'+[r2/r1,sides,+open].join();
    let m=mount(a,b);m.scale(new V(r1,1,r1));
    return this.add(primitive(id,()=>new T.CylinderGeometry(r2/r1,1,1,sides,1,open).translate(0,.5,0)),m,c);
  }
  // Continuous swept polygon, including pointed tips and hooked profiles.
  horn(c,path,n=6){
    let last=null,v=new V(),normal=new V(1,0,0);
    for(let i=0;i<path.length;i++){
      const b=path[Math.max(0,i-1)],a=path[Math.min(path.length-1,i+1)],p=path[i];
      v.set(a[0]-b[0],a[1]-b[1],a[2]-b[2]).normalize();
      if(Math.abs(v.dot(normal))>.985)normal.set(0,0,1);
      if(Math.abs(v.dot(normal))>.985)normal.set(0,1,0);
      const bin=new V().crossVectors(v,normal).normalize();
      normal.crossVectors(bin,v).normalize();
      const ring=[];
      for(let j=0;j<n;j++){
        let co=Math.cos(TAU*j/n)*p[3],si=Math.sin(TAU*j/n)*(p[4]??p[3]);
        ring.push([p[0]+normal.x*co+bin.x*si,p[1]+normal.y*co+bin.y*si,p[2]+normal.z*co+bin.z*si]);
      }
      if(last)for(let j=0;j<n;j++){
        let k=(j+1)%n;
        this.tri(last[j],last[k],ring[k],c);
        if(p[3])this.tri(last[j],ring[k],ring[j],c);
      }
      last=ring;
    }
    return this;
  }
  // [height, radius x, radius z, shift z, shift x], bottom to top
  lathe(c,profile,n=10,offset=Math.PI/10){
    const point=(p,j)=>[Math.cos(TAU*j/n+offset)*p[1]+(p[4]||0),p[0],Math.sin(TAU*j/n+offset)*(p[2]??p[1])+(p[3]||0)];
    for(let i=1;i<profile.length;i++)for(let j=0;j<n;j++){
      let a=profile[i-1],b=profile[i];
      if(a[1])this.tri(point(a,j),point(b,j),point(a,j+1),c);
      if(b[1])this.tri(point(b,j),point(b,j+1),point(a,j+1),c);
    }
    return this;
  }
  star(c,x,y,z,r,yaw=0,pitch=0){
    const m=matrix(x,y,z,yaw,pitch);
    const p=i=>new V(Math.sin(i*TAU/10)*r*(i%2?.46:1),Math.cos(i*TAU/10)*r*(i%2?.46:1),0).applyMatrix4(m).toArray();
    for(let j=0;j<10;j++)this.tri([x,y,z],p(j+1),p(j),c,true);
    return this;
  }
  build(ao=0){
    const g=new T.BufferGeometry();
    if(ao){
      let min=Infinity,max=-Infinity;
      for(let i=1;i<this.points.length;i+=3){min=Math.min(min,this.points[i]);max=Math.max(max,this.points[i])}
      for(let i=0;i<this.points.length;i+=3){
        const v=1-ao+ao*(this.points[i+1]-min)/(max-min||1);
        this.colors[i]*=v;this.colors[i+1]*=v;this.colors[i+2]*=v;
      }
    }
    g.setAttribute('position',asBuffer(this.points,3));g.setAttribute('color',asBuffer(this.colors,3));
    g.computeVertexNormals();g.computeBoundingSphere();
    return g;
  }
}
export const lit=(hex,brightness=2)=>new T.Color(hex).multiplyScalar(brightness);
export const tint=(hex,colorFactor)=>new T.Color(hex).multiplyScalar(colorFactor).getHex();

export class Batch {
  constructor(scene,mat){
    this.scene=scene;this.mat=mat;this.entries=new Map();this.active=[];
    this.temp=new T.Color();this.frame=0;
  }
  create(geo,material,count){
    const m=new T.InstancedMesh(geo,material,count);
    m.frustumCulled=false;m.count=0;
    m.instanceMatrix.setUsage(T.DynamicDrawUsage);m.setColorAt(0,this.temp.set(0xffffff));
    m.instanceColor.setUsage(T.DynamicDrawUsage);
    m.castShadow=m.receiveShadow=material===this.mat||!!material.userData.lead;
    this.scene.add(m);
    return m;
  }
  remove(geo){
    const slot=this.entries.get(geo);
    if(!slot)return;
    slot.mesh.removeFromParent();slot.mesh.dispose();
    this.entries.delete(geo);
    const i=this.active.indexOf(slot);
    if(i>=0)this.active.splice(i,1);
  }
  start(){
    for(const slot of this.active){
      slot.mesh.count=0;slot.mesh.visible=false;
    }
    this.active.length=0;
  }
  put(geo,m,hex=0xffffff,material=this.mat){
    if(!geo)return;
    let slot=this.entries.get(geo);
    if(!slot){slot={mesh:this.create(geo,material,8)};this.entries.set(geo,slot)}
    let obj=slot.mesh;
    if(obj.count===0){this.active.push(slot);obj.visible=true}
    if(obj.count>=obj.instanceMatrix.count){
      const old=obj;obj=slot.mesh=this.create(geo,material,obj.count*2);
      obj.count=old.count;obj.instanceMatrix.array.set(old.instanceMatrix.array);
      obj.instanceColor.array.set(old.instanceColor.array);old.removeFromParent();old.dispose();
    }
    obj.setMatrixAt(obj.count,m);obj.setColorAt(obj.count++,this.temp.set(hex));
  }
  end(){
    for(const {mesh:m} of this.active){
      m.instanceMatrix.clearUpdateRanges();m.instanceMatrix.addUpdateRange(0,m.count*16);m.instanceMatrix.needsUpdate=true;
      m.instanceColor.clearUpdateRanges();m.instanceColor.addUpdateRange(0,m.count*3);m.instanceColor.needsUpdate=true;
    }
  }
}
