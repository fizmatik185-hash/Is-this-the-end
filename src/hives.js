// A nest belongs to one run. The immutable seed is separate from the combat RNG.
// Only the neighbourhood of the player is visited by the simulation.
import {SPAN,SIDE,WIDTH,EDGE,indexAt,randomSource,postFor,zoneKey,laneAt,worldID,
  bossDepth,lineDepth,gateKind,laneGate,isChief,pressure,getBand} from './front.js';
import {bound,clearSpot,dist2,sq,sight} from './field.js';

export const hiveNames={soft:'Улей',shell:'Бронированный',link:'Связанный',sky:'Воздушный',vent:'Разлом',gate:'Логово'};
export const hiveLocked=h=>h.variant==='shell'?!(h.open>0):h.variant==='link'&&h.nodes.some(n=>!n.dead);
export const hitReady=h=>!h.dead&&(!h.structure||h.structure==='node'||!hiveLocked(h));
const neighbourhood=new WeakMap(),forward=new WeakMap();
const sightRadius=23;

export function prepareWorld(s){
  s.world??={version:1,seed:s.seed>>>0,sites:{},sleep:{},cuts:{},posts:{},contracts:{},
    gates:{'-1':0,1:0},victories:{'-1':0,1:0},block:{},breached:{},engaged:s.phase==='fight',
    taken:{},destroyed:0,paid:s.phase==='rest'?s.wave:s.wave-1,activeQuest:null,nav:0};
  const w=s.world;
  w.breached??={};w.scars??={};
  for(const pit of Object.values(w.breached))if(pit)w.scars[zoneKey(w,pit.lane,pit.i)]=pit;
  // Rebuild the small indexes once after loading. A survivor can have crossed
  // a sector boundary or a cut since leaving its home nest.
  w.asleep={};w.dormant={};
  for(const group of Object.values(w.sleep))for(const e of group)if(!e.dead){
    trackSleeper(w,e,1);
    if(e.guardian!=null)w.block[e.lane]??=e.guardian;
  }
  for(const e of s.foes){
    e.lane??=laneAt(e.x);e.source??=worldID(w,e.lane,indexAt(e.z),'legacy');
    if(!e.dead&&e.guardian!=null)w.block[e.lane]??=e.guardian;
  }
  if(!s.range)nearHives(s);
}

