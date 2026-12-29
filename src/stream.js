// One worker, one job in flight. The game asks for tiles in order of proximity.
// Discard work for an old camera rather than building a backlog after a restart.
let worker,working='',url,queue=[],pending=new Set();
const ready=new Map();
const key=(x,z)=>x+'_'+z;

function pump(){
  if(!worker||working)return;
  while(queue.length){
    const [x,z]=queue.shift(),k=key(x,z);
    if(!pending.has(k)||ready.has(k))continue;
    working=k;worker.postMessage([x,z]);break;
  }
}
export function prepareTiles(list){
  if(!worker)return;
  pending=new Set(list.map(([x,z])=>key(x,z)));
  for(let k of ready.keys())if(!pending.has(k))ready.delete(k);
  queue=list.slice();pump();
}
export function prepared(x,z){return ready.has(key(x,z))}
export function takeTile(x,z){
  const k=key(x,z),data=ready.get(k);
  pending.delete(k);ready.delete(k);
  return data;
}
export const streaming=()=>!!worker;
export function startStream(script){
  if(!window.Worker||!script||worker)return;
  const release=()=>{if(url){URL.revokeObjectURL(url);url=null}};
  const stop=()=>{
    worker?.terminate();worker=null;working='';ready.clear();queue=[];pending.clear();release();
  };
  try{
    // The standalone version has no external script. Both contexts can run
    // the exact same bundle without a second copy of the geometry library.
    const src=script.src||(url=URL.createObjectURL(new Blob([script.textContent],{type:'text/javascript'})));
    worker=new Worker(src);
    worker.onerror=e=>{e.preventDefault();stop()};
    worker.onmessageerror=stop;
    worker.onmessage=({data})=>{
      release();
      if(pending.has(working))ready.set(working,data);
      working='';pump();
    };
    prepareTiles([[0,-1],[0,0],[-1,-1],[1,-1],[-1,0],[1,0],[0,-2],[-1,-2],[1,-2]]);
  }catch{stop()}
}
