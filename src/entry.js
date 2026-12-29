import {startStream} from './stream.js';
import {prepareGeometry,buildTile} from './terrain.js';
import {buildSoldier} from './soldier.js';
import {buildWeapon} from './arms.js';

if(typeof document==='undefined'){
  const models={soldier:buildSoldier(false),guns:{ally:buildWeapon('ally')}};
  const geo=prepareGeometry();
  self.onmessage=({data:[x,z]})=>{
    const tile=buildTile(x,z,geo,models);
    const transfer=[];
    for(let payload of [tile.floor,tile.sector]){
      if(payload)for(let a of Object.values(payload))if(ArrayBuffer.isView(a))transfer.push(a.buffer);
    }
    self.postMessage(tile,transfer);
  };
}else{
  startStream(document.currentScript);
  import('./main.js');
}