// Find a genuine patch of free ground for the whole mouth, even among deep
// randomly distributed trees. Never use the camera or combat RNG for placement.
export function siteAt(l,i,x,z,r,others=[],area=13){
  const post=postFor(l,i),guards=getBand(i).guards;
  const free=(a,b,margin)=>{
    if(laneAt(a)!==l||Math.abs(a)>EDGE-margin-1.4||Math.abs(Math.abs(a)-WIDTH)<margin+2.6||
        indexAt(b)!==i||b>43||post&&Math.abs(a-post.x)<5.1+margin&&Math.abs(b-post.z)<4.4+margin)return false;
    if(guards.some(o=>o.kind==='tank'&&sq(o.x-a,o.z-b)<(margin+2.2)**2))return false;
    return clearSpot(a,b,margin)&&others.every(o=>sq(o.x-a,o.z-b)>(margin+o.r+1.24)**2);
  };
  for(const margin of [r+.28,r]){
    for(let j=0;j<500;j++){
      const d=area*Math.sqrt(j/500),a=x+Math.sin(j*2.4)*d,b=z+Math.cos(j*2.4)*d;
      if(free(a,b,margin))return {x:a,z:b};
    }
  }
  for(let b=-i*SPAN-18;b<=-i*SPAN+18;b++)for(let a=l*SIDE-14;a<=l*SIDE+14;a++){
    if(free(a,b,r))return {x:a,z:b};
  }
  throw new Error('Нет места для устья '+l+'/'+i);
}
function structure(w,l,i,slot,variant,pos,hp){
  const node=variant==='node';
  return {...pos,uid:worldID(w,l,i,slot),id:1_000_000_000+(i+1)*100+(l+1)*30+slot,
    lane:l,i,structure:node?'node':'core',variant,r:node?.62:1.31,h:node?.18:.39,
    hp,maxHp:hp,dead:false,flash:0,stun:0,open:0,emission:0,cd:0,warn:0,nodes:[]};
}
function makeSites(s,l,i){
  if(i<0)return [];
  const w=s.world,rand=randomSource(w.seed^Math.imul(i+3,3811019)^Math.imul(l,128193));
  const start=!i&&!l;
  const count=start?1:i<4?2:3;
  const result=[],used=[];
  for(let k=0;k<count;k++){
    const variant=start?'soft':i===0?(k?'sky':'soft'):i===1?(k?'soft':'shell'):
      ['link','sky','shell','soft'][(k+i-2+Math.abs(l))%4];
    const x=l*SIDE+(l?(k===0?-l*7:k===1?l*7:0):k===0?-6:k===1?9:19)+(rand()-.5)*3;
    const z=-i*SPAN+(k===0?-1:k===1?-10:11)+rand()*2;
    const pos=start?{x:.04,z:-9.65}:siteAt(l,i,x,z,1.52,used);
    const hp=start?188:Math.round((variant==='soft'?208:variant==='sky'?245:285)*(1+.31*i+.19*Math.abs(l)));
    const h=structure(w,l,i,k*4,variant,pos,hp);
    h.cd=start?.12:.23+k*1.17;
    h.intro=start;used.push(h);
    if(variant==='link'){
      for(const sign of [-1,1]){
        const next=siteAt(l,i,h.x+sign*3.51,h.z+1.64,.79,used,6);
        const n=structure(w,l,i,k*4+h.nodes.length+1,'node',next,Math.ceil(hp*.31));
        n.parent=h.uid;used.push(n);h.nodes.push(n);
      }
    }
    result.push(h);
  }
  return result;
}
export function sites(s,l,i,save=true){
  const w=s.world,key=zoneKey(w,l,i);
  if(w.sites[key])return w.sites[key];
  const list=makeSites(s,l,i);
  if(save&&list.length)w.sites[key]=list;
  return list;
}
export function siegeSources(s){
  return s.world.vents??=[[-9,15],[.3,14.7],[9.4,15.8]].map(([x,z],k)=>({
    x,z,lane:0,i:0,r:1.47,variant:'vent',uid:worldID(s.world,0,0,'siege'+k),warn:0,emission:0,cd:k*.85
  }));
}
export function nearHives(s){
  if(s.range)return [];
  if(s.sortie?.id==='siege')return siegeSources(s);
  const i=indexAt(s.player.z),l=laneAt(s.player.x),w=s.world;
  let cache=neighbourhood.get(s);
  const edge=Math.abs(Math.abs(s.player.x)-WIDTH)<21?Math.sign(s.player.x):0;
  if(cache&&cache.i===i&&cache.l===l&&cache.edge===edge&&cache.world===w)return cache.hives;
  const hives=[];
  for(const lane of edge?[0,edge]:[l])
    for(let j=Math.max(0,i-1);j<=i+1;j++)hives.push(...sites(s,lane,j));
  neighbourhood.set(s,{i,l,edge,world:w,hives});
  return hives;
}
export function sources(s){
  if(s.range)return [];
  if(s.sortie?.id==='siege')return siegeSources(s);
  const p=s.player,l=laneAt(p.x);
  return nearHives(s).filter(h=>h.lane===l&&!h.dead&&dist2(p,h)<=sightRadius**2);
}
export function structures(s){
  if(s.sortie?.id==='siege')return [];
  const all=[];
  for(const h of nearHives(s)){
    if(h.dead||dist2(h,s.player)>34**2)continue;
    all.push(h);
    for(const u of h.nodes)if(!u.dead)all.push(u);
  }
  for(const e of s.foes)if(e.roots&&!e.dead)for(const n of e.roots)if(!n.dead)all.push(n);
  return all;
}
export function hitStructure(g,h,amount,crit=false){
  if(h.dead)return;
  const s=g.s;
  if(hiveLocked(h)){
    if(!(h.denied>s.time)){
      h.denied=s.time+1.8;
      g.notice(h.variant==='link'?'Сначала разбей питающие узлы':'Бей сразу после выхода жуков','danger');
      g.event('spark',{x:h.x,z:h.z,h:1.8,color:0x9edcff});
    }
    return;
  }
  amount=Math.min(h.hp,Math.max(1,Math.round(amount)));
  // A new player sees the first brood leave before even a critical burst
  // can shatter the starting core. Veterans can break it immediately.
  if(h.intro&&s.training?.active&&!(h.released>=2))amount=Math.min(amount,h.hp-1);
  if(!amount)return;
  h.hp-=amount;h.flash=.12;
  if(s.range){s.range.damage+=amount;s.range.total+=amount}
  g.event('number',{x:h.x,z:h.z,h:h.h+.45,amount,crit});
  if(h.hp>0)return;
  h.dead=true;h.warn=h.open=h.emission=h.pack=0;
  const core=h.structure==='core';
  g.event('blast',{x:h.x,z:h.z,r:core?3.1:1.5,style:'bile'});
  if(s.range)return;
  s.score+=core?520:120;
  if(core){
    s.world.destroyed++;forward.delete(s.world);
    g.drop('bio',h.x,h.z,5+Math.min(8,h.i));
    // Roll once per site independently of combat RNG and the order of clearing.
    if(h.intro||randomSource(Math.imul(s.world.seed^h.id,0x9e3779b1))()<.45)
      g.drop('gun',h.x+.18,h.z+.6,1,Math.min(3,g.grade()+(h.lane?1:0)),true,'cache'+h.uid);
    g.event('silence',{x:h.x,z:h.z});
    g.notice(sources(s).length?'Улей уничтожен · Рядом ещё есть гнёзда':'Улей уничтожен · Выводок остановлен','evolve');
    if(!sources(s).length&&h.lane===laneAt(s.player.x)){
      s.world.exhausted=true;
      s.strikes=s.strikes.filter(z=>z.source!==-1&&!z.weather);
      s.ops.shock=0;
    }
  }else{
    const parent=nearHives(s).find(a=>a.uid===h.parent);
    if(parent&&!hiveLocked(parent))g.notice('Связь разорвана · Бей в ядро','evolve');
  }
  s.world.dirty=true;
}
export function sectorClear(s,l,i){
  if(i<0)return true;
  const list=s.world.sites[zoneKey(s.world,l,i)];
  if(!list?.length||list.some(h=>!h.dead))return false;
  const here=e=>!e.dead&&(e.lane===l&&e.home===i||laneAt(e.x)===l&&indexAt(e.z)===i);
  return !s.foes.some(here)&&!s.ops?.queued?.some(here)&&!(s.world.asleep?.[zoneKey(s.world,l,i)]>0);
}
export function hiveGoal(s){
  if(s.range||s.sortie?.id==='siege')return null;
  const p=s.player,l=laneAt(p.x),i=Math.max(0,indexAt(p.z));
  const boss=s.foes.find(e=>e.guardian!=null&&e.lane===l&&!e.dead);
  if(boss)return {...boss,label:'Босс',kind:'chief'};
  if(s.world.dormant[l])return {...s.world.dormant[l],label:'Босс',kind:'chief'};
  const closest=xs=>xs.reduce((v,x)=>!v||dist2(x,p)<dist2(v,p)?x:v,null);
  let h=closest(nearHives(s).filter(x=>!x.dead&&x.lane===l));
  if(!h){
    let cache=forward.get(s.world);
    if(!cache||cache.i!==i||cache.l!==l){
      // Cache the first uncleared sector when returning through the rear.
      let j=i;
      while(s.world.sites[zoneKey(s.world,l,j)]?.every(u=>u.dead))j++;
      cache={i,l,sites:sites(s,l,j,false)};forward.set(s.world,cache);
    }
    h=closest(cache.sites.filter(x=>!x.dead));
  }
  const gate=gatePit(s,l);
  if(!h||-h.z>-gate.z+3&&-p.z<=lineDepth(gate.gate))return {...gate,kind:'chief',label:'Логово'};
  if(h.variant==='link'&&hiveLocked(h))return {...closest(h.nodes.filter(x=>!x.dead)),kind:'node',label:'Узел'};
  return {...h,kind:'nest',label:hiveNames[h.variant]};
}

