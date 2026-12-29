import {build} from 'esbuild';
import {chromium} from 'playwright-core';
import {writeFile} from 'node:fs/promises';
const source=`
import * as T from 'three';
import {armory,drawGun} from './src/arms.js';
import {matrix} from './src/geometry.js';
import {order} from './src/catalog.js';
import {recipes} from './src/reactions.js';
import {modules} from './src/grafts.js';
const renderer=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});
renderer.setSize(690,300);
const camera=new T.OrthographicCamera(-1.08,1.08,.47,-.47,.05,100);
camera.position.set(0,.69,4);camera.lookAt(0,0,0);
const scene=new T.Scene(),lib=armory();
const sky=new T.HemisphereLight(0xfff9ef,0xad9497,2.16),key=new T.DirectionalLight(0xffe3bc,3.15),fill=new T.DirectionalLight(0xe0edff,1.245);
key.position.set(3,5,1);fill.position.set(-4,1,4);
scene.add(key,fill,sky);
const material=new T.MeshLambertMaterial({vertexColors:true});
window.drawings={};
for(let k of order){
  const w=lib[k],g=new T.Group();
  drawGun((geo,m)=>{let o=new T.Mesh(geo,material);o.applyMatrix4(m);g.add(o)},w,matrix(0,0,0,Math.PI/2-(k==='triple'?.609:.249),-.101,.024),.103);
  g.position.x=-(w.length-.35)/2*(k==='triple'?.78:.956);
  g.position.y=-.022;scene.add(g);
  renderer.render(scene,camera);
  window.drawings[k]=renderer.domElement.toDataURL('image/webp',.924).split(',')[1];scene.remove(g);
}
// One texture covers every named result card and a fully evolved weapon.
// Render from the same articulated geometry as the assembly screen.
const atlas=document.createElement('canvas'),ctx=atlas.getContext('2d');
const width=360,height=160,cols=5;
atlas.width=width*cols;atlas.height=height*cols;
const grafts=modules(lib),drawings=recipes.map(r=>[r.base,['rifle',r.a,r.b]]);
drawings.push(['cannon',order]);
if(drawings.length>cols*cols)throw Error('Increase weapon atlas rows');
camera.updateMatrixWorld();
renderer.setSize(2*width,2*height);
for(const [i,[base,forms]] of drawings.entries()){
  grafts.configure(base,forms);
  const w=lib[base],g=new T.Group(),box=new T.Box3(),v=new T.Vector3();
  const root=matrix(0,0,0,Math.PI/2-(forms.includes('triple')?.511:.313),-.096,.026);
  drawGun((geo,m)=>{
    const o=new T.Mesh(geo,material);
    o.applyMatrix4(m);g.add(o);
    const position=geo.getAttribute('position'),ids=geo.index;
    const count=Math.min(geo.drawRange.count,ids?ids.count:position.count);
    for(let j=0;j<count;j++){
      v.fromBufferAttribute(position,ids?ids.getX(j):j).applyMatrix4(m).project(camera);
      box.expandByPoint(v);
    }
  },w,root,.106,.1,grafts);
  const span=box.getSize(v),factor=1.87/Math.max(span.x,span.y);
  g.scale.setScalar(factor);
  const centre=box.getCenter(v).unproject(camera);
  g.position.copy(centre).multiplyScalar(-factor);
  scene.add(g);renderer.render(scene,camera);
  ctx.drawImage(renderer.domElement,i%cols*width,Math.floor(i/cols)*height,width,height);
  scene.remove(g);
}
window.drawings.pairs=atlas.toDataURL('image/webp',.88).split(',')[1];
`;
const {outputFiles}=await build({stdin:{contents:source,resolveDir:process.cwd()},bundle:true,write:false});
const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/chromium',args:['--enable-unsafe-swiftshader']});
try{
  const page=await b.newPage();
  page.on('pageerror',e=>console.error(e.message));
  await page.addScriptTag({content:outputFiles[0].text});
  const drawings=await page.evaluate(()=>window.drawings);
  for(let [id,b64] of Object.entries(drawings))await writeFile('public/img/'+id+'.webp',Buffer.from(b64,'base64'));
}finally{await b.close()}
