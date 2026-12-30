import * as T from 'three';
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {mkdir,writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {models} from '../src/view.js';
import {poseSoldier} from '../src/soldier.js';
import {poseMonster} from '../src/monsters.js';
import {drawGun} from '../src/arms.js';
import {poseVehicle} from '../src/vehicles.js';
import {poseNest,poseTurret} from '../src/emplacements.js';
import {matrix} from '../src/geometry.js';
import {foes,order,weapons} from '../src/catalog.js';
import {TAU} from '../src/field.js';
import {modules} from '../src/grafts.js';
import {recipes} from '../src/reactions.js';
import {skins,partners} from '../src/career.js';

const structures={
  'hive-soft':'Мягкое ядро','hive-shell':'Бронированный улей','hive-link':'Связанный улей',
  'hive-sky':'Воздушный улей','hive-node':'Питающий узел','hive-gate':'Логово стража','hive-vent':'Разлом у рации',
  turret:'Автоматическая турель',outpost:'Ворота аванпоста',copper:'Медная ограда',iron:'Железная ограда'
};
const uniforms=Object.fromEntries([
  ...Object.entries(skins).filter(([id])=>id!=='field').map(([skin,m])=>['kit-'+skin,{skin,name:m.name}]),
  ...Object.entries(partners).map(([role,a])=>['squad-'+role,{role,name:a.name+' · '+a.job}])
]);

globalThis.FileReader=class{
  async readAsArrayBuffer(blob){
    this.result=await blob.arrayBuffer();this.onloadend?.();
  }
};
const dir='delivery/models',libs=models();
await mkdir(dir,{recursive:true});
const exporter=new GLTFExporter(),loader=new GLTFLoader();
const material=new T.MeshStandardMaterial({vertexColors:true,roughness:.78,metalness:.055,side:T.DoubleSide});
const partNames=new Map(),processed=new Map();
const hybrids=Object.fromEntries(recipes.map(r=>[r.a+'-'+r.b,{name:r.name,base:r.base,forms:['rifle',r.a,r.b]}]));
hybrids['full-symbiosis']={name:'Полный симбиоз',base:'laser',forms:order};
const attachments=modules(libs.guns);
function prepareHybrid(spec){
  attachments.configure(spec.base,spec.forms);
  // The browser reuses one dynamic index buffer. Export just the selected
  // triangles of this configuration so each GLB has true, independent bounds.
  const shared=attachments.geo,geo=new T.BufferGeometry();
  const ids=shared.index.array.slice(0,shared.drawRange.count);
  assert.ok(ids.length&&ids.length%3===0);
  for(const [key,a] of Object.entries(shared.attributes)){
    assert.equal(a.itemSize,3);
    const output=new Float32Array(ids.length*3);
    for(let i=0;i<ids.length;i++){
      const ix=ids[i];output[i*3]=a.getX(ix);output[i*3+1]=a.getY(ix);output[i*3+2]=a.getZ(ix);
    }
    geo.setAttribute(key,new T.BufferAttribute(output,3));
  }
  partNames.set(geo,'attachments');
  spec.modules={geo,visible:true,bite:attachments.bite,fangs:attachments.fangs};
}
for(let k of ['hero','soldier','tank','plane'])for(let [name,g] of Object.entries(libs[k]))partNames.set(g,name);
for(let k of ['foes','guns'])for(let set of Object.values(libs[k]))for(let [name,g] of Object.entries(set))partNames.set(g,name);
for(const [name,geometry] of Object.entries(libs.kit))partNames.set(geometry,name);
function clean(geometry){
  if(processed.has(geometry))return processed.get(geometry);
  const geo=geometry.clone(),c=geo.attributes.color,n=geo.attributes.normal;
  const v=new T.Vector3();
  for(let i=0;i<c.count;i++){
    v.fromBufferAttribute(c,i).clampScalar(0,1);
    c.setXYZ(i,v.x,v.y,v.z);
    v.fromBufferAttribute(n,i);
    if(v.lengthSq()<1e-6)n.setXYZ(i,0,1,0);
  }
  processed.set(geometry,geo);return geo;
}
// Sample the same rigid-part poses as in the game. No per-frame mesh duplicates.
function sample(id,anim,u){
  let parts=[];
  const put=(geometry,transform)=>parts.push({geometry,transform});
  const walking=anim==='Move',attacking=anim==='Attack',jump=anim==='Jump';
  const t=TAU*u,amp=Math.sin(Math.PI*u)**2,phase=walking?t:0,attack=Math.max(0,Math.sin(t))**2;
  const h=jump?1.82*amp:0;
  const p={kind:id,id:1,motion:walking?1:0,a:0,dir:0,walk:phase,h,form:'rifle',recoil:attacking?.12*amp:0};
  if(id==='hero'||id==='soldier'||uniforms[id]){
    Object.assign(p,uniforms[id]);
    const m=matrix(0,h,0);
    poseSoldier(put,libs,p,t*.46,m,id==='hero'||!!p.skin);
  }else if(weapons[id]||hybrids[id]){
    const fire=anim==='Fire',hybrid=hybrids[id];
    drawGun(put,libs.guns[hybrid?.base||id],matrix(0,.005*Math.sin(t),fire?-.104*amp:0,0,fire?-.061*amp:0),fire?.61*amp:.144+.108*Math.sin(t),t*(fire?3:6)/11.5,hybrid?.modules);
  }else if(id.startsWith('hive-')){
    const h={variant:id.slice(5),nodes:[],warn:anim==='Brood'&&amp>.19,open:anim==='Brood'&&amp>.45?2:0};
    poseNest(put,libs.kit,h,t/(h.warn?18:4.1)*3,matrix());
    if(h.variant==='link')for(const sign of [-1,1])poseNest(put,libs.kit,{variant:'node'},t/4.1*2,matrix(sign*3.4,0,.38));
  }else if(id==='turret'){
    poseTurret(put,libs.kit,p,t,matrix(0,0,0,anim==='Aim'?1.71*Math.sin(t):0));
  }else if(id==='outpost'){
    for(const dir of [-1,1]){
      put(libs.kit.panel,matrix(dir*3.06,0,0,0,0,0,1.29,1,1));
      put(libs.kit.door,matrix(dir*1.78*(.5+amp),0,0,0,0,0,.89,1,1));
    }
  }else if(id==='copper'||id==='iron'){
    for(const j of [-3,-1,1,3]){
      const fall=amp*Math.sign(j)*1.36;
      put(libs.kit[id==='copper'?'cu':'fe'],matrix(amp*.61,-amp*.572,j+fall*.81,fall,0,fall*.47));
    }
  }else if(foes[id]){
    p.wind=attacking?attack:0;p.maxWind=1;p.recoil=attacking?.245*Math.max(0,-Math.sin(t))**2:0;
    poseMonster(put,libs,p,t,matrix(0,foes[id].fly||0,0));
  }else{
    p.turret=anim==='Aim'?.887*Math.sin(t):0;
    poseVehicle(put,libs,p,t,matrix());
  }
  return parts;
}
async function make(id,clips){
  if(hybrids[id])prepareHybrid(hybrids[id]);
  const root=new T.Group();root.name=id;
  const meshList=sample(id,clips[0][0],0).map(({geometry,transform},j)=>{
    const mesh=new T.Mesh(clean(geometry),material);
    mesh.name=id+'_'+(partNames.get(geometry)||'part')+'_'+j;
    transform.decompose(mesh.position,mesh.quaternion,mesh.scale);
    root.add(mesh);return mesh;
  });
  const animations=[];
  for(let [name,duration] of clips){
    const frames=Math.ceil(duration*30),samples=[];
    for(let j=0;j<=frames;j++)samples.push(sample(id,name,j===frames?0:j/frames));
    const time=samples.map((s,j)=>duration*j/frames);
    const tracks=[];
    for(let index=0;index<meshList.length;index++){
      const mesh=meshList[index];
      let pos=[],rot=[],sc=[],last=null;
      for(let sample of samples){
        const v=new T.Vector3(),q=new T.Quaternion(),s=new T.Vector3();
        sample[index].transform.decompose(v,q,s);
        if(last&&q.dot(last)<0)q.set(-q.x,-q.y,-q.z,-q.w);
        pos.push(...v.toArray());rot.push(...q.toArray());sc.push(...s.toArray());last=q;
      }
      for(const [attr,arr,n] of [['position',pos,3],['quaternion',rot,4],['scale',sc,3]]){
        assert.ok(arr.every(Number.isFinite));
        const initial=mesh[attr].toArray();
        if(!arr.some((v,j)=>Math.abs(v-initial[j%n])>.00001))continue;
        const Track=attr==='quaternion'?T.QuaternionKeyframeTrack:T.VectorKeyframeTrack;
        tracks.push(new Track(mesh.name+'.'+attr,time,arr).optimize());
      }
    }
    if(tracks.length)animations.push(new T.AnimationClip(name,duration,tracks));
  }
  const buffer=await exporter.parseAsync(root,{binary:true,animations,trs:true,onlyVisible:true});
  assert.equal(new DataView(buffer).getUint32(0,true),0x46546c67);
  const check=await loader.parseAsync(buffer,'');
  assert.equal(check.animations.length,animations.length);assert.ok(animations.length>=1);
  let bounds=new T.Box3().setFromObject(check.scene);
  assert.ok(!bounds.isEmpty()&&Number.isFinite(bounds.max.x));
  let mixer=new T.AnimationMixer(check.scene);
  for(let clip of check.animations){
    mixer.clipAction(clip).play();mixer.update(clip.duration*.42);
    let b=new T.Box3().setFromObject(check.scene);
    assert.ok(!b.isEmpty()&&Number.isFinite(b.max.y));mixer.stopAllAction();
  }
  await writeFile(dir+'/'+id+'.glb',Buffer.from(buffer));
  return id+' — '+(uniforms[id]?.name||weapons[id]?.name||foes[id]?.name||hybrids[id]?.name||structures[id]||{hero:'Стрелок',soldier:'Союзник',tank:'Танк',plane:'Истребитель'}[id])+' · '+animations.map(c=>c.name).join(', ');
}
const output=[];
for(let id of ['hero','soldier',...Object.keys(uniforms)])output.push(await make(id,[['Idle',2.5],['Move',.76],['Attack',.47],['Jump',.81]]));
for(let id of Object.keys(foes))output.push(await make(id,[['Idle',2.52],['Move',foes[id].fly?2:1.1],['Attack',1.36]]));
for(let id of order)output.push(await make(id,[['Idle',2],['Fire',.388]]));
output.push(await make('tank',[['Aim',4],['Attack',.561]]));
output.push(await make('plane',[['Flight',4]]));
output.push('\nУЛЬИ И УКРЕПЛЕНИЯ\n');
for(const id of Object.keys(structures)){
  const clips=id==='turret'?[['Aim',3.6],['Attack',.58]]:id==='outpost'?[['Open',1.71]]:
    id.startsWith('hive-')?[['Idle',3.06],['Brood',1.53]]:[['Cut',1.32]];
  output.push(await make(id,clips));
}
output.push('\nСОЧЕТАНИЯ\n');
for(const id of Object.keys(hybrids))output.push(await make(id,[['Idle',2],['Fire',.388]]));
await writeFile(dir+'/README.txt','ЭТО КОНЕЦ?\n\nФормат GLB 2.0. Ось Y направлена вверх. Единица длины — метр. Анимация на узлах модели.\n'+
'В игре используются те же формы и позы, рассчитанные в реальном времени. Время и движение в файлах подготовлены для просмотра по циклу.\n\n'+output.join('\n')+'\n');
console.log('Validated GLB assets:',output.length-2);
