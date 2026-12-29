import {weapons,foes,boosts,order} from './catalog.js';

const number=Number.isFinite;
const known=(table,key)=>typeof key==='string'&&Object.prototype.hasOwnProperty.call(table,key);
const coordinate=o=>number(o?.x)&&number(o?.z);
const count=n=>Number.isSafeInteger(n)&&n>=0?n:0;
export function personalBest(data){
  const forms=Array.isArray(data?.forms)?data.forms.filter(k=>order.includes(k)):[];
  return {score:count(data?.score),wave:count(data?.wave),distance:count(data?.distance),
    forms:[...new Set(['rifle',...forms])]};
}
// Accept both field layouts, including a V1 save in the middle of a choice.
// A corrupt snapshot must never prevent the title or a fresh run from loading.
export function savedRun(s){
  const p=s?.player;
  if(!coordinate(p)||!known(weapons,p.form)||!(p.hp>0)||!number(p.maxHp)||
    !Array.isArray(s.forms)||s.range||!['fight','rest'].includes(s.phase))return null;
  if(!['seed','wave','time','serial','level','total','spawned','xp','need'].every(k=>number(s[k])))return null;
  if(!Object.keys(boosts).every(k=>k==='fusion'||number(p.stats?.[k])&&number(p.levels?.[k])))return null;
  if(!['foes','allies','shots','loot','corpses','zones','strikes'].every(k=>
    Array.isArray(s[k])&&s[k].every(coordinate)))return null;
  if(!s.foes.every(e=>known(foes,e.kind))||!s.allies.every(e=>['soldier','plane','tank'].includes(e.kind)))return null;
  if(s.front?.rev===2&&(!number(s.front.best)||!s.front.records))return null;
  if(s.offering&&(!Array.isArray(s.offering)||s.offering.length!==3||
      !s.offering.every(c=>c&&known(c.form?weapons:boosts,c.key)&&(c.form||number(c.bonus)))))return null;
  if(typeof s.source!=='string'||/[<>&]/.test(s.source))return null;
  return s;
}