// Guardians have a fixed mapped entrance, independent of the direction of approach.
const pits=new WeakMap();
export function gatePit(s,l){
  const k=s.world.block[l]??laneGate(s,l),w=s.world;
  let cache=pits.get(w);if(!cache)pits.set(w,cache={});
  if(cache[l]?.gate===k)return cache[l];
  const z=-bossDepth(k)-6,i=indexAt(z);
  const pos=siteAt(l,i,l*SIDE,z,1.75,[],5);
  return cache[l]={...pos,uid:worldID(w,l,i,'gate'+k),lane:l,i,gate:k,variant:'gate',
    kind:gateKind(s,l,k),r:1.9};
}
export function birthPoint(s){
  if(s.range)return null;
  const live=sources(s);
  return live[s.spawned%live.length]??null;
}
function broodKind(s,h,n){
  if(h.variant==='sky')return h.lane===1?'kite':s.wave>3&&n%4===2?'horror':'wing';
  if(!h.lane)return null;
  const deck=h.lane<0?['stalker','spore','stalker','vine','beetle']:['burrow','kite','ram','burrow','skitter'];
  return deck[(n+h.i)%deck.length];
}
function emit(g,h){
  const s=g.s,i=h.released||0;
  const kind=broodKind(s,h,i);
  const e=g.spawn(kind,h,true);
  if(!e)return;
  h.released=i+1;h.emission=.57;
  if(h.variant==='shell')h.open=3.55;
  h.pack--;h.wait=.235;
  if(!h.pack){
    h.cd=bound(3.85-s.wave*.14-h.i*.18,1.04,3.85)*(h.variant==='sky'?1.13:1);
    // Shorten the quiet interval only. The warning and emergence stay readable.
    h.cd*=h.variant==='vent'?.62:.88;
  }
}
export function announce(g,h,delay){
  h.warn=delay;h.span=delay;
  g.event('hatch',{x:h.x,z:h.z});
}
function clearWave(g){
  const s=g.s,w=s.world,n=s.wave;
  for(const h of nearHives(s)){h.warn=0;h.pack=0;h.cd=Math.min(h.cd,.55)}
  if(w.paid>=n)return;
  w.paid=n;w.engaged=false;s.phase='rest';
  s.rest=s.restSpan=5/(1+Math.max(0,pressure(s.player.z))*.56);
  s.strikes=s.strikes.filter(z=>!z.weather&&z.source!==-1);
  s.score+=400*n;s.player.hp=Math.min(s.player.maxHp,s.player.hp+Math.ceil(.16*s.player.maxHp));
  s.tour.cleared=n;g.account();g.event('clear',{n});w.dirty=true;
}
export function waveStep(g,dt){
  const s=g.s,w=s.world,live=sources(s),n=s.wave;
  for(const h of nearHives(s)){
    if(h.dead)continue;
    if(h.emission>0)h.emission=Math.max(0,h.emission-dt);
    if(h.open>0)h.open=Math.max(0,h.open-dt);
    if(h.flash>0)h.flash=Math.max(0,h.flash-dt);
    for(const node of h.nodes||[])if(node.flash>0)node.flash=Math.max(0,node.flash-dt);
    if(!live.includes(h)&&(h.warn||h.pack)){h.warn=0;h.pack=0;h.cd=.4}
  }
  if(s.phase==='rest'){
    s.rest=Math.max(0,s.rest-dt);
    if(!s.rest&&live.length)g.nextWave(n+1);
    return;
  }
  const max=Math.min(42,10+n*2+Math.max(0,Math.floor(pressure(s.player.z)*8)));
  if(live.length){
    w.engaged=true;w.exhausted=false;w.gateOnly=false;
    s.spawnCD=Math.max(0,s.spawnCD-dt);
    if(!s.spawnCD&&s.spawned<s.total){
      for(const h of live){
        if(s.spawned>=s.total||s.foes.length>=max)break;
        if(h.pack>0){
          h.wait-=dt;
          if(h.wait<=0)emit(g,h);
        }else if(h.warn>0){
          h.warn=Math.max(0,h.warn-dt);
          if(!h.warn){
            h.pack=Math.min(s.total-s.spawned,Math.min(6,2+Math.floor((n+h.i)/3))+(h.variant==='vent'?1:0));
            emit(g,h);
          }
        }else if((h.cd-=dt)<=0)announce(g,h,h.intro&&!h.released?.81:1.04);
      }
    }
  }
  if(s.ops.queued?.length)return;
  // Spending the entire budget and destroying all enrolled mouths are both
  // valid endings. Moving away from a live nest merely suspends its budget.
  const spent=s.spawned>=s.total;
  const lost=w.exhausted||w.gateOnly&&!live.length;
  if(!spent&&(!lost||live.length))return;
  if(!live.length&&lost){s.total=s.spawned;s.waveBoss=false}
  let fighting=false;
  for(const e of s.foes)if(!e.dead&&blocksWave(s,e,dt))fighting=true;
  if(fighting)return;
  if(s.waveBoss&&live.length){
    const h=live[0];
    s.waveBoss=false;s.total++;g.event('hatch',h);h.emission=1.25;g.spawn('boss',h,true);return;
  }
  if(w.engaged)clearWave(g);
}

