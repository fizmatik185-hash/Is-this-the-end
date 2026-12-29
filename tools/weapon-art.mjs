import {build} from 'esbuild';
import {chromium} from 'playwright-core';
import {writeFile} from 'node:fs/promises';
const source=`
import * as T from 'three';
import {armory,drawGun} from './src/arms.js';
import {matrix} from './src/geometry.js';
import {order} from './src/catalog.js';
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
