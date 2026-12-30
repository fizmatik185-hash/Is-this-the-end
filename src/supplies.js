import {indexAt,laneAt,worldID} from './front.js';
import {dist2} from './field.js';

// A persistent cache is either in the local pickup list, parked in its band,
// or recorded as collected. It can never be visible in two of these places.
export function storeKey(w,item,slot){
  return worldID(w,laneAt(item.x),indexAt(item.z),slot??'drop'+item.id);
}
export function prepareStores(s){
  const w=s.world;
  w.taken??={};w.stores??={};
  for(const l of s.loot)if(l.life<0)l.uid??=storeKey(w,l);
}
export function streamStores(s){
  const w=s.world,p=s.player;
  if(w.storeWake&&dist2(w.storeWake,p)<4**2&&w.nextStore>s.time)return;
  w.storeWake={x:p.x,z:p.z};w.nextStore=s.time+1.2;
  for(let k=s.loot.length-1;k>=0;k--){
    const l=s.loot[k];
    if(l.life>=0||dist2(l,p)<52**2)continue;
    (w.stores[indexAt(l.z)]??=[]).push(l);
    s.loot.splice(k,1);
  }
  const band=indexAt(p.z);
  for(let i=Math.max(-1,band-1);i<=band+1;i++){
    const bucket=w.stores[i];if(!bucket)continue;
    for(let k=bucket.length-1;k>=0;k--){
      const l=bucket[k];
      if(dist2(l,p)>38**2)continue;
      bucket.splice(k,1);
      if(w.taken[l.uid])continue;
      if(l.kind==='gun')l.grade=Math.max(l.grade,Math.min(3,Math.floor(s.wave/4)));
      s.loot.push(l);
    }
    if(!bucket.length)delete w.stores[i];
  }
}