// A blocked straggler remains alive, visible on the chart and necessary
// to secure its home sector. It cannot hold the whole front indefinitely.
function blocksWave(s,e,dt){
  const p=s.player,d=dist2(e,p),l=laneAt(p.x);
  if(e.lane!==l&&laneAt(e.x)!==l)return false;
  if(isChief(e.kind)||e.rise>0||e.plan||e.wind>0||e.charge>0){e.stall=null;e.stranded=false;return true}
  const metres=Math.sqrt(d),st=e.stall;
  if(!st||metres<st.best-.86||metres<3.3){
    e.stall={best:metres,wait:0};e.stranded=false;return true;
  }
  st.wait+=dt;
  if(st.wait>3&&!st.reroute){e.checkAt=0;e.route=null;e.hunter=true;st.reroute=true}
  if(st.wait>11){
    if(metres>16||!sight(e,p,1,s.world))e.stranded=true;
    else if(!e.stranded){st.best=metres;st.wait=0}
  }
  return !e.stranded;
}

function trackSleeper(w,e,delta){
  const here=zoneKey(w,laneAt(e.x),indexAt(e.z)),home=zoneKey(w,e.lane,e.home??indexAt(e.z));
  for(const k of here===home?[here]:[here,home]){
    const n=(w.asleep[k]||0)+delta;
    if(n>0)w.asleep[k]=n;else delete w.asleep[k];
  }
  if(e.guardian!=null){
    if(delta>0)w.dormant[e.lane]={id:e.id,x:e.x,z:e.z,kind:e.kind,lane:e.lane};
    else delete w.dormant[e.lane];
  }
}
// Dormant creatures retain their exact position, health, origin, attack clocks
// and identity. A resting creature cannot hold a wave on a different front.
export function streamEnemies(s){
  if(s.range)return;
  const p=s.player,w=s.world;
  if(w.wake&&dist2(w.wake,p)<1.44&&s.time<w.check)return;
  w.wake={x:p.x,z:p.z};w.check=s.time+.41;
  for(let j=s.foes.length-1;j>=0;j--){
    const e=s.foes[j];
    if(e.dead||e.vault||dist2(p,e)<36**2)continue;
    const key=indexAt(e.z);
    (w.sleep[key]??=[]).push(e);
    trackSleeper(w,e,1);
    s.foes.splice(j,1);
    s.strikes=s.strikes.filter(a=>a.source!==e.id&&a.owner!==e.id);
    // A suspended wind-up has to be announced again on waking.
    e.wind=0;e.charge=0;e.plan=null;e.run=null;e.stranded=false;e.stall=null;e.cd=Math.max(.8,e.cd);
  }
  const band=indexAt(p.z);
  for(let i=Math.max(-1,band-1);i<=band+1;i++){
    const list=w.sleep[i];if(!list)continue;
    for(let j=list.length-1;j>=0&&s.foes.length<42;j--){
      const e=list[j];if(dist2(p,e)>30**2)continue;
      trackSleeper(w,e,-1);
      list.splice(j,1);s.foes.push(e);
    }
    if(!list.length)delete w.sleep[i];
  }
}
