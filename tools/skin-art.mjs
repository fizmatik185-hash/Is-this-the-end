import {build} from 'esbuild';
import {chromium} from 'playwright-core';
import {writeFile} from 'node:fs/promises';
const source=`
import * as T from 'three';
import {studioRig,studioPose} from './src/studio.js';
import {makeScarf} from './src/cloth.js';
import {buildSoldier} from './src/soldier.js';
import {buildWeapon} from './src/arms.js';
import {atlasColumns,skinIds,skinRows} from './src/wardrobe.js';
const libs={flow:makeScarf(),hero:buildSoldier(true),guns:{rifle:buildWeapon('rifle')}};
const rig=studioRig(),renderer=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});
const tile=176,atlas=document.createElement('canvas'),ctx=atlas.getContext('2d');
atlas.width=tile*atlasColumns;atlas.height=tile*skinRows;
renderer.setSize(tile*2,tile*2);
renderer.setClearColor(0,0);
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
for(const [i,id] of skinIds.entries()){
  studioPose(rig,libs,{id,angle:-.329},.322,true);
  renderer.render(rig.scene,rig.camera);
  ctx.drawImage(renderer.domElement,i%atlasColumns*tile,Math.floor(i/atlasColumns)*tile,tile,tile);
}
window.plate=atlas.toDataURL('image/webp',.904).split(',')[1];
`;
const {outputFiles}=await build({stdin:{contents:source,resolveDir:process.cwd()},bundle:true,write:false});
const browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/chromium',args:['--enable-unsafe-swiftshader']});
try{
  const page=await browser.newPage();
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  await page.addScriptTag({content:outputFiles[0].text});
  const b64=await page.evaluate(()=>window.plate);
  if(errors.length||!b64)throw Error(errors.join('\n')||'No skin atlas');
  const data=Buffer.from(b64,'base64');
  await writeFile('public/img/skins.webp',data);
  console.log('Wardrobe portraits',data.byteLength,'bytes');
}finally{await browser.close()}
