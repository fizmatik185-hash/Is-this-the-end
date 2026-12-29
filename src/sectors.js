import * as T from 'three';

// Keep depth-correct solid geometry. Each large static mesh owns an index list of the
// visible parts of its smaller cells. Refresh it only after the camera moves 1.5 m.
const lightDirection=new T.Vector3(-19,19,-13).normalize(),fillDirection=new T.Vector3(-4,5,7).normalize();
const light=new T.Color(0xffdda9).multiplyScalar(3.52/Math.PI),sky=new T.Color(0xc9d9ff).multiplyScalar(1.55/Math.PI),
  soil=new T.Color(0xb78981).multiplyScalar(1.55/Math.PI),fill=new T.Color(0x9ec5ff).multiplyScalar(.77/Math.PI);

function lowColor(g){
  const normals=g.attributes.normal.array,colors=g.attributes.color.array;
  const data=new Uint16Array(colors.length),n=new T.Vector3(),tone=new T.Color();
  for(let i=0;i<colors.length;i+=9){
    n.fromArray(normals,i);
    const sun=Math.max(n.dot(lightDirection),0),cool=Math.max(n.dot(fillDirection),0);
    tone.copy(soil).lerp(sky,n.y*.5+.5);
    tone.r+=light.r*sun+fill.r*cool;tone.g+=light.g*sun+fill.g*cool;tone.b+=light.b*sun+fill.b*cool;
    for(let j=i;j<i+9;j+=3){
      data[j]=Math.min(65535,tone.r*colors[j]+.5);
      data[j+1]=Math.min(65535,tone.g*colors[j+1]+.5);
      data[j+2]=Math.min(65535,tone.b*colors[j+2]+.5);
    }
  }
  return new T.Uint16BufferAttribute(data,3,true);
}
function joinCells(chunks,material,cheap){
  let total=chunks.reduce((a,b)=>a+b.shape.points.length,0);
  const positions=new Float32Array(total),rgb=new Uint16Array(total);
  const g=new T.BufferGeometry();
  let offset=0;
  for(let c of chunks){
    positions.set(c.shape.points,offset);
    for(let i=0;i<c.shape.colors.length;i++)rgb[offset+i]=Math.min(65535,c.shape.colors[i]*65535+.5);
    c.first=offset;c.last=offset+c.shape.points.length;
    c.box=new T.Box3().setFromArray(positions.subarray(offset,c.last)).expandByScalar(1.85);
    offset=c.last;
    c.shape=null;
  }
  g.setAttribute('position',new T.BufferAttribute(positions,3));
  const normalColor=new T.BufferAttribute(rgb,3,true);
  g.setAttribute('color',normalColor);g.computeVertexNormals();g.computeBoundingSphere();
  // Normals are signed unit vectors. Lights are fixed for the whole map.
  const normals=g.attributes.normal.array;
  const low=lowColor(g);
  const packed=new Int8Array(normals.length);
  for(let i=0;i<normals.length;i++)packed[i]=Math.round(normals[i]*127);
  g.setAttribute('normal',new T.BufferAttribute(packed,3,true));
  const index=new T.BufferAttribute(total/3>65535?new Uint32Array(total/3):new Uint16Array(total/3),1);
  index.setUsage(T.DynamicDrawUsage);g.setIndex(index);g.setDrawRange(0,0);
  // A shadow pass can mark g as already uploaded for the next frame. Keep each
  // color layout fixed so its first draw will always bind the right vertex array.
  // Both layouts share their position and index buffers, even after a quality switch.
  const baked=new T.BufferGeometry();
  baked.setAttribute('position',g.attributes.position);
  baked.setAttribute('color',low);
  baked.setIndex(index);baked.boundingSphere=g.boundingSphere;
  const mesh=new T.Mesh(g,material);
  mesh.frustumCulled=false;mesh.castShadow=true;mesh.receiveShadow=true;
  const bounds=g.boundingSphere.clone();bounds.radius+=2;
  return {mesh,bounds,update(cam,frustum,eco){
    if(!frustum.intersectsSphere(bounds)){mesh.visible=false;return}
    const target=eco?cheap:material;
    if(mesh.material!==target){
      mesh.material=target;
      mesh.geometry=eco?baked:g;
    }
    let count=0;
    const arr=index.array;
    for(const c of chunks){
      if(!frustum.intersectsBox(c.box))continue;
      for(let j=c.first;j<c.last;j+=9){
        const nx=packed[j],ny=packed[j+1],nz=packed[j+2];
        if(ny<-92)continue;
        const vx=cam.x-positions[j],vy=cam.y-positions[j+1],vz=cam.z-positions[j+2];
        // Conservative backface test including camera displacement since the last update.
        if(nx*vx+ny*vy+nz*vz < -242)continue;
        const v=j/3;
        arr[count++]=v;arr[count++]=v+1;arr[count++]=v+2;
      }
    }
    mesh.visible=count!==0;
    if(count){
      mesh.geometry.setDrawRange(0,count);
      index.clearUpdateRanges();index.addUpdateRange(0,count);index.needsUpdate=true;
    }
  }};
}
export function groupScene(scene,groups,material){
  const sets=new Map(),cheap=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide});
  for(let [key,shape] of groups){
    let x=Math.round(key/200),z=key-x*200,id=100*Math.floor(x/3)+Math.floor(z/3);
    if(!sets.has(id))sets.set(id,[]);
    sets.get(id).push({shape});
  }
  groups.clear();
  const parts=[];
  for(let v of sets.values()){
    let part=joinCells(v,material,cheap);
    scene.add(part.mesh);parts.push(part);
  }
  let last=new T.Vector3(999,999,999),level='',aspect=0;
  return {parts,update(camera,frustum,quality){
    if(last.distanceToSquared(camera.position)<2.16&&level===quality&&aspect===camera.aspect)return;
    last.copy(camera.position);level=quality;aspect=camera.aspect;
    for(const part of parts)part.update(camera.position,frustum,quality==='eco');
  }};
}
