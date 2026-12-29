// Printable contact sheet, built directly from the same meshes and medal
// requirements as the interactive wardrobe. No external fonts or renderer.
import {build} from 'esbuild';
import {chromium} from 'playwright-core';
import {mkdir,writeFile} from 'node:fs/promises';
import {serve} from './serve.mjs';
const source=`
import * as T from 'three';
import {studioRig,studioPose} from './src/studio.js';
import {buildSoldier} from './src/soldier.js';
import {buildWeapon} from './src/arms.js';
import {makeScarf} from './src/cloth.js';
import {skinIds,skins} from './src/wardrobe.js';
import {unlock} from './src/career.js';
import {titleLogo} from './src/icons.js';
async function draw(){
  const libs={hero:buildSoldier(true),guns:{rifle:buildWeapon('rifle')},flow:makeScarf()};
  const rig=studioRig(),r=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});
  const w=1800,h=3324,margin=44,cw=428,ch=500,start=218;
  const paper='#fae9c8',ink='#102331',red='#dc4024';
  const canvas=document.createElement('canvas'),g=canvas.getContext('2d');
  canvas.width=w;canvas.height=h;
  const fill=(c,x,y,b,k)=>{g.fillStyle=c;g.fillRect(x,y,b,k)};
  const text=(x,y,size,family,str,c=ink,align='center')=>{
    g.font=(family==='Os'?'700 ':family==='Rc'?'500 ':'600 ')+size+'px '+family;
    g.textAlign=align;g.fillStyle=c;g.fillText(str,x,y);
  };
  const disk=(c,x,y,radius)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,radius,0,2*Math.PI);g.fill()};
  const stroke=(x,y,x2,y2,c,a=2)=>{g.beginPath();g.moveTo(x,y);g.lineTo(x2,y2);g.lineWidth=a;g.strokeStyle=c;g.stroke()};
  const names=['Передовая','Особый отдел','За разломом'],swatches=[red,'#256370','#583a5c'];
  await Promise.all(['700 40px Os','500 26px Rc','600 23px Mono'].map(font=>document.fonts.load(font,'ОБЛИКИ abc 0123')));
  const logo=new Image();
  logo.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(titleLogo().replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="570" height="300" color="#fae9c8" ').replaceAll('class="ink"','fill="#e64525"'));
  await logo.decode();
  fill(paper,0,0,w,h);
  fill(ink,0,0,w,191);fill(red,0,190,w,8);
  g.save();g.translate(57,40);g.rotate(-.081);g.drawImage(logo,0,0,257,135);g.restore();
  stroke(363,37,363,153,'#ffedba66',2);
  text(413,60,27,'Mono','ЗИМНИЙ ФРОНТ', '#ffc776','left');
  text(408,149,75,'Os','ОБЛИКИ БОЙЦА',paper,'left');
  text(w-54,88,58,'Os','24 КОМПЛЕКТА',paper,'right');
  text(w-54,144,30,'Rc','Три доступны сразу. Остальные откроются за достижения.',paper,'right');
  r.setSize(838,726);
  r.setClearColor(0,0);r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;
  for(const [i,id] of skinIds.entries()){
    const x=margin+i%4*cw,y=start+Math.floor(i/4)*ch,mid=x+cw/2;
    const data=skins[id],goal=unlock('skin',id),color=swatches[names.indexOf(data.series)];
    if(i%4)stroke(x,y+8,x,y+ch-12,'#343b3d50');
    if(i>=4)stroke(x+12,y-2,x+cw-12,y-2,'#343b3d65');
    g.save();g.beginPath();g.rect(x+4,y+3,cw-8,364);g.clip();
    disk(color,mid,y+166,140);
    g.save();g.beginPath();g.arc(mid,y+166,140,0,Math.PI*2);g.clip();
    for(let j=0;j<14;j++)stroke(x+28,y+245+j*7,x+cw,y+185+j*7,paper,1+j*.39);
    g.restore();
    text(x+23,y+52,29,'Mono',String(i+1).padStart(2,'0'),color,'left');
    stroke(x+23,y+67,x+58,y+67,color,4);
    studioPose(rig,libs,{id,aspect:838/726,angle:.41+(i%3-1)*.098},.365+i*.19);
    r.render(rig.scene,rig.camera);
    g.drawImage(r.domElement,x+4,y+2,cw-8,363);g.restore();
    text(mid,y+399,36,'Os',data.name.toUpperCase());
    const task=goal?.task||'Доступен сразу';
    g.font='500 27px Rc';
    const lines=[];
    for(const word of task.split(' ')){
      const last=lines.at(-1);
      if(!last||g.measureText(last+' '+word).width>cw-50)lines.push(word);
      else lines[lines.length-1]+=' '+word;
    }
    if(lines.length>2)throw Error('Caption overflow: '+id);
    lines.forEach((line,j)=>text(mid,y+(lines.length===2?438:452)+j*30,27,'Rc',line,goal?'#293c43':red));
  }
  fill(ink,0,h-99,w,99);
  for(let j=0;j<3;j++){
    const x=margin+28+j*449;
    disk(swatches[j],x,h-51,18);
    text(x+42,h-39,30,'Os',names[j].toUpperCase(),paper,'left');
  }
  text(w-margin,h-39,24,'Mono','ВЕРСИЯ 3.1', '#ffc776','right');
  // Sparse, deterministic paper fibres shared by the printed elements.
  let n=73;
  const rand=()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296);
  for(let j=0;j<125000;j++)fill(j%3?'#1c202518':'#ffeacc24',rand()*w,rand()*h,rand()*3,rand()*1.93);
  return [canvas.toDataURL('image/png'),canvas.toDataURL('image/webp',.915)].map(x=>x.split(',')[1]);
}
window.drawing=draw();`;
const {outputFiles}=await build({stdin:{contents:source,resolveDir:process.cwd()},bundle:true,write:false});
const server=serve(0,'public');
const browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/chromium',args:['--enable-unsafe-swiftshader']});
try{
  const page=await browser.newPage();
  const base='http://127.0.0.1:'+server.address().port;
  await page.route(base+'/guide',route=>route.fulfill({contentType:'text/html',body:'<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="/game.css">'}));
  await page.goto(base+'/guide');
  await page.addScriptTag({content:outputFiles[0].text});
  const [png,webp]=await page.evaluate(()=>window.drawing);
  await mkdir('delivery',{recursive:true});await mkdir('screens',{recursive:true});
  await writeFile('delivery/eto-konets-skins.png',Buffer.from(png,'base64'));
  await writeFile('screens/collection.webp',Buffer.from(webp,'base64'));
}finally{await browser.close();server.close()}
